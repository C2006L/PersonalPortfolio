<script setup lang="ts">
const props = defineProps<{ to: string }>()
const navigateWithSlices = inject(sliceNavigationKey)

function follow(event: MouseEvent) {
  const link = event.currentTarget
  if (!navigateWithSlices || !(link instanceof HTMLAnchorElement) ||
      event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
      event.metaKey || event.shiftKey || event.altKey || link.hasAttribute('download') ||
      (link.target && link.target !== '_self')) return
  event.preventDefault()
  void navigateWithSlices(props.to)
}
</script>

<template>
  <NuxtLink :to="to" @click.capture="follow"><slot /></NuxtLink>
</template>
