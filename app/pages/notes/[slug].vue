<script setup lang="ts">
import '~/assets/css/notes.css'
import { notePath, type NoteDetail } from '#shared/utils/notes'

definePageMeta({ navSection: 'notes', key: route => route.path })

const slug = String(useRoute().params.slug)
const { data, error } = await useFetch<NoteDetail>('/api/notes/' + encodeURIComponent(slug))
if (error.value) {
  throw createError({
    statusCode: error.value.statusCode ?? 500,
    statusMessage: error.value.statusMessage,
    fatal: true
  })
}
if (!data.value) throw createError({ statusCode: 404, statusMessage: 'Note not found', fatal: true })

const { article, previous, next } = data.value
useNotesSeo({
  title: article.title,
  description: article.description,
  path: notePath(article.slug),
  date: article.date,
  tags: article.tags
})
</script>

<template>
  <div class="notes-page">
    <article class="notes-article-reading" aria-labelledby="note-title">
      <NuxtLink class="notes-back" to="/notes"><span aria-hidden="true">←</span> Notes</NuxtLink>
      <header class="notes-article-intro">
        <h1 id="note-title">{{ article.title }}</h1>
        <div class="notes-article-meta">
          <time :datetime="article.date">{{ article.date }}</time>
          <span class="notes-article-duration">约 {{ article.readingMinutes }} 分钟</span>
          <ul v-if="article.tags.length" class="notes-tags" aria-label="文章标签">
            <li v-for="tag in article.tags" :key="tag">{{ tag }}</li>
          </ul>
        </div>
      </header>

      <nav v-if="article.headings.length" class="notes-article-toc" aria-label="文章目录">
        <h2>目录</h2>
        <ul>
          <li v-for="heading in article.headings" :key="heading.id" :class="{ 'notes-article-toc-child': heading.level === 3 }">
            <a :href="'#' + heading.id">{{ heading.title }}</a>
          </li>
        </ul>
      </nav>

      <div class="notes-article-prose" v-html="article.html" />

      <footer class="notes-article-footer">
        <NuxtLink class="notes-back" to="/notes"><span aria-hidden="true">←</span> 返回 Notes</NuxtLink>
        <nav v-if="previous || next" class="notes-article-neighbors" aria-label="相邻笔记">
          <NuxtLink v-if="previous" :to="notePath(previous.slug)" rel="prev">
            <small>上一篇 · 较早</small>
            <span>{{ previous.title }}</span>
          </NuxtLink>
          <NuxtLink v-if="next" :to="notePath(next.slug)" rel="next">
            <small>下一篇 · 较新</small>
            <span>{{ next.title }}</span>
          </NuxtLink>
        </nav>
      </footer>
    </article>
  </div>
</template>
