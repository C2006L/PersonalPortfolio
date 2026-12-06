<script setup lang="ts">
import { racePath, runningRaces } from '../../data/running-races'

const chronologicalRaces = runningRaces
  .map(race => ({ race, date: race.editions.map(edition => edition.when.slice(0, 10)).sort().at(-1) ?? '' }))
  .sort((a, b) => b.date.localeCompare(a.date))
</script>

<template>
  <div class="race-archive-list">
    <p class="archive-intro">场地、公路和接力档案，按最近比赛日期排列。赛事计时与设备记录分别标注。</p>
    <ol class="race-index" role="list">
      <li v-for="({ race }, index) in chronologicalRaces" :key="race.slug" :class="{ 'race-feature': race.slug === 'xianlin-half-2026' }">
        <img v-if="race.cover && race.slug === 'xianlin-half-2026'" class="race-cover" :src="race.cover.src" :alt="race.cover.alt"
          :width="race.cover.width" :height="race.cover.height" loading="lazy">
        <span v-else class="race-number" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
        <div class="race-copy">
          <p class="race-meta">{{ race.displayPeriod }} · {{ race.location }}</p>
          <h3>{{ race.title }}</h3>
          <p class="race-discipline">{{ race.discipline }}</p>
          <p class="race-summary">{{ race.summary }}</p>
          <ProjectRouteLink class="race-link" :to="racePath(race.slug)" :aria-label="'查看文章 · ' + race.title">
            查看文章 <span aria-hidden="true">↗</span>
          </ProjectRouteLink>
        </div>
        <p class="race-mark"><strong>{{ race.headline.value }}</strong><span>{{ race.archiveNote ?? race.headline.label }}</span></p>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.race-archive-list { margin-top: clamp(1rem, 3vw, 2rem); }
.archive-intro { margin-bottom: 1rem; color: var(--running-muted); line-height: 1.65; }
.race-index { margin: 0; padding: 0; list-style: none; }
.race-index li { display: grid; grid-template-columns: 3rem minmax(0, 1fr) minmax(10rem, 1fr); align-items: start; gap: .45rem clamp(.75rem, 2vw, 2rem); padding-block: clamp(.9rem, 2vw, 1.65rem); border-top: 1px solid var(--running-rule); }
.race-index li:first-child, .race-index .race-feature { border-top: 3px solid var(--running-red); }
.race-index .race-feature { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); grid-template-rows: auto 1fr; padding: clamp(1rem, 2.8vw, 2.25rem); margin-bottom: .5rem; background: var(--black); color: var(--paper); }
.race-cover { grid-row: span 2; width: 100%; height: 100%; max-height: 20rem; aspect-ratio: 1.65; object-fit: cover; object-position: 50% 60%; }
.race-number { align-self: start; border-block: 1px solid var(--running-rule); padding-block: .25rem; color: var(--running-red); font: 700 1.5rem/1 var(--running-display); }
.race-index h3 { margin: .23rem 0; font-size: clamp(1.16rem, 2.6vw, 2.2rem); line-height: 1.2; }
.race-meta, .race-discipline, .race-mark span { color: var(--running-muted); font-size: .82rem; line-height: 1.55; }
.race-feature :is(.race-meta, .race-discipline, .race-mark span) { color: #e3d6c4; }
.race-summary { margin-top: .45rem; font-size: .93rem; line-height: 1.65; }
.race-link { display: inline-flex; align-items: center; min-height: 2.75rem; gap: .4rem; font-weight: 700; font-size: .88rem; text-decoration: underline; text-decoration-color: var(--running-red); text-underline-offset: .23em; }
.race-link:hover { color: var(--running-red); }
.race-mark { display: grid; justify-items: end; gap: .2rem; }
.race-mark strong { color: var(--running-red); font: 700 clamp(1.65rem, 4vw, 3.5rem)/1.05 var(--running-display); }
.race-feature .race-mark { justify-items: start; grid-column: 2; }
.race-feature :is(.race-mark strong, .race-link:hover) { color: #ff6575; }
.race-index a:focus-visible { outline: 2px solid #ff6575; outline-offset: 3px; }
@media (max-width: 42rem) {
  .race-index li { grid-template-columns: 1.75rem minmax(0, 1fr); }
  .race-index .race-feature { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto; }
  .race-cover { grid-row: auto; }
  .race-mark, .race-feature .race-mark { grid-column: 2; justify-items: start; }
  .race-feature .race-mark { grid-column: auto; }
}
</style>
