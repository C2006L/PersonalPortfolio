<script setup lang="ts">
import KnowledgeStartHere from './knowledge/KnowledgeStartHere.vue'
import { articlePath, danielsArticles, danielsRoot, knowledgeRoot } from '../../data/running-knowledge/articles'
import { topicArticles } from '../../data/running-knowledge/topics'
import { knowledgeCategories } from '../../data/running-knowledge/paths'
import { articleReadingLabel, knowledgeReadError, useKnowledgeReading } from '../../composables/useKnowledgeReading'

const { status, readState } = useKnowledgeReading()
const readingLists = [
  { title: '推荐阅读', articles: danielsArticles.filter(article => article.slug === 'vdot' || article.slug === 'e-running') },
  { title: '最近更新', articles: topicArticles.filter(article => article.slug === 'long-run' || article.slug === 'half-marathon') }
]
</script>

<template>
  <div class="knowledge-overview">
    <KnowledgeStartHere />

    <div class="knowledge-branches">
      <section class="knowledge-branch" aria-labelledby="running-daniels-title">
        <p class="knowledge-eyebrow" lang="en">DANIELS RUNNING FORMULA</p>
        <h3 id="running-daniels-title">丹尼尔斯训练体系</h3>
        <p class="branch-intro">用近期比赛成绩估算 VDOT，再结合训练条件选择配速。每篇文章讲清课次的目的、执行方式和常见错误。</p>
        <ul class="daniels-index" role="list">
          <li v-for="article in danielsArticles" :key="article.slug">
            <NuxtLink :to="articlePath(article.slug)">
              <b lang="en">{{ article.code }}</b>
              <span>{{ article.code === 'VDOT' ? '能力评估与训练配速参考' : article.title.split(' · ')[1] }}</span>
              <small v-if="article.code !== 'VDOT'" lang="en">{{ article.englishTitle }}</small>
              <span class="row-arrow" aria-hidden="true">↗</span>
            </NuxtLink>
          </li>
        </ul>
        <NuxtLink class="overview-link" :to="danielsRoot">查看丹尼尔斯体系导览 <span aria-hidden="true">↗</span></NuxtLink>
      </section>

      <section class="knowledge-branch" aria-labelledby="running-science-title">
        <p class="knowledge-eyebrow" lang="en">RUNNING SCIENCE</p>
        <h3 id="running-science-title">跑步训练科学</h3>
        <p class="branch-intro">从生理指标、长距离到补给与比赛准备，按主题读训练原理与研究证据。</p>
        <ol class="science-index" role="list">
          <li v-for="(category, index) in knowledgeCategories" :key="category.english">
            <b lang="en" aria-hidden="true">0{{ index + 1 }}</b>
            <span>{{ category.title }}</span>
            <div class="science-links">
              <NuxtLink v-for="link in category.links" :key="link.label" class="overview-link"
                :to="articlePath(link.slug) + (link.anchor ? '#' + link.anchor : '')"
              >{{ link.label }} <span aria-hidden="true">↗</span></NuxtLink>
            </div>
          </li>
        </ol>
      </section>
    </div>

    <div class="reading-preview">
      <section v-for="list in readingLists" :key="list.title" :aria-label="list.title">
        <h3>{{ list.title }}</h3>
        <ul role="list">
          <li v-for="article in list.articles" :key="article.slug">
            <h4><NuxtLink class="overview-link" :to="articlePath(article.slug)">{{ article.title }} <span aria-hidden="true">↗</span></NuxtLink></h4>
            <p class="reading-meta">
              {{ article.difficulty }} · 约 {{ article.minutes }} 分钟<span
                v-if="readState === 'ready'" class="reading-status"
                :data-read="status[article.slug]?.read === true"
              > · {{ articleReadingLabel(status[article.slug]) }}</span>
            </p>
            <p class="reading-summary">{{ article.summary }}</p>
          </li>
        </ul>
      </section>
    </div>
    <p v-if="readState === 'error'" class="reading-meta">{{ knowledgeReadError }}</p>
    <footer class="knowledge-footer">
      <NuxtLink class="overview-link" :to="knowledgeRoot + '#knowledge-articles'">查找全部文章 <span aria-hidden="true">↗</span></NuxtLink>
      <NuxtLink class="overview-link" :to="knowledgeRoot + '/favorites'">我的本机收藏 <span aria-hidden="true">↗</span></NuxtLink>
    </footer>
  </div>
