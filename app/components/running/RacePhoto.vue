<script setup lang="ts">
import type { RaceImage } from '../../types/running-races'

const { photo, eager, enlarge, hideCaption } = defineProps<{
  photo: RaceImage
  eager?: boolean
  enlarge?: boolean
  hideCaption?: boolean
}>()

const image = useTemplateRef('image')
const failed = ref(false)
const link = computed(() => enlarge ? {
  href: photo.src,
  target: '_blank',
  rel: 'noopener',
  'aria-label': `在新标签页查看大图：${photo.caption}`
} : undefined)

onMounted(() => {
  if (image.value?.complete && !image.value.naturalWidth) failed.value = true
})
</script>

<template>
  <figure class="race-photo">
    <component :is="link ? 'a' : 'div'" v-if="!failed" v-bind="link" class="race-photo-media">
      <img ref="image" :src="photo.src" :alt="photo.alt" :width="photo.width" :height="photo.height"
        :loading="eager ? 'eager' : 'lazy'" decoding="async" @error="failed = true">
    </component>
    <p v-else class="race-photo-unavailable" role="status">图片暂未加载<span v-if="hideCaption"> · {{ photo.caption }}</span></p>
    <figcaption v-if="!hideCaption">{{ photo.caption }}<template v-if="photo.credit"> {{ photo.credit }}</template></figcaption>
  </figure>
</template>

<style scoped>
.race-photo { min-width: 0; margin: 0; }
.race-photo-media { display: block; }
.race-photo img { display: block; width: var(--race-photo-width, 100%); height: auto; }
.race-photo figcaption { margin-top: .35rem; color: var(--race-photo-caption, var(--knowledge-muted)); font-size: .86rem; }
.race-photo a:focus-visible { outline: 2px solid var(--red); outline-offset: 3px; }
.race-photo-unavailable { display: grid; min-height: 5rem; place-content: center; padding: .65rem; border: 1px solid currentColor; font-size: .85rem; text-align: center; }
</style>
