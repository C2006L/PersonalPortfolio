import type { PublicGarminSnapshot, PublicRunningHistory } from '../types/running-history'
import { garminSnapshotPath, garminWorkouts, parseGarminSnapshot } from '../utils/garmin-running'
import { mergeGarminHistory } from '../utils/running-history'

export function useRunningHistory() {
  const baseline = useFetch<PublicRunningHistory>('/running/history.json', {
    key: 'running-history-public-v1',
    dedupe: 'defer'
  })
  const garmin = useFetch<unknown>(garminSnapshotPath, {
    key: 'running-garmin-public-v1',
    server: false,
    cache: 'no-cache',
    dedupe: 'defer'
  })
  const latest = useState<PublicGarminSnapshot | undefined>('running-garmin-valid-v1')
  const { data, status } = baseline
  const available = computed(() => data.value?.version === 1 && Array.isArray(data.value.years))
  const cutoff = computed(() => available.value ? data.value?.source?.lastDate : undefined)
  watch([cutoff, garmin.data], ([after, snapshot]) => {
    const accepted = after && parseGarminSnapshot(snapshot, after)
    if (accepted) latest.value = accepted
  }, { immediate: true })

  const workouts = computed(() => {
    const after = cutoff.value
    const snapshot = latest.value
    return garminWorkouts(after ?? '', snapshot?.after === after ? snapshot : undefined)
  })
  const history = computed(() => available.value && data.value
    ? mergeGarminHistory(data.value, workouts.value)
    : undefined)

  return {
    ready: baseline,
    data,
    status,
    available,
    history,
    workouts,
    refresh: () => Promise.all([baseline.refresh(), garmin.refresh()])
  }
}
