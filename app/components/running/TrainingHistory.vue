<script setup lang="ts">
import TrainingHistoryCalendar from './TrainingHistoryCalendar.vue'
import RunningStages from './RunningStages.vue'
import ActualWorkoutDetails from './ActualWorkoutDetails.vue'
import type { HistoryWorkoutType } from '../../types/running-history'
import { mileageLabel } from '../../utils/running-training'

const { detail = false } = defineProps<{ detail?: boolean }>()
const route = useRoute()
const router = useRouter()
const requestedYear = typeof route.query.year === 'string' ? Number(route.query.year) : undefined
const requestedMonth = typeof route.query.month === 'string' ? Number(route.query.month) : undefined

const { ready, data, status, refresh, available, history } = useRunningHistory()
await ready
const years = computed(() => history.value?.years ?? [])
const garminRuns = computed(() => history.value?.garminRuns ?? [])
const firstGarminDate = computed(() => garminRuns.value[0]?.date)
const lastGarminDate = computed(() => garminRuns.value.at(-1)?.date)
const preferredYear = ref(requestedYear)
const preferredMonth = ref(requestedMonth !== undefined && Number.isInteger(requestedMonth)
  && requestedMonth >= 1 && requestedMonth <= 12 ? requestedMonth : undefined)
const yearNumber = computed({
  get: () => years.value.find(entry => entry.year === preferredYear.value)?.year ?? years.value[0]?.year,
  set: value => {
    preferredYear.value = value
    preferredMonth.value = undefined
  }
})
const year = computed(() => years.value.find(entry => entry.year === yearNumber.value) ?? years.value[0])
const selectedMonth = computed({
  get: () => preferredMonth.value ?? year.value?.months.at(-1)?.month ?? 1,
  set: value => { preferredMonth.value = value }
})
const monthRows = computed(() => {
  const points = new Map(year.value?.months.map(month => [month.month, month.distanceM]))
  const max = Math.max(1, ...points.values())
  return Array.from({ length: 12 }, (_, index) => {
    const month = index + 1
    const distanceM = points.get(month)
    return { month, distanceM, height: distanceM === undefined ? '0%' : `${distanceM / max * 100}%` }
  })
})
const monthSummary = computed(() => year.value?.months.find(month => month.month === selectedMonth.value))
const historyMonths = computed(() => year.value?.months.slice().reverse() ?? [])
const calendarPanel = ref<HTMLElement>()
const chosenDate = ref<string>()
const calendarDates = computed(() => {
  if (!year.value) return []
  const prefix = `${year.value.year}-${String(selectedMonth.value).padStart(2, '0')}-`
  const dates = new Set([...year.value.activeDates, ...(year.value.dailyRuns ?? []).map(day => day.date)])
  return [...dates].filter(date => date.startsWith(prefix)).sort()
})
const selectedDate = computed(() => chosenDate.value && calendarDates.value.includes(chosenDate.value)
  ? chosenDate.value
  : calendarDates.value.at(-1))
const daySummary = computed(() => year.value?.dailyRuns?.find(day => day.date === selectedDate.value))
const dayGarminRuns = computed(() => garminRuns.value.filter(run => run.date === selectedDate.value))
const detailPath = computed(() => year.value ? `/running/history?year=${year.value.year}&month=${selectedMonth.value}` : '/running/history')
const workoutLabels = {
  E: '轻松跑', M: '马拉松配速跑', T: '阈值跑', I: '间歇训练', R: '重复跑', L: '长距离跑', OTHER: '跑步'
} satisfies Record<HistoryWorkoutType, string>

if (detail) {
  watch([yearNumber, selectedMonth], ([newYear, newMonth]) => {
    if (newYear !== undefined) {
      void router.replace({ query: { ...route.query, year: String(newYear), month: String(newMonth) } })
    }
  }, { flush: 'post' })
}

function viewCalendarMonth(month: number) {
  selectedMonth.value = month
  calendarPanel.value?.scrollIntoView({ block: 'nearest' })
}

