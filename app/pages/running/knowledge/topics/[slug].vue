<script setup lang="ts">
import KnowledgeArticle from '../../../../components/running/knowledge/KnowledgeArticle.vue'
import { topicArticles } from '../../../../data/running-knowledge/topics'

definePageMeta({ navSection: 'running', key: route => route.path })

const route = useRoute()
const article = topicArticles.find(entry => entry.slug === route.params.slug)
if (!article) throw createError({ statusCode: 404, statusMessage: 'Knowledge article not found', fatal: true })

useSeoMeta({ title: article.title + ' · Running Knowledge', description: article.summary })
</script>

<template>
  <KnowledgeArticle :article="article" />
</template>
