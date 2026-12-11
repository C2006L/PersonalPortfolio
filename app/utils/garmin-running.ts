import { runningTrainingData } from '../data/running-training.ts'
import type { PublicGarminRun, PublicGarminSnapshot } from '../types/running-history'
import type { ActualWorkout } from '../types/running-training'

export const garminSnapshotPath = '/running/garmin-activities.json'

export function validTrainingDay(date: unknown): date is string {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false
  const parsed = new Date(date + 'T00:00:00Z')
  return Number.isFinite(+parsed) && parsed.toISOString().slice(0, 10) === date
}

export function legacyGarminRuns(after: string) {
  return runningTrainingData.actualWorkouts.filter(run => run.date > after && run.source === 'GARMIN' && run.verificationStatus === 'VERIFIED')
}

function isGarminRun(value: unknown, after: string): value is PublicGarminRun {
  if (!value || typeof value !== 'object') return false
  const { id, date, distanceM, durationS } = value as Partial<PublicGarminRun>
  return typeof id === 'string' && /^garmin-[a-z0-9-]+$/.test(id) &&
    validTrainingDay(date) && date > after &&
    typeof distanceM === 'number' && Number.isSafeInteger(distanceM) && distanceM > 0 &&
    typeof durationS === 'number' && Number.isSafeInteger(durationS) && durationS > 0
}

export function parseGarminSnapshot(value: unknown, after: string): PublicGarminSnapshot | undefined {
  if (!value || typeof value !== 'object') return
  const { version, after: cutoff, activities } = value as Partial<PublicGarminSnapshot>
  if (version !== 1 || cutoff !== after || !Array.isArray(activities)) return
  if (!activities.every(run => isGarminRun(run, after))) return

  const ids = new Set(activities.map(run => run.id))
  // A populated snapshot replaces all legacy runs. The empty seed uses the legacy list.
  if (ids.size !== activities.length || (ids.size && !legacyGarminRuns(after).every(run => ids.has(run.id)))) return

  return {
    version,
    after,
    activities: activities.map(({ id, date, distanceM, durationS }) => ({ id, date, distanceM, durationS }))
  }
}

export function garminWorkouts(after: string, snapshot?: PublicGarminSnapshot): ActualWorkout[] {
  const legacy = legacyGarminRuns(after)
  if (!snapshot?.activities.length) return legacy

  const existing = new Map(legacy.map(run => [run.id, run]))
  return snapshot.activities.map(({ id, date, distanceM, durationS }) => {
    const original = existing.get(id)
    const secondsPerKm = Math.round(durationS * 1000 / distanceM)
    return {
      ...original,
      id,
      date,
      title: original?.title ?? '跑步',
      distance: distanceM / 1000,
      duration: durationS,
      averagePace: Math.floor(secondsPerKm / 60) + ':' + String(secondsPerKm % 60).padStart(2, '0') + '/km',
      source: 'GARMIN',
      verificationStatus: 'VERIFIED'
    }
  })
}
