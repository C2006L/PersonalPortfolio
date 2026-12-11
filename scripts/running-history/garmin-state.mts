import { createHash, randomUUID } from 'node:crypto'
import { closeSync, mkdirSync, openSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { legacyGarminRuns, parseGarminSnapshot, validTrainingDay } from '../../app/utils/garmin-running.ts'
import type { PublicGarminRun, PublicGarminSnapshot } from '../../app/types/running-history.ts'
import { shiftDay, type GarminBatch, type GarminRun } from './garmin-api.mts'
import { privatePath } from './store.mts'

interface SyncPaths {
  database: string
  baseline: string
  output: string
}

interface SyncOptions extends SyncPaths {
  through: string
  fetchRuns: (from: string, through: string) => Promise<GarminBatch>
  matches?: Record<string, string>
  preview?: boolean
  backfill?: boolean
}

function readBaseline(path: string) {
  const file = readFileSync(path)
  const value = JSON.parse(file.toString('utf8'))
  const after = value?.source?.lastDate
  if (value?.version !== 1 || !Array.isArray(value.years) || !validTrainingDay(after)) {
    throw new Error('历史基线缺少有效的截止日期。')
  }
  return { after, hash: createHash('sha256').update(file).digest('hex') }
}

function assertSameBaseline(path: string, hash: string) {
  if (readBaseline(path).hash !== hash) throw new Error('历史基线已变化，Garmin 发布已停止。')
}

function readSnapshot(path: string, after: string) {
  const snapshot = parseGarminSnapshot(JSON.parse(readFileSync(path, 'utf8')), after)
  if (!snapshot) throw new Error('Garmin 快照无效，请先恢复有效版本。')
  return snapshot
}

function snapshotText(snapshot: PublicGarminSnapshot) {
  return JSON.stringify(snapshot, null, 2) + '\n'
}

function replaceAtomically(path: string, text: string, mode: number) {
  const temporary = join(dirname(path), '.garmin-' + randomUUID() + '.tmp')
  try {
    writeFileSync(temporary, text, { flag: 'wx', mode })
    renameSync(temporary, path)
  } finally {
    rmSync(temporary, { force: true })
  }
}

function openState(paths: SyncPaths) {
  if (basename(paths.output) !== 'garmin-activities.json') throw new Error('同步只能写入 Garmin 增量快照。')
  const path = privatePath(paths.database)
  const backup = privatePath(path + '.previous.json')
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 })
  closeSync(openSync(path, 'a', 0o600))
  const db = new DatabaseSync(path)
  db.exec(`
    PRAGMA busy_timeout = 1000;
    CREATE TABLE IF NOT EXISTS garmin_runs (
      activity_id TEXT PRIMARY KEY,
      public_id TEXT NOT NULL UNIQUE,
      date TEXT NOT NULL,
      distance_m INTEGER NOT NULL,
      duration_s INTEGER NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS garmin_sync_state (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      baseline_hash TEXT NOT NULL,
      through_date TEXT NOT NULL
    ) STRICT;
  `)
  return { db, backup }
}

function getCheckpoint(db: DatabaseSync, hash: string) {
  const state = db.prepare('SELECT baseline_hash, through_date FROM garmin_sync_state WHERE id = 1').get()
  if (state && state.baseline_hash !== hash) throw new Error('同步状态对应的历史基线已变化，已停止发布。')
  if (!state) return undefined
  if (!validTrainingDay(state.through_date)) throw new Error('Garmin 同步检查点无效。')
  return state.through_date
}

function compareLegacy(after: string, runs: GarminRun[], overrides: Record<string, string>) {
  const legacy = legacyGarminRuns(after)
  if (Object.keys(overrides).some(id => !legacy.some(run => run.id === id))) {
    throw new Error('迁移映射含有未知的人工记录 ID。')
  }
  const matches = new Map<string, string>()
  const pending: { legacyId: string; date: string; candidates: GarminRun[] }[] = []
  for (const item of legacy) {
    const candidates = runs.filter(run => run.date === item.date)
    const override = overrides[item.id]
    const likely = override
      ? candidates.filter(run => run.activityId === override)
      : candidates.filter(run => Math.abs(run.distanceM - (item.distance ?? NaN) * 1000) <= 25
        && Math.abs(run.durationS - (item.duration ?? NaN)) <= 10)
    const match = likely.length === 1 ? likely[0] : undefined
    if (!match || matches.has(match.activityId)) {
      pending.push({ legacyId: item.id, date: item.date, candidates })
    } else {
      matches.set(match.activityId, item.id)
    }
  }
  return { matches, pending }
}

