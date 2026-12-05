<script setup lang="ts">
import TrainingPlan from '../../components/running/TrainingPlan.vue'
import TrainingHistory from '../../components/running/TrainingHistory.vue'
import RunningKnowledgeOverview from '../../components/running/RunningKnowledgeOverview.vue'
import { knowledgeRoot } from '../../data/running-knowledge/articles'
import { runningTrainingData } from '../../data/running-training'
import { localTrainingDate } from '../../utils/running-training'

useSeoMeta({
  title: 'Running · NakiTong',
  description: 'NakiTong 的跑步档案与训练知识库，提供从入门到专项的学习路径和公开训练计划。'
})

const chapters = [
  { id: 'runner-profile', number: '01', title: '跑者档案' },
  { id: 'training-history', number: '02', title: '训练历史' },
  { id: 'training-knowledge', number: '03', title: '训练知识库' },
  { id: 'current-training', number: '04', title: '训练计划' },
  { id: 'race-archive', number: '05', title: '比赛档案' },
  { id: 'training-notes', number: '06', title: '训练笔记' }
]

const trainingDate = useState('running-training-date', localTrainingDate)
const route = useRoute()
const activeChapter = ref('')

function syncChapter() {
  const anchor = document.getElementById(window.location.hash.slice(1))
  activeChapter.value = anchor?.closest('.chapter')?.id ?? ''
}

onMounted(() => {
  syncChapter()
  window.addEventListener('hashchange', syncChapter)
})
onUnmounted(() => window.removeEventListener('hashchange', syncChapter))
watch(() => route.hash, syncChapter, { flush: 'post' })
</script>

<template>
  <article class="running-page" aria-labelledby="running-title">
    <header class="running-hero">
      <div class="track-cut" aria-hidden="true">
        <div class="track-lanes"><span></span><span></span><span></span><span></span></div>
      </div>
      <div class="running-frame hero-copy">
        <p class="hero-owner" lang="en">NAKITONG</p>
        <h1 id="running-title" lang="en">RUNNING<span aria-hidden="true">.</span></h1>
        <p class="hero-intro">个人跑步档案与训练计划</p>
        <p class="hero-motto" lang="en">Run your own race. <br>Keep your own record.</p>
        <nav class="hero-actions" aria-label="Running 快捷入口">
          <a href="#training-knowledge">
            <strong lang="en">EXPLORE TRAINING KNOWLEDGE <span aria-hidden="true">↘</span></strong>
            <span>从基础开始，探索训练知识。</span>
          </a>
          <a href="#current-training">
            <strong lang="en">VIEW TRAINING PLAN <span aria-hidden="true">↘</span></strong>
            <span>查看当前周期与每周安排。</span>
          </a>
        </nav>
      </div>
    </header>

    <div class="running-frame">
      <nav class="chapter-navigation" aria-label="跑步档案目录">
        <ul>
          <li v-for="chapter in chapters" :key="chapter.id">
            <a :href="'#' + chapter.id" :aria-current="activeChapter === chapter.id ? 'location' : undefined"><span aria-hidden="true">{{ chapter.number }}</span>{{ chapter.title }}</a>
          </li>
        </ul>
      </nav>

      <section id="runner-profile" class="chapter chapter--split" aria-labelledby="runner-profile-title">
        <header>
          <p class="chapter-label" lang="en"><span>01</span> PROFILE</p>
          <h2 id="runner-profile-title">跑者档案</h2>
        </header>
        <div class="chapter-body">
          <p class="chapter-lead">持续奔跑，持续记录，持续突破。</p>
          <p>从偶尔跑步到规律训练，再到半程马拉松和专项训练。把每个阶段的经历和可以核实的成绩留在这里。</p>
          <p class="record-note">个人最佳成绩与年度跑量待整理。</p>
        </div>
      </section>

      <section id="training-history" class="chapter" aria-labelledby="training-history-title">
        <header>
          <p class="chapter-label" lang="en"><span>02</span> TRAINING HISTORY</p>
          <h2 id="training-history-title">训练历史</h2>
        </header>
        <TrainingHistory />
      </section>

      <section id="training-knowledge" class="chapter" aria-labelledby="training-knowledge-title">
        <header class="chapter--split">
          <div>
            <p class="chapter-label" lang="en"><span>03</span> / TRAINING KNOWLEDGE</p>
            <h2 id="training-knowledge-title">训练知识库</h2>
          </div>
          <div class="knowledge-lead">
            <p class="knowledge-headline">理解训练，科学奔跑。</p>
            <p>从基础跑步知识到系统化专项训练，理解训练原理，建立属于自己的训练方法。</p>
            <ProjectRouteLink :to="knowledgeRoot">进入完整知识库 <span aria-hidden="true">↗</span></ProjectRouteLink>
          </div>
        </header>
        <RunningKnowledgeOverview />
      </section>

      <section id="current-training" class="chapter chapter--split" aria-labelledby="current-training-title">
        <header>
          <p class="chapter-label" lang="en"><span>04</span> TRAINING PLAN</p>
          <h2 id="current-training-title">训练计划</h2>
        </header>
        <TrainingPlan :data="runningTrainingData" :today="trainingDate" />
      </section>

      <section id="race-archive" class="chapter chapter--split" aria-labelledby="race-archive-title">
        <header>
          <p class="chapter-label" lang="en"><span>05</span> RACE ARCHIVE</p>
          <h2 id="race-archive-title">比赛档案</h2>
        </header>
        <div class="chapter-body">
          <p>赛事资料整理后，将按场保留完赛成绩、照片、路线和赛后回顾。</p>
          <p class="record-note">暂无已发布的赛事条目。</p>
        </div>
      </section>

      <section id="training-notes" class="chapter chapter--split" aria-labelledby="training-notes-title">
        <header>
          <p class="chapter-label" lang="en"><span>06</span> TRAINING NOTES</p>
          <h2 id="training-notes-title">训练笔记</h2>
        </header>
        <details class="training-note">
          <summary>为什么平均配速要用总用时除以总距离？</summary>
          <p>以两次跑步为例，5 公里用时 30 分钟，10 公里用时 50 分钟。总用时 80 分钟除以总距离 15 公里，平均配速是 5 分 20 秒每公里。这也是 RunWise 汇总多次打卡采用的计算方式。</p>
        </details>
      </section>
    </div>
  </article>
