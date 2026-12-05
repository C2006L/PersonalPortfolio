<script setup lang="ts">
import ActualWorkoutDetails from './ActualWorkoutDetails.vue'
import { articlePath, workoutKnowledge, workoutKnowledgePath } from '../../data/running-knowledge/articles'
import type { ActualWorkout, PlannedWorkout, WorkoutStatus, WorkoutType } from '../../types/running-training'
import type { TrainingWeekSlot } from '../../utils/running-training'
import { mileageLabel, weekLabel, workoutDateLabel } from '../../utils/running-training'

const props = defineProps<{
  weeks: TrainingWeekSlot[]
  selected: TrainingWeekSlot | null
  workouts: PlannedWorkout[]
  actual: ActualWorkout[]
}>()
const emit = defineEmits<{ select: [weekNumber: number] }>()
const expandedWorkout = ref<string | null>(null)
const weekPicker = ref<HTMLElement | null>(null)

const typeNames = {
  E: '轻松跑',
  M: '马拉松配速跑',
  T: '阈值跑',
  I: '间歇跑',
  R: '重复跑',
  L: '长距离训练',
  REST: '休息'
} satisfies Record<WorkoutType, string>

const statusNames = {
  PLANNED: '计划中',
  COMPLETED: '已完成',
  MODIFIED: '调整执行',
  REST: '休息',
  MISSED: '未完成'
} satisfies Record<WorkoutStatus, string>

const rows = computed(() => {
  const actual = new Map(props.actual.map(record => [record.id, record]))
  return props.workouts.map(workout => ({
    workout,
    linked: actual.get(workout.actualWorkoutId ?? ''),
    knowledgePath: workoutKnowledgePath(workout.type)
  }))
})

function revealSelectedWeek() {
  const picker = weekPicker.value
  const button = picker?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')
  if (!picker || !button) return
  const start = button.offsetLeft
  const end = start + button.offsetWidth
  if (start < picker.scrollLeft || end > picker.scrollLeft + picker.clientWidth) {
    picker.scrollLeft = start - (picker.clientWidth - button.offsetWidth) / 2
  }
}

onMounted(revealSelectedWeek)
watch(() => props.selected?.weekNumber, revealSelectedWeek, { flush: 'post' })

function selectWeek(weekNumber: number) {
  if (props.selected?.weekNumber === weekNumber) return
  expandedWorkout.value = null
  emit('select', weekNumber)
}

function detailRows(workout: PlannedWorkout) {
  return [
    { label: '训练目的', value: workout.purpose },
    { label: '热身', value: workout.warmup },
    { label: '主训练', value: workout.mainSet },
    { label: '恢复', value: workout.recovery },
    { label: '放松', value: workout.cooldown },
    { label: '目标配速或强度', value: workout.targetPace },
    { label: '预计距离', value: workout.plannedDistance == null ? undefined : mileageLabel(workout.plannedDistance) + ' km' },
    { label: '注意事项', value: workout.precautions }
  ].filter(item => item.value)
}
</script>

<template>
  <section class="training-panel" aria-labelledby="weekly-training-title">
    <p class="training-kicker" lang="en"><span>04.2</span> WEEKLY TRAINING PLAN</p>
    <h3 id="weekly-training-title">每周训练计划</h3>
    <nav class="workout-knowledge" aria-label="训练类型知识">
      <span>训练类型知识</span>
      <NuxtLink v-for="(slug, type) in workoutKnowledge" :key="type" :to="articlePath(slug)" :aria-label="type + ' · ' + typeNames[type]"><b lang="en">{{ type }}</b> {{ typeNames[type] }} ↗</NuxtLink>
    </nav>

    <div v-if="weeks.length" ref="weekPicker" class="week-picker" role="group" aria-label="训练周次">
      <button
        v-for="week in weeks"
        :key="week.weekNumber"
        type="button"
        lang="en"
        :aria-pressed="selected?.weekNumber === week.weekNumber"
        aria-controls="training-week-content"
        @click="selectWeek(week.weekNumber)"
      >{{ weekLabel(week.weekNumber) }}</button>
    </div>

    <div id="training-week-content">
      <p v-if="selected" class="week-dates">
        <time :datetime="selected.startDate">{{ selected.startDate }}</time> 至
        <time :datetime="selected.endDate">{{ selected.endDate }}</time>
      </p>
      <p v-if="!rows.length" class="training-empty">本周训练安排尚未发布</p>

      <template v-else>
        <table class="plan-table" role="table" aria-label="本周原始训练计划">
          <thead>
            <tr><th scope="col">日期</th><th scope="col">类型</th><th scope="col">训练内容</th><th scope="col">计划距离</th><th scope="col">目标配速</th><th scope="col">状态</th></tr>
          </thead>
          <tbody v-for="{ workout, linked, knowledgePath } in rows" :key="workout.id" role="rowgroup">
            <tr class="workout-row" role="row">
              <th class="workout-date" scope="row" role="rowheader"><time :datetime="workout.date">{{ workoutDateLabel(workout.date) }}</time></th>
              <td class="workout-type" role="cell" :aria-label="typeNames[workout.type]">
                <NuxtLink v-if="knowledgePath" :to="knowledgePath" :aria-label="typeNames[workout.type] + '训练知识'" lang="en">{{ workout.type }} ↗</NuxtLink>
                <span v-else lang="en">{{ workout.type }}</span>
              </td>
              <td class="workout-title" role="cell">
                <button
                  type="button"
                  :aria-expanded="expandedWorkout === workout.id"
                  :aria-controls="'planned-workout-' + workout.id"
                  @click="expandedWorkout = expandedWorkout === workout.id ? null : workout.id"
                >{{ workout.title }} <span aria-hidden="true">{{ expandedWorkout === workout.id ? '−' : '+' }}</span></button>
              </td>
              <td class="workout-mileage" role="cell"><span class="mobile-label">计划距离</span>{{ workout.plannedDistance == null ? '—' : mileageLabel(workout.plannedDistance) + ' km' }}</td>
              <td class="workout-pace" role="cell"><span class="mobile-label">目标配速</span>{{ workout.targetPace || '—' }}</td>
              <td class="workout-status" role="cell"><span class="mobile-label">状态</span>{{ statusNames[workout.status] }}</td>
            </tr>
            <tr v-show="expandedWorkout === workout.id" :id="'planned-workout-' + workout.id" class="workout-detail" role="row">
              <td colspan="6" role="cell">
                <dl v-if="detailRows(workout).length" class="workout-fields">
                  <div v-for="field in detailRows(workout)" :key="field.label"><dt>{{ field.label }}</dt><dd>{{ field.value }}</dd></div>
                </dl>
                <p v-else-if="!workout.adjustment && !linked">暂无详细安排。</p>
                <div v-if="workout.adjustment" class="workout-adjustment">
                  <strong>训练调整</strong>
                  <p>{{ workout.adjustment.summary }}</p>
                  <p v-if="workout.adjustment.date || workout.adjustment.distance != null || workout.adjustment.targetPace">
                    <time v-if="workout.adjustment.date" :datetime="workout.adjustment.date">{{ workout.adjustment.date }}</time>
                    <span v-if="workout.adjustment.distance != null">{{ mileageLabel(workout.adjustment.distance) }} km</span>
                    <span v-if="workout.adjustment.targetPace">{{ workout.adjustment.targetPace }}</span>
                  </p>
                </div>
                <ActualWorkoutDetails v-if="linked" :workout="linked" label="查看关联的实际训练" />
              </td>
            </tr>
          </tbody>
        </table>
        <p v-if="rows.some(row => row.workout.type === 'L')" class="type-caption">L 表示长距离训练安排。配速或强度以该课次的目标为准。</p>
      </template>
    </div>
  </section>
