import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { garminWorkouts, legacyGarminRuns, parseGarminSnapshot } from '../../app/utils/garmin-running.ts'
import { mergeGarminHistory } from '../../app/utils/running-history.ts'
import { createGarminClient, normalizeGarminRun, runningTypeKeys } from './garmin-api.mts'
import { rollbackGarmin, syncGarmin } from './garmin-state.mts'

const after = '2026-12-04'
const taxonomy = [
  { key: 'running' }, { key: 'cycling' }, { key: 'walking' }, { key: 'swimming' }, { key: 'strength_training' },
  ...['street_running', 'indoor_running', 'treadmill_running', 'track_running', 'trail_running'].map(key => ({ key, parent: 'running' })),
  { key: 'indoor_cycling', parent: 'cycling' }
]
const activity = (typeKey: string, activityId = '12345678901234567890') => ({
  activityId, activityName: 'Morning Run', activityType: { typeKey }, startTimeGMT: '2026-12-04 16:30:00',
  distance: 1001.3, duration: 310.4
})

test('uses the Garmin taxonomy for running and converts the UTC date to Shanghai', () => {
  const running = runningTypeKeys(taxonomy)
  for (const type of ['running', 'street_running', 'indoor_running', 'treadmill_running', 'track_running', 'trail_running']) {
    assert.deepEqual(normalizeGarminRun(activity(type), running), {
      activityId: '12345678901234567890', date: '2026-12-05', distanceM: 1001, durationS: 310
    })
  }
  for (const type of ['cycling', 'indoor_cycling', 'walking', 'swimming', 'strength_training', 'unknown_running']) {
    assert.equal(normalizeGarminRun(activity(type), running), undefined)
  }
  assert.throws(() => normalizeGarminRun({ ...activity('running'), duration: null }, running), /计时用时/)
  assert.throws(() => runningTypeKeys([{ key: 'cycling' }]), /缺少跑步类别/)
})

test('requests a bearer token, handles 401 and 429, and walks paginated running results', async () => {
  let tokens = 0
  let activityRequests = 0
  const waits: number[] = []
  const fetchResponse: typeof fetch = async (input, init) => {
    const url = new URL(String(input))
    assert.equal(url.origin, 'https://personal.connectapi.garmin.com')
    const authorization = new Headers(init?.headers).get('Authorization')
    if (url.pathname.endsWith('/token')) {
      assert.equal(init?.method, 'POST')
      assert.equal(authorization, 'ApiKey TEST-KEY')
      return new Response('aaa.bbb.' + ++tokens)
    }
    if (url.pathname.endsWith('/simple')) {
      return authorization === 'Bearer aaa.bbb.1' ? new Response(null, { status: 401 }) : Response.json(taxonomy)
    }
    assert.equal(authorization, 'Bearer aaa.bbb.2')
    assert.equal(url.searchParams.get('activityType'), 'running')
    assert.equal(url.searchParams.get('startDate'), '2026-12-04')
    if (++activityRequests === 1) return new Response(null, { status: 429, headers: { 'Retry-After': '2' } })
    if (url.searchParams.get('start') === '0') return Response.json([activity('track_running'), activity('walking', '41')])
    if (url.searchParams.get('start') === '2') return Response.json([activity('track_running'), activity('trail_running', '42')])
    assert.equal(url.searchParams.get('start'), '4')
    return Response.json([])
  }
  const client = createGarminClient('TEST-KEY', { fetchResponse, pause: async ms => { waits.push(ms) } })
  const result = await client('2026-12-05', '2026-12-11')
  assert.deepEqual(result.runs.map(run => run.activityId), ['12345678901234567890', '42'])
  assert.deepEqual(waits, [2000])
  assert.equal(result.skipped, 1)
})

test('keeps authentication and activity requests on the selected China host', async () => {
  const hosts: string[] = []
  const fetchResponse: typeof fetch = async (input) => {
    const url = new URL(String(input))
    hosts.push(url.hostname)
    if (url.pathname.endsWith('/token')) return new Response('aaa.bbb.ccc')
    return Response.json(url.pathname.endsWith('/simple') ? taxonomy : [])
  }
  const client = createGarminClient('TEST-KEY', { region: 'cn', fetchResponse })
  assert.deepEqual(await client('2026-12-05', '2026-12-11'), { runs: [], skipped: 0 })
  assert.deepEqual(hosts, Array(3).fill('personal.connectapi.garmin.cn'))

  const rejected = createGarminClient('TEST-KEY', {
    region: 'cn',
    fetchResponse: async () => new Response(null, { status: 404 })
  })
  await assert.rejects(rejected('2026-12-05', '2026-12-11'), /HTTP 404，personal\.connectapi\.garmin\.cn/)
})

