<script setup lang="ts">
import TrainingHistoryCalendar from './TrainingHistoryCalendar.vue'
import RunningStages from './RunningStages.vue'
import type { HistoryWorkoutType, PublicRunningHistory } from '../../types/running-history'
import { mileageLabel } from '../../utils/running-training'

const { data, status, refresh } = await useFetch<PublicRunningHistory>('/running/history.json', {
  key: 'running-history-public-v1'
})
const available = computed(() => data.value?.version === 1 && Array.isArray(data.value.years))
const years = computed(() => available.value ? data.value?.years ?? [] : [])
const yearNumber = ref<number>()
const selectedMonth = ref(1)
const year = computed(() => years.value.find(entry => entry.year === yearNumber.value) ?? years.value[0])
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
const workoutLabels = {
  E: '轻松跑', M: '马拉松配速跑', T: '阈值跑', I: '间歇训练', R: '重复跑', L: '长距离跑', OTHER: '跑步'
} satisfies Record<HistoryWorkoutType, string>

watch(years, entries => {
  if (!entries.some(entry => entry.year === yearNumber.value)) yearNumber.value = entries[0]?.year
}, { immediate: true })
watch(year, value => {
  selectedMonth.value = value?.months.at(-1)?.month ?? 1
}, { immediate: true })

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
  <RunningStages :years="years" />
  <div class="training-history">
    <div class="history-context">
      <p v-if="data?.source">{{ data.source.label }}。统计仅包含跑步，覆盖 {{ data.source.firstDate }} 至 {{ data.source.lastDate }}。日历标出已列入档案的赛事日。</p>
      <p v-else>这里展示已公开的年度、月度汇总与精选训练。</p>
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
    <p v-else-if="!year" class="history-notice">训练历史尚未发布。距离与训练次数待核实资料整理后展示。</p>

    <section class="year-sheet" aria-labelledby="history-year-title">
      <div>
        <p class="history-kicker" lang="en">02.1 / ANNUAL TOTALS</p>
        <h3 id="history-year-title">年度统计</h3>
      </div>
      <dl class="annual-totals">
        <div><dt>已记录跑量</dt><dd data-metric="distance">{{ year ? mileageLabel(year.distanceM / 1000) : '—' }} <small v-if="year" lang="en">KM</small></dd></div>
        <div><dt>训练次数</dt><dd data-metric="sessions">{{ year?.sessions ?? '—' }}</dd></div>
        <div><dt>已公开月份</dt><dd data-metric="months">{{ year?.months.length ?? '—' }} <small v-if="year">/ 12</small></dd></div>
      </dl>
      <p v-if="year" class="history-muted">{{ year.basis === 'summary' ? '年度总量采用已公开的年度汇总。' : '年度总量按有记录的公开月份计算。' }} 缺失统计以 — 表示。</p>
    </section>

    <div class="history-ledger">
      <section class="history-panel" aria-labelledby="history-months-title">
        <p class="history-kicker" lang="en">02.2 / MONTHLY MILEAGE</p>
        <h3 id="history-months-title">月度跑量</h3>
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
      </section>

      <section class="history-panel" aria-labelledby="history-calendar-title">
        <p class="history-kicker" lang="en">02.3 / TRAINING CALENDAR</p>
        <h3 id="history-calendar-title">训练日历</h3>
        <template v-if="year">
          <label class="history-select calendar-month" for="history-month"><span>查看月份</span>
            <select id="history-month" v-model.number="selectedMonth">
              <option v-for="month in 12" :key="month" :value="month">{{ month }} 月</option>
            </select>
          </label>
          <TrainingHistoryCalendar :year="year.year" :month="selectedMonth" :active-dates="year.activeDates" />
          <p class="history-muted">红底标出已公开的活动日期。月度总量包含其余跑步，空白日期不代表休息。</p>
        </template>
        <p v-else class="history-muted empty-panel">日期记录发布后可按月查看。</p>
      </section>

      <section class="history-panel" aria-labelledby="history-timeline-title">
        <p class="history-kicker" lang="en">02.4 / TRAINING TIMELINE</p>
        <h3 id="history-timeline-title">训练时间线</h3>
        <ol v-if="year" class="history-timeline" role="list">
          <li v-if="year.basis === 'summary'">
            <time :datetime="String(year.year)">{{ year.year }}</time>
            <div><b>年度汇总</b><p>{{ mileageLabel(year.distanceM / 1000) }} km</p></div>
          </li>
          <li v-for="month in historyMonths" :key="month.month">
            <time :datetime="`${year.year}-${String(month.month).padStart(2, '0')}`">{{ String(month.month).padStart(2, '0') }} 月</time>
            <div>
              <b>{{ month.basis === 'summary' ? '月度汇总' : '跑步活动汇总' }}</b>
              <p>{{ mileageLabel(month.distanceM / 1000) }} km<span v-if="month.sessions !== null"> · {{ month.sessions }} 次</span></p>
            </div>
          </li>
        </ol>
        <p v-else class="history-muted empty-panel">暂无已发布的年度或月度记录。</p>
      </section>

      <section class="history-panel" aria-labelledby="history-featured-title">
        <p class="history-kicker" lang="en">02.5 / SELECTED RUNS</p>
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
  </div>