function formatClock(seconds: number) {
  const rounded = Math.round(seconds)
  const minutes = Math.floor(rounded / 60)
  const tail = String(rounded % 60).padStart(2, '0')
  return minutes < 60
    ? `${minutes}:${tail}`
    : `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}:${tail}`
}
</script>

<template>
  <section v-if="!detail" id="training-history" class="history-journey" aria-labelledby="training-history-title">
    <header class="history-subheading">
      <p class="history-kicker" lang="en">TRAINING JOURNEY</p>
      <h3 id="training-history-title">训练历程</h3>
    </header>
    <RunningStages :years="years" />
  </section>
  <component :is="detail ? 'div' : 'section'" :id="detail ? undefined : 'training-stats'" class="training-history"
    :class="{ 'history-statistics': !detail }" :aria-labelledby="detail ? undefined : 'training-stats-title'">
    <header v-if="!detail" class="history-subheading">
      <p class="history-kicker" lang="en">TRAINING STATISTICS</p>
      <h3 id="training-stats-title">训练统计</h3>
    </header>
    <div class="history-context">
      <div class="history-sources">
        <p v-if="data?.source">{{ data.source.label }}。统计仅包含跑步，覆盖 {{ data.source.firstDate }} 至 {{ data.source.lastDate }}。</p>
        <p v-else>这里展示已公开的年度、月度汇总与精选训练。</p>
        <p v-if="firstGarminDate">Garmin Connect 补充记录 · {{ firstGarminDate }}<template v-if="lastGarminDate !== firstGarminDate"> 至 {{ lastGarminDate }}</template></p>
      </div>
      <label class="history-select" for="history-year"><span>训练年份</span>
        <select id="history-year" v-model.number="yearNumber" :disabled="!years.length">
          <option v-if="!years.length" :value="undefined">暂无已发布年份</option>
          <option v-for="entry in years" :key="entry.year" :value="entry.year">{{ entry.year }} 年</option>
        </select>
      </label>
    </div>

    <div v-if="status === 'error' || (status === 'success' && !available)" class="history-notice" role="status">
      公开训练档案暂时无法读取。<button type="button" @click="refresh()">重试</button>
    </div>
    <p v-else-if="status === 'idle' || status === 'pending'" class="history-notice" role="status">正在读取公开训练档案。</p>
    <p v-else-if="!year" class="history-notice">训练统计尚未发布。距离与训练次数待核实资料整理后展示。</p>

    <section v-if="!detail" class="year-sheet" aria-labelledby="history-year-title">
      <div>
        <p class="history-kicker" lang="en">ANNUAL TOTALS</p>
        <h4 id="history-year-title">年度统计</h4>
      </div>
      <dl class="annual-totals">
        <div><dt>已记录跑量</dt><dd data-metric="distance">{{ year ? mileageLabel(year.distanceM / 1000) : '—' }} <small v-if="year" lang="en">KM</small></dd></div>
        <div><dt>训练次数</dt><dd data-metric="sessions">{{ year?.sessions ?? '—' }}</dd></div>
        <div><dt>已公开月份</dt><dd data-metric="months">{{ year?.months.length ?? '—' }} <small v-if="year">/ 12</small></dd></div>
      </dl>
      <p v-if="year" class="history-muted">{{ year.basis === 'summary' ? '年度总量采用已公开的年度汇总。' : '年度总量按有记录的公开月份计算。' }} 缺失统计以 — 表示。</p>
    </section>

    <section v-if="!detail" class="history-panel monthly-panel" aria-labelledby="history-months-title">
        <p class="history-kicker" lang="en">MONTHLY MILEAGE</p>
        <h4 id="history-months-title">月度跑量</h4>
        <ol class="history-bars" role="list" aria-label="各月公开跑量">
          <li v-for="entry in monthRows" :key="entry.month">
            <button type="button" :disabled="!year" :data-known="entry.distanceM !== undefined"
              :aria-pressed="!!year && selectedMonth === entry.month"
              :aria-label="`${entry.month} 月：${entry.distanceM === undefined ? '缺少月度记录' : mileageLabel(entry.distanceM / 1000) + ' 公里'}`"
              @click="selectedMonth = entry.month">
              <span class="bar-field" aria-hidden="true"><i :style="{ '--bar-height': entry.height }"></i></span>
              <span lang="en">{{ String(entry.month).padStart(2, '0') }}</span>
            </button>
          </li>
        </ol>
        <p class="history-muted" aria-live="polite">
          <template v-if="monthSummary">{{ selectedMonth }} 月 · {{ mileageLabel(monthSummary.distanceM / 1000) }} km · {{ monthSummary.basis === 'summary' ? '月度汇总' : '跑步活动汇总' }}</template>
          <template v-else-if="year">{{ selectedMonth }} 月缺少月度记录。</template>
          <template v-else>暂无可展示的月度跑量。</template>
        </p>
        <ProjectRouteLink class="history-detail-link" :to="detailPath" aria-label="查看训练详情">详情 <span aria-hidden="true">↗</span></ProjectRouteLink>
    </section>

    <div v-else class="history-ledger">
      <section ref="calendarPanel" class="history-panel history-calendar-panel" aria-labelledby="history-calendar-title">
        <p class="history-kicker" lang="en">TRAINING CALENDAR</p>
        <h3 id="history-calendar-title">训练日历</h3>
        <template v-if="year">
          <label class="history-select calendar-month" for="history-month"><span>查看月份</span>
            <select id="history-month" v-model.number="selectedMonth">
              <option v-for="month in 12" :key="month" :value="month">{{ month }} 月</option>
            </select>
          </label>
          <TrainingHistoryCalendar :year="year.year" :month="selectedMonth" :active-dates="calendarDates"
            :selected-date="selectedDate" @select="chosenDate = $event" />
          <p v-if="calendarDates.length" class="history-muted">红底标出有跑步记录的日期，点击查看当天汇总。</p>
          <div class="calendar-day-summary" aria-live="polite">
            <template v-if="selectedDate">
              <time :datetime="selectedDate">{{ selectedDate }}</time>
              <span v-if="daySummary">{{ mileageLabel(daySummary.distanceM / 1000) }} km · {{ daySummary.sessions }} 次</span>
              <span v-else>当天的跑量与次数尚未公开。</span>
              <span v-if="dayGarminRuns.length" class="history-muted">Garmin Connect</span>
            </template>
            <p v-else-if="monthSummary?.sessions">本月有跑步汇总，暂无可查的日期记录。</p>
            <p v-else>本月暂无可查的跑步日期。</p>
          </div>
          <ActualWorkoutDetails v-for="workout in dayGarminRuns" :key="workout.id" :workout />
        </template>
        <p v-else class="history-muted empty-panel">日期记录发布后可按月查看。</p>
      </section>

      <section class="history-panel history-timeline-panel" aria-labelledby="history-timeline-title">
        <p class="history-kicker" lang="en">TRAINING TIMELINE</p>
        <h3 id="history-timeline-title">训练时间线</h3>
        <ol v-if="year" class="history-timeline" role="list">
          <li v-if="year.basis === 'summary'" class="timeline-year">
            <time :datetime="String(year.year)">{{ year.year }}</time>
            <div><b>年度汇总</b><p>{{ mileageLabel(year.distanceM / 1000) }} km</p></div>
          </li>
          <li v-for="month in historyMonths" :key="month.month">
            <button type="button" :aria-pressed="month.month === selectedMonth" @click="viewCalendarMonth(month.month)">
              <time :datetime="`${year.year}-${String(month.month).padStart(2, '0')}`">{{ String(month.month).padStart(2, '0') }} 月</time>
              <span>
                <b>{{ month.basis === 'summary' ? '月度汇总' : '跑步活动汇总' }}</b>
                <span class="timeline-totals">{{ mileageLabel(month.distanceM / 1000) }} km<span v-if="month.sessions !== null"> · {{ month.sessions }} 次</span></span>
              </span>
            </button>
          </li>
        </ol>
        <p v-else class="history-muted empty-panel">暂无已发布的年度或月度记录。</p>
      </section>

      <section class="history-panel history-featured-panel" aria-labelledby="history-featured-title">
        <p class="history-kicker" lang="en">SELECTED RUNS</p>
        <h3 id="history-featured-title">精选单次训练</h3>
        <p v-if="year?.featured.length && data?.source" class="history-muted">用时与配速采用设备记录。</p>
        <div v-if="year?.featured.length" class="history-featured">
          <details v-for="(activity, index) in year.featured" :key="`${activity.date}-${index}`">
            <summary>
              <time :datetime="activity.date">{{ activity.date }}</time>
              <b>{{ workoutLabels[activity.type] }}</b>
              <span>{{ mileageLabel(activity.distanceM / 1000) }} km</span>
            </summary>
            <dl><div><dt>用时</dt><dd>{{ formatClock(activity.durationS) }}</dd></div>
              <div><dt>平均配速</dt><dd>{{ formatClock(activity.durationS / (activity.distanceM / 1000)) }} /km</dd></div></dl>
          </details>
        </div>
        <p v-else class="history-muted empty-panel">暂无公开的精选单次训练。</p>
      </section>
    </div>
  </component>
