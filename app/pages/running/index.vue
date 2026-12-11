<script setup lang="ts">
import TrainingPlan from '../../components/running/TrainingPlan.vue'
import TrainingHistory from '../../components/running/TrainingHistory.vue'
import RunningRaceArchive from '../../components/running/RunningRaceArchive.vue'
import RunningKnowledgeOverview from '../../components/running/RunningKnowledgeOverview.vue'
import { knowledgeRoot } from '../../data/running-knowledge/articles'
import { runningTrainingData } from '../../data/running-training'
import { runningPersonalBests } from '../../data/running-races'
import { runningNotes, runningNotePath } from '../../data/running-notes'
import { localTrainingDate } from '../../utils/running-training'

useSeoMeta({
  title: 'Running · NakiTong',
  description: 'NakiTong 的跑步档案与训练知识库，包含训练参考菜单和本周跑步记录。'
})

const chapters = [
  { id: 'runner-profile', number: '01', title: '个人成绩' },
  { id: 'training-records', number: '02', title: '训练记录' },
  { id: 'race-archive', number: '03', title: '比赛档案' },
  { id: 'training-knowledge', number: '04', title: '训练知识库' },
  { id: 'current-training', number: '05', title: '训练计划' },
  { id: 'training-notes', number: '06', title: '训练笔记' }
]

const trainingDate = useState('running-training-date', localTrainingDate)
const { workouts } = useRunningHistory()
const trainingData = computed(() => ({ ...runningTrainingData, actualWorkouts: workouts.value }))
const route = useRoute()
const activeChapter = ref('')

function syncChapter() {
  const hash = window.location.hash.slice(1)
  activeChapter.value = chapters.some(chapter => chapter.id === hash)
    ? hash
    : document.getElementById(hash)?.closest('.chapter')?.id ?? ''
}

