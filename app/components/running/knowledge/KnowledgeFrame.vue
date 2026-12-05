<template>
  <div class="knowledge-page"><slot /></div>
</template>

<style scoped>
@font-face {
  font-family: 'Projects Noto Sans SC';
  src: url('/assets/noto-sans-sc-projects.woff2') format('woff2');
  font-weight: 400 700;
  font-display: swap;
}

.knowledge-page {
  --knowledge-paper: #f6efe2;
  --knowledge-ink: #1b1816;
  --knowledge-red: #b7162a;
  --knowledge-muted: #655c51;
  --knowledge-rule: #c9bca9;
  --knowledge-display: Oswald, 'Arial Narrow', sans-serif;
  color: var(--knowledge-ink);
  background: var(--knowledge-paper);
  color-scheme: light;
  font-family: 'Projects Noto Sans SC', var(--body);
  min-height: calc(100vh - 4rem);
}
.knowledge-page :deep(.knowledge-frame) { width: min(100% - clamp(2.25rem, 10vw, 10rem), 76rem); margin-inline: auto; }
.knowledge-page :deep(.knowledge-section) { border-top: 1px solid var(--knowledge-ink); padding-block: clamp(1.8rem, 4vw, 3.5rem); }
.knowledge-page :deep([id]) { scroll-margin-top: 5.5rem; }
.knowledge-page :deep(.knowledge-kicker) { color: var(--knowledge-muted); font: 700 .83rem/1.35 var(--knowledge-display); letter-spacing: .1em; }
.knowledge-page :deep(.knowledge-kicker b) { margin-inline-end: .5rem; color: var(--knowledge-red); }
.knowledge-page :deep(.knowledge-heading) { margin-top: .38rem; font-size: clamp(1.55rem, 3vw, 2.55rem); line-height: 1.22; letter-spacing: -.025em; }
.knowledge-page :deep(.knowledge-link) { font-weight: 700; text-decoration: underline; text-decoration-color: var(--knowledge-red); text-underline-offset: .24em; }
.knowledge-page :deep(.knowledge-link:hover) { color: var(--knowledge-red); }
.knowledge-page :deep(:is(a, button, summary, input):focus-visible) { outline: 2px solid var(--knowledge-red); outline-offset: 3px; }
.knowledge-page :deep(.knowledge-crumbs) { display: flex; flex-wrap: wrap; gap: .35rem .9rem; align-items: baseline; padding-block: .92rem; border-bottom: 1px solid var(--knowledge-rule); font-size: .88rem; }
</style>
