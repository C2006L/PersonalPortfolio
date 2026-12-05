<script setup lang="ts">
import KnowledgeFrame from '../../../components/running/knowledge/KnowledgeFrame.vue'
import KnowledgeHero from '../../../components/running/knowledge/KnowledgeHero.vue'
import KnowledgeStartHere from '../../../components/running/knowledge/KnowledgeStartHere.vue'
import { articleCategory, articlePath, danielsArticles, danielsRoot, knowledgeArticles } from '../../../data/running-knowledge/articles'
import { topicArticles } from '../../../data/running-knowledge/topics'
import { knowledgeCategories, knowledgePaths } from '../../../data/running-knowledge/paths'
import { knowledgeSources, runningBooks } from '../../../data/running-knowledge/sources'
import { articleReadingLabel, knowledgeReadError } from '../../../composables/useKnowledgeReading'

definePageMeta({ navSection: 'running' })
useSeoMeta({ title: 'Running Knowledge · NakiTong', description: '从丹尼尔斯训练体系出发，沿学习路径探索配速、恢复与比赛准备。' })

const query = ref('')
const savedOnly = ref(false)
const { status, readState } = useKnowledgeReading()
const visibleArticles = computed(() => {
  const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return knowledgeArticles.filter(article => {
    const record = status.value[article.slug]
    const search = [article.code, article.title, article.englishTitle, articleCategory(article), article.summary, ...article.tags].join(' ').toLowerCase()
    return (!savedOnly.value || record?.saved === true) && terms.every(term => search.includes(term))
  })
})
const articleGroups = computed(() => query.value.trim() || savedOnly.value
  ? [{ label: '', articles: visibleArticles.value }]
  : [
      { label: '推荐阅读', articles: danielsArticles },
      { label: '最近更新', articles: topicArticles }
    ])
</script>

