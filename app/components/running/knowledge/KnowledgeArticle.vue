<script setup lang="ts">
import type { KnowledgeArticle, SourceId } from '../../../types/running-knowledge'
import KnowledgeFrame from './KnowledgeFrame.vue'
import { articleCategory, articlePath, danielsRoot, knowledgeArticles, knowledgeRoot } from '../../../data/running-knowledge/articles'
import { knowledgeSources } from '../../../data/running-knowledge/sources'
import { knowledgeReadError, knowledgeStorageNotice } from '../../../composables/useKnowledgeReading'

const props = defineProps<{ article: KnowledgeArticle }>()
const { status, readState, refresh, changeMark, saveProgress } = useKnowledgeReading()
const feedback = ref<ReturnType<typeof changeMark>>()
const reading = computed(() => status.value[props.article.slug])
const toc = ref<HTMLDetailsElement | null>(null)
const content = ref<HTMLDivElement | null>(null)
const progressFailed = ref(false)
const topicPath = computed(() => props.article.category ? knowledgeRoot + '#knowledge-categories' : danielsRoot)
const trainingPath = computed(() => props.article.slug === 'training-cycle' ? '/running#training-overview-title' : '/running#weekly-training-title')
let breakpoint: MediaQueryList | undefined
let scrollFrame = 0
let attemptedProgress = 0

function updateToc() {
  if (toc.value && breakpoint) toc.value.open = breakpoint.matches
}

function measureProgress() {
  scrollFrame = 0
  const bounds = content.value?.getBoundingClientRect()
  if (!bounds?.height || readState.value !== 'ready') return
  const progress = bounds.bottom <= window.innerHeight + 1
    ? 100
    : Math.min(95, Math.floor((window.innerHeight - bounds.top) / bounds.height * 20) * 5)
  if (progress <= Math.max(attemptedProgress, reading.value?.progress ?? 0)) return
  attemptedProgress = progress
  progressFailed.value = !saveProgress(props.article.slug, progress)
}

function scheduleProgress() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(measureProgress)
}

function retryProgress() {
  progressFailed.value = attemptedProgress > 0
    ? !saveProgress(props.article.slug, attemptedProgress)
    : !refresh()
}

onMounted(() => {
  breakpoint = matchMedia('(min-width: 56rem)')
  updateToc()
  breakpoint.addEventListener('change', updateToc)
  window.addEventListener('scroll', scheduleProgress, { passive: true })
})
onUnmounted(() => {
  breakpoint?.removeEventListener('change', updateToc)
  window.removeEventListener('scroll', scheduleProgress)
  if (scrollFrame) cancelAnimationFrame(scrollFrame)
})

const sections = [
  { id: 'quick-reading', title: '快速理解' },
  { id: 'deep-reading', title: '深入原理' },
  { id: 'practical-application', title: '实际应用' },
  { id: 'misconceptions', title: '常见误区' },
  { id: 'references', title: '参考资料' },
  { id: 'related', title: '关联文章' },
  { id: 'insights', title: '个人实践' }
]

const citations = computed(() => {
  const entries = new Map<SourceId, Set<string>>()
  for (const entry of [...props.article.deep.flatMap(block => block.citations ?? []), ...props.article.reading]) {
    const notes = entries.get(entry.id) ?? new Set<string>()
    notes.add(entry.note)
    entries.set(entry.id, notes)
  }
  return Array.from(entries, ([id, notes]) => ({ source: knowledgeSources[id], notes: [...notes] }))
})
const related = computed(() => props.article.related.flatMap(slug => {
  const article = knowledgeArticles.find(candidate => candidate.slug === slug)
  return article ? [article] : []
}))
</script>

