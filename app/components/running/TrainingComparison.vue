<script setup lang="ts">
import ActualWorkoutDetails from './ActualWorkoutDetails.vue'
import type { ActualWorkout } from '../../types/running-training'
import { mileageLabel, weeklyTrainingMetrics } from '../../utils/running-training'

const props = defineProps<{
  metrics: ReturnType<typeof weeklyTrainingMetrics>
  hasPlan: boolean
  hasActual: boolean
  standalone: { workout: ActualWorkout; linkedElsewhere: boolean }[]
}>()

const comparisons = computed(() => [
  { title: '跑量', unit: 'km', planned: props.metrics.plannedMileage, actual: props.metrics.actualMileage },
  { title: '训练次数', unit: '次', planned: props.metrics.plannedSessions, actual: props.metrics.actualSessions }
])

function percentage(value: number, other: number | null) {
  const max = Math.max(value, other ?? 0)
  return (max > 0 ? value / max * 100 : 0) + '%'
}
</script>

<template>
  <section class="training-panel" aria-labelledby="training-comparison-title">
    <p class="training-kicker" lang="en"><span>04.3</span> PLAN VS ACTUAL</p>
    <h3 id="training-comparison-title">计划与实际</h3>

    <p v-if="!hasActual" class="training-empty">{{ hasPlan ? '等待实际训练记录' : '暂无训练记录' }}</p>
    <div v-if="hasPlan || hasActual" class="comparison-body">
      <dl class="comparisons">
        <div v-for="group in comparisons" :key="group.title" class="comparison-group">
          <dt>{{ group.title }}</dt>
          <dd>
            <div v-for="side in ['planned', 'actual'] as const" :key="side" class="comparison-row" :class="side">
              <span>{{ side === 'planned' ? '计划' : '实际' }}</span>
              <div v-if="group[side] != null" class="comparison-track" aria-hidden="true">
                <span :style="{ width: percentage(group[side], group[side === 'planned' ? 'actual' : 'planned']) }"></span>
              </div>
              <b>{{ group[side] == null ? '—' : mileageLabel(group[side]) + ' ' + group.unit }}</b>
            </div>
          </dd>
        </div>
      </dl>
      <p class="completion"><strong>{{ metrics.completionRate == null ? '—' : metrics.completionRate + '%' }}</strong> 计划完成率</p>
      <p class="comparison-note">实际统计使用周内已核实记录。完成率仅计入对应计划的实际训练，休息安排不计入计划次数。</p>
      <div v-if="standalone.length" class="standalone">
        <ActualWorkoutDetails
          v-for="{ workout, linkedElsewhere } in standalone"
          :key="workout.id"
          :workout="workout"
          :label="linkedElsewhere ? '关联其他周计划' : '自主训练'"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.comparison-body { margin-top: .9rem; }
.comparisons { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; margin: 0; }
.comparison-group { padding-top: .5rem; border-top: 1px solid var(--running-ink); }
.comparison-group dt { margin-bottom: .3rem; font-weight: 700; }
.comparison-group dd { margin: 0; }
.comparison-row { display: grid; grid-template-columns: 2em minmax(0, 1fr) auto; align-items: center; gap: .5rem; min-height: 1.65rem; font-size: .85rem; }
.comparison-row b { grid-column: 3; font: 700 1rem/1.4 var(--running-display); }
.comparison-track { height: .3rem; background: #e7dbc9; }
.comparison-track span { display: block; height: 100%; background: var(--running-ink); }
.actual b { color: var(--running-red); }
.actual .comparison-track span { background: var(--running-red); }
.completion { margin-top: .7rem; font-weight: 700; }
.completion strong { padding-inline-end: .4rem; color: var(--running-red); font: 700 clamp(1.6rem, 3vw, 2.3rem)/1 var(--running-display); }
.comparison-note { margin-top: .35rem; color: var(--running-muted); font-size: .82rem; }
.standalone { margin-top: .75rem; }
@media (max-width: 40rem) {
  .comparisons { grid-template-columns: minmax(0, 1fr); gap: .7rem; }
}
</style>
