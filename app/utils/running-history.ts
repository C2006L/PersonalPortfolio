import type { HistoryTotals, PublicHistoryMonth, PublicHistoryYear, PublicRunningHistory } from '../types/running-history'
import type { ActualWorkout } from '../types/running-training'

export function mergeGarminHistory(history: PublicRunningHistory, workouts: ActualWorkout[]) {
  const cutoff = history.source?.lastDate
  if (!cutoff) return { years: history.years, garminRuns: [] }

  const confirmed = new Map<string, ActualWorkout & { distance: number }>()
  for (const workout of workouts) {
    const { distance } = workout
    if (workout.source === 'GARMIN' && workout.verificationStatus === 'VERIFIED' && workout.date > cutoff
      && typeof distance === 'number' && Number.isFinite(distance) && distance > 0) {
      confirmed.set(workout.id, { ...workout, distance })
    }
  }
  const garminRuns = [...confirmed.values()].sort((a, b) => a.date.localeCompare(b.date))
  const years = new Map(history.years.map(year => [year.year, year]))
  for (const { date, distance } of garminRuns) {
    const yearNumber = Number(date.slice(0, 4))
    const month = Number(date.slice(5, 7))
    const meters = Math.round(distance * 1000)
    const year: PublicHistoryYear = years.get(yearNumber) ?? {
      year: yearNumber, basis: 'months', distanceM: 0, sessions: 0, months: [], dailyRuns: [], activeDates: [], featured: []
    }
    const monthly: PublicHistoryMonth = year.months.find(entry => entry.month === month)
      ?? { month, distanceM: 0, sessions: 0, basis: 'activities' }
    const dailyRuns = year.dailyRuns ?? []
    const day = dailyRuns.find(entry => entry.date === date) ?? { date, distanceM: 0, sessions: 0 }
    years.set(yearNumber, {
      ...addRun(year, meters),
      months: [...year.months.filter(entry => entry.month !== month), addRun(monthly, meters)].sort((a, b) => a.month - b.month),
      dailyRuns: [...dailyRuns.filter(entry => entry.date !== date), {
        date, distanceM: day.distanceM + meters, sessions: day.sessions + 1
      }].sort((a, b) => a.date.localeCompare(b.date))
    })
  }

  return { years: [...years.values()].sort((a, b) => b.year - a.year), garminRuns }
}

function addRun<T extends HistoryTotals>(totals: T, meters: number): T {
  return {
    ...totals,
    distanceM: totals.distanceM + meters,
    sessions: totals.sessions === null ? null : totals.sessions + 1
  }
}
