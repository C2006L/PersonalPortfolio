import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, rmdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { readActivitiesCsv } from './csv.mts'
import { makeActivity, makeSummary } from './model.mts'
import { createHistoryStore, openHistory } from './store.mts'
import type { PublicRunningHistory } from '../../app/types/running-history.ts'
import type { ActualWorkout } from '../../app/types/running-training.ts'
import { mergeGarminHistory } from '../../app/utils/running-history.ts'

const activity = (date = '2024-02-29', extra: Record<string, string> = {}) =>
  makeActivity({ date, distance_m: '8600', duration_s: '2700', type: 'E', ...extra }, 'manual')

test('validates real dates, units and known sources', () => {
  assert.equal(activity().date, '2024-02-29')
  assert.equal(activity('2024-01-01', { source: 'garmin' }).source, 'garmin')
  assert.throws(() => activity('2025-02-29'), /日期/)
  assert.throws(() => activity(undefined, { distance_m: '8.5' }), /distance_m/)
  assert.throws(() => activity(undefined, { duration_s: '0' }), /duration_s/)
  assert.throws(() => activity(undefined, { source: 'unknown' }), /来源/)
  assert.throws(() => makeSummary({ period: '2024-13', distance_m: '0' }), /period/)
  assert.equal(makeSummary({ period: '2024-01', distance_m: '0', sessions: '0' }).sessions, 0)
})

test('imports a quoted CSV, preserves private notes, and skips an exact repeat', () => {
  const db = createHistoryStore(new DatabaseSync(':memory:'))
  try {
    const csv = '\uFEFFdate,distance_m,duration_s,external_id,notes\r\n2024-12-02,10000,3200,watch-1,"温度, ""低""\r\n第二行"\r\n'
    const rows = readActivitiesCsv(csv)
    assert.equal(rows[0].notes, '温度, "低"\n第二行')
    assert.equal(db.insertBatch(rows).inserted, 1)
    assert.equal(db.insertBatch(rows).duplicates, 1)
    assert.deepEqual(db.snapshot(), { version: 1, years: [] })
    assert.throws(() => readActivitiesCsv(csv + '2024-12-03,10,abc,,\r\n'), /第 2 条/)
    assert.throws(() => readActivitiesCsv('date,date,duration_s\n'), /表头/)
    assert.throws(() => readActivitiesCsv(csv + '2024-12-03,20,20,,"bad"x'), /引号/)
    assert.equal(db.list().activities.length, 1)
  } finally { db.close() }
})

test('rolls back a batch on a failed SQLite insert', () => {
  const sqlite = new DatabaseSync(':memory:')
  const db = createHistoryStore(sqlite)
  try {
    sqlite.exec(`
      CREATE TRIGGER reject_second BEFORE INSERT ON activities
      WHEN NEW.date = '2024-03-02' BEGIN SELECT RAISE(ABORT, 'batch-error'); END;
    `)
    assert.throws(() => db.insertBatch([activity('2024-03-01'), activity('2024-03-02')]), /batch-error/)
    assert.equal(db.list().activities.length, 0)
  } finally { db.close() }
})

test('uses one total per period and keeps missing values separate from zero', () => {
  const db = createHistoryStore(new DatabaseSync(':memory:'))
  try {
    const match = db.insertActivity(activity())!
    const march = db.insertActivity(activity('2024-03-01'))!
    db.setVisibility(match, 'stats')
    db.setVisibility(march, 'stats')
    for (const [period, distance] of [['2024-01', '0'], ['2024-02', '18500'], ['2023', '54500']]) {
      db.saveSummary(makeSummary({ period, distance_m: distance }))
      db.setVisibility(period, 'stats')
    }
    const [recent, earlier] = db.snapshot().years
    assert.equal(recent.distanceM, 27_100)
    assert.equal(recent.sessions, null)
    assert.deepEqual(recent.months.map(m => [m.month, m.distanceM, m.basis]), [
      [1, 0, 'summary'], [2, 18500, 'summary'], [3, 8600, 'activities']
    ])
    assert.deepEqual(recent.activeDates, ['2024-02-29', '2024-03-01'])
    assert.deepEqual(earlier.months, [])
    assert.equal(earlier.basis, 'summary')
    db.saveSummary(makeSummary({ period: '2024', distance_m: '44000', sessions: '10' }))
    db.setVisibility('2024', 'stats')
    assert.equal(db.snapshot().years[0].distanceM, 44000)
    assert.equal(db.snapshot().years[0].sessions, 10)
    db.saveSummary(makeSummary({ period: '2024', distance_m: '44001' }))
    assert.equal(db.snapshot().years[0].distanceM, 27_100)
  } finally { db.close() }
})

