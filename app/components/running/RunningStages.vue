<script setup lang="ts">
import { runningStages } from '../../data/running-history'
import { runningHighlights } from '../../data/running-highlights'
import { racePath } from '../../data/running-races'
import { mileageLabel } from '../../utils/running-training'
import type { PublicHistoryYear, RunningStage, RunningStageId } from '../../types/running-history'

const props = defineProps<{ years: PublicHistoryYear[] }>()
const selected = ref<RunningStageId | null>('return')
const months = computed(() => props.years.flatMap(year => year.months.map(month => ({
  ...month,
  period: `${year.year}-${String(month.month).padStart(2, '0')}`
}))))
const totals = computed(() => Object.fromEntries(runningStages.map(stage => {
  const subset = months.value.filter(month => month.period >= stage.dateRange[0] && month.period <= stage.dateRange[1])
  return [stage.id, subset.length ? {
    distance: mileageLabel(subset.reduce((sum, month) => sum + month.distanceM, 0) / 1000),
    sessions: subset.every(month => month.sessions !== null)
      ? subset.reduce((sum, month) => sum + (month.sessions ?? 0), 0) : null
  } : undefined]
})))

function stagePeriod(stage: RunningStage) {
  return stage.dateRange.map(date => date.replace('-', '.')).join(' — ')
}
</script>

<template>
  <div class="stage-archive">
    <p class="stage-intro">从 2021 年第一次跑运动会，到 2026 年冬天重新回到赛场。</p>
    <ol class="stage-line" aria-label="跑步成长时间线" role="list">
      <li v-for="stage in runningStages" :key="stage.id">
        <button type="button" class="stage-button" :aria-expanded="selected === stage.id"
          :aria-controls="'stage-panel-' + stage.id" @click="selected = selected === stage.id ? null : stage.id">
          <span class="stage-number" aria-hidden="true">{{ stage.number }}</span>
          <span class="stage-time">{{ stage.period }}</span>
          <strong>{{ stage.title }}</strong>
        </button>
        <div v-show="selected === stage.id" :id="'stage-panel-' + stage.id" class="stage-panel">
          <header>
            <p class="stage-period">{{ stage.id === 'start' ? '2021 — 2024' : stagePeriod(stage) }}</p>
            <h3>{{ stage.title }}</h3>
            <p v-if="totals[stage.id]" class="stage-total">
              <span class="stage-distance">{{ totals[stage.id]?.distance }} <small>KM</small></span>
              <span>已记录跑量<span v-if="totals[stage.id]?.sessions != null"> · {{ totals[stage.id]?.sessions }} 次</span></span>
            </p>
            <p v-if="stage.coverageNote" class="stage-note">{{ stage.coverageNote }}</p>
          </header>
          <div class="stage-story">
            <p>{{ stage.intro }}</p>
            <ul class="stage-training" role="list">
              <li v-for="item in stage.training" :key="item">{{ item }}</li>
            </ul>
            <ul v-if="runningHighlights[stage.id]" class="stage-races" aria-label="阶段代表赛事" role="list">
              <li v-for="node in runningHighlights[stage.id]" :key="node.label">
                <ProjectRouteLink :to="racePath(node.race)">{{ node.label }} <span aria-hidden="true">↗</span></ProjectRouteLink>
                <span v-if="node.result">{{ node.result }}</span>
              </li>
            </ul>
            <p class="stage-closing">{{ stage.closing }}</p>
          </div>
        </div>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.stage-archive { margin-top: clamp(1.1rem, 3vw, 2rem); }
.stage-intro { margin-bottom: 1rem; color: var(--running-muted); line-height: 1.6; }
.stage-line { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); margin: 0; padding: 0; list-style: none; }
.stage-line > li { display: contents; }
.stage-button { position: relative; grid-row: 1; display: grid; grid-template-columns: auto 1fr; align-items: baseline; gap: .3rem .6rem; width: 100%; cursor: pointer; padding: .8rem .6rem .8rem .25rem; border: 0; border-top: 2px solid var(--running-ink); background: transparent; text-align: left; color: var(--running-ink); font: inherit; }
.stage-button::before { content: ''; width: .48rem; height: .48rem; position: absolute; top: -.28rem; left: .25rem; background: var(--running-ink); }
.stage-button[aria-expanded="true"], .stage-button:hover { color: var(--running-red); }
.stage-button[aria-expanded="true"]::before { background: var(--running-red); }
.stage-number, .stage-period { font: 700 .9rem/1.3 var(--running-display); letter-spacing: .035em; color: var(--running-red); }
.stage-time { font-size: .85rem; }
.stage-button strong { grid-column: 2; font-size: clamp(.94rem, 1.3vw, 1.1rem); }
.stage-panel { grid-row: 2; grid-column: 2 / -1; display: grid; grid-template-columns: minmax(0, .95fr) minmax(0, 1.75fr); gap: 1rem clamp(1rem, 3vw, 2.5rem); padding: clamp(1rem, 2.5vw, 1.9rem); border-top: 3px solid var(--running-red); background: #ede3d3; }
.stage-panel h3 { margin-top: .25rem; font-size: clamp(1.35rem, 2.4vw, 2rem); line-height: 1.2; }
.stage-story { min-width: 0; font-size: .95rem; line-height: 1.7; }
.stage-total { display: grid; gap: .15rem; margin-top: .65rem; color: var(--running-muted); font-size: .85rem; }
.stage-distance { color: var(--running-ink); font: 700 clamp(1.9rem, 4vw, 3rem)/1 var(--running-display); }
.stage-distance small { color: var(--running-red); font-size: .38em; }
.stage-note { margin-top: .55rem; color: var(--running-muted); font-size: .8rem; line-height: 1.65; }
.stage-training, .stage-races { margin: .45rem 0; padding: 0; list-style: none; }
.stage-races { border-top: 1px solid var(--running-rule); }
.stage-races li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .2rem .75rem; padding-block: .3rem; border-bottom: 1px solid var(--running-rule); }
.stage-races a { font-weight: 700; text-decoration: underline; text-decoration-color: var(--running-red); text-underline-offset: .2em; }
.stage-races li > span { color: var(--running-muted); font-size: .84rem; }
.stage-closing { margin-top: .6rem; color: var(--running-red); font-weight: 700; }
.stage-archive :is(button, a):focus-visible { outline: 2px solid var(--running-red); outline-offset: 2px; }
@media (max-width: 60rem) { .stage-panel { grid-column: 1 / -1; } }
@media (max-width: 40rem) {
  .stage-line { display: block; padding-left: .75rem; border-left: 1px solid var(--running-red); }
  .stage-line > li { display: list-item; }
  .stage-button { grid-template-columns: 1.35rem 5.3rem 1fr; align-items: center; min-height: 3.3rem; padding: .65rem 0; border-top: 1px solid var(--running-rule); }
  .stage-button::before { top: calc(50% - .19rem); left: -1rem; }
  .stage-button strong { grid-column: 3; }
  .stage-panel { grid-template-columns: minmax(0, 1fr); }
}
</style>