</template>

<style scoped>
.knowledge-overview { display: grid; gap: clamp(1.7rem, 4vw, 3.6rem); margin-top: clamp(1.4rem, 3vw, 2.6rem); }
.knowledge-branches, .reading-preview { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(1.5rem, 6vw, 6rem); }
.knowledge-branch, .reading-preview > section { border-top: 1px solid var(--running-ink); padding-top: .9rem; }
.knowledge-eyebrow { color: var(--running-red); font: 700 .88rem/1.25 var(--running-display); letter-spacing: .115em; }
.knowledge-branch h3, .reading-preview h3 { margin-block: .28rem .48rem; font-size: clamp(1.18rem, 2.2vw, 1.6rem); line-height: 1.35; }
.branch-intro, .reading-summary { font-size: .9rem; line-height: 1.65; color: var(--running-muted); }
.daniels-index, .science-index, .reading-preview ul { list-style: none; padding: 0; margin: .8rem 0 .4rem; }
.daniels-index li, .science-index li, .reading-preview li { border-top: 1px solid var(--running-rule); }
.daniels-index a { display: grid; grid-template-columns: 2.8rem minmax(0, 1fr) auto 1rem; align-items: baseline; gap: .3rem .5rem; padding-block: .58rem; font-size: .92rem; font-weight: 700; }
.daniels-index a:hover, .overview-link:hover { color: var(--running-red); }
.daniels-index b, .science-index b { font: 700 1.02rem/1.25 var(--running-display); color: var(--running-red); }
.daniels-index small { color: var(--running-muted); font: 500 .83rem/1.25 var(--running-display); }
.row-arrow { grid-column: -2; color: var(--running-red); }
.overview-link { font-weight: 700; text-decoration: underline; text-decoration-color: var(--running-red); text-underline-offset: .23em; }
.knowledge-overview :is(a, button):focus-visible { outline: 2px solid var(--running-red); outline-offset: 2px; }
.science-index li { display: grid; grid-template-columns: 1.45rem minmax(0, 1fr); gap: .18rem .55rem; align-items: baseline; padding-block: .42rem; font-size: .92rem; }
.science-index li > span { font-weight: 700; }
.science-links { grid-column: 2; display: flex; flex-wrap: wrap; gap: .2rem .9rem; font-size: .82rem; }
.reading-preview li { padding-block: .68rem; }
.reading-preview li h4 { margin: 0; font-size: 1.02rem; line-height: 1.45; }
.reading-meta { margin-block: .28rem; color: var(--running-muted); font-size: .83rem; line-height: 1.5; }
.reading-status[data-read="true"] { color: var(--running-red); font-weight: 700; }
.knowledge-footer { display: flex; flex-wrap: wrap; gap: .5rem 1.25rem; margin-top: -1rem; }
.knowledge-footer a { display: inline-flex; align-items: center; gap: .24rem; min-height: 2.75rem; }
@media (max-width: 55rem) {
  .knowledge-branches { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 40rem) {
  .reading-preview { grid-template-columns: minmax(0, 1fr); }
  .daniels-index a { grid-template-columns: 2.55rem minmax(0, 1fr) 1rem; }
  .daniels-index small { grid-column: 2; grid-row: 2; }
  .row-arrow { grid-row: 1; }
  .science-links a { padding-block: .2rem; }
}
</style>
