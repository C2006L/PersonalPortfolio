import { setTimeout as delay } from 'node:timers/promises'
import { validTrainingDay } from '../../app/utils/garmin-running.ts'

const apiOrigins = {
  global: 'https://personal.connectapi.garmin.com',
  cn: 'https://personal.connectapi.garmin.cn'
} as const
const tokenPath = '/personalapitoken-service/personal-api/personal-api-key/token'
const pageSize = 100
const shanghaiDay = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai', dateStyle: 'short' })

export interface GarminRun {
  activityId: string
  date: string
  distanceM: number
  durationS: number
}

export interface GarminBatch {
  runs: GarminRun[]
  skipped: number
}

export function shiftDay(day: string, offset: number) {
  const value = new Date(day + 'T00:00:00Z')
  value.setUTCDate(value.getUTCDate() + offset)
  return value.toISOString().slice(0, 10)
}

function object(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {}
}

function list(value: unknown): unknown[] {
  if (!Array.isArray(value)) throw new Error('Garmin 返回的数据不是活动列表。')
  return value
}

export function runningTypeKeys(value: unknown) {
  const parents = new Map<string, string | null>()
  for (const entry of list(value)) {
    const { key, parent } = object(entry)
    if (typeof key !== 'string' || !key || (parent != null && typeof parent !== 'string') || parents.has(key)) {
      throw new Error('Garmin 活动类型目录格式无效。')
    }
    parents.set(key, parent || null)
  }
  if (parents.get('running') !== null) throw new Error('Garmin 活动类型目录缺少跑步类别。')

  const running = new Set(['running'])
  for (const key of parents.keys()) {
    const visited = new Set<string>()
    let parent = parents.get(key)
    while (parent && !visited.has(parent)) {
      if (running.has(parent)) {
        running.add(key)
        break
      }
      visited.add(parent)
      parent = parents.get(parent)
    }
  }
  return running
}

export function normalizeGarminRun(value: unknown, running: ReadonlySet<string>): GarminRun | undefined {
  const entry = object(value)
  const type = object(entry.activityType).typeKey
  if (typeof type !== 'string' || !running.has(type)) return

  const id = entry.activityId
  const activityId = typeof id === 'string' ? id : Number.isSafeInteger(id) ? String(id) : ''
  const start = entry.startTimeGMT
  const validStart = typeof start === 'string' &&
    /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|\+00:00)?$/.test(start) &&
    validTrainingDay(start.slice(0, 10))
  const instant = validStart ? Date.parse(start.replace(' ', 'T').replace(/\+00:00$/, '').replace(/Z$/, '') + 'Z') : NaN
  const distanceM = typeof entry.distance === 'number' ? Math.round(entry.distance) : NaN
  const durationS = typeof entry.duration === 'number' ? Math.round(entry.duration) : NaN
  if (!/^[1-9]\d*$/.test(activityId) || !Number.isFinite(instant) ||
    !Number.isSafeInteger(distanceM) || distanceM <= 0 || !Number.isSafeInteger(durationS) || durationS <= 0) {
    throw new Error('Garmin 跑步记录缺少有效的活动 ID、UTC 开始时间、距离或计时用时。')
  }

  return { activityId, date: shanghaiDay.format(instant), distanceM, durationS }
}

function waitFromHeader(value: string | null) {
  if (!value) return 0
  if (/^\d+$/.test(value)) return Number(value) * 1000
  const date = Date.parse(value)
  return Number.isFinite(date) ? Math.max(0, date - Date.now()) : 0
}

interface GarminClientOptions {
  region?: keyof typeof apiOrigins
  fetchResponse?: typeof fetch
  pause?: (ms: number) => Promise<unknown>
}

export function createGarminClient(apiKey: string, {
  region = 'global', fetchResponse = fetch, pause = delay
}: GarminClientOptions = {}) {
  const origin = apiOrigins[region]
  let token: string | undefined

  async function request(path: string | URL, authorization: string, method = 'GET') {
    for (let attempt = 0; attempt < 3; attempt++) {
      let response: Response | undefined
      try {
        response = await fetchResponse(new URL(path, origin), {
          method,
          headers: { Authorization: authorization, Accept: method === 'POST' ? '*/*' : 'application/json' },
          signal: AbortSignal.timeout(15_000),
          redirect: 'error'
        })
      } catch {
        if (attempt === 2) throw new Error('Garmin 请求超时或网络不可用。')
      }

      if (response && response.status !== 429 && response.status < 500) return response
      const status = response?.status
      const retryAfter = waitFromHeader(response?.headers.get('Retry-After') ?? null)
      await response?.body?.cancel().catch(() => {})
      if (attempt === 2 || retryAfter > 60_000) throw new Error('Garmin 暂时不可用（HTTP ' + status + '），请稍后重试。')
      await pause(Math.max(retryAfter, 500 * 2 ** attempt + Math.random() * 250))
    }
    throw new Error('Garmin 请求重试次数用尽。')
  }

  async function acquireToken() {
    const response = await request(tokenPath, 'ApiKey ' + apiKey, 'POST')
    if (!response.ok) {
      await response.body?.cancel().catch(() => {})
      throw new Error('Garmin Key 换取令牌失败（HTTP ' + response.status + '，' + new URL(origin).hostname + '）。')
    }
    const value = (await response.text()).trim()
    if (!/^[\w-]+\.[\w-]+\.[\w-]+$/.test(value)) throw new Error('Garmin 令牌响应格式无效。')
    return value
  }

  async function get(path: string | URL) {
    token ??= await acquireToken()
    let response = await request(path, 'Bearer ' + token)
    if (response.status === 401) {
      await response.body?.cancel().catch(() => {})
      token = await acquireToken()
      response = await request(path, 'Bearer ' + token)
    }
    if (!response.ok) throw new Error('Garmin 活动查询失败（HTTP ' + response.status + '）。')
    try {
      return await response.json() as unknown
    } catch {
      throw new Error('Garmin 返回了无效的 JSON。')
    }
  }

  return async function fetchRuns(from: string, through: string): Promise<GarminBatch> {
    const running = runningTypeKeys(await get('/activity-service/activity/activityTypes/simple'))
    const runs = new Map<string, GarminRun>()
    const pages = new Set<string>()
    let skipped = 0
    for (let start = 0; start < 100_000;) {
      const url = new URL('/activitylist-service/activities/search/activities', origin)
      // Search calendar dates may use the recording zone. Reapply the Shanghai range locally.
      url.search = new URLSearchParams({
        start: String(start), limit: String(pageSize), activityType: 'running',
        startDate: shiftDay(from, -1), endDate: shiftDay(through, 1)
      }).toString()
      const page = list(await get(url))
      if (!page.length) return { runs: [...runs.values()], skipped }
      const signature = JSON.stringify(page.map(entry => object(entry).activityId).sort())
      if (pages.has(signature)) throw new Error('Garmin 活动分页返回重复页面，已停止发布。')
      pages.add(signature)

      for (const entry of page) {
        const activity = normalizeGarminRun(entry, running)
        if (!activity) skipped++
        else if (activity.date >= from && activity.date <= through) runs.set(activity.activityId, activity)
      }
      start += page.length
    }
    throw new Error('Garmin 活动分页超过同步上限。')
  }
}