test('protects the baseline, migrates four records once, increments, and restores the previous snapshot', async () => {
  const folder = mkdtempSync(join(tmpdir(), 'nakitong-garmin-'))
  try {
    const paths = {
      baseline: join(folder, 'history.json'),
      output: join(folder, 'garmin-activities.json'),
      database: join(folder, 'garmin.sqlite')
    }
    const baseline = readFileSync(new URL('../../public/running/history.json', import.meta.url), 'utf8')
    const initial = JSON.stringify({ version: 1, after, activities: [] })
    writeFileSync(paths.baseline, baseline)
    writeFileSync(paths.output, initial)
    const legacy = legacyGarminRuns(after).map((run, index) => ({
      activityId: String(90001 + index), date: run.date, distanceM: Math.round(run.distance! * 1000), durationS: run.duration!
    }))
    const extra = { activityId: '90005', date: '2026-12-10', distanceM: 2500, durationS: 750 }
    const ambiguous = { ...legacy[0]!, activityId: '90007' }
    const batch = [ ...legacy, extra, ambiguous, { ...extra, activityId: '90006', date: after } ]
    const initialSync = {
      ...paths, through: '2026-12-11',
      fetchRuns: async (from: string) => {
        assert.equal(from, '2026-12-05')
        return { runs: batch, skipped: 0 }
      }
    }
    const output = () => readFileSync(paths.output, 'utf8')
    const preview = await syncGarmin({ ...initialSync, preview: true })
    assert.ok('pending' in preview && preview.pending?.[0]?.date === '2026-12-06')
    await assert.rejects(syncGarmin(initialSync), /尚未全部对应/)
    assert.equal(output(), initial)

    const result = await syncGarmin({ ...initialSync, matches: { 'garmin-2026-12-06': legacy[0]!.activityId } })
    assert.ok('total' in result && result.total === 6)
    const published = output()
    assert.ok(!published.includes('90001'))
    const parsed = parseGarminSnapshot(JSON.parse(published), after)
    assert.equal(parsed?.activities.filter(run => run.date === '2026-12-10').length, 2)
    const merged = mergeGarminHistory(JSON.parse(baseline), garminWorkouts(after, parsed))
    assert.equal(merged.years[0]?.distanceM, 1_865_408)
    assert.equal(merged.years[0]?.sessions, 187)
    assert.equal(merged.garminRuns.find(run => run.id === 'garmin-2026-12-10')?.segments?.length, 6)
    assert.equal(garminWorkouts(after, parsed).find(run => run.distance === 2.5)?.averagePace, '5:00/km')
    const duplicate = await syncGarmin(initialSync)
    assert.ok('published' in duplicate && !duplicate.published)
    assert.equal(output(), published)

    await syncGarmin({ ...initialSync, through: '2026-12-26', fetchRuns: async () => ({ runs: [], skipped: 0 }) })
    const later = {
      ...initialSync, through: '2026-12-27', fetchRuns: async (from: string) => {
        assert.equal(from, '2026-12-13')
        return { runs: [{ ...extra, activityId: '90008', date: '2026-12-27' }], skipped: 0 }
      }
    }
    await syncGarmin(later)
    const updated = output()
    assert.notEqual(updated, published)
    await assert.rejects(syncGarmin({ ...later, fetchRuns: async () => { throw new Error('network down') } }), /network down/)
    assert.equal(output(), updated)
    assert.equal(rollbackGarmin(paths).restored, 6)
    assert.equal(output(), published)
    assert.equal(readFileSync(paths.baseline, 'utf8'), baseline)
    writeFileSync(paths.baseline, baseline + '\n')
    await assert.rejects(syncGarmin(later), /历史基线已变化/)
    assert.equal(output(), published)
  } finally {
    rmSync(folder, { recursive: true, force: true })
  }
})