<template>
  <KnowledgeFrame>
    <article class="knowledge-frame reading-article" aria-labelledby="knowledge-article-title">
      <nav class="knowledge-crumbs" aria-label="路径导航">
        <NuxtLink class="knowledge-link" :to="knowledgeRoot">知识库</NuxtLink>
        <NuxtLink class="knowledge-link" :to="topicPath">{{ articleCategory(article) }}</NuxtLink>
        <span aria-current="page">{{ article.code }}</span>
      </nav>

      <header class="article-masthead">
        <p class="knowledge-kicker" lang="en"><b>{{ article.code }}</b> <span v-if="article.englishTitle !== article.code">{{ article.englishTitle }}</span></p>
        <h1 id="knowledge-article-title">{{ article.title }}</h1>
        <p class="article-deck">{{ article.summary }}</p>
        <p class="article-meta">{{ articleCategory(article) }} · {{ article.difficulty }} · 约 {{ article.minutes }} 分钟</p>
        <div class="article-actions" role="group" aria-label="本机阅读记录" aria-describedby="article-local-notice">
          <button type="button" :data-active="reading?.saved" :aria-pressed="reading?.saved === true" :disabled="readState === 'loading'" @click="feedback = changeMark(article.slug, 'saved')">
            {{ reading?.saved ? '已收藏 · 取消收藏' : '收藏到本机' }}
          </button>
          <button type="button" :data-active="reading?.read" :aria-pressed="reading?.read === true" :disabled="readState === 'loading'" @click="feedback = changeMark(article.slug, 'read')">
            {{ reading?.read ? '已读（本机）· 取消标记' : '标记为已读（本机）' }}
          </button>
          <NuxtLink class="knowledge-link" to="/running/knowledge/favorites">我的收藏 ↗</NuxtLink>
        </div>
        <p id="article-local-notice" class="article-storage-note">{{ knowledgeStorageNotice }}</p>
        <div v-if="readState === 'ready'" class="article-progress">
          <label for="article-progress">本机浏览进度</label>
          <progress id="article-progress" :value="reading?.progress ?? 0" max="100" />
          <span>{{ reading?.progress ?? 0 }}%</span>
        </div>
        <p v-if="progressFailed || readState === 'error'" class="article-progress-error">
          <span v-if="readState === 'ready'">本次进度未保存。</span>
          <button type="button" class="knowledge-link" @click="retryProgress">重试保存进度</button>
        </p>
        <p class="article-storage-feedback" role="status" :data-error="feedback?.ok === false || readState === 'error'">
          {{ readState === 'error' ? (feedback?.ok === false ? feedback.message : knowledgeReadError) : feedback?.message }}
        </p>
      </header>

      <div class="reading-layout">
        <aside class="article-aside">
          <details ref="toc" class="article-toc">
            <summary>本文目录</summary>
            <nav aria-label="文章目录">
              <ol>
                <li v-for="section in sections" :key="section.id">
                  <a :href="'#' + section.id">{{ section.title }}</a>
                  <ul v-if="section.id === 'deep-reading'">
                    <li v-for="block in article.deep" :key="block.id"><a :href="'#' + block.id">{{ block.title }}</a></li>
                  </ul>
                </li>
              </ol>
            </nav>
          </details>
        </aside>

        <div ref="content" class="reading-content">
          <p class="takeaway"><strong>核心结论</strong>{{ article.takeaway }}</p>
          <section id="quick-reading" class="knowledge-section">
            <p class="knowledge-kicker" lang="en"><b>01</b> QUICK READING</p>
            <h2 class="knowledge-heading">快速理解</h2>
            <dl class="quick-facts">
              <div><dt>定义</dt><dd>{{ article.quick.definition }}</dd></div>
              <div><dt>目的</dt><dd>{{ article.purpose }}</dd></div>
              <div><dt>适用对象</dt><dd>{{ article.quick.audience }}</dd></div>
              <div><dt>主要作用</dt><dd>{{ article.quick.effect }}</dd></div>
            </dl>
          </section>
          <section id="deep-reading" class="knowledge-section">
            <p class="knowledge-kicker" lang="en"><b>02</b> DEEP READING</p>
            <h2 class="knowledge-heading">深入原理</h2>
            <div v-for="block in article.deep" :id="block.id" :key="block.id" class="deep-block">
              <h3>{{ block.title }}</h3>
              <p v-for="paragraph in block.paragraphs" :key="paragraph">{{ paragraph }}</p>
              <ul v-if="block.citations?.length" class="inline-sources">
                <li v-for="entry in block.citations" :key="entry.id">
                  {{ entry.note }} <a class="knowledge-link" :href="knowledgeSources[entry.id].url">{{ knowledgeSources[entry.id].title }} ↗</a>
                </li>
              </ul>
            </div>
          </section>
          <section id="practical-application" class="knowledge-section">
            <p class="knowledge-kicker" lang="en"><b>03</b> PRACTICAL APPLICATION</p>
            <h2 class="knowledge-heading">实际应用</h2>
            <p><strong>理论示例</strong> · 用来说明训练结构和判断方法。</p>
            <ol class="practice-steps"><li v-for="step in article.practice.steps" :key="step">{{ step }}</li></ol>
            <NuxtLink class="knowledge-link" :to="trainingPath">查看 Running 训练计划 ↗</NuxtLink>
          </section>
          <section id="misconceptions" class="knowledge-section">
            <p class="knowledge-kicker" lang="en"><b>04</b> COMMON MISCONCEPTIONS</p>
            <h2 class="knowledge-heading">常见误区</h2>
            <p><strong>常见错误</strong> · {{ article.practice.mistake }}</p>
            <p><strong>适用边界</strong> · {{ article.practice.boundary }}</p>
          </section>
          <section id="references" class="knowledge-section">
            <p class="knowledge-kicker" lang="en"><b>05</b> REFERENCES</p>
            <h2 class="knowledge-heading">参考资料</h2>
            <ul class="reference-list">
              <li v-for="{ source, notes } in citations" :key="source.url">
                <a class="knowledge-link" :href="source.url">{{ source.title }} ↗</a>
                <p>{{ source.kind }} · {{ source.credit }}</p>
                <p v-for="note in notes" :key="note">{{ note }}</p>
              </li>
            </ul>
            <NuxtLink class="knowledge-link" :to="knowledgeRoot + '#knowledge-library'">查看完整参考书目 ↗</NuxtLink>
          </section>
          <section id="related" class="knowledge-section">
            <p class="knowledge-kicker" lang="en"><b>06</b> RELATED ARTICLES</p>
            <h2 class="knowledge-heading">关联文章</h2>
            <ul class="related-list">
              <li v-for="entry in related" :key="entry.slug"><NuxtLink class="knowledge-link" :to="articlePath(entry.slug)">{{ entry.title }} ↗</NuxtLink><span>{{ entry.purpose }}</span></li>
            </ul>
          </section>
          <section id="insights" class="knowledge-section">
            <p class="knowledge-kicker" lang="en"><b>07</b> PERSONAL INSIGHTS</p>
            <h2 class="knowledge-heading">个人实践</h2>
            <p>{{ article.personalNote ?? '在训练计划里标明课次目的，并在训练笔记里记录实际体感与调整理由。' }}</p>
            <div class="insight-links">
              <NuxtLink class="knowledge-link" to="/running#training-notes">训练笔记 ↗</NuxtLink>
              <NuxtLink class="knowledge-link" :to="topicPath">← 返回专题</NuxtLink>
            </div>
          </section>
        </div>
      </div>
    </article>
  </KnowledgeFrame>
