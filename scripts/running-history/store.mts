import { createHash, randomUUID } from 'node:crypto'
import { existsSync, mkdirSync, realpathSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, isAbsolute, relative, resolve } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { fileURLToPath } from 'node:url'
import { buildPublicHistory } from './model.mts'
import type { Activity, Summary, Visibility } from './model.mts'

const repository = realpathSync(fileURLToPath(new URL('../../', import.meta.url)))

function canonicalPath(path: string): string {
  if (existsSync(path)) return realpathSync(path)
  const parent = dirname(path)
  if (path === parent) throw new Error('私人数据路径所在的盘符或根目录不可用。')
  return resolve(canonicalPath(parent), relative(parent, path))
}

function assertOutsideRepository(path: string) {
  const inside = relative(repository, path)
  if (!inside || (!isAbsolute(inside) && inside !== '..' && !/^\.\.[\\/]/.test(inside))) {
    throw new Error('私人数据库和原始导入文件必须放在作品集目录之外。')
  }
}

export function privatePath(path: string) {
  const absolute = resolve(path)
  assertOutsideRepository(absolute)
  const result = canonicalPath(absolute)
  assertOutsideRepository(result)
  return result
}

export function openHistory(path = resolve(homedir(), '.nakitong-private', 'training-history.sqlite')) {
  const file = privatePath(path)
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 })
  return createHistoryStore(new DatabaseSync(file))
}

export function createHistoryStore(db: DatabaseSync) {
  db.exec(`
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS activities (
      id TEXT PRIMARY KEY,
      import_key TEXT UNIQUE NOT NULL,
      date TEXT NOT NULL,
      type TEXT NOT NULL,
      distance_m INTEGER NOT NULL,
      duration_s INTEGER NOT NULL,
      source TEXT NOT NULL,
      external_id TEXT NOT NULL,
      avg_heart_rate INTEGER,
      location TEXT NOT NULL,
      notes TEXT NOT NULL,
      visibility TEXT NOT NULL DEFAULT 'private' CHECK (visibility IN ('private', 'stats', 'featured'))
    ) STRICT;
    CREATE TABLE IF NOT EXISTS summaries (
      period TEXT PRIMARY KEY,
      distance_m INTEGER NOT NULL,
      sessions INTEGER,
      notes TEXT NOT NULL,
      visibility TEXT NOT NULL DEFAULT 'private' CHECK (visibility IN ('private', 'stats'))
    ) STRICT;
  `)

  const insert = db.prepare(`
    INSERT INTO activities (id, import_key, date, type, distance_m, duration_s, source, external_id, avg_heart_rate, location, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(import_key) DO NOTHING
  `)

  function insertActivity(entry: Activity) {
    const identity = entry.externalId
      ? [entry.source, entry.externalId]
      : [entry.date, entry.distanceM, entry.durationS, entry.type]
    const key = createHash('sha256').update(JSON.stringify(identity)).digest('hex')
    const id = randomUUID()
    const result = insert.run(id, key, entry.date, entry.type, entry.distanceM, entry.durationS,
      entry.source, entry.externalId, entry.averageHeartRate, entry.location, entry.notes)
    return result.changes ? id : null
  }

  function transaction<T>(mode: 'BEGIN' | 'BEGIN IMMEDIATE', work: () => T): T {
    db.exec(mode)
    try {
      const result = work()
      db.exec('COMMIT')
      return result
    } catch (error) {
      db.exec('ROLLBACK')
      throw error
    }
  }

  function insertBatch(entries: Activity[]) {
    return transaction('BEGIN IMMEDIATE', () => {
      const ids = entries.map(insertActivity).filter(id => id !== null)
      return { inserted: ids.length, duplicates: entries.length - ids.length, ids }
    })
  }

  function saveSummary(entry: Summary) {
    db.prepare(`
      INSERT INTO summaries (period, distance_m, sessions, notes) VALUES (?, ?, ?, ?)
      ON CONFLICT(period) DO UPDATE SET distance_m = excluded.distance_m, sessions = excluded.sessions,
        notes = excluded.notes, visibility = 'private'
    `).run(entry.period, entry.distanceM, entry.sessions, entry.notes)
  }

  function setVisibility(id: string, visibility: Visibility) {
    if (!['private', 'stats', 'featured'].includes(visibility)) throw new Error('公开范围必须是 private、stats 或 featured。')
    if (db.prepare('UPDATE activities SET visibility = ? WHERE id = ?').run(visibility, id).changes) return
    if (visibility !== 'featured' && db.prepare('UPDATE summaries SET visibility = ? WHERE period = ?').run(visibility, id).changes) return
    throw new Error('未找到记录，或试图将期间汇总标记为精选训练。')
  }

  function list() {
    return {
      activities: db.prepare('SELECT id, date, type, distance_m, duration_s, source, visibility FROM activities ORDER BY date DESC, id').all(),
      summaries: db.prepare('SELECT period, distance_m, sessions, visibility FROM summaries ORDER BY period DESC').all()
    }
  }

  function snapshot() {
    return transaction('BEGIN', () => {
      const summaries = db.prepare(`
        SELECT period, distance_m AS distanceM, sessions FROM summaries WHERE visibility = 'stats'
      `).all() as unknown as Parameters<typeof buildPublicHistory>[0]
      const activities = db.prepare(`
        SELECT date, type, distance_m AS distanceM, duration_s AS durationS, visibility
        FROM activities WHERE visibility IN ('stats', 'featured') ORDER BY date, id
      `).all() as unknown as Parameters<typeof buildPublicHistory>[1]
      return buildPublicHistory(summaries, activities)
    })
  }

  return { insertActivity, insertBatch, saveSummary, setVisibility, list, snapshot, close: () => db.close() }
}
