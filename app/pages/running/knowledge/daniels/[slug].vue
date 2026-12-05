<script setup lang="ts">
import KnowledgeArticle from '../../../../components/running/knowledge/KnowledgeArticle.vue'
import { danielsArticles } from '../../../../data/running-knowledge/articles'

definePageMeta({ navSection: 'running', key: route => route.path })

const route = useRoute()
const article = danielsArticles.find(entry => entry.slug === route.params.slug)
if (!article) throw createError({ statusCode: 404, statusMessage: 'Knowledge article not found', fatal: true })

useSeoMeta({ title: article.title + ' · Running Science', description: article.summary })
</script>

<template>
  <KnowledgeArticle :article="article" />
</template>
