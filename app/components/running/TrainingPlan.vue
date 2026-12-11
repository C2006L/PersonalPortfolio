<script setup lang="ts">
import ActualWorkoutDetails from './ActualWorkoutDetails.vue'
import type { ActualWorkout, RunningTrainingData } from '../../types/running-training'
import { workoutKnowledgePath } from '../../data/running-knowledge/articles'
import { calendarWeek, inWeek, mileageLabel, sumWorkoutDistances, workoutDateLabel } from '../../utils/running-training'

const props = defineProps<{ data: RunningTrainingData; today: string }>()
const menu = [
  { label: '轻松跑', path: workoutKnowledgePath('E') },
  { label: '有氧跑' },
  { label: '节奏跑', path: workoutKnowledgePath('T') },
  { label: '间歇跑', path: workoutKnowledgePath('I') },
  { label: '长距离跑', path: workoutKnowledgePath('L') }
]
const week = computed(() => calendarWeek(props.today))
const actual = computed(() => {
  const records = new Map<string, ActualWorkout>()
  for (const workout of props.data.actualWorkouts) {
    if (workout.verificationStatus === 'VERIFIED' && workout.date <= props.today && inWeek(workout.date, week.value)) {
      records.set(workout.id, workout)
    }
  }
  return [...records.values()].sort((a, b) => a.date.localeCompare(b.date))
})
const mileage = computed(() => sumWorkoutDistances(actual.value))
const upcoming = computed(() => props.data.plannedWorkouts
  .filter(workout => workout.date >= props.today && inWeek(workout.date, week.value))
  .sort((a, b) => a.date.localeCompare(b.date)))
</script>

<template>
  <div class="training-plan">
    <section id="training-overview-title" class="training-panel" aria-labelledby="weekly-training-title">
      <h3 id="weekly-training-title">训练参考菜单</h3>
      <div class="training-modes">
        <div class="training-mode">
          <p class="training-kicker" lang="en">TIME AVAILABLE</p>
          <h4>时间充裕</h4>
          <p>根据实际时间和身体恢复情况自由组合。</p>
          <ul class="menu-options" role="list">
            <li v-for="option in menu" :key="option.label">
              <NuxtLink v-if="option.path" :to="option.path">{{ option.label }}</NuxtLink>
              <template v-else>{{ option.label }}</template>
            </li>
          </ul>
        </div>
        <div class="training-mode">
          <p class="training-kicker" lang="en">BUSY SCHEDULE</p>
          <h4>时间较紧</h4>
          <p>可以参考两次有氧跑和一次长距离跑的基本结构。</p>
        </div>
      </div>
    </section>

    <section class="training-panel this-week" aria-labelledby="this-week-title">
      <p class="training-kicker" lang="en">THIS WEEK</p>
      <h3 id="this-week-title">本周训练</h3>
      <p class="week-dates"><time :datetime="week.startDate">{{ week.startDate }}</time> 至 <time :datetime="week.endDate">{{ week.endDate }}</time></p>

      <template v-if="actual.length">
        <h4 class="records-title">实际记录</h4>
        <dl class="week-totals">
          <div><dt>累计跑量</dt><dd>{{ mileage == null ? '—' : mileageLabel(mileage) }} <small v-if="mileage != null">km</small></dd></div>
          <div><dt>训练次数</dt><dd>{{ actual.length }} <small>次</small></dd></div>
        </dl>
        <ActualWorkoutDetails v-for="workout in actual" :key="workout.id" :workout />
      </template>
      <p v-else class="quiet-note">本周暂无公开训练记录。</p>

      <div v-if="upcoming.length" class="upcoming-workouts">
        <h4>后续想跑</h4>
        <ul role="list">
          <li v-for="workout in upcoming" :key="workout.id">
            <time :datetime="workout.date">{{ workoutDateLabel(workout.date) }}</time> {{ workout.title }}
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
.training-plan { min-width: 0; line-height: 1.6; }
#training-overview-title, #weekly-training-title, #this-week-title { scroll-margin-top: 5.5rem; }
.training-panel { min-width: 0; padding-top: 1rem; border-top: 1px solid var(--running-rule); }
.training-panel:first-child { border-top: 2px solid var(--running-red); }
.training-panel + .training-panel { margin-top: clamp(1.25rem, 3vw, 2.1rem); }
.training-panel h3 { margin-top: .18rem; font-size: clamp(1.12rem, 1.9vw, 1.4rem); line-height: 1.35; }
.training-kicker { color: var(--running-red); font: 700 .83rem/1.25 var(--running-display); letter-spacing: .08em; }
.training-modes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; margin-top: .8rem; }
.training-mode { padding: .8rem 0 0; border-top: 1px solid var(--running-rule); }
.training-mode h4 { margin-top: .22rem; }
.training-mode h4 + p, .quiet-note { margin-top: .26rem; color: var(--running-muted); font-size: .89rem; }
.menu-options { display: flex; flex-wrap: wrap; gap: .2rem .9rem; margin: .55rem 0 0; padding: 0; list-style: none; font-size: .88rem; font-weight: 700; }
.menu-options a { text-decoration: underline; text-decoration-color: var(--running-red); text-underline-offset: .2em; }
.week-dates { margin-block: .32rem .8rem; color: var(--running-muted); font-size: .82rem; }
.records-title { margin-bottom: .4rem; }
.week-totals { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .55rem 1rem; margin: 0 0 .75rem; padding: .65rem .8rem; border-left: 2px solid var(--running-red); background: #ede3d3; }
.week-totals dt { color: var(--running-muted); font-size: .8rem; }
.week-totals dd { margin: .1rem 0 0; color: var(--running-red); font: 700 clamp(1.45rem, 3vw, 2.15rem)/1.12 var(--running-display); }
.week-totals small { font-size: .55em; }
.upcoming-workouts { margin-top: .9rem; padding-top: .65rem; border-top: 1px solid var(--running-rule); }
.upcoming-workouts ul { margin: .3rem 0 0; padding: 0; list-style: none; font-size: .88rem; }
.upcoming-workouts time { margin-inline-end: .45rem; color: var(--running-muted); }
.training-plan a:focus-visible, .training-plan :deep(summary:focus-visible) { outline: 2px solid var(--running-red); outline-offset: 2px; }
@media (max-width: 38rem) {
  .training-modes { grid-template-columns: minmax(0, 1fr); }
}
</style>
