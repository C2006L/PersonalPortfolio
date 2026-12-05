<script setup lang="ts">
import KnowledgeFrame from '../../../components/running/knowledge/KnowledgeFrame.vue'
import { articlePath, knowledgeArticles, knowledgeRoot } from '../../../data/running-knowledge/articles'
import { articleReadingLabel, knowledgeReadError, knowledgeStorageNotice } from '../../../composables/useKnowledgeReading'
import type { KnowledgeSlug } from '../../../types/running-knowledge'

definePageMeta({ navSection: 'running' })
useSeoMeta({ title: '我的收藏 · Running Science', description: '查看保存在当前浏览器里的跑步知识文章。' })

const { status, readState, refresh, changeMark } = useKnowledgeReading()
const feedback = ref<ReturnType<typeof changeMark>>()
const list = ref<HTMLUListElement | null>(null)
const heading = ref<HTMLHeadingElement | null>(null)
const dateFormat = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'medium', timeStyle: 'short' })
const favorites = computed(() =>
  knowledgeArticles.flatMap(article => {
    const record = status.value[article.slug]
    return record?.saved ? [{ article, record, savedAt: record.savedAt }] : []
  }).sort((a, b) => (b.savedAt ? Date.parse(b.savedAt) : 0) - (a.savedAt ? Date.parse(a.savedAt) : 0))
)

async function removeFavorite(slug: KnowledgeSlug, index: number) {
  const result = changeMark(slug, 'saved', false)
  feedback.value = result
  if (result.ok) {
    await nextTick()
    const buttons = list.value?.querySelectorAll<HTMLButtonElement>('button')
    const next = buttons?.length ? buttons[Math.min(index, buttons.length - 1)] : heading.value
    next?.focus()
  }
}

function retry() {
  feedback.value = refresh()
    ? { ok: true, message: '已重新读取本机收藏。' }
    : { ok: false, message: knowledgeReadError }
}
</script>

<template>
  <KnowledgeFrame>
    <article class="knowledge-frame favorites-page" aria-labelledby="favorites-title">
      <nav class="knowledge-crumbs" aria-label="路径导航">
        <NuxtLink class="knowledge-link" :to="knowledgeRoot">← 返回知识库</NuxtLink>
      </nav>
      <header class="favorites-header">
        <p class="knowledge-kicker" lang="en">LOCAL READING LIST</p>
        <h1 id="favorites-title" ref="heading" tabindex="-1">我的收藏</h1>
        <p>{{ knowledgeStorageNotice }}</p>
      </header>

      <section class="knowledge-section favorites-content" aria-label="本机收藏列表">
        <p class="favorites-feedback" role="status" :data-error="feedback?.ok === false || readState === 'error'">
          {{ readState === 'error' ? (feedback?.ok === false ? feedback.message : knowledgeReadError) : feedback?.message }}
        </p>
        <p v-if="readState === 'loading'" class="list-state">正在读取本机收藏。</p>
        <button v-else-if="readState === 'error'" type="button" class="local-action" @click="retry">重试读取</button>
        <template v-else-if="favorites.length">
          <ul ref="list" class="favorite-list">
            <li v-for="({ article, record, savedAt }, index) in favorites" :key="article.slug">
              <div>
                <h2><NuxtLink class="knowledge-link" :to="articlePath(article.slug)">{{ article.title }} ↗</NuxtLink></h2>
                <p class="favorite-meta">
                  <template v-if="savedAt">收藏于 <time :datetime="savedAt">{{ dateFormat.format(new Date(savedAt)) }}</time></template>
                  <template v-else>旧记录 · 收藏时间未记录</template>
                  <span> · {{ articleReadingLabel(record) }}</span>
                </p>
              </div>
              <button type="button" class="local-action" :aria-label="'取消收藏 ' + article.title" @click="removeFavorite(article.slug, index)">取消收藏</button>
            </li>
          </ul>
        </template>
        <p v-else class="list-state">本机暂无收藏。<NuxtLink class="knowledge-link" :to="knowledgeRoot + '#knowledge-articles'">浏览知识文章 ↗</NuxtLink></p>
      </section>
    </article>
  </KnowledgeFrame>
</template>

<style scoped>
.favorites-header { padding-block: clamp(1.5rem, 4vw, 3rem); }
.favorites-header h1 { margin: .38rem 0 .55rem; font-size: clamp(2.1rem, 5.1vw, 3.85rem); line-height: 1.1; letter-spacing: -.035em; }
.favorites-header p:last-child, .favorite-meta, .list-state { color: var(--knowledge-muted); font-size: .9rem; }
.favorites-content { max-width: 50rem; }
.favorites-feedback { color: var(--knowledge-ink); margin-bottom: .6rem; font-size: .88rem; }
.favorites-feedback[data-error="true"] { color: var(--knowledge-red); }
.favorite-list { list-style: none; margin: 0; padding: 0; }
.favorite-list li { display: flex; justify-content: space-between; align-items: start; flex-wrap: wrap; gap: .45rem 1rem; padding: .68rem 0; border-bottom: 1px solid var(--knowledge-rule); }
.favorite-list h2 { font-size: clamp(1rem, 2vw, 1.23rem); }
.favorite-meta { margin-top: .2rem; }
.local-action { color: var(--knowledge-red); border: 1px solid var(--knowledge-rule); background: transparent; min-height: 2.75rem; padding: .35rem .6rem; font: inherit; font-size: .86rem; cursor: pointer; }
.local-action:hover { border-color: var(--knowledge-red); }
</style>