</template>

<style scoped>
@font-face {
  font-family: 'Projects Noto Sans SC';
  src: url('/assets/noto-sans-sc-projects.woff2') format('woff2');
  font-weight: 400 700;
  font-display: swap;
}

.running-page {
  --running-ink: #1b1816;
  --running-paper: #f6efe2;
  --running-muted: #655c51;
  --running-red: #b7162a;
  --running-rule: #c9bca9;
  --running-display: Oswald, 'Arial Narrow', sans-serif;
  background: var(--running-paper);
  color: var(--running-ink);
  color-scheme: light;
  font-family: 'Projects Noto Sans SC', var(--body);
}

.running-frame {
  width: min(100% - clamp(2.25rem, 10vw, 10rem), 76rem);
  margin-inline: auto;
}

.running-hero {
  position: relative;
  isolation: isolate;
  background: var(--black);
  color: var(--paper);
  border-top: 1px solid #514047;
}

.hero-copy {
  position: relative;
  padding-block: clamp(2.8rem, 5.8vw, 5.5rem) clamp(3rem, 5.6vw, 5.2rem);
}

.hero-owner {
  color: #ff5260;
  font: 700 .86rem/1.2 var(--running-display);
  letter-spacing: .16em;
}

.running-hero h1 {
  margin-top: .35rem;
  font: 700 clamp(4.6rem, 12.8vw, 11.6rem)/.98 var(--running-display);
  letter-spacing: -.045em;
}