<template>
  <KnowledgeFrame>
    <KnowledgeHero label="03 / TRAINING KNOWLEDGE" title="RUNNING KNOWLEDGE" strap="理解训练，科学奔跑。" strap-lang="zh-CN" subtitle="从基础跑步知识到丹尼尔斯训练体系，再到训练周期、恢复和比赛准备。">
      <a href="#start-here">新手从这里开始 <span aria-hidden="true">↘</span></a>
      <a href="#knowledge-articles">查找知识文章</a>
    </KnowledgeHero>

    <div class="knowledge-frame">
      <nav class="knowledge-crumbs directory" aria-label="知识库目录">
        <NuxtLink class="knowledge-link" to="/running#training-knowledge">← 返回 Running</NuxtLink>
        <a href="#learning-paths">学习路径</a><a href="#featured-system">核心体系</a>
        <a href="#knowledge-categories">专项知识</a><a href="#knowledge-library">参考书目</a>
        <NuxtLink class="knowledge-link" to="/running/knowledge/favorites">我的收藏</NuxtLink>
      </nav>

      <section id="learning-paths" class="knowledge-section">
        <p class="knowledge-kicker" lang="en"><b>01</b> LEARNING PATHS</p>
        <h2 class="knowledge-heading">学习路径</h2>
        <KnowledgeStartHere class="knowledge-start" />
        <div class="learning-list">
          <article v-for="(path, index) in knowledgePaths" :key="path.english" class="learning-path">
            <div><p class="knowledge-kicker" lang="en"><b>PATH 0{{ index + 1 }}</b> {{ path.english }}</p><h3>{{ path.title }}</h3></div>
            <div>
              <p>{{ path.description }}</p>
              <ol>
                <li v-for="step in path.steps" :key="step.label">
                  <NuxtLink class="knowledge-link" :to="articlePath(step.slug) + (step.anchor ? '#' + step.anchor : '')">{{ step.label }}</NuxtLink>
                </li>
              </ol>
            </div>
          </article>
        </div>
      </section>

      <section id="featured-system" class="knowledge-section featured">
        <div>
          <p class="knowledge-kicker" lang="en"><b>02</b> FEATURED TRAINING SYSTEM</p>
          <h2 class="knowledge-heading featured-heading" lang="en">DANIELS<br>RUNNING FORMULA<span>.</span></h2>
          <p class="featured-intro">以近期比赛表现校准强度，用每次训练的目的决定配速、持续时间和恢复。</p>
          <NuxtLink class="knowledge-link" :to="danielsRoot">阅读体系导览 ↗</NuxtLink>
        </div>
        <ol class="system-units">
          <li v-for="article in danielsArticles" :key="article.slug">
            <NuxtLink :to="articlePath(article.slug)">
              <b class="unit-code" lang="en">{{ article.code }}</b>
              <span><strong>{{ article.title }}</strong><small>{{ article.purpose }}。{{ article.quick.definition }}</small></span>
              <span aria-hidden="true" class="unit-arrow">↗</span>
            </NuxtLink>
          </li>
        </ol>
      </section>

      <section id="knowledge-categories" class="knowledge-section">
        <p class="knowledge-kicker" lang="en"><b>03</b> RUNNING SCIENCE</p>
        <h2 class="knowledge-heading">跑步训练科学</h2>
        <div class="category-list">
          <article v-for="(category, index) in knowledgeCategories" :key="category.english" class="category" :class="{ 'primary-category': index === 0 }">
            <div><p class="knowledge-kicker" lang="en"><b>0{{ index + 1 }}</b>{{ category.english }}</p><h3>{{ category.title }}</h3></div>
            <div>
              <p>{{ category.topics }}</p>
              <NuxtLink v-for="link in category.links" :key="link.label" class="knowledge-link" :to="articlePath(link.slug) + (link.anchor ? '#' + link.anchor : '')">{{ link.label }} ↗</NuxtLink>
            </div>
          </article>
        </div>
      </section>

      <section id="knowledge-articles" class="knowledge-section">
        <p class="knowledge-kicker" lang="en"><b>04</b> ARTICLE INDEX</p>
        <h2 class="knowledge-heading">最近更新与推荐阅读</h2>
        <div class="knowledge-search" role="search" aria-label="站内知识文章">
          <label for="local-knowledge-search">搜索文章</label>
          <input id="local-knowledge-search" v-model="query" type="search" placeholder="例如：VDOT、乳酸阈值、恢复">
          <label class="saved-filter"><input v-model="savedOnly" type="checkbox"> 仅看本机收藏</label>
          <NuxtLink class="knowledge-link" to="/running/knowledge/favorites">我的收藏 ↗</NuxtLink>
        </div>
        <p v-if="savedOnly && readState !== 'ready'" class="search-count" role="status">
          {{ readState === 'error' ? knowledgeReadError : '正在读取本机收藏。' }}
        </p>
        <template v-else>
          <p class="search-count" aria-live="polite">{{ visibleArticles.length }} 篇文章</p>
          <div v-for="group in articleGroups" :key="group.label" class="article-group">
            <h3 v-if="group.label">{{ group.label }}</h3>
            <ul class="article-index">
              <li v-for="article in group.articles" :key="article.slug">
                <h4><NuxtLink class="knowledge-link" :to="articlePath(article.slug)">{{ article.title }} ↗</NuxtLink></h4>
                <p class="article-meta">{{ articleCategory(article) }} · {{ article.difficulty }} · 约 {{ article.minutes }} 分钟<span v-if="readState === 'ready'"> · {{ articleReadingLabel(status[article.slug]) }}</span></p>
                <p>{{ article.summary }}</p>
              </li>
            </ul>
          </div>
          <p v-if="!visibleArticles.length">暂无符合条件的文章。</p>
        </template>
      </section>

      <section id="knowledge-library" class="knowledge-section">
        <p class="knowledge-kicker" lang="en"><b>05</b> READING LIBRARY</p>
        <h2 class="knowledge-heading">参考书目</h2>
        <p class="library-intro">版本和目录已与出版方核对。具体观点以各文章段落的出处为准，未核实的原书页码暂留空缺。</p>
        <ol class="library">
          <li v-for="book in runningBooks" :key="book.id">
            <small>{{ book.role }}</small>
            <h3><a class="knowledge-link" :href="knowledgeSources[book.id].url" lang="en">{{ knowledgeSources[book.id].title }} ↗</a></h3>
            <p class="article-meta">{{ knowledgeSources[book.id].credit }}</p>
            <p>{{ book.use }}</p>
          </li>
        </ol>
      </section>

      <section class="knowledge-section insights">
        <header><p class="knowledge-kicker" lang="en"><b>06</b> PERSONAL TRAINING INSIGHTS</p><h2 class="knowledge-heading">个人训练实践</h2></header>
        <div><p>训练中的观察、调整与复盘继续记录在 Running 的训练笔记里。</p><NuxtLink class="knowledge-link" to="/running#training-notes">查看训练笔记 ↗</NuxtLink></div>
      </section>
    </div>
  </KnowledgeFrame>
