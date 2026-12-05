<script setup lang="ts">
import type { TrainingCycle, TrainingPhase, TrainingPhaseCode } from '../../types/running-training'
import { articlePath } from '../../data/running-knowledge/articles'
import { trainingPhases, weekLabel } from '../../utils/running-training'

const props = defineProps<{ cycle: TrainingCycle | null; currentWeek: number | null }>()

const phaseCodes = Object.keys(trainingPhases) as TrainingPhaseCode[]
const phases = computed<TrainingPhase[]>(() =>
  props.cycle?.phases.length ? props.cycle.phases : phaseCodes.map(code => ({ code }))
)
</script>

<template>
  <section class="training-panel" aria-labelledby="training-overview-title">
    <p class="training-kicker" lang="en"><span>04.1</span> TRAINING OVERVIEW</p>
    <h3 id="training-overview-title">训练周期总览</h3>

    <div v-if="cycle" class="cycle-summary">
      <div>
        <h4>{{ cycle.name }}</h4>
        <p>{{ cycle.goal }}</p>
      </div>
      <dl>
        <div><dt>起止日期</dt><dd><time :datetime="cycle.startDate">{{ cycle.startDate }}</time> 至 <time :datetime="cycle.endDate">{{ cycle.endDate }}</time></dd></div>
        <div><dt>当前训练阶段</dt><dd>{{ cycle.currentPhase ? trainingPhases[cycle.currentPhase] : '—' }}</dd></div>
        <div><dt>周期总周数</dt><dd>{{ cycle.totalWeeks }} 周</dd></div>
        <div><dt>当前训练周次</dt><dd class="cycle-week">{{ currentWeek ? weekLabel(currentWeek) : '—' }}</dd></div>
      </dl>
    </div>
    <p v-else class="training-empty">尚未发布当前训练周期</p>

    <p v-if="!cycle?.phases.length" class="framework-label">可配置的阶段框架</p>
    <ol class="phase-strip" aria-label="训练阶段">
      <li v-for="phase in phases" :key="phase.code" :class="{ 'current-phase': cycle?.currentPhase === phase.code }">
        <details v-if="phase.goal || phase.focus || phase.mileage">
          <summary :aria-current="cycle?.currentPhase === phase.code ? 'step' : undefined">
            <span lang="en">{{ phase.code }}</span><span>{{ trainingPhases[phase.code] }}</span>
          </summary>
          <dl class="phase-info">
            <div v-if="phase.goal"><dt>目标</dt><dd>{{ phase.goal }}</dd></div>
            <div v-if="phase.focus"><dt>重点</dt><dd>{{ phase.focus }}</dd></div>
            <div v-if="phase.mileage"><dt>跑量</dt><dd>{{ phase.mileage }}</dd></div>
          </dl>
        </details>
        <div v-else class="phase-label" :aria-current="cycle?.currentPhase === phase.code ? 'step' : undefined">
          <span lang="en">{{ phase.code }}</span><span>{{ trainingPhases[phase.code] }}</span>
        </div>
      </li>
    </ol>
    <NuxtLink class="cycle-knowledge" :to="articlePath('training-cycle') + '#cycle-planning'">如何组织训练周期 ↗</NuxtLink>
  </section>
</template>

<style scoped>
#training-overview-title { scroll-margin-top: 5.5rem; }
.cycle-knowledge { display: inline-block; margin-top: .65rem; color: var(--running-red); font-size: .84rem; text-decoration: underline; text-underline-offset: .2em; }
.cycle-summary {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 1rem;
  margin-top: 1rem;
  padding: clamp(.8rem, 2vw, 1.35rem);
  border-left: 3px solid var(--red);
  background: var(--running-ink);
  color: var(--running-paper);
}
.cycle-summary h4 { margin: 0 0 .3rem; font-size: 1.2rem; }
.cycle-summary p, .cycle-summary dd { overflow-wrap: anywhere; }
.cycle-summary dl { display: grid; gap: .45rem; margin: 0; }
.cycle-summary dl > div { display: grid; grid-template-columns: 6em minmax(0, 1fr); gap: .45rem; font-size: .86rem; }
.cycle-summary dt { color: #dfd0c0; }
.cycle-summary dd { margin: 0; }
.cycle-week { color: #ff7684; font: 700 1.06rem/1.4 var(--running-display); }
.framework-label { margin-top: .9rem; color: var(--running-muted); font-size: .82rem; }
.phase-strip {
  display: flex;
  overflow-x: auto;
  margin: .5rem 0 0;
  padding: .65rem 0 .45rem;
  list-style: none;
}
.phase-strip li { position: relative; flex: 1 0 6rem; border-top: 1px solid var(--running-ink); }
.phase-strip li::before {
  position: absolute;
  top: -.19rem;
  left: 0;
  width: .35rem;
  height: .35rem;
  background: var(--running-red);
  content: '';
}
.phase-strip li.current-phase::before { width: .7rem; }
.phase-label, .phase-strip summary { padding: .58rem .35rem .25rem 0; font-size: .82rem; }
.phase-strip summary { cursor: pointer; }
.phase-strip summary::marker { color: var(--running-red); }
.phase-strip :is(summary, .phase-label) span[lang] {
  display: inline-block;
  margin-right: .4rem;
  color: var(--running-red);
  font: 700 .99rem/1.2 var(--running-display);
}
.current-phase summary, .current-phase .phase-label { font-weight: 700; }
.phase-info { display: grid; gap: .4rem; margin: .25rem .65rem .15rem 0; font-size: .79rem; }
.phase-info dt { font-weight: 700; }
.phase-info dd { margin: 0; overflow-wrap: anywhere; }
@media (max-width: 43rem) {
  .cycle-summary { grid-template-columns: minmax(0, 1fr); }
}
</style>
