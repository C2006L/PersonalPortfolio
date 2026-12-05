import type { ActualWorkout, PlannedWorkout, TrainingCycle, TrainingPhaseCode, TrainingWeek, WeekDates } from '../types/running-training'

export const trainingPhases = {
  BASE: '基础期',
  BUILD: '提高期',
  PEAK: '强化期',
  TAPER: '减量期',
  RACE: '比赛期'
} satisfies Record<TrainingPhaseCode, string>

const dateFormat = new Intl.DateTimeFormat('zh-CN', { timeZone: 'UTC', month: 'numeric', day: 'numeric', weekday: 'short' })
const mileageFormat = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 2 })
const readDay = (date: string) => new Date(date + 'T00:00:00Z')

function addDays(date: string, days: number) {
  const day = readDay(date)
  day.setUTCDate(day.getUTCDate() + days)
  return day.toISOString().slice(0, 10)
}

export function localTrainingDate() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai', dateStyle: 'short' }).format(new Date())
}

export function calendarWeek(date: string): WeekDates {
  const startDate = addDays(date, -((readDay(date).getUTCDay() + 6) % 7))
  return { startDate, endDate: addDays(startDate, 6) }
}

export function inWeek(date: string, week: WeekDates) {
  return date >= week.startDate && date <= week.endDate
}

export interface TrainingWeekSlot extends WeekDates {
  weekNumber: number
  plan?: TrainingWeek
}

export function cycleWeeks(cycle: TrainingCycle, weeks: TrainingWeek[]): TrainingWeekSlot[] {
  const configured = new Map(weeks.filter(week => week.cycleId === cycle.id).map(week => [week.weekNumber, week]))
  const slots: TrainingWeekSlot[] = []
  for (let weekNumber = 1; weekNumber <= cycle.totalWeeks; weekNumber++) {
    const startDate = addDays(cycle.startDate, (weekNumber - 1) * 7)
    if (startDate > cycle.endDate) break
    const plan = configured.get(weekNumber)
    const seventhDay = addDays(startDate, 6)
    slots.push({
      weekNumber,
      startDate: plan?.startDate ?? startDate,
      endDate: plan?.endDate ?? (seventhDay < cycle.endDate ? seventhDay : cycle.endDate),
      plan
    })
  }
  return slots
}

export const weekLabel = (week: number) => 'WEEK ' + String(week).padStart(2, '0')
export const workoutDateLabel = (date: string) => dateFormat.format(readDay(date))
export const mileageLabel = (distance: number) => mileageFormat.format(distance)

function validDistance(value: number | null | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

function sumDistances(distances: (number | null | undefined)[]) {
  return distances.length && distances.every(validDistance) ? distances.reduce((sum, item) => sum + item, 0) : null
}

export function weeklyTrainingMetrics(
  workouts: PlannedWorkout[],
  actual: ActualWorkout[],
  mileageTarget?: number | null
) {
  const planned = workouts.filter(workout => workout.type !== 'REST' && workout.status !== 'REST')
  const verified = new Map(actual.filter(record => record.verificationStatus === 'VERIFIED').map(record => [record.id, record]))
  const linked = new Set(planned.flatMap(workout =>
    workout.status !== 'MISSED' && workout.actualWorkoutId && verified.has(workout.actualWorkoutId) ? [workout.actualWorkoutId] : []
  ))
  return {
    plannedMileage: validDistance(mileageTarget) ? mileageTarget : sumDistances(planned.map(workout => workout.plannedDistance)),
    actualMileage: sumDistances([...verified.values()].map(workout => workout.distance)),
    plannedSessions: workouts.length ? planned.length : null,
    actualSessions: verified.size || null,
    completionRate: verified.size && planned.length ? Math.round(linked.size / planned.length * 100) : null
  }
}