</template>

<style scoped>
.directory a:hover { color: var(--knowledge-red); }
.directory + .knowledge-section { border-top: 0; }
.featured, .category, .learning-path, .insights { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.65fr); gap: clamp(.9rem, 3vw, 2.9rem); }
.featured-heading { font: 700 clamp(2.65rem, 5.75vw, 5.1rem)/.99 var(--knowledge-display); }
.featured-heading span, .unit-arrow { color: var(--knowledge-red); }
.featured-intro { max-width: 26ch; margin-block: .9rem; line-height: 1.75; }
.system-units, .article-index, .library { list-style: none; padding: 0; margin: 0; }
.system-units li, .article-index li, .category, .learning-path, .library li { border-top: 1px solid var(--knowledge-rule); }
.system-units a { display: grid; grid-template-columns: 3.2rem minmax(0, 1fr) auto; align-items: baseline; gap: .65rem; padding-block: .55rem; }
.system-units a:hover strong { color: var(--knowledge-red); text-decoration: underline; }
.unit-code { color: var(--knowledge-red); font: 700 1.25rem/1.18 var(--knowledge-display); }
.system-units small { display: block; color: var(--knowledge-muted); line-height: 1.5; }
.category-list, .learning-list, .library { margin-top: 1rem; }
.knowledge-start { margin-top: 1rem; }
.category, .learning-path, .article-index li, .library li { padding-block: .85rem; }
.category p, .learning-path p, .library p, .article-index p { line-height: 1.65; }
.category h3, .learning-path h3 { margin-top: .25rem; font-size: 1.12rem; }
.category .knowledge-link { display: inline-block; margin: .3rem .9rem 0 0; font-size: .88rem; }
.primary-category { border-top: 2px solid var(--knowledge-red); }
.learning-path ol { display: flex; flex-wrap: wrap; gap: .38rem 1.65rem; margin: .55rem 0 0; padding-inline-start: 1.35rem; font-size: .88rem; }
.learning-path li::marker { color: var(--knowledge-red); }
.knowledge-search { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem 1rem; margin-block: 1rem .55rem; }
.knowledge-search label { font-weight: 700; }
.knowledge-search input[type="search"] { width: min(100%, 24rem); min-height: 2.7rem; border: 1px solid var(--knowledge-rule); background: transparent; color: inherit; padding-inline: .8rem; font: inherit; }
.saved-filter { display: flex; align-items: center; gap: .35rem; font-size: .86rem; }
.saved-filter input { accent-color: var(--knowledge-red); }
.search-count, .article-meta, .library small { color: var(--knowledge-muted); font-size: .84rem; }
.article-index { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 1.7rem; margin-top: .4rem; }
.article-index h4, .library h3 { font-size: 1.13rem; margin-block: .15rem; }
.article-group h3 { margin-top: 1rem; font-size: 1.04rem; color: var(--knowledge-red); }
.article-group + .article-group { margin-top: 1.4rem; }
.library-intro, .insights p { margin-block: .7rem .45rem; }
@media (max-width: 48rem) {
  .featured, .category, .learning-path, .insights { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 37rem) {
  .directory { gap: .1rem .55rem; padding-block: .3rem; font-size: .8rem; }
  .directory a { display: inline-flex; min-height: 2.5rem; align-items: center; }
  .article-index { grid-template-columns: minmax(0, 1fr); }
  .system-units a { grid-template-columns: 2.75rem minmax(0, 1fr) auto; gap: .4rem; }
}
</style>
