export const historyWorkoutTypes = ['E', 'M', 'T', 'I', 'R', 'L', 'OTHER'] as const
export type HistoryWorkoutType = typeof historyWorkoutTypes[number]

export interface HistoryTotals {
  distanceM: number
  sessions: number | null
}

export interface PublicHistoryMonth extends HistoryTotals {
  month: number
  basis: 'summary' | 'activities'
}

export interface PublicHistoryWorkout {
  date: string
  type: HistoryWorkoutType
  distanceM: number
  durationS: number
}

export interface PublicHistoryYear extends HistoryTotals {
  year: number
  basis: 'summary' | 'months'
  months: PublicHistoryMonth[]
  activeDates: string[]
  featured: PublicHistoryWorkout[]
}

export interface PublicRunningHistory {
  version: 1
  years: PublicHistoryYear[]
  source?: { label: string; firstDate: string; lastDate: string }
}

export type RunningStageId = 'start' | 'first-halves' | 'specialization' | 'interruption' | 'return'

export interface RunningStage {
  id: RunningStageId
  number: string
  period: string
  title: string
  dateRange: [from: string, through: string]
  intro: string
  training: string[]
  closing: string
  coverageNote?: string
}
