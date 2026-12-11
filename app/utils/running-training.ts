import type { ActualWorkout, WeekDates } from '../types/running-training'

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

export const workoutDateLabel = (date: string) => dateFormat.format(readDay(date))
export const mileageLabel = (distance: number) => mileageFormat.format(distance)

export function sumWorkoutDistances(workouts: ActualWorkout[]) {
  let total = 0
  for (const { distance } of workouts) {
    if (typeof distance !== 'number' || !Number.isFinite(distance) || distance < 0) return null
    total += distance
  }
  return total
}
