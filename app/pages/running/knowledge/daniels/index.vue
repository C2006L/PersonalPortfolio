<script setup lang="ts">
import KnowledgeFrame from '../../../../components/running/knowledge/KnowledgeFrame.vue'
import KnowledgeHero from '../../../../components/running/knowledge/KnowledgeHero.vue'
import { articlePath, danielsArticles, knowledgeRoot } from '../../../../data/running-knowledge/articles'
import { knowledgeSources } from '../../../../data/running-knowledge/sources'

definePageMeta({ navSection: 'running' })
useSeoMeta({ title: 'Daniels Running Formula · NakiTong', description: '理解 VDOT 和 E/M/T/I/R，按训练目的组织课次。' })

const trainingTypes = danielsArticles.filter(article => article.slug !== 'vdot')
</script>

<template>
  <KnowledgeFrame>
    <KnowledgeHero compact label="DANIELS SYSTEM" title="DANIELS RUNNING FORMULA" strap="TRAIN WITH PURPOSE." subtitle="用近期表现校准强度，再按目的组织每一课。">
      <NuxtLink :to="knowledgeRoot">← 返回知识库</NuxtLink>
      <a href="#training-types">对照五种训练类型</a>
    </KnowledgeHero>
    <div class="knowledge-frame guide">
      <nav class="knowledge-crumbs" aria-label="专题目录">
        <a href="#daniels-vdot">VDOT</a><a href="#training-types">训练类型</a><a href="#combine-workouts">组织训练课</a><a href="#daniels-questions">常见误区</a><a href="#daniels-references">参考来源</a>
      </nav>

      <section id="daniels-vdot" class="knowledge-section guide-split">
        <header><p class="knowledge-kicker" lang="en"><b>01</b> VDOT &amp; TRAINING PURPOSE</p><h2 class="knowledge-heading">从成绩到训练强度</h2></header>
        <div class="guide-prose">
          <p>Jack Daniels 的体系把比赛表现与不同目的的训练配速联系起来。VDOT 从比赛距离和用时估算跑步能力。实验室直接测量的 VO₂max 则描述最大摄氧能力。</p>
          <ol>
            <li>选择近期、距离可信、条件明确的成绩。</li>
            <li>用 VDOT 获取与当前能力相符的参考配速，再根据训练目的选用。</li>
            <li>把天气、地形、疲劳和恢复放回判断，保留修正的理由。</li>
          </ol>
          <p><NuxtLink :to="articlePath('vdot')" class="knowledge-link">阅读 VDOT ↗</NuxtLink> · <a :href="knowledgeSources['equivalent-performances'].url" class="knowledge-link">等效表现官方说明 ↗</a></p>
        </div>
      </section>

      <section id="training-types" class="knowledge-section">
        <p class="knowledge-kicker" lang="en"><b>02</b> TRAINING TYPES</p><h2 class="knowledge-heading">五种课次目的</h2>
        <table class="types-table">
          <thead><tr><th scope="col">类型</th><th scope="col">中文名称</th><th scope="col">主要训练目的</th></tr></thead>
          <tbody>
            <tr v-for="article in trainingTypes" :key="article.slug">
              <th scope="row" lang="en">{{ article.code }}</th>
              <td><NuxtLink :to="articlePath(article.slug)" class="knowledge-link">{{ article.title.split(' · ')[1] }} ↗</NuxtLink></td>
              <td>{{ article.purpose }}</td>
            </tr>
          </tbody>
        </table>
        <p class="table-note">五种类型以训练目的区分。课次的持续时间、重复结构与恢复同样影响实际负荷。</p>
      </section>

      <section id="combine-workouts" class="knowledge-section guide-split">
        <header><p class="knowledge-kicker" lang="en"><b>03</b> PLAN THE SESSION</p><h2 class="knowledge-heading">从单课到一周训练</h2></header>
        <div class="guide-prose">
          <p>E 支持常规积累与恢复。M 面向马拉松节奏；T 练持续输出；I 和 R 都能采用分段形式，前者偏向高有氧刺激，后者强调短段速度及充分恢复。</p>
          <p>按当前训练目标选择重点课，留出轻松训练和恢复的空间。一个周期可以调整各课次的比重，单周可以只覆盖其中一部分。</p>
          <p><a :href="knowledgeSources['daniels-principles'].url" class="knowledge-link">作者公开节选 · 个体差异与训练反应 ↗</a></p>
        </div>
        <div class="guide-links">
          <NuxtLink class="knowledge-link" :to="articlePath('training-cycle') + '#weekly-structure'">安排轻松跑与质量课 ↗</NuxtLink>
          <NuxtLink class="knowledge-link" :to="articlePath('training-cycle') + '#cycle-planning'">从赛期倒推训练周期 ↗</NuxtLink>
          <NuxtLink class="knowledge-link" :to="articlePath('long-run')">长距离训练的用途与强度 ↗</NuxtLink>
        </div>
      </section>

      <section id="daniels-questions" class="knowledge-section guide-split">
        <header><p class="knowledge-kicker" lang="en"><b>04</b> COMMON QUESTIONS</p><h2 class="knowledge-heading">常见误区</h2></header>
        <div class="questions">
          <details><summary>M 能作为半马比赛配速吗？</summary><p>M 指马拉松配速。半马节奏应结合不同的比赛时长和专项准备判断。 <NuxtLink class="knowledge-link" :to="articlePath('m-running') + '#half-marathon'">半马与 M ↗</NuxtLink></p></details>
          <details><summary>T、I、R 都分段时，有什么区别？</summary><p>T 追求稳定的较高强度，I 追求高有氧负荷，R 留更多恢复以保持快速动作的质量。工作段、恢复方式和训练目的需要一起看。</p></details>
          <details><summary>手表上的数字和当天体感冲突怎么办？</summary><p>先判断地形、热环境、近期恢复和记录误差，再按本次课目的调整。 <NuxtLink class="knowledge-link" :to="articlePath('t-running') + '#effort'">配速与体感 ↗</NuxtLink></p></details>
        </div>
      </section>

      <section id="daniels-references" class="knowledge-section guide-split">
        <header><p class="knowledge-kicker" lang="en"><b>05</b> REFERENCES</p><h2 class="knowledge-heading">参考来源</h2></header>
        <div class="guide-prose">
          <p>第 4 章定位训练类型与强度，第 5 章定位 VDOT，第 10 章定位赛季安排。 <a :href="knowledgeSources.daniels.url" class="knowledge-link">第 4 版公开目录 ↗</a></p>
          <p>五种课次的执行意图与训练强度说明。 <a :href="knowledgeSources.paces.url" class="knowledge-link">V.O2 训练类型原文 ↗</a></p>
          <p><NuxtLink :to="knowledgeRoot + '#knowledge-library'" class="knowledge-link">查看完整资料书目 ↗</NuxtLink></p>
        </div>
      </section>
    </div>
  </KnowledgeFrame>
