<script setup lang="ts">
import TrainingHistory from '../../components/running/TrainingHistory.vue'
import KnowledgeFrame from '../../components/running/knowledge/KnowledgeFrame.vue'

definePageMeta({ navSection: 'running', key: route => route.path })
useSeoMeta({ title: '训练详情 · NakiTong Running', description: '按年份浏览训练日历、训练时间线与精选单次训练。' })

const route = useRoute()
const overview = computed(() => ({
  path: '/running',
  query: { year: route.query.year, month: route.query.month },
  hash: '#training-stats'
}))
</script>

<template>
  <KnowledgeFrame>
    <article class="history-page" aria-labelledby="training-details-title">
      <header class="history-page-header">
        <div class="knowledge-frame">
          <NuxtLink :to="overview" class="history-overview-link">← 返回训练记录</NuxtLink>
          <p class="history-page-kicker" lang="en">RUNNING / TRAINING RECORDS</p>
          <h1 id="training-details-title">训练详情</h1>
        </div>
      </header>
      <div class="knowledge-frame history-page-body">
        <TrainingHistory detail />
      </div>
    </article>
  </KnowledgeFrame>
</template>

<style scoped>
.history-page {
  --running-ink: var(--knowledge-ink);
  --running-muted: var(--knowledge-muted);
  --running-red: var(--knowledge-red);
  --running-rule: var(--knowledge-rule);
  --running-display: var(--knowledge-display);
}
.history-page-header { padding-block: clamp(1.2rem, 4vw, 3rem); border-bottom: 4px solid var(--red); background: var(--black); color: var(--paper); }
.history-overview-link { display: inline-flex; align-items: center; min-height: 2.75rem; text-decoration: underline; text-decoration-color: #ff6575; text-underline-offset: .24em; }
.history-page-kicker { margin-top: .55rem; color: #ff6575; font: 700 .85rem/1.3 var(--running-display); letter-spacing: .1em; }
.history-page h1 { margin-top: .3rem; font-size: clamp(2rem, 5vw, 4.25rem); line-height: 1.15; letter-spacing: -.04em; }
.history-page-body { padding-bottom: clamp(2.2rem, 5vw, 4rem); }
</style>
