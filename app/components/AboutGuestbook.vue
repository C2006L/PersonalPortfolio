<script setup lang="ts">
import type { WalineInstance } from '@waline/client'
import '@waline/client/style'

const props = defineProps<{ serverUrl: string }>()

const container = useTemplateRef('guestbook')
const loadFailed = ref(false)
let observer: IntersectionObserver | undefined
let waline: WalineInstance | null = null

async function loadGuestbook() {
  try {
    const { init } = await import('@waline/client')
    if (!container.value) return

    waline = init({
      el: container.value,
      serverURL: props.serverUrl,
      path: '/about',
      lang: 'zh-CN',
      login: 'disable',
      meta: ['nick'],
      requiredMeta: ['nick'],
      imageUploader: false,
      emoji: false,
      search: false,
      locale: { placeholder: '欢迎留言，审核通过后会公开显示。' }
    })
    loadFailed.value = !waline
  } catch {
    loadFailed.value = true
  }
}

onMounted(() => {
  const element = container.value
  if (!element) return

  if (!('IntersectionObserver' in window)) {
    void loadGuestbook()
    return
  }

  observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return

    observer?.disconnect()
    void loadGuestbook()
  }, { rootMargin: '240px' })
  observer.observe(element)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  waline?.destroy()
})
</script>

<template>
  <p v-if="loadFailed" role="status">留言板暂时无法加载，请稍后刷新重试。</p>
  <div v-else ref="guestbook" class="guestbook-widget" />
</template>

<style scoped>
.guestbook-widget {
  min-height: 4rem;
  --waline-theme-color: #ac152b;
  --waline-active-color: #8b1023;
  --waline-bg-color: var(--paper);
  --waline-color: var(--black);
}
</style>
