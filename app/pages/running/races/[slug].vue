<script setup lang="ts">
import KnowledgeFrame from '../../../components/running/knowledge/KnowledgeFrame.vue'
import RacePhoto from '../../../components/running/RacePhoto.vue'
import { raceArchive, racePath, raceSources } from '../../../data/running-races'

definePageMeta({ navSection: 'running', key: route => route.path })

const route = useRoute()
const raceIndex = raceArchive.findIndex(item => item.slug === route.params.slug)
const race = raceArchive[raceIndex]
if (!race) throw createError({ statusCode: 404, statusMessage: 'Race not found', fatal: true })

const title = race.journal?.title ?? race.title
const titleParts = title.match(/^([^：]+：)(.+)$/)
const portraitCover = race.cover && race.cover.height > race.cover.width
const evidence = race.editions.filter(edition => edition.evidence.length)
const previousRace = raceArchive[raceIndex + 1]
const nextRace = raceArchive[raceIndex - 1]
const previous = race.series ? race.series.previous : previousRace && { slug: previousRace.slug, label: previousRace.title }
const next = race.series ? race.series.next : nextRace && { slug: nextRace.slug, label: nextRace.title }
const bilibiliFilm = race.film && 'bvid' in race.film && {
  player: `https://player.bilibili.com/player.html?bvid=${race.film.bvid}&page=1&high_quality=1&danmaku=0&autoplay=0`,
  watch: `https://www.bilibili.com/video/${race.film.bvid}/`
}
const localFilm = race.film && 'src' in race.film ? race.film : undefined
const sectionNumber = (position: number) => String(position).padStart(2, '0')
const nextSection = 2 + Number(Boolean(race.journal))
const evidenceSection = nextSection + Number(Boolean(race.film))
const finishSection = evidenceSection + Number(Boolean(evidence.length))
useSeoMeta({ title: title + ' · NakiTong Running', description: race.summary })
</script>