function currentRows(db: DatabaseSync) {
  return db.prepare(`
    SELECT public_id AS id, date, distance_m AS distanceM, duration_s AS durationS
    FROM garmin_runs ORDER BY date, public_id
  `).all() as unknown as PublicGarminRun[]
}

export async function syncGarmin(options: SyncOptions) {
  const { after, hash } = readBaseline(options.baseline)
  if (!validTrainingDay(options.through) || options.through <= after) throw new Error('同步结束日必须晚于历史截止日。')
  const { db, backup } = openState(options)
  try {
    // A dedicated SQLite file serializes synchronizers without locking the Keep tools.
    db.exec('BEGIN IMMEDIATE')
    const checkpoint = getCheckpoint(db, hash)
    if (checkpoint && checkpoint > options.through) throw new Error('同步日期早于已有检查点。')
    if (checkpoint && Object.keys(options.matches ?? {}).length) throw new Error('人工迁移已经完成，后续同步无需迁移映射。')
    const first = shiftDay(after, 1)
    const lookback = checkpoint && !options.backfill ? shiftDay(checkpoint, -13) : first
    const from = lookback > first ? lookback : first
    const { runs, skipped } = await options.fetchRuns(from, options.through)
    const inRange = runs.filter(run => validTrainingDay(run.date) && run.date >= from && run.date <= options.through)
    const migration = checkpoint ? undefined : compareLegacy(after, inRange, options.matches ?? {})
    const counts = { from, through: options.through, fetched: inRange.length, skipped, matched: migration?.matches.size ?? 0 }
    if (options.preview) {
      db.exec('ROLLBACK')
      return { ...counts, preview: true, pending: migration?.pending ?? [] }
    }
    if (migration?.pending.length) {
      throw new Error('人工补录尚未全部对应到 Garmin 活动，请先运行 preview 核对候选。')
    }

    const upsert = db.prepare(`
      INSERT INTO garmin_runs (activity_id, public_id, date, distance_m, duration_s) VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(activity_id) DO UPDATE SET
        date = excluded.date, distance_m = excluded.distance_m, duration_s = excluded.duration_s
    `)
    for (const run of inRange) {
      upsert.run(run.activityId, migration?.matches.get(run.activityId) ?? 'garmin-' + randomUUID(), run.date, run.distanceM, run.durationS)
    }
    const next = parseGarminSnapshot({ version: 1, after, activities: currentRows(db) }, after)
    if (!next || !next.activities.length) throw new Error('Garmin 待发布快照未通过校验。')
    assertSameBaseline(options.baseline, hash)
    db.prepare(`
      INSERT INTO garmin_sync_state (id, baseline_hash, through_date) VALUES (1, ?, ?)
      ON CONFLICT(id) DO UPDATE SET through_date = excluded.through_date
    `).run(hash, options.through)
    db.exec('COMMIT')

    // If a file write fails, the next sync can publish the committed rows again.
    db.exec('BEGIN IMMEDIATE')
    assertSameBaseline(options.baseline, hash)
    const current = readSnapshot(options.output, after)
    const latest: PublicGarminSnapshot = { version: 1, after, activities: currentRows(db) }
    const text = snapshotText(latest)
    const published = snapshotText(current) !== text
    if (published) {
      replaceAtomically(backup, snapshotText(current), 0o600)
      replaceAtomically(options.output, text, 0o644)
    }
    db.exec('COMMIT')
    return { ...counts, total: latest.activities.length, published }
  } finally {
    if (db.isTransaction) db.exec('ROLLBACK')
    db.close()
  }
}

export function rollbackGarmin(paths: SyncPaths) {
  const { after, hash } = readBaseline(paths.baseline)
  const { db, backup } = openState(paths)
  try {
    db.exec('BEGIN IMMEDIATE')
    getCheckpoint(db, hash)
    const previous = readSnapshot(backup, after)
    assertSameBaseline(paths.baseline, hash)
    replaceAtomically(paths.output, snapshotText(previous), 0o644)
    db.exec('COMMIT')
    return { restored: previous.activities.length, after }
  } finally {
    if (db.isTransaction) db.exec('ROLLBACK')
    db.close()
  }
}