</template>

<style scoped>
#weekly-training-title { scroll-margin-top: 5.5rem; }
.workout-knowledge { display: flex; flex-wrap: wrap; align-items: baseline; gap: .15rem .85rem; margin-block: .45rem .7rem; font-size: .82rem; }
.workout-knowledge > span { color: var(--running-muted); }
.workout-knowledge a, .workout-type a { color: var(--running-red); text-decoration: underline; text-underline-offset: .2em; }
.workout-knowledge a { padding-block: .35rem; }
.workout-knowledge b { font-family: var(--running-display); }
.week-picker { position: relative; display: flex; max-width: 100%; gap: .35rem; overflow-x: auto; margin-top: .75rem; padding-block: .15rem .45rem; }
.week-picker button {
  flex: 0 0 auto;
  min-height: 2.75rem;
  padding: .35rem .65rem;
  border: 1px solid var(--running-rule);
  background: var(--running-paper);
  color: var(--running-ink);
  font: 700 .95rem/1.2 var(--running-display);
  cursor: pointer;
}
.week-picker button[aria-pressed="true"] { border-color: var(--running-red); background: var(--running-red); color: #fff; }
.week-picker button:focus-visible { outline: 2px solid var(--running-red); outline-offset: -3px; }
.week-picker button[aria-pressed="true"]:focus-visible { outline-color: #fff; }
.week-dates, .type-caption { margin-block: .45rem; color: var(--running-muted); font-size: .82rem; }
.plan-table { width: 100%; margin-top: .65rem; border-collapse: collapse; font-size: .87rem; text-align: start; }
.plan-table th, .plan-table td { padding: .55rem .36rem; text-align: start; overflow-wrap: anywhere; }
.plan-table thead { border-block: 1px solid var(--running-ink); }
.plan-table thead th { color: var(--running-muted); font-size: .81rem; }
.workout-row { border-bottom: 1px solid var(--running-rule); }
.workout-date { white-space: nowrap; }
.workout-type { color: var(--running-red); font: 700 1.03rem/1.1 var(--running-display); }
.workout-title button { padding: .2rem 0; border: 0; background: none; color: inherit; font: inherit; font-weight: 700; text-align: start; cursor: pointer; }
.workout-title button span { color: var(--running-red); padding-inline-start: .2rem; }
.workout-detail td { padding: .65rem .7rem; background: #efe6d7; }
.workout-fields { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(10rem, 100%), 1fr)); gap: .55rem .85rem; margin: 0 0 .55rem; }
.workout-fields dt, .workout-adjustment strong { color: var(--running-red); font-weight: 700; }
.workout-fields dd { margin: 0; white-space: pre-line; }
.workout-adjustment { margin-bottom: .55rem; padding-top: .3rem; border-top: 1px solid var(--running-rule); }
.workout-adjustment p { white-space: pre-line; }
.workout-adjustment span { margin-inline-end: .75rem; }
.mobile-label { display: none; }
@media (max-width: 49rem) {
  .plan-table, .plan-table tbody, .workout-detail, .workout-detail td { display: block; }
  .plan-table thead { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); overflow: hidden; }
  .workout-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: .28rem .55rem; align-items: baseline; padding-block: .65rem; }
  .workout-row th, .workout-row td { display: block; padding: 0; }
  .workout-date { grid-column: 1; }
  .workout-type { grid-column: 2; justify-self: end; }
  .workout-title { grid-column: 1 / -1; }
  .workout-title button { min-height: 2.75rem; }
  .workout-status { grid-column: 1 / -1; }
  .mobile-label { display: block; color: var(--running-muted); font-size: .76rem; }
}
</style>