test('keeps private fields, raw IDs and unapproved records out of the public snapshot', () => {
  const db = createHistoryStore(new DatabaseSync(':memory:'))
  try {
    db.insertActivity(activity('2024-01-01', { notes: 'SHOULD_NOT_LEAVE_DB', location: 'PRIVATE_LOCATION' }))
    const curated = db.insertActivity(activity('2024-03-06', {
      notes: 'PRIVATE_NOTES', location: 'PRIVATE_LOCATION', avg_heart_rate: '199', external_id: 'DEVICE_ID'
    }))!
    const statsOnly = db.insertActivity(activity('2024-03-08', { distance_m: '9400' }))!
    db.setVisibility(statsOnly, 'stats')
    db.setVisibility(curated, 'featured')
    assert.deepEqual(db.snapshot().years[0], {
      year: 2024, basis: 'months', distanceM: 18000, sessions: 2,
      months: [{ month: 3, distanceM: 18000, sessions: 2, basis: 'activities' }],
      activeDates: ['2024-03-06', '2024-03-08'],
      featured: [{ date: '2024-03-06', type: 'E', distanceM: 8600, durationS: 2700 }]
    })
    const exported = JSON.stringify(db.snapshot())
    assert.doesNotMatch(exported, /PRIVATE|SHOULD_NOT_LEAVE_DB|DEVICE_ID|199/)
    assert.ok(!exported.includes(curated))
    db.setVisibility(curated, 'private')
    assert.deepEqual(db.snapshot().years[0].featured, [])
    assert.equal(db.snapshot().years[0].distanceM, 9400)
  } finally { db.close() }
})

test('supplements the exported totals once per verified Garmin run after the cutoff', () => {
  const snapshot: PublicRunningHistory = {
    version: 1,
    source: { label: 'Keep', firstDate: '2026-12-01', lastDate: '2026-12-04' },
    years: [{
      year: 2026, basis: 'months', distanceM: 24_382, sessions: 2,
      months: [{ month: 12, basis: 'activities', distanceM: 24_382, sessions: 2 }],
      activeDates: [], featured: [],
      dailyRuns: [{ date: '2026-12-04', distanceM: 15_001.25, sessions: 1 }]
    }]
  }
  const confirmed: ActualWorkout = {
    id: 'garmin-a', date: '2026-12-06', title: '跑步', distance: 10.22,
    source: 'GARMIN', verificationStatus: 'VERIFIED'
  }
  const workouts: ActualWorkout[] = [
    confirmed, { ...confirmed },
    { ...confirmed, id: 'garmin-overlap', date: '2026-12-04' },
    { ...confirmed, id: 'garmin-unverified', verificationStatus: 'UNVERIFIED' }
  ]
  const { years: [year], garminRuns } = mergeGarminHistory(snapshot, workouts)
  assert.deepEqual(garminRuns, [confirmed])
  assert.equal(year.distanceM, 34_602)
  assert.equal(year.sessions, 3)
  assert.deepEqual(year.months, [{ month: 12, basis: 'activities', distanceM: 34_602, sessions: 3 }])
  assert.deepEqual(year.dailyRuns?.at(-1), { date: '2026-12-06', distanceM: 10_220, sessions: 1 })
  assert.equal(snapshot.years[0].distanceM, 24_382)
  assert.equal(snapshot.years[0].dailyRuns?.length, 1)

  const refreshed = { ...snapshot, source: { ...snapshot.source!, lastDate: '2026-12-06' }, years: [year] }
  assert.deepEqual(mergeGarminHistory(refreshed, workouts), { years: [year], garminRuns: [] })
})

test('persists data outside the workspace and rejects a database inside it', () => {
  assert.throws(() => openHistory(fileURLToPath(new URL('../../public/running/private.sqlite', import.meta.url))), /之外/)
  const temporary = mkdtempSync(join(tmpdir(), 'nakitong-history-test-'))
  const path = join(temporary, 'training.sqlite')
  try {
    const db = openHistory(path)
    const id = db.insertActivity(activity())
    db.close()
    const reopened = openHistory(path)
    try {
      assert.equal(reopened.list().activities[0].id, id)
      assert.deepEqual(reopened.snapshot().years, [])
    } finally { reopened.close() }
  } finally {
    rmSync(path, { force: true })
    rmdirSync(temporary)
  }
})
