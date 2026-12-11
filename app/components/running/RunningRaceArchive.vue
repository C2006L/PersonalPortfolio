<script setup lang="ts">
import { raceArchive, racePath } from '../../data/running-races'
import RacePhoto from './RacePhoto.vue'

const featured = raceArchive.find(race => race.slug === 'xianlin-half-2026')
const relaySeries = raceArchive.filter(race => race.series).reverse()
const raceRecords = raceArchive.filter(race => race !== featured && !race.series)
</script>

<template>
  <div class="race-archive-list">
    <article v-if="featured" class="race-feature" aria-labelledby="featured-race-title">
      <RacePhoto v-if="featured.gallery?.[0]" class="race-cover" :photo="featured.gallery[0]" hide-caption />
      <div class="race-copy">
        <p class="archive-kicker">精选赛记</p>
        <p class="race-meta">{{ featured.displayPeriod }} · {{ featured.location }}</p>
        <h3 id="featured-race-title">{{ featured.title }}</h3>
        <p class="race-summary">{{ featured.summary }}</p>
        <p class="race-mark"><strong>{{ featured.headline.value }}</strong><span>{{ featured.headline.label }}</span></p>
        <ProjectRouteLink class="race-link" :to="racePath(featured.slug)" :aria-label="`查看赛记 · ${featured.title}`">查看赛记 <span aria-hidden="true">↗</span></ProjectRouteLink>
      </div>
    </article>

    <section id="gaobai-series" class="archive-section" aria-labelledby="gaobai-series-title">
      <p class="archive-kicker" lang="en">GAOBAI RELAY</p>
      <h3 id="gaobai-series-title">高百系列</h3>
      <p class="archive-intro">从带队参加济南站，到代表山大站上上海总决赛。</p>
      <ol class="series-index" role="list">
        <li v-for="(race, index) in relaySeries" :key="race.slug">
          <ProjectRouteLink :to="racePath(race.slug)" class="series-link">
            <span class="race-number" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
            <span class="race-meta">{{ race.displayPeriod }} · {{ race.location }}</span>
            <strong>{{ race.title }}</strong>
            <span class="race-summary">{{ race.summary }}</span>
            <span class="series-arrow" aria-hidden="true">↗</span>
          </ProjectRouteLink>
        </li>
      </ol>
    </section>

    <section class="archive-section" aria-labelledby="race-records-title">
      <h3 id="race-records-title">其他赛事记录</h3>
      <ul class="race-index" role="list">
        <li v-for="race in raceRecords" :key="race.slug">
          <div class="race-copy">
            <p class="race-meta">{{ race.displayPeriod }} · {{ race.location }}</p>
            <h4>{{ race.title }}</h4>
            <p class="race-discipline">{{ race.discipline }}</p>
            <ProjectRouteLink class="race-link" :to="racePath(race.slug)" :aria-label="`${race.journal ? '查看赛记' : '查看档案'} · ${race.title}`">
              {{ race.journal ? '查看赛记' : '查看档案' }} <span aria-hidden="true">↗</span>
            </ProjectRouteLink>
          </div>
          <p class="race-mark"><strong>{{ race.headline.value }}</strong><span>{{ race.archiveNote ?? race.headline.label }}</span></p>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.race-archive-list { margin-top: clamp(1rem, 3vw, 2rem); }
.archive-section { margin-top: clamp(1.75rem, 4vw, 3rem); scroll-margin-top: 5.5rem; }
.archive-section h3 { margin: .3rem 0; font-size: clamp(1.45rem, 2.6vw, 2rem); }
.archive-intro { margin-block: .45rem .9rem; color: var(--running-muted); line-height: 1.65; }
.archive-kicker { color: var(--running-red); font: 700 .85rem/1.25 var(--running-display); letter-spacing: .08em; }
.race-index, .series-index { margin: .7rem 0 0; padding: 0; list-style: none; }
.race-index li { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: start; gap: .6rem 1rem; padding-block: clamp(.75rem, 1.5vw, 1.15rem); border-top: 1px solid var(--running-rule); }
.race-feature { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(1rem, 3vw, 2.5rem); align-items: center; padding: clamp(1rem, 2.8vw, 2.25rem); border-top: 3px solid var(--running-red); background: var(--black); color: var(--paper); }
.race-cover { width: 100%; }
.race-cover :deep(img) { aspect-ratio: 1.65; object-fit: cover; object-position: 50% 60%; }
.race-number { color: var(--running-red); font: 700 1.5rem/1 var(--running-display); }
.race-feature h3, .race-index h4 { margin: .23rem 0; font-size: clamp(1.13rem, 2.5vw, 2.1rem); line-height: 1.2; }
.race-index h4 { font-size: clamp(1.08rem, 1.65vw, 1.4rem); }
.race-meta, .race-discipline, .race-mark span { color: var(--running-muted); font-size: .82rem; line-height: 1.55; }
.race-feature :is(.race-meta, .race-discipline, .race-mark span) { color: #e3d6c4; }
.race-feature .race-meta { margin-top: .4rem; }
.race-feature .archive-kicker { color: #ff8792; }
.race-summary { margin-top: .45rem; font-size: .93rem; line-height: 1.65; }
.race-link { display: inline-flex; align-items: center; min-height: 2.75rem; gap: .4rem; font-weight: 700; font-size: .88rem; text-decoration: underline; text-decoration-color: var(--running-red); text-underline-offset: .23em; }
.race-link:hover { color: var(--running-red); }
.race-mark { display: grid; justify-items: end; gap: .2rem; }
.race-mark strong { color: var(--running-red); font: 700 clamp(1.45rem, 3.5vw, 2.2rem)/1.05 var(--running-display); }
.race-feature .race-mark { display: flex; flex-wrap: wrap; align-items: baseline; gap: .35rem .6rem; margin-top: .85rem; }
.race-feature .race-mark strong { font-size: clamp(2rem, 4vw, 3.55rem); }
.race-feature :is(.race-mark strong, .race-link:hover) { color: #ff6575; }
.series-index { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 clamp(.75rem, 2vw, 1.5rem); }
.series-link { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-content: start; gap: .2rem .45rem; height: 100%; padding-block: .8rem; border-top: 2px solid var(--running-red); }
.series-link > :not(.series-arrow) { grid-column: 1; }
.series-link strong { font-size: clamp(1rem, 1.8vw, 1.25rem); line-height: 1.4; }
.series-link .race-summary { color: var(--running-muted); margin-top: .1rem; }
.series-arrow { grid-column: 2; grid-row: 1; color: var(--running-red); }
.series-link:hover strong { color: var(--running-red); text-decoration: underline; }
.race-archive-list a:focus-visible { outline: 2px solid #ff6575; outline-offset: 3px; }
@media (max-width: 42rem) {
  .race-feature, .series-index { grid-template-columns: minmax(0, 1fr); }
  .race-index li { grid-template-columns: minmax(0, 1fr) minmax(5rem, auto); }
  .race-mark { text-align: end; }
}
</style>