</template>

<style scoped>
.guide-links { display: flex; flex-wrap: wrap; gap: .45rem 1rem; grid-column: 2; }
@media (max-width: 48rem) { .guide-links { grid-column: auto; } }
.knowledge-crumbs + .knowledge-section { border-top: 0; }
.guide-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.7fr); gap: clamp(.9rem, 4vw, 3rem); }
.guide-prose { max-width: 45rem; line-height: 1.8; }
.guide-prose p + p { margin-top: .65rem; }
.guide-prose ol { padding-inline-start: 1.3rem; }
.guide-prose li::marker { color: var(--knowledge-red); }
.types-table { width: 100%; margin-top: .85rem; border-collapse: collapse; text-align: left; }
.types-table :is(th, td) { padding: .55rem .7rem .55rem 0; border-bottom: 1px solid var(--knowledge-rule); overflow-wrap: anywhere; }
.types-table thead { border-top: 1px solid var(--knowledge-ink); }
.types-table tbody th { color: var(--knowledge-red); font: 700 1.5rem var(--knowledge-display); }
.table-note { color: var(--knowledge-muted); font-size: .86rem; margin-top: .55rem; }
.questions details { padding-block: .68rem; border-top: 1px solid var(--knowledge-rule); }
.questions summary { font-weight: 700; cursor: pointer; }
.questions summary::marker { color: var(--knowledge-red); }
.questions p { margin-top: .5rem; }
@media (max-width: 49rem) { .guide-split { grid-template-columns: minmax(0, 1fr); } }
</style>
