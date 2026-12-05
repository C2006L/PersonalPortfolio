<script setup lang="ts">
import TrainingOverview from './TrainingOverview.vue'
import WeeklyTrainingPlan from './WeeklyTrainingPlan.vue'
import TrainingComparison from './TrainingComparison.vue'
import TrainingReview from './TrainingReview.vue'
import type { RunningTrainingData } from '../../types/running-training'
import { calendarWeek, cycleWeeks, inWeek, weeklyTrainingMetrics } from '../../utils/running-training'

const props = defineProps<{ data: RunningTrainingData; today: string }>()
const selectedNumber = ref<number | null>(null)

const cycle = computed(() => props.data.cycles.find(item => item.status === 'ACTIVE' && inWeek(props.today, item)) ?? null)
const weeks = computed(() => cycle.value ? cycleWeeks(cycle.value, props.data.weeks) : [])
const currentWeek = computed(() => weeks.value.find(week => inWeek(props.today, week))?.weekNumber ?? null)
const selected = computed(() => weeks.value.find(week => week.weekNumber === (selectedNumber.value ?? currentWeek.value)) ?? weeks.value[0] ?? null)
const workouts = computed(() => {
  const planId = selected.value?.plan?.id
  return props.data.plannedWorkouts.filter(workout => workout.weekId === planId).sort((a, b) => a.date.localeCompare(b.date))
})
const actual = computed(() => {
  const range = selected.value ?? calendarWeek(props.today)
  return props.data.actualWorkouts.filter(record => inWeek(record.date, range)).sort((a, b) => a.date.localeCompare(b.date))
})
const standalone = computed(() => {
  const visibleLinks = new Set(workouts.value.map(workout => workout.actualWorkoutId))
  const allLinks = new Set(props.data.plannedWorkouts.map(workout => workout.actualWorkoutId))
  return actual.value.filter(workout => !visibleLinks.has(workout.id)).map(workout => ({
    workout,
    linkedElsewhere: allLinks.has(workout.id)
  }))
})
const metrics = computed(() => weeklyTrainingMetrics(workouts.value, actual.value, selected.value?.plan?.plannedMileage))
</script>

<template>
  <div class="training-plan">
    <TrainingOverview :cycle="cycle" :current-week="currentWeek" />
    <WeeklyTrainingPlan
      :weeks="weeks"
      :selected="selected"
      :workouts="workouts"
      :actual="data.actualWorkouts"
      @select="selectedNumber = $event"
    />
    <TrainingComparison
      :metrics="metrics"
      :has-plan="workouts.length > 0 || metrics.plannedMileage != null"
      :has-actual="actual.length > 0"
      :standalone="standalone"
    />
    <TrainingReview :key="selected?.weekNumber" :review="selected?.plan?.review" />
  </div>
</template>

<style scoped>
.training-plan { min-width: 0; line-height: 1.6; }
.training-plan :deep(.training-panel) { min-width: 0; padding-block: 1.2rem; border-top: 1px solid var(--running-rule); }
.training-plan :deep(.training-panel:first-child) { padding-top: .75rem; border-top: 2px solid var(--running-red); }
.training-plan :deep(.training-panel:last-child) { padding-bottom: 0; }
.training-plan :deep(.training-panel h3) { margin-top: .2rem; font-size: clamp(1.08rem, 1.9vw, 1.36rem); line-height: 1.35; }
.training-plan :deep(.training-kicker) {
  color: var(--running-muted);
  font: 700 .78rem/1.25 var(--running-display);
  letter-spacing: .08em;
}
.training-plan :deep(.training-kicker span) { margin-inline-end: .35rem; color: var(--running-red); letter-spacing: 0; }
.training-plan :deep(.training-empty) { margin-top: .55rem; color: var(--running-muted); font-size: .92rem; }
.training-plan :deep(:is(button, summary):focus-visible) { outline: 2px solid var(--running-red); }
</style>
