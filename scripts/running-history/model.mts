import { historyWorkoutTypes } from '../../app/types/running-history.ts'
import type { HistoryWorkoutType, PublicHistoryMonth, PublicHistoryWorkout, PublicHistoryYear, PublicRunningHistory } from '../../app/types/running-history.ts'

export const historySources = ['manual', 'csv', 'garmin', 'huawei', 'fit', 'tcx', 'gpx'] as const
type HistorySource = typeof historySources[number]
export type Visibility = 'private' | 'stats' | 'featured'

export interface Activity {
  date: string
  type: HistoryWorkoutType
  distanceM: number
  durationS: number
  source: HistorySource
  externalId: string
  averageHeartRate: number | null
  location: string
  notes: string
}

export interface Summary {
  period: string
  distanceM: number
  sessions: number | null
  notes: string
}

export function validDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < '1900-01-01') return false
  const value = new Date(date + 'T00:00:00Z')
  return Number.isFinite(value.getTime()) && value.toISOString().slice(0, 10) === date
}

function numberField(value: string, field: string, max: number, min = 0) {
  const result = Number(value)
  if (!/^\d+$/.test(value) || !Number.isSafeInteger(result) || result < min || result > max) {
    throw new Error(`${field} 必须是 ${min}–${max} 的整数。`)
  }
  return result
}

export function makeActivity(input: Record<string, string | undefined>, fallbackSource: HistorySource): Activity {
  const date = input.date ?? ''
  if (!validDate(date)) throw new Error('date 必须是真实日历日期（YYYY-MM-DD）。')
  const type = (input.type || 'OTHER').toUpperCase()
  if (!historyWorkoutTypes.some(value => value === type)) throw new Error('未知训练类型。')
  const source = (input.source || fallbackSource).toLowerCase()
  if (!historySources.some(value => value === source)) throw new Error('未知数据来源。')
  return {
    date,
    type: type as HistoryWorkoutType,
    distanceM: numberField(input.distance_m ?? '', 'distance_m', 1_000_000, 1),
    durationS: numberField(input.duration_s ?? '', 'duration_s', 604_800, 1),
    source: source as HistorySource,
    externalId: input.external_id?.trim() ?? '',
    averageHeartRate: input.avg_heart_rate ? numberField(input.avg_heart_rate, 'avg_heart_rate', 300, 1) : null,
    location: input.location ?? '',
    notes: input.notes ?? ''
  }
}

export function makeSummary(input: Record<string, string | undefined>): Summary {
  const period = input.period ?? ''
  if (!/^\d{4}(?:-\d{2})?$/.test(period) || !validDate(period.length === 4 ? period + '-01-01' : period + '-01')) {
    throw new Error('period 必须为 YYYY 或 YYYY-MM。')
  }
  return {
    period,
    distanceM: numberField(input.distance_m ?? '', 'distance_m', 100_000_000),
    sessions: input.sessions ? numberField(input.sessions, 'sessions', 50_000) : null,
    notes: input.notes ?? ''
  }
}

type PublishedActivity = PublicHistoryWorkout & { visibility: 'stats' | 'featured' }
type PublishedSummary = Omit<Summary, 'notes'>
interface WorkingYear {
  summary?: PublishedSummary
  months: Map<number, PublicHistoryMonth>
  activeDates: Set<string>
  featured: PublicHistoryWorkout[]
}

export function buildPublicHistory(summaries: PublishedSummary[], activities: PublishedActivity[]): PublicRunningHistory {
  const byYear = new Map<number, WorkingYear>()
  function yearFor(year: number) {
    const group: WorkingYear = byYear.get(year) ?? { months: new Map(), activeDates: new Set(), featured: [] }
    byYear.set(year, group)
    return group
  }

  for (const entry of activities) {
    const { date, distanceM, durationS, type, visibility } = entry
    const year = yearFor(Number(date.slice(0, 4)))
    const month = Number(date.slice(5, 7))
    const bucket = year.months.get(month) ?? { month, distanceM: 0, sessions: 0, basis: 'activities' }
    bucket.distanceM += distanceM
    bucket.sessions = (bucket.sessions ?? 0) + 1
    year.months.set(month, bucket)
    year.activeDates.add(date)
    if (visibility === 'featured') year.featured.push({ date, type, distanceM, durationS })
  }
  for (const { period, distanceM, sessions } of summaries) {
    const year = yearFor(Number(period.slice(0, 4)))
    if (period.length === 4) {
      year.summary = { period, distanceM, sessions }
    } else {
      const month = Number(period.slice(5, 7))
      year.months.set(month, { month, distanceM, sessions, basis: 'summary' })
    }
  }

  const years = Array.from(byYear, ([year, group]): PublicHistoryYear => {
    const months = [...group.months.values()].sort((a, b) => a.month - b.month)
    const sumDistances = months.reduce((total, month) => total + month.distanceM, 0)
    const sessions = months.every(month => month.sessions !== null)
      ? months.reduce((total, month) => total + (month.sessions ?? 0), 0)
      : null
    return {
      year,
      basis: group.summary ? 'summary' : 'months',
      distanceM: group.summary?.distanceM ?? sumDistances,
      sessions: group.summary ? group.summary.sessions : sessions,
      months,
      activeDates: [...group.activeDates].sort(),
      featured: group.featured.sort((a, b) => b.date.localeCompare(a.date))
    }
  }).sort((a, b) => b.year - a.year)
  return { version: 1, years }
}