</template>

<style scoped>
.history-journey, .training-history { margin-top: clamp(1.25rem, 3vw, 2.35rem); scroll-margin-top: 5.5rem; }
.history-statistics { padding-top: clamp(1rem, 2vw, 1.5rem); border-top: 1px solid var(--running-rule); }
.history-subheading { margin-bottom: .8rem; }
.history-subheading h3 { margin-top: .23rem; font-size: clamp(1.3rem, 2vw, 1.66rem); line-height: 1.35; }
.history-context { display: flex; align-items: end; justify-content: space-between; flex-wrap: wrap; gap: .7rem 1.6rem; margin-bottom: .8rem; }
.history-sources { max-width: 36rem; font-size: .92rem; line-height: 1.65; }
.history-sources p + p { margin-top: .18rem; }
.history-select { display: inline-flex; align-items: center; gap: .45rem; color: var(--running-muted); font-size: .82rem; font-weight: 700; }
.history-select select, .history-notice button { min-height: 2.5rem; padding: .3rem .6rem; background: transparent; border: 1px solid var(--running-rule); color: var(--running-ink); font: inherit; }
.history-select select:disabled { opacity: .65; }
.history-notice { margin: .9rem 0; padding: .48rem 0 .48rem .6rem; border-left: 3px solid var(--running-red); font-size: .86rem; color: var(--running-muted); }
.history-notice button { margin-inline-start: .5rem; cursor: pointer; }
.year-sheet { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 3fr); align-items: start; gap: .6rem 1.5rem; padding: clamp(.95rem, 2.5vw, 1.9rem); border-top: 4px solid var(--red); background: var(--black); color: var(--paper); }
.history-kicker { color: var(--running-red); font: 700 .83rem/1.25 var(--running-display); letter-spacing: .105em; }
.year-sheet .history-kicker { color: #ff6575; }
.year-sheet h4, .history-panel :is(h3, h4) { margin-top: .23rem; font-size: clamp(1.15rem, 2vw, 1.48rem); line-height: 1.35; }
.annual-totals { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .55rem 1.25rem; margin: 0; }
.annual-totals > div { min-width: 0; border-top: 1px solid #70625d; padding-top: .5rem; }
.annual-totals dt, .year-sheet .history-muted { color: #e1d4c3; }
.annual-totals dt { font-size: .78rem; font-weight: 700; }
.annual-totals dd { margin: .22rem 0 0; font: 700 clamp(1.6rem, 4.7vw, 3.35rem)/1.12 var(--running-display); overflow-wrap: anywhere; }
.annual-totals small { color: #ff6575; font-size: .4em; white-space: nowrap; }
.year-sheet .history-muted { grid-column: 2; }
.monthly-panel, .history-ledger { margin-top: clamp(1.25rem, 3vw, 2.55rem); }
.history-ledger { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-areas: 'calendar timeline' 'featured timeline'; grid-template-rows: auto 1fr; align-items: start; gap: clamp(1.25rem, 3.6vw, 3.2rem); }
.history-calendar-panel { grid-area: calendar; scroll-margin-top: 5rem; }
.history-timeline-panel { grid-area: timeline; }
.history-featured-panel { grid-area: featured; }
.history-panel { min-width: 0; padding-top: .9rem; border-top: 1px solid var(--running-ink); }
.history-muted { color: var(--running-muted); font-size: .82rem; line-height: 1.55; }
.history-detail-link { display: inline-flex; align-items: center; gap: .3rem; min-height: 2.75rem; margin-top: .45rem; color: var(--running-red); font-weight: 700; text-decoration: underline; text-underline-offset: .24em; }
.empty-panel { margin-top: .65rem; }
.history-bars { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: clamp(.12rem, .6vw, .42rem); margin: .8rem 0 .5rem; padding: 0; list-style: none; }
.history-bars li { min-width: 0; }
.history-bars button { display: grid; grid-template-rows: 1fr auto; justify-items: center; gap: .28rem; width: 100%; height: clamp(4.4rem, 10vw, 8.75rem); min-width: 0; padding: 0 0 .24rem; border: 0; border-bottom: 2px solid transparent; background: none; color: var(--running-muted); font: 700 .78rem/1 var(--running-display); cursor: pointer; }
.history-bars button[aria-pressed="true"] { border-color: var(--running-red); color: var(--running-red); }
.history-bars button:disabled { cursor: default; }
.bar-field { display: flex; align-items: end; justify-content: center; width: 100%; border-bottom: 1px solid var(--running-rule); }
.bar-field i { width: 72%; height: 0; border-bottom: 1px dashed var(--running-muted); }
[data-known="true"] .bar-field i { height: max(2px, var(--bar-height)); border: 0; background: var(--running-red); }
.calendar-month, .history-featured { margin-top: .65rem; }
.calendar-day-summary { display: flex; flex-wrap: wrap; gap: .25rem .75rem; min-height: 2.75rem; align-items: center; margin-top: .65rem; padding: .5rem .65rem; border-left: 2px solid var(--running-red); font-size: .88rem; }
.calendar-day-summary time { font-weight: 700; }
.history-timeline { padding: 0; margin: .65rem 0 0; list-style: none; }
.history-timeline li { border-top: 1px solid var(--running-rule); }
.timeline-year, .history-timeline button { display: grid; grid-template-columns: 4rem minmax(0, 1fr); align-items: start; gap: .35rem .85rem; padding: .6rem 0; }
.history-timeline button { width: 100%; border: 0; background: none; color: inherit; font: inherit; text-align: start; cursor: pointer; }
.history-timeline button:is(:hover, [aria-pressed="true"]) b { color: var(--running-red); text-decoration: underline; text-underline-offset: .2em; }
.history-timeline time, .history-featured time { color: var(--running-red); font: 700 .96rem/1.4 var(--running-display); }
.history-timeline p, .timeline-totals { display: block; margin-top: .14rem; font-size: .83rem; color: var(--running-muted); }
.history-featured details { padding: .6rem 0; border-top: 1px solid var(--running-rule); }
.history-featured summary { cursor: pointer; line-height: 1.65; }
.history-featured summary::marker { color: var(--running-red); }
.history-featured summary b { margin-inline: .5rem; }
.history-featured dl { display: flex; flex-wrap: wrap; gap: .4rem .9rem; margin: .55rem 0 0 1rem; }
.history-featured dl div { display: flex; gap: .4rem; font-size: .85rem; }
.history-featured dt { color: var(--running-muted); }
.history-featured dd { margin: 0; font-weight: 700; }
.training-history :is(a, button, select, summary):focus-visible { outline: 2px solid var(--running-red); outline-offset: 2px; }
@media (max-width: 45rem) {
  .history-ledger, .year-sheet { grid-template-columns: minmax(0, 1fr); }
  .history-ledger { grid-template-areas: 'calendar' 'timeline' 'featured'; grid-template-rows: auto; }
  .year-sheet .history-muted { grid-column: auto; }
}
</style>
