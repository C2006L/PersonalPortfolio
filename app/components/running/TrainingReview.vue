<script setup lang="ts">
import type { TrainingReview } from '../../types/running-training'

const props = defineProps<{ review?: TrainingReview }>()

const paragraphs = computed(() => [
  { label: '关键训练课', value: props.review?.keyWorkout },
  { label: '跑量变化', value: props.review?.mileageChange },
  { label: '疲劳程度', value: props.review?.fatigue },
  { label: '身体状态', value: props.review?.condition },
  { label: '训练中遇到的问题', value: props.review?.issues },
  { label: '下周调整', value: props.review?.nextWeek }
].filter(item => item.value))
</script>

<template>
  <section class="training-panel" aria-labelledby="training-review-title">
    <p class="training-kicker" lang="en"><span>04.4</span> TRAINING REVIEW</p>
    <h3 id="training-review-title">训练复盘</h3>
    <details v-if="review" class="week-review">
      <summary>本周训练总结</summary>
      <p>{{ review.summary }}</p>
      <dl v-if="paragraphs.length">
        <div v-for="entry in paragraphs" :key="entry.label"><dt>{{ entry.label }}</dt><dd>{{ entry.value }}</dd></div>
      </dl>
    </details>
    <p v-else class="training-empty">本周训练复盘尚未发布</p>
  </section>
</template>

<style scoped>
.week-review { margin-top: .75rem; border-block: 1px solid var(--running-rule); }
.week-review summary { min-height: 2.75rem; padding-block: .5rem; cursor: pointer; font-weight: 700; }
.week-review summary::marker { color: var(--running-red); }
.week-review p, .week-review dd { margin: 0 0 .65rem; line-height: 1.75; white-space: pre-line; overflow-wrap: anywhere; }
.week-review dl { margin: 0; }
.week-review dt { margin-top: .65rem; font-weight: 700; }
</style>