onMounted(() => {
  trainingDate.value = localTrainingDate()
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
        <div class="hero-details">
          <div>
            <p class="hero-intro">山大学生跑者，2021 年开始跑步。</p>
            <p class="hero-motto" lang="en">Run your own race. <br>Keep your own record.</p>
          </div>
          <a href="#runner-profile" class="hero-best">
            <span>半程马拉松 PB</span>
            <strong>{{ runningPersonalBests.half.value }}</strong>
            <span>{{ runningPersonalBests.half.detail }}</span>
          </a>
        </div>
        <nav class="hero-actions" aria-label="Running 快捷入口">
          <a href="#race-archive">
            <strong>比赛档案 <span aria-hidden="true">↘</span></strong>
          </a>
          <a href="#gaobai-series">
            <strong>高百系列 <span aria-hidden="true">↘</span></strong>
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

      <section id="runner-profile" class="chapter" aria-labelledby="runner-profile-title">
        <header>
          <p class="chapter-label" lang="en"><span>01</span> PERSONAL BESTS</p>
          <h2 id="runner-profile-title">个人成绩</h2>
        </header>
        <dl class="running-bests">
          <div v-for="best in runningPersonalBests" :key="best.label">
            <dt>{{ best.label }}</dt>
            <dd>
              <strong>{{ best.value }}</strong>
              <ProjectRouteLink v-if="'to' in best" :to="best.to">{{ best.detail }} <span aria-hidden="true">↗</span></ProjectRouteLink>
              <span v-else-if="'detail' in best">{{ best.detail }}</span>
            </dd>
          </div>
        </dl>
      </section>

      <section id="training-records" class="chapter" aria-labelledby="training-records-title">
        <header>
          <p class="chapter-label" lang="en"><span>02</span> TRAINING RECORDS</p>
          <h2 id="training-records-title">训练记录</h2>
        </header>
        <TrainingHistory />
      </section>

      <section id="race-archive" class="chapter" aria-labelledby="race-archive-title">
        <header>
          <p class="chapter-label" lang="en"><span>03</span> RACE ARCHIVE</p>
          <h2 id="race-archive-title">比赛档案</h2>
        </header>
        <RunningRaceArchive />
      </section>

      <section id="training-knowledge" class="chapter" aria-labelledby="training-knowledge-title">
        <header class="chapter--split">
          <div>
            <p class="chapter-label" lang="en"><span>04</span> TRAINING KNOWLEDGE</p>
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
          <p class="chapter-label" lang="en"><span>05</span> TRAINING PLAN</p>
          <h2 id="current-training-title">训练计划</h2>
        </header>
        <TrainingPlan :data="trainingData" :today="trainingDate" />
      </section>

      <section id="training-notes" class="chapter chapter--split" aria-labelledby="training-notes-title">
        <header>
          <p class="chapter-label" lang="en"><span>06</span> TRAINING NOTES</p>
          <h2 id="training-notes-title">训练笔记</h2>
        </header>
        <ul class="training-note-index" role="list">
          <li v-for="note in runningNotes" :key="note.slug">
            <h3><ProjectRouteLink :to="runningNotePath(note.slug)">{{ note.title }} <span aria-hidden="true">↗</span></ProjectRouteLink></h3>
            <p>{{ note.summary }}</p>
          </li>
        </ul>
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
.hero-details { display: flex; flex-wrap: wrap; align-items: end; gap: .9rem clamp(1.5rem, 4vw, 3.5rem); }
.hero-intro { margin-top: .85rem; font-size: clamp(.96rem, 1.65vw, 1.3rem); font-weight: 700; }
.hero-best { display: grid; align-content: end; gap: .27rem; padding-inline-start: .85rem; border-inline-start: 2px solid #ff5260; }
.hero-best strong { color: #ff6575; font: 700 clamp(2.65rem, 5vw, 4.8rem)/.95 var(--running-display); }
.hero-best span { color: #e1d4c3; font-size: .78rem; }
.hero-best:hover span:last-child { text-decoration: underline; text-underline-offset: .24em; }
.hero-motto {
  margin-top: clamp(1rem, 2vw, 1.65rem);
  font: 700 clamp(1rem, 1.85vw, 1.5rem)/1.22 var(--running-display);
  letter-spacing: .015em;
}
.hero-actions { display: flex; flex-wrap: wrap; gap: .7rem clamp(1.2rem, 3vw, 2.8rem); margin-top: clamp(1.2rem, 2.5vw, 2rem); }
.hero-actions a { display: grid; align-content: start; gap: .3rem; min-height: 2.75rem; padding-top: .55rem; border-top: 2px solid #ff5260; }
.hero-actions strong { font-size: .95rem; line-height: 1.3; }
.hero-actions strong span { color: #ff6575; }
.hero-actions a:hover strong { color: #ff8792; }
.hero-actions a:focus-visible, .hero-best:focus-visible { outline: 2px solid var(--paper); outline-offset: .25rem; }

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

.chapter-navigation a:hover, .chapter-navigation a[aria-current] { color: var(--running-red); }
.chapter-navigation a[aria-current] { text-decoration: underline; text-underline-offset: .25em; }
.chapter-navigation a:focus-visible, .training-note-index a:focus-visible { outline-color: var(--running-red); }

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
.running-bests { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0 .9rem; margin: 1.15rem 0 0; }
.running-bests > div { border-top: 2px solid var(--running-red); padding-block: .75rem; }
.running-bests dt { font-weight: 700; }
.running-bests dd { display: grid; gap: .3rem; margin: .45rem 0 0; }
.running-bests dd strong { color: var(--running-red); font: 700 clamp(2rem, 4vw, 3.45rem)/1 var(--running-display); }
.running-bests dd :is(a, span) { color: var(--running-muted); font-size: .8rem; line-height: 1.55; }
.running-bests dd a:hover { color: var(--running-red); text-decoration: underline; }
.training-note-index { margin: 0; padding: 0; list-style: none; }
.training-note-index li { padding-block: .72rem; border-top: 1px solid var(--running-rule); }
.training-note-index li:first-child { border-top: 2px solid var(--running-red); }
.training-note-index a:hover, .training-note-index a span { color: var(--running-red); }
.training-note-index p { margin-top: .24rem; color: var(--running-muted); font-size: .88rem; line-height: 1.65; }
.knowledge-lead { line-height: 1.7; }
.knowledge-headline { font-size: clamp(1.7rem, 4vw, 3.3rem); font-weight: 800; line-height: 1.17; letter-spacing: -.04em; }
.knowledge-lead p + p { margin-top: .5rem; }
.knowledge-lead a { display: inline-flex; align-items: center; gap: .28rem; min-height: 2.75rem; margin-top: .2rem; color: var(--running-red); font-weight: 700; text-decoration: underline; text-underline-offset: .25em; }
.knowledge-lead a:focus-visible { outline-color: var(--running-red); }

@media (max-width: 47rem) {
  .running-hero h1 { font-size: clamp(4rem, 16vw, 7.2rem); }
  .track-cut { width: 43%; clip-path: polygon(82% 0, 100% 0, 100% 100%, 0 100%); }
  .track-lanes { inset: 18% -60% -10% -22%; }
  .chapter--split { grid-template-columns: minmax(0, 1fr); }
  .running-bests { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 39rem) {
  .chapter-navigation ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 .6rem; }
  .chapter-navigation a { display: flex; min-height: 2.75rem; font-size: .82rem; padding-block: .58rem; }
  .hero-details { align-items: start; flex-direction: column; }
}
</style>