<template>
  <KnowledgeFrame>
    <article class="race-article" :class="{ 'race-article--final': race.slug === 'college-relay' }" aria-labelledby="race-title">
      <header class="race-mast" :class="{ 'race-series-mast': race.series }">
        <div class="knowledge-frame race-mast-body" :class="{ 'with-cover': race.cover }">
          <div>
            <NuxtLink class="race-return" to="/running#race-archive">← 返回比赛档案</NuxtLink>
            <p v-if="race.series" class="knowledge-kicker race-kicker race-series-kicker">{{ race.series.label }}</p>
            <p v-else class="knowledge-kicker race-kicker" lang="en">03 / RACE ARCHIVE</p>
            <p class="race-place">{{ race.displayPeriod }} · {{ race.location }}</p>
            <h1 id="race-title" :class="{ 'race-journal-heading': race.journal }">
              <template v-if="titleParts"><span>{{ titleParts[1] }}</span><span>{{ titleParts[2] }}</span></template>
              <template v-else>{{ title }}</template>
            </h1>
            <p class="race-deck">{{ race.summary }}</p>
            <p class="race-hero-result"><strong>{{ race.headline.value }}</strong><span>{{ race.headline.label }}</span></p>
          </div>
          <RacePhoto v-if="race.cover" class="race-hero-image" :class="{ 'race-hero-image--portrait': portraitCover }"
            :photo="race.cover" eager enlarge />
        </div>
      </header>

      <div class="knowledge-frame race-report">
        <section class="knowledge-section report-section" aria-labelledby="race-info">
          <header><p class="knowledge-kicker" lang="en"><b>01</b> RACE DATA</p><h2 id="race-info" class="knowledge-heading">比赛信息</h2></header>
          <div>
            <p class="report-lede">{{ race.discipline }}</p>
            <dl v-if="race.journal?.goal || race.journal?.companions?.length" class="race-results race-brief">
              <div v-if="race.journal.goal"><dt>赛前目标</dt><dd>{{ race.journal.goal }}</dd></div>
              <div v-if="race.journal.companions?.length"><dt>同行同学</dt><dd>{{ race.journal.companions.join('、') }}</dd></div>
            </dl>
            <section v-for="edition in race.editions" :key="edition.title" class="race-edition">
              <h3>{{ edition.title }}</h3>
              <p class="race-note">{{ edition.when }}<template v-if="edition.location"> · {{ edition.location }}</template></p>
              <h4 v-if="edition.results.length && edition.deviceResults" class="race-result-heading">赛事数据</h4>
              <dl v-if="edition.results.length || edition.team || edition.role" class="race-results">
                <div v-if="edition.team"><dt>队伍</dt><dd>{{ edition.team }}</dd></div>
                <div v-if="edition.role"><dt>个人角色</dt><dd>{{ edition.role }}</dd></div>
                <div v-for="metric in edition.results" :key="metric.label">
                  <dt>{{ metric.label }}</dt><dd>{{ metric.value }} <small>{{ raceSources[metric.source] }}</small></dd>
                </div>
              </dl>
              <template v-if="edition.deviceResults">
                <h4 class="race-result-heading">个人设备数据</h4>
                <dl class="race-results">
                  <div v-for="metric in edition.deviceResults" :key="metric.label">
                    <dt>{{ metric.label }}</dt><dd>{{ metric.value }} <small>{{ raceSources[metric.source] }}</small></dd>
                  </div>
                </dl>
              </template>
              <div v-if="edition.splits?.length" class="splits">
                <h4>分段</h4>
                <dl class="race-results">
                  <div v-for="split in edition.splits" :key="split.distance"><dt>{{ split.distance }}</dt><dd>{{ split.result }}</dd></div>
                </dl>
              </div>
            </section>
          </div>
        </section>

        <section v-if="race.journal" class="knowledge-section report-section journal-report" aria-labelledby="race-story">
          <header><p class="knowledge-kicker" lang="en"><b>02</b> RACE NOTES</p><h2 id="race-story" class="knowledge-heading">比赛回顾</h2></header>
          <div class="race-journal">
            <section v-for="part in race.journal.sections" :key="part.title" class="journal-part"
              :class="{ 'journal-portrait': part.photo && part.photo.width < part.photo.height }">
              <div class="journal-prose">
                <h3>{{ part.title }}</h3>
                <p v-for="paragraph in part.paragraphs" :key="paragraph">{{ paragraph }}</p>
              </div>
              <RacePhoto v-if="part.photo" class="journal-photo" :class="{ 'journal-photo--wide': part.widePhoto }" :photo="part.photo" enlarge />
            </section>
          </div>
        </section>

        <section v-if="race.film" class="knowledge-section report-section" aria-labelledby="race-film">
          <header><p class="knowledge-kicker" lang="en"><b>{{ sectionNumber(nextSection) }}</b> RACE FILM</p><h2 id="race-film" class="knowledge-heading">比赛影像</h2></header>
          <div v-if="bilibiliFilm">
            <iframe class="race-film-player" :src="bilibiliFilm.player" :title="`B 站视频：${race.title}`" loading="lazy"
              referrerpolicy="strict-origin-when-cross-origin" allowfullscreen />
            <a class="knowledge-link race-series-link" :href="bilibiliFilm.watch" target="_blank" rel="noopener noreferrer">在 B 站观看 <span aria-hidden="true">↗</span></a>
          </div>
          <figure v-else-if="localFilm" class="race-film-local">
            <video class="race-film-player" controls playsinline preload="none" :poster="localFilm.poster" :width="localFilm.width"
              :height="localFilm.height" :aria-label="localFilm.caption">
              <source :src="localFilm.src" type="video/mp4">
              <a :href="localFilm.src">打开比赛视频</a>
            </video>
            <figcaption>{{ localFilm.caption }}</figcaption>
          </figure>
        </section>

        <section v-if="evidence.length" class="knowledge-section report-section" aria-labelledby="race-evidence">
          <header><p class="knowledge-kicker" lang="en"><b>{{ sectionNumber(evidenceSection) }}</b> SOURCES</p><h2 id="race-evidence" class="knowledge-heading">数据证据</h2></header>
          <ul class="race-evidence" role="list">
            <li v-for="edition in evidence" :key="edition.title">
              <h3 v-if="evidence.length > 1">{{ edition.title }}</h3>
              <div :class="{ 'race-evidence-pair': edition.evidence.filter(item => item.source === 'certificate').length > 1 }">
                <div v-for="item in edition.evidence" :key="item.description"
                  :class="{ 'race-certificate': item.source === 'certificate', 'race-evidence-record': item.image }">
                  <p><b>{{ item.title ?? raceSources[item.source] }}</b>{{ item.description }}</p>
                  <RacePhoto v-if="item.image" class="evidence-image" :photo="item.image" enlarge />
                </div>
              </div>
            </li>
          </ul>
        </section>

        <section v-if="race.gallery?.length" class="knowledge-section report-section" aria-labelledby="race-gallery">
          <header>
            <p class="knowledge-kicker" lang="en"><b>{{ sectionNumber(finishSection) }}</b> FINISH RECORD</p>
            <h2 id="race-gallery" class="knowledge-heading">完赛记录</h2>
          </header>
          <div class="journal-medals" :class="{ 'journal-medals--paired': race.slug === 'qingdao-campus-marathon-2026' }">
            <RacePhoto v-for="photo in race.gallery" :key="photo.src" :photo="photo"
              :style="{ '--photo-ratio': photo.width / photo.height }" enlarge />
          </div>
        </section>

        <nav class="journal-footer" :aria-label="race.series ? '高百系列导航' : '赛事档案导航'">
          <NuxtLink class="knowledge-link race-back" to="/running#race-archive">← 返回比赛档案</NuxtLink>
          <ProjectRouteLink v-if="previous" class="knowledge-link race-series-link" rel="prev" :to="racePath(previous.slug)">上一篇 · {{ previous.label }}</ProjectRouteLink>
          <ProjectRouteLink v-if="next" class="knowledge-link race-series-link" rel="next" :to="racePath(next.slug)">下一篇 · {{ next.label }}</ProjectRouteLink>
        </nav>
      </div>
    </article>
  </KnowledgeFrame>
