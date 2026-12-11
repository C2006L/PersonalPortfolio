<script setup lang="ts">
import '~/assets/css/notes.css'
import { notePath, type NoteSummary } from '#shared/utils/notes'

definePageMeta({ navSection: 'notes' })

const subtitle = 'Thoughts, learnings and things worth keeping.'
useNotesSeo({ title: 'Notes', description: subtitle, path: '/notes' })

const { data, error } = await useFetch<NoteSummary[]>('/api/notes')
if (error.value) throw createError(error.value)

const years = computed(() => {
  const groups = new Map<string, NoteSummary[]>()
  for (const note of data.value ?? []) {
    const year = note.date.slice(0, 4)
    const group = groups.get(year)
    if (group) group.push(note)
    else groups.set(year, [note])
  }
  return Array.from(groups, ([year, notes]) => ({ year, notes }))
})
</script>

<template>
  <div class="notes-page">
    <div class="notes-index">
      <header class="notes-intro" lang="en">
        <h1>Notes<span>.</span></h1>
        <p>{{ subtitle }}</p>
      </header>
      <section v-for="{ year, notes } in years" :key="year" class="notes-year" :aria-labelledby="'year-' + year">
        <h2 :id="'year-' + year">{{ year }}</h2>
        <ul class="notes-list">
          <li v-for="note in notes" :key="note.slug" class="notes-row">
            <time :datetime="note.date">{{ note.date }}</time>
            <div class="notes-entry">
              <h3><NuxtLink :to="notePath(note.slug)">{{ note.title }}</NuxtLink></h3>
              <p>{{ note.description }}</p>
            </div>
            <ul v-if="note.tags.length" class="notes-tags" aria-label="文章标签">
              <li v-for="tag in note.tags" :key="tag">{{ tag }}</li>
            </ul>
          </li>
        </ul>
      </section>
      <p v-if="!years.length" class="notes-empty">还没有公开笔记。</p>
    </div>
  </div>
</template>
