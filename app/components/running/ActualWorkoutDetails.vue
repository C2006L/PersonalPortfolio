<script setup lang="ts">
import type { ActualWorkout } from '../../types/running-training'
import { mileageLabel, workoutDateLabel } from '../../utils/running-training'

const props = defineProps<{ workout: ActualWorkout }>()

const sourceLabels = {
  GARMIN: 'Garmin Connect',
  HUAWEI: '华为运动健康',
  MANUAL: '人工录入',
  SUMMARY: '历史汇总',
  UNVERIFIED: '来源待核实'
}

function durationLabel(seconds: number) {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor(seconds / 60) % 60
  const precision = Number.isInteger(seconds) ? 0 : 1
  const remainder = (seconds % 60).toFixed(precision).padStart(precision ? 4 : 2, '0')
  return hours ? `${hours}:${String(minutes).padStart(2, '0')}:${remainder}` : `${minutes}:${remainder}`
}

const facts = computed(() => {
  const { duration, averageHeartRate, source } = props.workout
  return [
    { label: '用时', value: duration == null ? undefined : durationLabel(duration) },
    { label: '平均心率', value: averageHeartRate == null ? undefined : averageHeartRate + ' bpm' },
    { label: '来源', value: sourceLabels[source] }
  ].filter(fact => fact.value != null && fact.value !== '')
})
</script>

<template>
  <details class="actual-workout">
    <summary>
      <time :datetime="workout.date">{{ workoutDateLabel(workout.date) }}</time> {{ workout.title }}
      <span v-if="workout.distance != null">{{ mileageLabel(workout.distance) }} km</span>
      <span v-if="workout.averagePace">{{ workout.averagePace }}</span>
    </summary>
    <dl class="actual-facts">
      <div v-for="fact in facts" :key="fact.label"><dt>{{ fact.label }}</dt><dd>{{ fact.value }}</dd></div>
    </dl>
    <p v-if="workout.notes" class="actual-notes">{{ workout.notes }}</p>
    <ol v-if="workout.segments?.length" class="segments" aria-label="训练分段">
      <li v-for="(segment, index) in workout.segments" :key="index">
        <b>分段 {{ index + 1 }}</b>
        <span v-if="segment.distance != null">{{ mileageLabel(segment.distance) }} km</span>
        <span v-if="segment.duration != null">{{ durationLabel(segment.duration) }}</span>
        <span v-if="segment.pace">{{ segment.pace }}</span>
        <span v-if="segment.recovery">恢复 {{ segment.recovery }}</span>
      </li>
    </ol>
  </details>
</template>

<style scoped>
.actual-workout { border-top: 1px solid var(--running-rule); padding-block: .48rem; font-size: .88rem; }
.actual-workout summary { min-height: 2.4rem; padding-block: .32rem; cursor: pointer; font-weight: 700; }
.actual-workout summary::marker { color: var(--running-red); }
.actual-workout summary time { margin-inline-end: .45rem; color: var(--running-muted); font-weight: 500; }
.actual-workout summary span { margin-inline-start: .55rem; color: var(--running-muted); font-weight: 400; }
.actual-facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(7.5rem, 100%), 1fr)); gap: .5rem .85rem; margin: .45rem 0; }
.actual-facts dt { font-weight: 700; }
.actual-facts dd { margin: 0; overflow-wrap: anywhere; }
.segments { margin: .7rem 0; padding: 0; list-style: none; }
.segments li { display: flex; flex-wrap: wrap; gap: .15rem .75rem; padding-top: .28rem; border-top: 1px solid var(--running-rule); }
.actual-notes { white-space: pre-line; }
</style>
