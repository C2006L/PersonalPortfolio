<script setup lang="ts">
import { articlePath } from '../../../data/running-knowledge/articles'
import { beginnerReading } from '../../../data/running-knowledge/paths'
</script>

<template>
  <section id="start-here" class="start-here" aria-labelledby="start-here-title">
    <header>
      <p class="start-kicker" lang="en">START HERE</p>
      <h3 id="start-here-title">从这里开始</h3>
      <p class="start-intro">第一次接触系统化跑步训练？从基础知识开始。</p>
    </header>
    <ol class="start-steps" role="list">
      <li v-for="({ title, summary, reading, inDevelopment }, index) in beginnerReading" :key="title">
        <span class="start-number" lang="en" aria-hidden="true">0{{ index + 1 }}</span>
        <div>
          <h4>{{ title }}</h4>
          <p>{{ summary }}</p>
          <p v-if="inDevelopment" class="start-status">入门专篇建设中</p>
          <NuxtLink class="start-link" :to="articlePath(reading.slug) + (reading.anchor ? '#' + reading.anchor : '')">
            {{ reading.label }} <span aria-hidden="true">↗</span>
          </NuxtLink>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.start-here {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2.45fr);
  gap: clamp(1rem, 4vw, 3.75rem);
  scroll-margin-top: 5.5rem;
  padding: clamp(1.1rem, 3vw, 2.65rem);
  border-top: 4px solid var(--red);
  background: var(--black);
  color: var(--paper);
}
.start-kicker { color: #ff6575; font: 700 clamp(1.3rem, 2.6vw, 2.05rem)/1.1 Oswald, 'Arial Narrow', sans-serif; letter-spacing: .03em; }
.start-here h3 { margin-top: .4rem; font-size: clamp(1.2rem, 2.3vw, 1.65rem); line-height: 1.3; }
.start-intro { max-width: 18em; margin-top: .6rem; color: #e1d4c3; line-height: 1.65; }
.start-steps { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .95rem clamp(1rem, 3vw, 2.8rem); margin: 0; padding: 0; list-style: none; }
.start-steps li { display: grid; grid-template-columns: auto minmax(0, 1fr); align-content: start; gap: clamp(.5rem, 1vw, .9rem); padding-top: .75rem; border-top: 1px solid #70625d; }
.start-number { color: #ff6575; font: 700 1.25rem/1.25 Oswald, 'Arial Narrow', sans-serif; }
.start-steps h4 { margin: 0; font-size: clamp(.98rem, 1.4vw, 1.13rem); line-height: 1.45; }
.start-steps p { margin-top: .3rem; color: #e1d4c3; font-size: .88rem; line-height: 1.6; }
.start-steps .start-status { color: #ff8f9b; font-size: .78rem; }
.start-link { display: inline-flex; align-items: center; gap: .3rem; min-height: 2.75rem; color: inherit; font-size: .84rem; font-weight: 700; text-decoration: underline; text-decoration-color: #ff6575; text-underline-offset: .25em; }
.start-link:hover { color: #ff8f9b; }
.start-link:focus-visible { outline: 2px solid #ff8f9b; outline-offset: 2px; }
@media (max-width: 58rem) {
  .start-here { grid-template-columns: minmax(0, 1fr); }
  .start-intro { max-width: none; }
}
@media (max-width: 36rem) {
  .start-steps { grid-template-columns: minmax(0, 1fr); gap: .4rem; }
}
</style>