</template>

<style scoped>
.article-masthead { padding-block: clamp(1.55rem, 4vw, 3rem); border-bottom: 1px solid var(--knowledge-ink); }
.article-masthead h1 { margin-top: .45rem; font-size: clamp(2.15rem, 5.35vw, 4.5rem); line-height: 1.08; letter-spacing: -.04em; overflow-wrap: anywhere; }
.article-deck { max-width: 48rem; margin-top: .75rem; font-size: clamp(.98rem, 1.6vw, 1.2rem); line-height: 1.65; }
.article-meta { color: var(--knowledge-muted); font-size: .87rem; margin-top: .5rem; }
.article-actions, .insight-links { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem .9rem; margin-top: .75rem; }
.article-actions button { min-height: 2.75rem; border: 1px solid var(--knowledge-rule); background: transparent; color: inherit; font: inherit; font-size: .86rem; padding: .3rem .65rem; cursor: pointer; }
.article-actions button[data-active="true"] { border-color: var(--knowledge-red); color: var(--knowledge-red); font-weight: 700; }
.article-actions button:disabled { opacity: .65; cursor: default; }
.article-actions a, .article-storage-note, .article-storage-feedback { font-size: .84rem; }
.article-actions a { display: inline-flex; align-items: center; min-height: 2.75rem; }
.article-storage-note { margin-top: .48rem; color: var(--knowledge-muted); }
.article-progress { display: flex; flex-wrap: wrap; align-items: center; gap: .3rem .55rem; margin-top: .5rem; font-size: .84rem; color: var(--knowledge-muted); }
.article-progress progress { inline-size: 7.5rem; block-size: .65rem; accent-color: var(--knowledge-red); }
.article-progress-error { display: flex; align-items: center; gap: .5rem; color: var(--knowledge-red); font-size: .84rem; }
.article-progress-error button { border: 0; background: none; font: inherit; padding: .35rem 0; cursor: pointer; }
.article-storage-feedback { color: var(--knowledge-ink); }
.article-storage-feedback[data-error="true"] { color: var(--knowledge-red); }
.reading-layout { display: grid; grid-template-columns: minmax(10rem, 14rem) minmax(0, 49rem); gap: clamp(1.1rem, 4.5vw, 4rem); align-items: start; padding-top: clamp(1rem, 3vw, 2rem); }
.article-aside { position: sticky; top: 5.3rem; }
.article-toc { border-block: 1px solid var(--knowledge-rule); padding-block: .55rem; }
.article-toc summary { font-weight: 700; cursor: pointer; }
.article-toc summary::marker, .article-toc li::marker, .practice-steps li::marker { color: var(--knowledge-red); }
.article-toc ol { padding-inline-start: 1.35rem; margin: .42rem 0; font-size: .84rem; }
.article-toc li { margin-block: .25rem; }
.article-toc ul { padding-inline-start: 1rem; color: var(--knowledge-muted); }
.article-toc a:hover { color: var(--knowledge-red); text-decoration: underline; }
.reading-content { min-width: 0; line-height: 1.85; overflow-wrap: break-word; }
.reading-content .knowledge-section { padding-block: clamp(1.35rem, 3.7vw, 2.75rem); }
.reading-content .knowledge-heading { margin-bottom: .68rem; }
.takeaway { margin: 0 0 1.2rem; padding: .7rem .8rem; border-left: 3px solid var(--knowledge-red); background: #eee3d3; }
.takeaway strong { margin-inline-end: .55rem; color: var(--knowledge-red); }
.quick-facts { display: grid; gap: .5rem; margin: 0; }
.quick-facts div { display: grid; grid-template-columns: 4.5rem minmax(0, 1fr); gap: .65rem; }
.quick-facts dt, .related-list a { font-weight: 700; }
.quick-facts dd { margin: 0; }
.deep-block + .deep-block { margin-top: 1.35rem; }
.deep-block h3 { margin-bottom: .5rem; font-size: 1.13rem; line-height: 1.45; }
.reading-content p + p { margin-top: .58rem; }
.inline-sources { margin: .6rem 0 0; padding: .45rem .65rem; list-style: none; border-left: 1px solid var(--knowledge-rule); color: var(--knowledge-muted); font-size: .85rem; }
.inline-sources li + li { margin-top: .3rem; }
.practice-steps { padding-inline-start: 1.3rem; }
.reference-list, .related-list { padding: 0; list-style: none; margin: 0 0 .65rem; }
.reference-list li, .related-list li { padding-block: .52rem; border-top: 1px solid var(--knowledge-rule); }
.reference-list p, .related-list span { color: var(--knowledge-muted); font-size: .85rem; }
.reference-list p + p { margin-top: .1rem; }
.related-list span { display: block; }
@media (max-width: 55.99rem) {
  .reading-layout { grid-template-columns: minmax(0, 1fr); }
  .article-aside { position: static; }
}
@media (max-width: 36rem) {
  .quick-facts div { grid-template-columns: 4.25rem minmax(0, 1fr); gap: .42rem; }
}
</style>
