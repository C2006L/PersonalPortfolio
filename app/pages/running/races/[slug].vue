<script setup lang="ts">
import KnowledgeFrame from '../../../components/running/knowledge/KnowledgeFrame.vue'
import { racePath, raceSources, runningRaces } from '../../../data/running-races'

definePageMeta({ navSection: 'running', key: route => route.path })

const route = useRoute()
const race = runningRaces.find(item => item.slug === route.params.slug)
if (!race) throw createError({ statusCode: 404, statusMessage: 'Race not found', fatal: true })

const seriesJournal = race.series ? race.journal : undefined
const seriesTitle = seriesJournal?.title.match(/^([^：]+：)(.+)$/)
useSeoMeta({ title: (race.journal?.title ?? race.title) + ' · NakiTong Running', description: race.summary })
</script>

<template>
  <KnowledgeFrame>
    <article class="race-article" aria-labelledby="race-title">
      <header class="race-mast" :class="{ 'race-series-mast': seriesJournal }">
        <div class="knowledge-frame race-mast-body" :class="{ 'with-cover': race.cover }">
          <div>
            <NuxtLink class="race-return" to="/running#race-archive">← 返回比赛档案</NuxtLink>
            <p v-if="race.series" class="knowledge-kicker race-kicker race-series-kicker">{{ race.series.label }}</p>
            <p v-else class="knowledge-kicker race-kicker" lang="en">05 / RACE ARCHIVE</p>
            <p class="race-place">{{ race.displayPeriod }} · {{ race.location }}</p>
            <h1 id="race-title">
              <template v-if="seriesTitle"><span>{{ seriesTitle[1] }}</span><span>{{ seriesTitle[2] }}</span></template>
              <template v-else>{{ seriesJournal?.title ?? race.title }}</template>
            </h1>
            <p class="race-deck">{{ race.summary }}</p>
            <p class="race-hero-result"><strong>{{ race.headline.value }}</strong><span>{{ race.headline.label }}</span></p>
          </div>
          <figure v-if="race.cover" class="race-hero-image">
            <img :src="race.cover.src" :alt="race.cover.alt" :width="race.cover.width" :height="race.cover.height">
          </figure>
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
              <dl class="race-results">
                <div v-if="edition.team"><dt>队伍</dt><dd>{{ edition.team }}</dd></div>
                <div v-if="edition.role"><dt>个人角色</dt><dd>{{ edition.role }}</dd></div>
                <div v-for="metric in edition.results" :key="metric.label">
                  <dt>{{ metric.label }}</dt><dd>{{ metric.value }} <small>{{ raceSources[metric.source] }}</small></dd>
                </div>
              </dl>
              <div v-if="edition.splits?.length" class="splits">
                <h4>分段</h4>
                <dl class="race-results">
                  <div v-for="split in edition.splits" :key="split.distance"><dt>{{ split.distance }}</dt><dd>{{ split.result }}</dd></div>
                </dl>
              </div>
            </section>
          </div>
        </section>

        <section class="knowledge-section report-section" :class="{ 'journal-report': race.journal }" aria-labelledby="race-story">
          <header><p class="knowledge-kicker" lang="en"><b>02</b> RACE NOTES</p><h2 id="race-story" class="knowledge-heading">比赛回顾</h2></header>
          <div v-if="race.journal" class="race-journal">
            <h3 v-if="!seriesJournal" class="journal-title">{{ race.journal.title }}</h3>
            <section v-for="part in race.journal.sections" :key="part.title" class="journal-part"
              :class="{ 'journal-portrait': part.photo && part.photo.width < part.photo.height }">
              <div class="journal-prose">
                <component :is="seriesJournal ? 'h3' : 'h4'">{{ part.title }}</component>
                <p v-for="paragraph in part.paragraphs" :key="paragraph">{{ paragraph }}</p>
              </div>
              <figure v-if="part.photo" class="journal-photo">
                <a :href="part.photo.src" target="_blank" rel="noopener" :aria-label="'在新标签页查看大图：' + part.photo.caption">
                  <img :src="part.photo.src" :alt="part.photo.alt" :width="part.photo.width" :height="part.photo.height" loading="lazy" decoding="async">
                </a>
                <figcaption>{{ part.photo.caption }}</figcaption>
              </figure>
            </section>
          </div>
          <dl v-else-if="race.story" class="race-story">
            <div><dt>赛前</dt><dd>{{ race.story.before }}</dd></div>
            <div><dt>比赛过程</dt><dd>{{ race.story.during }}</dd></div>
            <div><dt>赛后</dt><dd>{{ race.story.after }}</dd></div>
          </dl>
          <p v-else class="race-note">赛前状态、比赛过程和复盘将随正式赛记补充。</p>
        </section>

        <section class="knowledge-section report-section" aria-labelledby="race-evidence">
          <header><p class="knowledge-kicker" lang="en"><b>03</b> SOURCES</p><h2 id="race-evidence" class="knowledge-heading">数据证据</h2></header>
          <ul class="race-evidence" role="list">
            <li v-for="edition in race.editions" :key="edition.title">
              <h3 v-if="race.editions.length > 1">{{ edition.title }}</h3>
              <div :class="{ 'race-evidence-pair': edition.evidence.some(item => item.source === 'certificate') }">
                <div v-for="item in edition.evidence" :key="item.description"
                  :class="{ 'race-certificate': item.source === 'certificate' }">
                  <p><b>{{ item.title ?? raceSources[item.source] }}</b>{{ item.description }}</p>
                  <figure v-if="item.image" class="evidence-image">
                    <img :src="item.image.src" :alt="item.image.alt" :width="item.image.width" :height="item.image.height" loading="lazy">
                    <figcaption>{{ item.image.caption }}</figcaption>
                  </figure>
                </div>
              </div>
            </li>
          </ul>
        </section>

        <section v-if="!seriesJournal || race.gallery?.length" class="knowledge-section report-section" aria-labelledby="race-gallery">
          <header>
            <p class="knowledge-kicker" lang="en"><b>04</b> {{ race.journal ? 'FINISH RECORD' : 'GALLERY' }}</p>
            <h2 id="race-gallery" class="knowledge-heading">{{ race.journal ? '完赛记录' : '图集' }}</h2>
          </header>
          <div v-if="race.journal && race.gallery?.length" class="journal-finish">
            <p class="journal-finish-mark"><strong>{{ race.headline.value }}</strong><span>{{ race.headline.label }}</span></p>
            <div class="journal-medals">
              <figure v-for="photo in race.gallery" :key="photo.src" :style="{ '--photo-ratio': photo.width / photo.height }">
                <a :href="photo.src" target="_blank" rel="noopener" :aria-label="'在新标签页查看大图：' + photo.caption">
                  <img :src="photo.src" :alt="photo.alt" :width="photo.width" :height="photo.height" loading="lazy" decoding="async">
                </a>
                <figcaption>{{ photo.caption }}</figcaption>
              </figure>
            </div>
          </div>
          <div v-else-if="race.gallery?.length" class="race-gallery">
            <figure v-for="photo in race.gallery" :key="photo.src">
              <img :src="photo.src" :alt="photo.alt" :width="photo.width" :height="photo.height" loading="lazy">
              <figcaption>{{ photo.caption }}</figcaption>
            </figure>
          </div>
          <p v-else class="race-note">赛场照片和可公开的成绩凭证待补。</p>
        </section>

        <section v-if="!race.journal" class="knowledge-section report-section" aria-labelledby="race-reflection">
          <header><p class="knowledge-kicker" lang="en"><b>05</b> REFLECTION</p><h2 id="race-reflection" class="knowledge-heading">我的总结</h2></header>
          <div>
            <p class="report-lede">{{ race.reflection }}</p>
            <p v-if="race.series"><ProjectRouteLink class="knowledge-link race-series-link" :to="racePath(race.series.related)">{{ race.series.relatedLabel }} ↗</ProjectRouteLink></p>
            <NuxtLink class="knowledge-link race-back" to="/running#race-archive">← 返回比赛档案</NuxtLink>
          </div>
        </section>
        <div v-else class="journal-footer">
          <NuxtLink class="knowledge-link race-back" to="/running#race-archive">← 返回比赛档案</NuxtLink>
          <ProjectRouteLink v-if="race.series" class="knowledge-link race-series-link" :to="racePath(race.series.related)">{{ race.series.relatedLabel }} ↗</ProjectRouteLink>
        </div>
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
.race-mast h1 { font-size: clamp(2.05rem, 5vw, 4.6rem); line-height: 1.1; letter-spacing: -.05em; }
.race-deck { max-width: 36rem; margin-top: .75rem; font-size: .96rem; line-height: 1.7; }
.race-hero-result { display: flex; flex-wrap: wrap; align-items: baseline; gap: .15rem .7rem; margin-top: .8rem; }
.race-hero-result strong { color: #ff6575; font: 700 clamp(2.5rem, 6vw, 5.3rem)/1 var(--knowledge-display); }
.race-hero-result span { font-size: .85rem; }
.race-series-mast .race-hero-result strong { font-size: clamp(1.62rem, 3.15vw, 2.6rem); }
.race-mast .knowledge-kicker.race-series-kicker { color: #ff6575; }
.race-series-mast h1 { font-size: clamp(1.7rem, 3.5vw, 3.1rem); text-wrap: balance; }
.race-series-mast h1 span { display: block; }
.race-series-mast .race-hero-image img { max-height: none; object-fit: contain; }
.race-hero-image { margin: 0; }
.race-hero-image img, .race-gallery img { display: block; width: 100%; height: auto; }
.race-report .knowledge-section:first-child { border-top: none; }
.report-section { display: grid; grid-template-columns: minmax(0, .85fr) minmax(0, 2.15fr); gap: 1rem clamp(1.3rem, 5vw, 5.5rem); line-height: 1.65; }
.report-lede { font-weight: 700; }
.race-edition + .race-edition { margin-top: 1.3rem; }
.report-lede + .race-edition { margin-top: .6rem; }
.race-edition h3, .race-evidence h3 { font-size: 1.08rem; line-height: 1.4; }
.race-note, .race-results small, figcaption { color: var(--knowledge-muted); font-size: .86rem; }
.race-results, .race-story { margin: .45rem 0 0; }
.race-results > div, .race-story > div { display: grid; grid-template-columns: minmax(6rem, .9fr) minmax(0, 1.6fr); gap: .2rem .65rem; padding-block: .44rem; border-top: 1px solid var(--knowledge-rule); }
.race-results dt, .race-story dt { color: var(--knowledge-muted); font-size: .88rem; font-weight: 700; }
.race-results dd, .race-story dd { margin: 0; }
.race-results dd { display: flex; align-items: baseline; flex-wrap: wrap; gap: 0 .65rem; font-weight: 700; }
.race-results small { font-weight: 400; }
.race-evidence { margin: 0; padding: 0; list-style: none; }
.race-evidence li + li { padding-top: .75rem; border-top: 1px solid var(--knowledge-rule); margin-top: .75rem; }
.race-evidence p { margin-top: .3rem; }
.race-evidence b { display: inline-block; margin-inline-end: .55rem; color: var(--knowledge-red); font-size: .84rem; }
.race-evidence-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .8rem 1.3rem; }
.race-evidence-pair > :not(.race-certificate) { grid-column: 1 / -1; }
.race-certificate { border-top: 1px solid var(--knowledge-rule); padding-top: .4rem; }
.evidence-image { max-width: 29rem; margin: .45rem 0; }
.evidence-image img { display: block; max-width: 100%; height: auto; }
.race-gallery { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; gap: 1rem; }
.race-gallery figure { margin: 0; }
.race-gallery img { aspect-ratio: 4/3; object-fit: cover; object-position: center 55%; }
figcaption { margin-top: .35rem; }
.race-back { display: inline-flex; min-height: 2.75rem; align-items: center; margin-top: .4rem; }
.race-brief { margin-bottom: .9rem; }
.race-journal { min-width: 0; }
.journal-title { margin: 0 0 1.3rem; font-size: clamp(1.5rem, 3vw, 2.5rem); line-height: 1.3; letter-spacing: -.035em; }
.journal-part + .journal-part { margin-top: clamp(1.35rem, 3vw, 2.6rem); padding-top: clamp(1.05rem, 2.3vw, 1.9rem); border-top: 1px solid var(--knowledge-rule); }
.journal-prose { max-width: 40rem; font-size: clamp(.99rem, 1.2vw, 1.09rem); line-height: 1.86; }
.journal-prose :is(h3, h4) { margin: 0 0 .65rem; color: var(--knowledge-ink); font-size: clamp(1.1rem, 1.75vw, 1.38rem); line-height: 1.4; }
.journal-prose p + p { margin-top: .78rem; }
.journal-part:last-child .journal-prose p:last-child { padding-inline-start: .7rem; border-inline-start: 2px solid var(--knowledge-red); font-weight: 700; }
.journal-photo { max-width: 30rem; margin: 1rem 0 0; }
.journal-portrait .journal-photo { max-width: 21rem; }
.journal-photo a, .journal-medals a { display: block; }
.journal-photo img, .journal-medals img { display: block; width: 100%; height: auto; object-fit: contain; }
.journal-photo figcaption, .journal-medals figcaption { margin-top: .45rem; }
.journal-photo a:focus-visible, .journal-medals a:focus-visible { outline: 2px solid var(--knowledge-red); outline-offset: 3px; }
.journal-finish { min-width: 0; }
.journal-finish-mark { display: flex; align-items: baseline; flex-wrap: wrap; gap: .2rem .6rem; margin-bottom: .8rem; }
.journal-finish-mark strong { color: var(--knowledge-red); font: 700 clamp(1.65rem, 4vw, 2.7rem)/1 var(--knowledge-display); }
.journal-finish-mark span { font-size: .88rem; }
.journal-medals { display: flex; align-items: start; gap: clamp(.65rem, 2vw, 1rem); }
.journal-medals figure { flex: var(--photo-ratio) 1 0; min-width: 0; margin: 0; }
.journal-footer { display: flex; flex-wrap: wrap; align-items: baseline; gap: .2rem 1.2rem; padding-block: .55rem 1.9rem; border-top: 1px solid var(--knowledge-rule); }
.race-series-link { display: inline-flex; align-items: center; min-height: 2.75rem; }
@media (min-width: 62rem) {
  .journal-report { grid-template-columns: minmax(8rem, .55fr) minmax(0, 2.45fr); }
  .journal-portrait { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, .65fr); align-items: start; gap: clamp(1rem, 3vw, 2rem); }
  .journal-portrait .journal-photo { margin: 0; }
}
@media (max-width: 46rem) {
  .race-mast-body.with-cover, .report-section { grid-template-columns: minmax(0, 1fr); }
  .race-hero-image img { max-height: 21rem; object-fit: cover; object-position: center 63%; }
}
@media (max-width: 34rem) {
  .race-story > div { grid-template-columns: minmax(0, 1fr); }
  .race-gallery { grid-template-columns: minmax(0, 1fr); }
  .race-hero-image img { max-height: 14rem; }
  .race-results small { width: 100%; }
  .journal-medals { gap: .65rem; }
  .race-evidence-pair { grid-template-columns: minmax(0, 1fr); }
}
</style>
