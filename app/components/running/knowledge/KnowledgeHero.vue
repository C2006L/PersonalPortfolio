<script setup lang="ts">
defineProps<{ label: string; title: string; strap: string; subtitle: string; strapLang?: string; compact?: boolean }>()
</script>

<template>
  <header class="knowledge-hero" :class="{ 'knowledge-hero--compact': compact }">
    <div class="hero-track" aria-hidden="true"><span></span><span></span><span></span></div>
    <div class="knowledge-frame hero-words">
      <p class="hero-label" lang="en">{{ label }}</p>
      <h1 lang="en">{{ title }}</h1>
      <p class="hero-strap" :lang="strapLang ?? 'en'">{{ strap }}</p>
      <p class="hero-subtitle">{{ subtitle }}</p>
      <div class="hero-links"><slot /></div>
    </div>
  </header>
</template>

<style scoped>
.knowledge-hero { position: relative; isolation: isolate; background: var(--black); color: var(--paper); }
.hero-words { position: relative; padding-block: clamp(2.25rem, 5vw, 4.85rem); }
.hero-label { color: #ff6575; font: 700 .91rem/1.35 var(--knowledge-display); letter-spacing: .15em; }
.knowledge-hero h1 { max-width: 12ch; margin: .48rem 0 .42rem; font: 700 clamp(3.1rem, 8.85vw, 8.3rem)/.96 var(--knowledge-display); letter-spacing: -.035em; overflow-wrap: break-word; }
.knowledge-hero--compact h1 { max-width: min(75%, 19ch); font-size: clamp(2.65rem, 6.8vw, 6.15rem); text-wrap: balance; }
.hero-strap { font: 700 clamp(1.35rem, 3.55vw, 3.25rem)/1.08 var(--knowledge-display); }
.hero-strap:lang(zh) { font-family: inherit; font-size: clamp(1.3rem, 3.1vw, 2.65rem); line-height: 1.2; }
.hero-subtitle { margin-top: .85rem; max-width: 28rem; font-size: clamp(.91rem, 1.45vw, 1.12rem); }
.hero-links { display: flex; flex-wrap: wrap; gap: .55rem 1.3rem; margin-top: 1.05rem; }
.hero-links :deep(a) { display: inline-flex; align-items: center; min-height: 2.75rem; padding: .3rem 0; color: var(--paper); text-decoration: underline; text-decoration-color: #ff5366; text-underline-offset: .3em; }
.hero-links :deep(a:hover) { color: #ff8792; }
.hero-links :deep(a:focus-visible) { outline-color: var(--paper); }
.hero-track { position: absolute; inset: 0 0 0 auto; width: 49%; overflow: clip; background: var(--red); clip-path: polygon(72% 0,100% 0,100% 100%,0 100%); pointer-events: none; }
.hero-track span { position: absolute; inset: 24% -35% -75% 20%; border: 2px solid rgb(245 235 217 / .75); border-radius: 50%; transform: rotate(-28deg); }
.hero-track span:nth-child(2) { inset: 32% -29% -68% 27%; }
.hero-track span:nth-child(3) { inset: 40% -23% -61% 34%; }
@media (max-width: 58rem) { .hero-track { width: 36%; } }
@media (max-width: 37rem) {
  .hero-track { width: 24%; clip-path: polygon(94% 0,100% 0,100% 100%,0 100%); }
  .hero-track span { inset-inline: -28% -140%; }
  .hero-track span:nth-child(2), .hero-track span:nth-child(3) { inset-inline: -25% -105%; }
  .hero-subtitle { max-width: 26ch; }
}
</style>