.running-hero h1 span { color: #ff263d; }
.hero-intro { margin-top: .85rem; font-size: clamp(.96rem, 1.65vw, 1.3rem); font-weight: 700; }
.hero-motto {
  margin-top: clamp(1rem, 2vw, 1.65rem);
  font: 700 clamp(1rem, 1.85vw, 1.5rem)/1.22 var(--running-display);
  letter-spacing: .015em;
}
.hero-actions { display: flex; flex-wrap: wrap; gap: .7rem clamp(1.2rem, 3vw, 2.8rem); margin-top: clamp(1.2rem, 2.5vw, 2rem); }
.hero-actions a { display: grid; align-content: start; gap: .3rem; min-height: 2.75rem; padding-top: .55rem; border-top: 2px solid #ff5260; }
.hero-actions strong { font: 700 clamp(.98rem, 1.4vw, 1.22rem)/1.2 var(--running-display); letter-spacing: .025em; }
.hero-actions strong span { color: #ff6575; }
.hero-actions a > span { color: #e1d4c3; font-size: .8rem; line-height: 1.5; }
.hero-actions a:hover strong { color: #ff8792; }
.hero-actions a:focus-visible { outline: 2px solid var(--paper); outline-offset: .25rem; }

.track-cut {
  position: absolute;
  inset: 0 0 0 auto;
  width: 55%;
  overflow: clip;
  background: var(--red);
  clip-path: polygon(46% 0, 100% 0, 100% 100%, 0 100%);
  pointer-events: none;
}

.track-lanes {
  position: absolute;
  inset: 15% -12% -25% 6%;
  transform: rotate(-24deg) scale(1.16);
}

.track-lanes span {
  position: absolute;
  inset: 3% 1% -32% 3%;
  border: clamp(1.5px, .19vw, 3px) solid var(--paper);
  border-radius: 50%;
  opacity: .75;
}

.track-lanes span:nth-child(2) { inset: 11% 4% -23% 9%; }
.track-lanes span:nth-child(3) { inset: 19% 7% -14% 15%; }
.track-lanes span:nth-child(4) { inset: 27% 10% -5% 21%; }

.chapter-navigation ul {
  display: flex;
  flex-wrap: wrap;
  gap: .25rem clamp(.65rem, 3vw, 2.6rem);
  list-style: none;
  margin: 0;
  padding: .45rem 0;
  border-bottom: 1px solid var(--running-ink);
}

.chapter-navigation a {
  display: inline-flex;
  align-items: baseline;
  gap: .4rem;
  padding-block: .68rem;
  font-size: .88rem;
  font-weight: 700;
}

.chapter-navigation a span, .chapter-label span {
  color: var(--running-red);
  font: 700 1rem/1 var(--running-display);
}

.chapter-navigation a:hover, .chapter-navigation a[aria-current], .training-note summary:hover { color: var(--running-red); }
.chapter-navigation a[aria-current] { text-decoration: underline; text-underline-offset: .25em; }
.chapter-navigation a:focus-visible, .training-note summary:focus-visible { outline-color: var(--running-red); }

.chapter {
  padding-block: clamp(2rem, 5vw, 4.15rem);
  scroll-margin-top: 5.5rem;
}

.chapter + .chapter { border-top: 1px solid var(--running-ink); }
.chapter--split {
  display: grid;
  grid-template-columns: minmax(0, 30fr) minmax(0, 70fr);
  align-items: start;
  gap: clamp(1.1rem, 3vw, 2.5rem);
}

.chapter-label {
  color: var(--running-muted);
  font: 700 .82rem/1.25 var(--running-display);
  letter-spacing: .1em;
}

.chapter-label span { margin-inline-end: .42rem; letter-spacing: 0; }
.chapter h2 {
  margin-top: .53rem;
  font-size: clamp(1.72rem, 3.1vw, 2.6rem);
  line-height: 1.15;
  letter-spacing: -.025em;
}

.chapter h3 { font-size: clamp(1.05rem, 1.5vw, 1.3rem); line-height: 1.4; }
.chapter-body, .training-note { max-width: 42rem; line-height: 1.75; }
.chapter-body p + p { margin-top: .55rem; }
.chapter-lead { font-size: clamp(1.12rem, 2vw, 1.55rem); font-weight: 700; }
.record-note { color: var(--running-muted); line-height: 1.65; font-size: .88rem; }
.knowledge-lead { line-height: 1.7; }
.knowledge-headline { font-size: clamp(1.7rem, 4vw, 3.3rem); font-weight: 800; line-height: 1.17; letter-spacing: -.04em; }
.knowledge-lead p + p { margin-top: .5rem; }
.knowledge-lead a { display: inline-flex; align-items: center; gap: .28rem; min-height: 2.75rem; margin-top: .2rem; color: var(--running-red); font-weight: 700; text-decoration: underline; text-underline-offset: .25em; }
.knowledge-lead a:focus-visible { outline-color: var(--running-red); }

.training-note { border-block: 1px solid var(--running-rule); }
.training-note summary { padding-block: .72rem; cursor: pointer; font-weight: 700; }
.training-note summary::marker { color: var(--running-red); }
.training-note p { padding: 0 0 .85rem 1rem; }

@media (max-width: 58rem) {
  .hero-actions { display: grid; justify-items: start; gap: .65rem; max-width: 70%; }
}

@media (max-width: 47rem) {
  .running-hero h1 { font-size: clamp(4rem, 16vw, 7.2rem); }
  .track-cut { width: 43%; clip-path: polygon(82% 0, 100% 0, 100% 100%, 0 100%); }
  .track-lanes { inset: 18% -60% -10% -22%; }
  .chapter--split { grid-template-columns: minmax(0, 1fr); }
}

@media (max-width: 39rem) {
  .chapter-navigation ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 .6rem; }
  .chapter-navigation a { display: flex; min-height: 2.75rem; font-size: .82rem; padding-block: .58rem; }
}
</style>