</template>

<style scoped>
.race-mast { background: var(--black); color: var(--paper); border-bottom: 4px solid var(--red); }
.race-mast-body { display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(1.1rem, 4vw, 4rem); align-items: center; padding-block: clamp(1.3rem, 4.5vw, 3.8rem); }
.race-mast-body.with-cover { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); }
.race-return { display: inline-flex; min-height: 2.75rem; align-items: center; font-size: .88rem; text-decoration: underline; text-decoration-color: #ff6575; text-underline-offset: .23em; }
.race-kicker { color: #ff6575; margin-top: .7rem; }
.race-place { margin-block: .6rem .3rem; color: #e3d6c4; font-size: .88rem; }
.race-mast h1 { font-size: clamp(2rem, 5vw, 4.6rem); line-height: 1.12; letter-spacing: -.05em; text-wrap: balance; }
.race-deck { max-width: 36rem; margin-top: .75rem; font-size: .96rem; line-height: 1.7; }
.race-hero-result { display: flex; flex-wrap: wrap; align-items: baseline; gap: .15rem .7rem; margin-top: .8rem; }
.race-hero-result strong { color: #ff6575; font: 700 clamp(2.5rem, 6vw, 5.3rem)/1 var(--knowledge-display); }
.race-hero-result span { font-size: .85rem; }
.race-series-mast .race-hero-result strong { font-size: clamp(1.62rem, 3.15vw, 2.6rem); }
.race-mast .knowledge-kicker.race-series-kicker { color: #ff6575; }
.race-mast .race-journal-heading { font-size: clamp(1.7rem, 3.5vw, 3.1rem); }
.race-mast h1 span { display: block; }
.race-hero-image { --race-photo-caption: #e3d6c4; }
.race-hero-image--portrait { --race-photo-width: auto; text-align: center; }
.race-hero-image--portrait :deep(img) { max-width: 100%; max-height: clamp(16rem, 32vw, 25rem); margin-inline: auto; }
.race-report .knowledge-section:first-child { border-top: none; }
.report-section { display: grid; grid-template-columns: minmax(0, .85fr) minmax(0, 2.15fr); gap: 1rem clamp(1.3rem, 5vw, 5.5rem); line-height: 1.65; }
.report-lede { font-weight: 700; }
.race-edition + .race-edition { margin-top: 1.3rem; }
.report-lede + .race-edition { margin-top: .6rem; }
.race-edition h3, .race-evidence h3 { font-size: 1.08rem; line-height: 1.4; }
.race-result-heading { margin: 1.15rem 0 .25rem; font-size: .95rem; }
.race-note, .race-results small { color: var(--knowledge-muted); font-size: .86rem; }
.race-results { margin: .45rem 0 0; }
.race-results > div { display: grid; grid-template-columns: minmax(6rem, .9fr) minmax(0, 1.6fr); gap: .2rem .65rem; padding-block: .44rem; border-top: 1px solid var(--knowledge-rule); }
.race-results dt { color: var(--knowledge-muted); font-size: .88rem; font-weight: 700; }
.race-results dd { display: flex; align-items: baseline; flex-wrap: wrap; gap: 0 .65rem; margin: 0; font-weight: 700; }
.race-results small { font-weight: 400; }
.race-evidence { margin: 0; padding: 0; list-style: none; }
.race-evidence li + li { padding-top: .75rem; border-top: 1px solid var(--knowledge-rule); margin-top: .75rem; }
.race-evidence p { margin-top: .3rem; }
.race-evidence b { display: inline-block; margin-inline-end: .55rem; color: var(--knowledge-red); font-size: .84rem; }
.race-evidence-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .8rem 1.3rem; }
.race-evidence-pair > :not(.race-certificate) { grid-column: 1 / -1; }
.race-certificate { border-top: 1px solid var(--knowledge-rule); padding-top: .4rem; }
.race-evidence-record + .race-evidence-record { margin-top: 1.15rem; padding-top: .7rem; border-top: 1px solid var(--knowledge-rule); }
.race-photo.evidence-image { max-width: 36rem; margin: .45rem 0; }
.race-back { display: inline-flex; min-height: 2.75rem; align-items: center; }
.race-brief { margin-bottom: .9rem; }
.race-journal { min-width: 0; }
.journal-part + .journal-part { margin-top: clamp(1.35rem, 3vw, 2.6rem); padding-top: clamp(1.05rem, 2.3vw, 1.9rem); border-top: 1px solid var(--knowledge-rule); }
.journal-prose { max-width: 40rem; font-size: clamp(.99rem, 1.2vw, 1.09rem); line-height: 1.86; }
.journal-prose h3 { margin: 0 0 .65rem; color: var(--knowledge-ink); font-size: clamp(1.1rem, 1.75vw, 1.38rem); line-height: 1.4; }
.journal-prose p + p { margin-top: .78rem; }
.race-article--final .journal-prose { max-width: 45rem; line-height: 1.92; }
.race-article--final .journal-prose p + p { margin-top: 1rem; }
.journal-part:last-child .journal-prose p:last-child { padding-inline-start: .7rem; border-inline-start: 2px solid var(--knowledge-red); font-weight: 700; }
.race-photo.journal-photo { max-width: 30rem; margin: 1rem 0 0; }
.journal-photo.journal-photo--wide { max-width: 40rem; }
.journal-portrait .journal-photo { max-width: 21rem; }
.journal-medals { display: flex; align-items: start; gap: clamp(.65rem, 2vw, 1rem); max-width: 42rem; }
.journal-medals .race-photo { flex: var(--photo-ratio) 1 0; }
.journal-medals--paired { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.journal-medals--paired .race-photo:last-child { grid-column: 1 / -1; max-width: 21rem; }
.journal-footer { display: flex; flex-wrap: wrap; align-items: baseline; gap: .2rem 1.2rem; padding-block: .55rem 1.9rem; border-top: 1px solid var(--knowledge-rule); }
.race-series-link { display: inline-flex; align-items: center; min-height: 2.75rem; }
.race-film-player { display: block; width: 100%; aspect-ratio: 16/9; border: 0; background: var(--black); }
.race-film-local { min-width: 0; margin: 0; }
.race-film-local video { height: auto; }
.race-film-local figcaption { margin-top: .35rem; color: var(--knowledge-muted); font-size: .86rem; }
@media (min-width: 62rem) {
  .journal-report { grid-template-columns: minmax(8rem, .55fr) minmax(0, 2.45fr); }
  .journal-portrait { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, .65fr); align-items: start; gap: clamp(1rem, 3vw, 2rem); }
  .journal-portrait .journal-photo { margin: 0; }
}
@media (max-width: 46rem) {
  .race-mast-body.with-cover, .report-section { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 34rem) {
  .race-results small { width: 100%; }
  .journal-medals { gap: .65rem; }
  .race-evidence-pair { grid-template-columns: minmax(0, 1fr); }
}
</style>
