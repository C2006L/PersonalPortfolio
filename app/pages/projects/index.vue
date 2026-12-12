<script setup lang="ts">
useSeoMeta({
  title: 'Selected Works · NakiTong',
  description: 'NakiTong 的项目作品：RunWise、时政自习室、FreeMusicPlayer、Naki Legend 和 DETOUR。'
})

const projects = [
  {
    id: 'political-news',
    number: '02',
    title: '时政自习室',
    detail: '/projects/political-news',
    category: 'POLITICAL NEWS',
    status: '公开阅读版',
    description: '面向考研政治、公考和申论面试的时政阅读工具。本机整理资料后发布静态阅读版，读者可按专题浏览、全文检索，并在浏览器内收藏文章。',
    stack: [
      ['采集与整理', 'Python · FastAPI · SQLAlchemy'],
      ['公开阅读端', 'HTML · CSS · JavaScript']
    ],
    links: [
      { label: '公开阅读版', url: 'http://43.153.144.83:3011/' },
      { label: 'GitHub', url: 'https://github.com/C2006L/politicalNews' }
    ],
    upstream: { label: 'WangBaoHe333/political-news', url: 'https://github.com/WangBaoHe333/political-news' },
    images: [
      { file: 'political-news-home.webp', width: 1440, height: 900, caption: '每日时政 · 桌面阅读版' },
      { file: 'political-news-mobile.webp', width: 390, height: 844, caption: '移动端阅读' }
    ]
  },
  {
    id: 'free-music-player',
    number: '03',
    title: 'FreeMusicPlayer',
    detail: '/projects/free-music-player',
    category: 'MUSIC PLAYER',
    status: '本地演示已验证',
    description: '全栈音乐播放器，支持多音源搜索、播放收藏、歌词与歌单导入。流式 AI 音乐助手可根据对话推荐曲目，让用户从助手界面直接进入播放。',
    stack: [
      ['客户端', 'Vue 3 · TypeScript · Vite'],
      ['服务端', 'Spring Boot · MySQL · Redis'],
      ['音源与 AI', 'Node.js · go-music-api · Spring AI']
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/C2006L/FreeMusicPlayer' }],
    images: [
      { file: 'free-music-player/fmp-hero.webp', width: 1440, height: 900, caption: '首页 · 正常版本机实拍' },
      { file: 'free-music-player/fmp-search.webp', width: 1440, height: 900, caption: '多音源搜索 · 真实外部音源' },
      { file: 'free-music-player/fmp-import.webp', width: 1440, height: 900, caption: '歌单导入 · 隔离 Docker 演示' },
      { file: 'free-music-player/fmp-ai-assistant.webp', width: 1440, height: 900, caption: 'AI 助手 · 真实 Ollama 问答' }
    ]
  },
  {
    id: 'naki-legend',
    number: '04',
    title: 'Naki Legend',
    category: '2D PIXEL ADVENTURE',
    status: 'v0.46.0 预发布试玩版',
    description: '从第一座岛一路探索到王都终章，在七座岛屿上调查线索、挑战 21 位主首领，并在弹幕战斗间作出剧情抉择。试玩版可以回到最终抉择前，也可以用独立存档重玩当前章节或开启新旅程。已解锁的结局会保留。',
    stack: [
      ['引擎与开发', 'Unity 2022.3.62f3 · C#'],
      ['试玩平台', 'Windows x64']
    ],
    links: [
      { label: '试玩发布页', url: 'https://github.com/C2006L/NakiLegend/releases/tag/v0.46.0' },
      { label: '下载 Windows 试玩版', url: 'https://github.com/C2006L/NakiLegend/releases/download/v0.46.0/NakiLegend-v0.46.0-Windows-x64.zip' },
      { label: '操作与更新说明', url: 'https://github.com/C2006L/NakiLegend/blob/2f008aee/Docs/PLAY_GUIDE_V18.md' },
      { label: 'GitHub', url: 'https://github.com/C2006L/NakiLegend' }
    ],
    images: [
      { file: 'naki-legend-v0-46-0-level.webp', width: 1600, height: 900, caption: 'v0.46.0 · 鸣沙洲关卡' },
      { file: 'naki-legend-in-game-story.webp', width: 1600, height: 900, caption: '火岛 · 游戏内剧情画面' }
    ]
  }
]

const runwiseFeatures = [
  { file: 'runwise-training-plan.webp', caption: '训练计划 · 按周查看训练安排' },
  { file: 'runwise-ai-qa.webp', caption: 'AI 答疑 · 跑步训练与恢复' }
]

const imageRoot = '/images/projects/'
</script>

<template>
  <div class="projects-page">
    <div class="projects-edition">
      <header class="edition-heading">
        <p class="edition-name" lang="en">NAKITONG / PORTFOLIO</p>
        <div class="edition-title">
          <div>
            <h1 lang="en">SELECTED WORKS<span>.</span></h1>
            <p class="edition-deck">把想法变成真实的作品。</p>
          </div>
          <p class="edition-count" lang="en"><strong>04</strong> PROJECTS</p>
        </div>
      </header>

      <article class="project project-feature" aria-labelledby="runwise-title">
        <div class="project-copy">
          <p class="project-kicker"><span class="project-number">01</span><span lang="en">FEATURED PROJECT</span></p>
          <h2 id="runwise-title" class="project-title featured-title" lang="en">
            <ProjectRouteLink to="/projects/runwise" class="feature-title-link">RunWise <span aria-hidden="true">↗</span></ProjectRouteLink>
          </h2>
          <p class="project-status">Web 可访问 · 需登录</p>
          <p class="project-description">面向大学生跑者的训练助手，把跑步记录、训练计划和伤病预防集中到一个工具中。RunWise RAG 是其中的检索问答模块，为跑步训练与恢复问题提供知识检索。</p>
          <ul class="project-functions">
            <li>跑步打卡与统计</li>
            <li>训练计划</li>
            <li>伤病预防</li>
            <li>AI 答疑</li>
          </ul>
          <dl class="project-stack">
            <div><dt>前端</dt><dd>Vue 3 · Vite · uni-app</dd></div>
            <div><dt>业务服务</dt><dd>Spring Boot · MySQL · Redis</dd></div>
            <div><dt>检索问答</dt><dd>FastAPI · LangChain · ChromaDB</dd></div>
          </dl>
          <ul class="project-links" aria-label="RunWise 项目链接">
            <li><a href="http://43.153.144.83:3012/">Web 版 <small>需登录</small><span aria-hidden="true">↗</span></a></li>
            <li><a href="https://github.com/C2006L/RunWise_RAG">GitHub <span aria-hidden="true">↗</span></a></li>
          </ul>
        </div>

        <div class="project-media">
          <figure class="project-figure">
            <ProjectRouteLink to="/projects/runwise" class="feature-cover-link" aria-label="查看 RunWise 项目详情">
              <img src="/images/projects/runwise-home.webp" width="1600" height="880" alt="RunWise 红黑色的跑步训练首页，含今日打卡和训练功能入口" fetchpriority="high" decoding="async">
            </ProjectRouteLink>
            <figcaption>RunWise Web · 训练首页</figcaption>
          </figure>
          <div class="feature-images">
            <figure v-for="image in runwiseFeatures" :key="image.file" class="project-figure">
              <img :src="imageRoot + image.file" width="1600" height="880" :alt="image.caption" loading="lazy" decoding="async">
              <figcaption>{{ image.caption }}</figcaption>
            </figure>
          </div>
        </div>
      </article>

      <article v-for="project in projects" :key="project.id" class="project project-entry" :aria-labelledby="project.id + '-title'">
        <div class="project-copy">
          <p class="project-kicker"><span class="project-number">{{ project.number }}</span><span lang="en">{{ project.category }}</span></p>
          <h2 :id="project.id + '-title'" class="project-title" :lang="project.id === 'political-news' ? undefined : 'en'">
            <ProjectRouteLink v-if="project.detail" class="feature-title-link" :to="project.detail">{{ project.title }} <span aria-hidden="true">↗</span></ProjectRouteLink>
            <template v-else>{{ project.title }}</template>
          </h2>
          <p class="project-status">{{ project.status }}</p>
          <p class="project-description">{{ project.description }}</p>
          <dl class="project-stack">
            <div v-for="[layer, stack] in project.stack" :key="layer"><dt>{{ layer }}</dt><dd>{{ stack }}</dd></div>
          </dl>
          <ul class="project-links" :aria-label="project.title + '项目链接'">
            <li v-for="link in project.links" :key="link.url"><a :href="link.url">{{ link.label }} <span aria-hidden="true">↗</span></a></li>
          </ul>
          <p v-if="project.upstream" class="project-source">基于上游项目持续改造 <a :href="project.upstream.url">{{ project.upstream.label }}</a></p>
        </div>

        <div class="project-media project-gallery" :class="'gallery-' + project.id">
          <figure v-for="image in project.images" :key="image.file" class="project-figure">
            <ProjectRouteLink v-if="project.detail && project.id === 'political-news' && image === project.images[0]" class="feature-cover-link" :to="project.detail" aria-label="查看时政自习室项目详情">
              <img :src="imageRoot + image.file" :width="image.width" :height="image.height" :alt="image.caption" loading="lazy" decoding="async">
            </ProjectRouteLink>
            <img v-else :src="imageRoot + image.file" :width="image.width" :height="image.height" :alt="image.caption" loading="lazy" decoding="async">
            <figcaption>{{ image.caption }}</figcaption>
          </figure>
        </div>
      </article>

      <article id="detour" class="project project-entry detour-project" aria-labelledby="detour-title">
        <div class="project-copy">
          <p class="project-kicker"><span lang="en">GAME JAM ENTRY</span></p>
          <h2 id="detour-title" class="project-title" lang="en">DETOUR</h2>
          <p class="project-status">V1.0 · 造化大赛 PC 网页参赛版</p>
          <p class="project-description">建塔防守，规划改道，在怪物抵达终点前守住路线。参赛包解压后打开根目录的 index.html 即可游玩。</p>
          <ul class="project-links" aria-label="DETOUR 项目链接">
            <li><a href="https://github.com/C2006L/-DETOU">GitHub <span aria-hidden="true">↗</span></a></li>
            <li><a href="/images/projects/detour/DETOUR_V1.0_Zaohua_PC_Web.zip" download>下载 PC 网页包 <span aria-hidden="true">↗</span></a></li>
          </ul>
        </div>
        <div class="project-media project-gallery gallery-detour">
          <figure class="project-figure">
            <img src="/images/projects/detour/cover.png" width="1920" height="1080" alt="DETOUR V1.0 游戏横版封面" loading="lazy" decoding="async">
            <figcaption>DETOUR V1.0 · 造化大赛参赛版</figcaption>
          </figure>
          <figure class="project-figure">
            <video controls preload="metadata" playsinline aria-label="DETOUR 实机演示">
              <source src="/images/projects/detour/demo.mp4" type="video/mp4">
            </video>
            <figcaption>43 秒实机演示</figcaption>
          </figure>
        </div>
      </article>

      <footer class="edition-footer">
        <p lang="en">NakiTong<span>.</span></p>
        <p lang="en">END OF SELECTED WORKS</p>
      </footer>
    </div>
  </div>
</template>

<style scoped>
/* Self-hosted Noto Sans SC subset covering this page's copy. */
@font-face {
  font-family: 'Projects Noto Sans SC';
  src: url('/assets/noto-sans-sc-projects.woff2') format('woff2');
  font-weight: 400 700;
  font-display: swap;
}

.projects-page {
  --project-paper: #f6efe2;
  --project-ink: #1b1816;
  --project-muted: #655c51;
  --project-red: #b7162a;
  --project-rule: #c9bca9;
  --project-display: Oswald, 'Arial Narrow', sans-serif;
  background: var(--project-paper);
  color: var(--project-ink);
  color-scheme: light;
  font-family: 'Projects Noto Sans SC', var(--body);
  border-top: 4px solid var(--red);
}

.projects-edition {
  width: min(100% - clamp(2.25rem, 10vw, 10rem), 78rem);
  margin-inline: auto;
}

.edition-heading { padding-block: clamp(2rem, 5vw, 4.6rem) clamp(1.5rem, 4vw, 3rem); }

.edition-name,
.edition-count,
.project-kicker,
.edition-footer {
  font-family: var(--project-display);
  font-weight: 700;
  letter-spacing: .12em;
}

.edition-name { color: var(--project-red); font-size: .88rem; }

.edition-title {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1.4rem;
  margin-top: clamp(.85rem, 1.8vw, 1.3rem);
}

.edition-title h1 {
  font: 700 clamp(4rem, 9vw, 9.3rem) / .98 var(--project-display);
  letter-spacing: -.032em;
  text-wrap: balance;
}

.edition-title h1 span,
.edition-footer span { color: var(--project-red); }

.edition-deck {
  margin-top: 1rem;
  font-size: clamp(1rem, 1.6vw, 1.3rem);
  font-weight: 600;
}

.edition-count {
  display: grid;
  gap: .45rem;
  padding-inline-start: 1.15rem;
  border-inline-start: 1px solid var(--project-rule);
  font-size: .85rem;
  line-height: 1.1;
}

.edition-count strong { color: var(--project-red); font-size: clamp(2.9rem, 5vw, 5rem); letter-spacing: -.025em; }

.project {
  display: grid;
  grid-template-columns: minmax(0, 36fr) minmax(0, 64fr);
  align-items: start;
  gap: clamp(1.5rem, 4.4vw, 4.5rem);
  padding-block: clamp(2.25rem, 5vw, 4.25rem);
  border-top: 1px solid var(--project-ink);
}

.project-feature { grid-template-columns: minmax(0, 38fr) minmax(0, 62fr); }

.project-kicker {
  display: flex;
  align-items: center;
  gap: .75rem;
  margin-bottom: .85rem;
  color: var(--project-muted);
  font-size: .78rem;
}

.project-number { color: var(--project-red); font-size: 1.35rem; line-height: 1; letter-spacing: .02em; }
.project-title { font-size: clamp(1.85rem, 3.8vw, 3.75rem); line-height: 1.14; font-weight: 700; }
.project-title[lang='en'] { font-family: var(--project-display); letter-spacing: -.012em; }
.feature-cover-link { display: block; }
.feature-title-link span { color: var(--project-red); font-size: .32em; vertical-align: top; }
.feature-title-link:hover { color: var(--project-red); }
.feature-cover-link:hover img { border-color: var(--project-red); }
.featured-title { font-size: clamp(3.05rem, 6.5vw, 6rem); line-height: 1; }
.project-status { margin-top: .7rem; color: var(--project-red); font-size: .875rem; font-weight: 700; }
.project-description { max-width: 38ch; margin-top: 1.15rem; line-height: 1.8; }
.project-functions { display: flex; flex-wrap: wrap; column-gap: .95rem; row-gap: .2rem; margin: .75rem 0 0; padding: 0; list-style: none; font-size: .875rem; color: var(--project-muted); }
.project-functions li::before { content: '·'; margin-inline-end: .3em; color: var(--project-red); font-weight: 700; }

.project-stack {
  display: grid;
  gap: .4rem;
  margin: 1.25rem 0 0;
  padding-top: .85rem;
  border-top: 1px solid var(--project-rule);
  font-size: .85rem;
}

.project-stack div { display: grid; grid-template-columns: 5.4em minmax(0, 1fr); gap: .5rem; }
.project-stack dt { color: var(--project-muted); }
.project-stack dd { margin: 0; }

.project-links {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: .5rem 1.25rem;
  margin: 1.3rem 0 0;
  padding: 0;
  list-style: none;
  font-weight: 700;
  font-size: .95rem;
}

.project-links a,
.project-source a { text-decoration: underline; text-decoration-color: var(--project-red); text-underline-offset: .24em; }
.project-links a:hover,
.project-source a:hover,
.projects-page a:focus-visible { color: var(--project-red); }
.project-links small,
.project-links a span { color: var(--project-red); }
.project-links small { margin-inline: .12rem; }
.project-source { margin-top: 1rem; color: var(--project-muted); font-size: .78rem; line-height: 1.7; overflow-wrap: anywhere; }

.project-media,
.project-figure { min-width: 0; }
.project-figure video {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  background: #111;
  object-fit: contain;
}

.project-figure img {
  display: block;
  width: 100%;
  height: auto;
  background: #ebe1d0;
  border: 1px solid var(--project-rule);
}

.project-figure figcaption {
  margin-top: .43rem;
  color: var(--project-muted);
  font-size: .8rem;
  line-height: 1.45;
}

.feature-images,
.project-gallery { display: grid; align-items: start; gap: 1rem; }
.feature-images { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 1rem; }
.gallery-political-news { grid-template-columns: minmax(0, 81fr) minmax(0, 19fr); }
.gallery-free-music-player { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.gallery-free-music-player .project-figure:first-child { grid-column: 1 / -1; }
.gallery-naki-legend { grid-template-columns: minmax(0, 58fr) minmax(0, 42fr); }
.gallery-detour { grid-template-columns: minmax(0, 1fr); }
.detour-project { display: block; }
.detour-project .project-copy {
  display: grid;
  grid-template-columns: auto auto minmax(0, 1fr) auto;
  align-items: center;
  gap: .6rem 1.25rem;
}
.detour-project .project-kicker,
.detour-project .project-title,
.detour-project .project-status,
.detour-project .project-description,
.detour-project .project-links { margin: 0; }
.detour-project .project-description { max-width: none; line-height: 1.55; }
.detour-project .project-media { margin-top: 1rem; }
.gallery-detour { grid-template-columns: repeat(2, minmax(0, 1fr)); }

.edition-footer {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  border-top: 1px solid var(--project-ink);
  padding-block: 1.15rem 2rem;
  font-size: .75rem;
  color: var(--project-muted);
}

.edition-footer p:first-child { color: var(--project-ink); font-size: 1.1rem; letter-spacing: 0; }

@media (max-width: 54rem) {
  .edition-title h1 { font-size: clamp(3.3rem, 9.3vw, 5.5rem); }
  .project { grid-template-columns: minmax(0, 1fr); }
  .project-description { max-width: 48ch; }
  .detour-project .project-copy { grid-template-columns: auto auto minmax(0, 1fr); }
  .detour-project .project-kicker { grid-column: 1; }
  .detour-project .project-title { grid-column: 2; }
  .detour-project .project-status { grid-column: 3; }
  .detour-project .project-description { grid-column: 1 / -1; }
  .detour-project .project-links { grid-column: 1 / -1; }
}

@media (max-width: 34rem) {
  .edition-title { gap: .7rem; }
  .edition-title h1 { font-size: clamp(2.75rem, 13vw, 4rem); }
  .edition-count { gap: .25rem; padding-inline-start: .7rem; font-size: .62rem; }
  .edition-count strong { font-size: 2.6rem; }
  .edition-deck { margin-top: .72rem; }
  .feature-images,
  .project-gallery { gap: .8rem; }
  .gallery-political-news { grid-template-columns: minmax(0, 73fr) minmax(0, 27fr); }
  .gallery-free-music-player { grid-template-columns: minmax(0, 1fr); }
  .gallery-naki-legend { grid-template-columns: minmax(0, 1fr); }
  .detour-project .project-copy { grid-template-columns: auto 1fr; gap: .55rem .8rem; }
  .detour-project .project-kicker { grid-column: 1 / -1; }
  .detour-project .project-title { grid-column: 1; }
  .detour-project .project-status { grid-column: 2; }
  .detour-project .project-description,
  .detour-project .project-links { grid-column: 1 / -1; }
  .gallery-detour { grid-template-columns: minmax(0, 1fr); }
}
</style>