</template>

<style scoped>
.training-history { margin-top: clamp(1rem, 3vw, 2rem); }
.history-context { display: flex; align-items: end; justify-content: space-between; flex-wrap: wrap; gap: .7rem 1.6rem; margin-bottom: .8rem; }
.history-context p { max-width: 36rem; font-size: .92rem; line-height: 1.65; }
.history-select { display: inline-flex; align-items: center; gap: .45rem; color: var(--running-muted); font-size: .82rem; font-weight: 700; }
.history-select select, .history-notice button { min-height: 2.5rem; padding: .3rem .6rem; background: transparent; border: 1px solid var(--running-rule); color: var(--running-ink); font: inherit; }
.history-select select:disabled { opacity: .65; }
.history-notice { margin: .9rem 0; padding: .48rem 0 .48rem .6rem; border-left: 3px solid var(--running-red); font-size: .86rem; color: var(--running-muted); }
.history-notice button { margin-inline-start: .5rem; cursor: pointer; }
.year-sheet { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 3fr); align-items: start; gap: .6rem 1.5rem; padding: clamp(.95rem, 2.5vw, 1.9rem); border-top: 4px solid var(--red); background: var(--black); color: var(--paper); }
.history-kicker { color: var(--running-red); font: 700 .83rem/1.25 var(--running-display); letter-spacing: .105em; }
.year-sheet .history-kicker { color: #ff6575; }
.year-sheet h3, .history-panel h3 { margin-top: .23rem; font-size: clamp(1.15rem, 2vw, 1.48rem); line-height: 1.35; }
.annual-totals { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .55rem 1.25rem; margin: 0; }
.annual-totals > div { min-width: 0; border-top: 1px solid #70625d; padding-top: .5rem; }
.annual-totals dt, .year-sheet .history-muted { color: #e1d4c3; }
.annual-totals dt { font-size: .78rem; font-weight: 700; }
.annual-totals dd { margin: .22rem 0 0; font: 700 clamp(1.6rem, 4.7vw, 3.35rem)/1.12 var(--running-display); overflow-wrap: anywhere; }
.annual-totals small { color: #ff6575; font-size: .4em; white-space: nowrap; }
.year-sheet .history-muted { grid-column: 2; }
.history-ledger { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); align-items: start; gap: clamp(1.25rem, 3.6vw, 3.2rem); margin-top: clamp(1.25rem, 3vw, 2.55rem); }
.history-panel { min-width: 0; padding-top: .9rem; border-top: 1px solid var(--running-ink); }
.history-muted { color: var(--running-muted); font-size: .82rem; line-height: 1.55; }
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
.history-timeline { padding: 0; margin: .65rem 0 0; list-style: none; }
.history-timeline li { display: grid; grid-template-columns: 4rem minmax(0, 1fr); gap: .35rem .85rem; padding: .6rem 0; border-top: 1px solid var(--running-rule); }
.history-timeline time, .history-featured time { color: var(--running-red); font: 700 .96rem/1.4 var(--running-display); }
.history-timeline p { margin-top: .14rem; font-size: .83rem; color: var(--running-muted); }
.history-featured details { padding: .6rem 0; border-top: 1px solid var(--running-rule); }
.history-featured summary { cursor: pointer; line-height: 1.65; }
.history-featured summary::marker { color: var(--running-red); }
.history-featured summary b { margin-inline: .5rem; }
.history-featured dl { display: flex; flex-wrap: wrap; gap: .4rem .9rem; margin: .55rem 0 0 1rem; }
.history-featured dl div { display: flex; gap: .4rem; font-size: .85rem; }
.history-featured dt { color: var(--running-muted); }
.history-featured dd { margin: 0; font-weight: 700; }
.training-history :is(button, select, summary):focus-visible { outline: 2px solid var(--running-red); outline-offset: 2px; }
@media (max-width: 45rem) {
  .history-ledger, .year-sheet { grid-template-columns: minmax(0, 1fr); }
  .year-sheet .history-muted { grid-column: auto; }
}
</style>
