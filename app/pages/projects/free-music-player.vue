<script setup lang="ts">
definePageMeta({ navSection: 'projects' })

useSeoMeta({
  title: 'FreeMusicPlayer · NakiTong',
  description: '多音源音乐播放器的项目案例，记录播放换源、歌单导入恢复和 Ollama 流式问答的实现与验证。'
})

const repository = 'https://github.com/C2006L/FreeMusicPlayer'
const releaseTree = repository + '/tree/master'
const revision = 'de008aec0425d8d8412f9294bab7d396dd92b359'
const releaseSource = repository + '/blob/' + revision + '/'
const actionsRun = repository + '/actions/runs/47056523709'
const imageRoot = '/images/projects/free-music-player/'
const stack = ['Vue 3', 'Spring Boot', 'Node.js', 'MySQL', 'Spring AI']

const features = [
  {
    number: '01',
    title: '多音源搜索',
    description: '按来源逐步展示多平台搜索结果，统一曲目与音源标识。列表区分疑似整曲、试听或完整性未知，并提供播放与下载操作。',
    image: 'fmp-search.webp',
    alt: '真实多音源搜索结果，列出各平台返回状态和曲目的音源数量',
    caption: '正常版外部音源搜索 · 第三方封面已遮挡'
  },
  {
    number: '02',
    title: '歌单导入与工作区',
    description: '解析受支持的公开歌单链接，在后台异步导入目录。工作区展示任务进度和结果统计，可查看个人歌单。重复提交复用任务，Worker 租约过期后可接管。',
    image: 'fmp-import.webp',
    alt: '音乐工作区的导入任务记录，显示已完成和成功 1 条、失败 0 条',
    caption: '隔离 Docker 演示 · 使用测试邮箱与演示目录'
  },
  {
    number: '03',
    title: 'AI 音乐助手',
    description: '本机 Ollama qwen2.5:3b 通过 SSE 返回文本与曲库候选，用户可停止生成。候选卡片会显示曲库状态，实际播放以音源响应为准。',
    image: 'fmp-ai-assistant.webp',
    alt: 'FreeMusic Assistant 显示用户问题、模型回复及两张曲库候选卡片',
    caption: '本机 Ollama qwen2.5:3b 实拍 · SSE 已完成 · 候选保留实际音源状态'
  },
  {
    number: '04',
    title: '播放与收藏',
    description: '播放条显示当前曲目、进度和收藏状态。在线播放支持 Range，播放器可尝试匹配同版本的替代音源，下载使用独立的进度与取消状态。',
    image: 'fmp-playback.webp',
    alt: '隔离演示中播放条正在推进，列表标记歌曲已收藏',
    caption: '隔离 Docker 演示 · 播放仓库生成的 24 秒音频'
  }
]

const importSteps = ['提交任务', '领取独立租约', '保存条目检查点', '租约过期后接管']
const checks = [
  { count: 34, label: 'Java 测试' },
  { count: 24, label: 'Provider 测试' },
  { count: 29, label: '用户端测试' }
]
</script>

<template>
  <article class="fmp-case" aria-labelledby="fmp-title">
    <div class="case-frame">
      <div class="topline">
        <ProjectRouteLink class="text-link" to="/projects">← 返回项目列表</ProjectRouteLink>
        <a class="version" :href="repository + '/commit/' + revision" lang="en">MASTER / de008ae</a>
      </div>

      <header class="hero">
        <div class="hero-copy">
          <p class="section-label" lang="en"><span>01</span> PROJECT CASE STUDY</p>
          <h1 id="fmp-title" lang="en">FreeMusic<wbr>Player<span aria-hidden="true">.</span></h1>
          <p class="subtitle" lang="en">A Multi-source Music Player</p>
          <p class="hero-intro">把分散的音乐搜索、播放与收藏集中到同一个界面，也让用户看清搜索结果和实际音源状态之间的差异。</p>
          <ul class="stack" aria-label="技术栈摘要">
            <li v-for="item in stack" :key="item" lang="en">{{ item }}</li>
          </ul>
          <a class="text-link" :href="releaseTree">GitHub 仓库 <span aria-hidden="true">↗</span></a>
        </div>
        <figure class="capture hero-capture">
          <img :src="imageRoot + 'fmp-hero.webp'" width="1440" height="900" alt="FreeMusicPlayer 浅色首页，展示主导航、真实曲目推荐和底部播放器" fetchpriority="high" decoding="async">
          <figcaption>正常版本机实拍 · 保留真实曲目与界面原色，专辑图已脱敏</figcaption>
        </figure>
      </header>

      <section class="section split-section" aria-labelledby="fmp-overview">
        <div>
          <p class="section-label" lang="en"><span>02</span> OVERVIEW</p>
          <h2 id="fmp-overview">项目概览</h2>
        </div>
        <div class="reading">
          <p class="section-deck">从跨平台找歌，到管理自己的音乐库。</p>
          <p>不同平台的曲库、试听和播放条件各不相同。FreeMusicPlayer 聚合多音源搜索、播放、收藏、歌词、歌单管理和 AI 助手，并分别展示曲目是否命中、音源是否可达，以及是否有完整播放的证据。</p>
        </div>
      </section>

      <section class="section" aria-labelledby="fmp-features">
        <div class="section-heading">
          <p class="section-label" lang="en"><span>03</span> CORE FEATURES</p>
          <h2 id="fmp-features">核心功能</h2>
        </div>
        <div class="feature-grid">
          <article v-for="feature in features" :key="feature.number" class="feature">
            <header class="feature-heading">
              <span class="item-number" aria-hidden="true">{{ feature.number }}</span>
              <h3>{{ feature.title }}</h3>
            </header>
            <figure class="capture">
              <img :src="imageRoot + feature.image" width="1440" height="900" :alt="feature.alt" loading="lazy" decoding="async">
              <figcaption>{{ feature.caption }}</figcaption>
            </figure>
            <p>{{ feature.description }}</p>
          </article>
        </div>
      </section>

      <section class="section" aria-labelledby="fmp-architecture">
        <div class="section-heading">
          <p class="section-label" lang="en"><span>04</span> TECHNICAL ARCHITECTURE</p>
          <h2 id="fmp-architecture">技术架构</h2>
        </div>
        <figure class="architecture">
          <div class="client-row">
            <div class="diagram-node"><strong>Vue 3 用户端</strong><span>搜索、播放、收藏、工作区与 AI 助手</span></div>
            <div class="diagram-node"><strong>Vue 3 管理端</strong><span>内容管理、音源诊断与业务统计</span></div>
          </div>
          <p class="connector"><span aria-hidden="true">↓</span> 两个客户端经 Nginx 请求同一个 API</p>
          <div class="diagram-core">
            <div><strong>Spring Boot API</strong><span>鉴权 · 业务接口 · Range 媒体代理 · SSE</span></div>
            <div class="worker-node"><strong>异步歌单导入 Worker</strong><span>同一 JVM 内定时领取任务，调用 Provider 获取歌单目录。</span></div>
          </div>
          <div class="service-row">
            <div>
              <p class="connector"><span aria-hidden="true">↓</span> 适配外部音源</p>
              <div class="diagram-node">
                <strong>Node.js Provider</strong>
                <span>通过 go-music-api 与 Meting 适配搜索、歌单、封面、歌词及媒体。</span>
              </div>
            </div>
            <div>
              <p class="connector"><span aria-hidden="true">↓</span> 持久化与后台执行</p>
              <div class="diagram-node">
                <strong>MySQL / Redis</strong>
                <span>MySQL 保存业务数据、任务租约及导入条目检查点。Redis 负责会话和缓存。</span>
              </div>
            </div>
            <div>
              <p class="connector"><span aria-hidden="true">↓</span> 按配置调用模型</p>
              <div class="diagram-node">
                <strong>Spring AI 模型适配</strong>
                <span>ChatClient 接入本机 Ollama，也可配置 DashScope。模型文本和曲库候选经 Java 的 SSE 接口返回浏览器。</span>
              </div>
            </div>
          </div>
          <figcaption><strong>Docker 部署与测试</strong> · Compose 组织 Nginx、Java、Provider、MySQL 和 Redis。隔离演示启用 Mailpit 与演示目录，并关闭 AI 模型。</figcaption>
        </figure>
        <p class="source-note"><a :href="releaseSource + 'deploy/compose.yml'">部署配置 ↗</a> · <a :href="releaseSource + 'deploy/compose.demo.yml'">隔离演示配置 ↗</a></p>
      </section>

      <section class="section" aria-labelledby="fmp-engineering">
        <div class="section-heading">
          <p class="section-label" lang="en"><span>05</span> ENGINEERING CHALLENGES</p>
          <h2 id="fmp-engineering">工程问题与验证</h2>
        </div>
        <div class="case-list">
          <article class="case-entry">
            <header class="feature-heading">
              <span class="item-number" aria-hidden="true">01</span>
              <h3>多音源播放与下载竞态</h3>
            </header>
            <div class="reading">
              <p>音源失败后会尝试匹配同版本曲目。切歌、暂停或重新加载时，旧请求如果迟到，可能覆盖当前曲目或擅自恢复播放。播放器用选曲代次和换源租约校验结果，并在状态变化时中止旧探测。</p>
              <p>下载任务保存到共享状态，布局层持续展示已接收字节和取消入口，切换列表页后仍可操作。同一下载读流有独立的 AbortController。浏览器回归覆盖迟到响应、暂停、短试听识别以及下载进度与取消。</p>
              <p class="source-note"><a :href="releaseSource + 'tests/e2e/playback-races.mjs'">换源回归 ↗</a> · <a :href="releaseSource + 'tests/e2e/workspace-smoke.mjs'">下载回归 ↗</a></p>
            </div>
          </article>

          <article class="case-entry case-entry--focus">
            <header class="feature-heading">
              <span class="item-number" aria-hidden="true">02</span>
              <h3>异步歌单导入与 Worker 故障恢复</h3>
            </header>
            <div class="reading">
              <ol class="import-steps" aria-label="导入任务恢复流程">
                <li v-for="step in importSteps" :key="step">{{ step }}</li>
              </ol>
              <p>导入可能被重复提交，也可能在执行到一半时随服务中断。创建任务时用用户 ID 和请求键做幂等校验。Worker 每次领取任务都获得独立租约，并将已处理条目和进度写回 MySQL。</p>
              <p>旧执行的条目、进度和终态写入都受租约约束。过期任务重新排队后，新 Worker 读取保存的检查点，只处理待办条目。隔离 Docker 验收强制中断后端，验证了新 Worker 接管同一任务及最终无重复条目。</p>
              <p class="source-note"><a :href="releaseSource + 'vibe-music-backend/vibe-music-server/src/test/java/com/vibemusic/workspace/WorkspaceIntegrationTest.java'">MySQL 集成测试 ↗</a> · <a :href="releaseSource + 'tests/e2e/demo-stack.mjs'">Docker 恢复测试 ↗</a></p>
            </div>
          </article>

          <article class="case-entry">
            <header class="feature-heading">
              <span class="item-number" aria-hidden="true">03</span>
              <h3>AI 流式问答</h3>
            </header>
            <div class="reading">
              <p>Spring AI 的模型输出由 Java 通过 SSE 拆成文本事件，曲库候选单独发送。浏览器用 Fetch 读流并逐段展示，收到 <code>done</code> 才确认正常结束。上游失败时服务端发送错误事件。流在收到完成事件前断开时，前端提示回复未完整结束。</p>
              <p>点击停止会中止浏览器读流，并调用服务端取消接口释放当前订阅。截图采集使用真实本机 Ollama，收到文本流、五条曲库候选及 <code>done</code>。</p>
              <p class="source-note"><a :href="releaseSource + 'vibe-music-client/src/api/agent.ts'">客户端读流 ↗</a> · <a :href="releaseSource + 'vibe-music-backend/vibe-music-server/src/main/java/com/vibemusic/controller/agent/AgentController.java'">服务端事件与取消 ↗</a></p>
            </div>
          </article>
        </div>
      </section>

      <section class="section split-section" aria-labelledby="fmp-verification">
        <div>
          <p class="section-label" lang="en"><span>06</span> VERIFICATION</p>
          <h2 id="fmp-verification">测试与运行结果</h2>
        </div>
        <div>
          <dl class="test-totals">
            <div v-for="check in checks" :key="check.label">
              <dt>{{ check.label }}通过</dt>
              <dd>{{ check.count }}</dd>
            </div>
          </dl>
          <ul class="test-list">
            <li>用户端和管理端的构建、类型检查通过。</li>
            <li>Playwright 两套浏览器回归和隔离 Docker 故障恢复演示通过。</li>
            <li><a :href="actionsRun">GitHub Actions 发布检查 ↗</a> · 四个作业全部通过。</li>
          </ul>
          <p class="source-note">数据对应 2026-12-03 发布前验收，基准提交 <code>de008ae</code>。</p>
        </div>
      </section>

      <section class="section split-section" aria-labelledby="fmp-limits">
        <div>
          <p class="section-label" lang="en"><span>07</span> LIMITATIONS</p>
          <h2 id="fmp-limits">已知边界</h2>
        </div>
        <ul class="limits reading">
          <li>外部音源随上游平台、地区和使用权益变化。部分曲目只有试听，搜索与推荐候选的完整性依赖实际播放验证。</li>
          <li>隔离 Docker 使用生成音频、测试邮箱和内置目录。正常版首页、搜索与助手截图使用真实曲库，第三方封面已脱敏，展示清晰原封面前仍需确认公开复用许可。</li>
          <li>本机 Ollama 完成问答和停止验证。DashScope、真实 SMTP 和公网生产部署尚待端到端验收。</li>
        </ul>
      </section>

      <footer class="section split-section" aria-labelledby="fmp-links">
        <div>
          <p class="section-label" lang="en"><span>08</span> PROJECT LINKS</p>
          <h2 id="fmp-links">项目链接</h2>
        </div>
        <div class="link-block">
          <a class="text-link" :href="releaseTree">GitHub 仓库 ↗</a>
          <ProjectRouteLink class="text-link" to="/projects">← 返回 PROJECTS 列表</ProjectRouteLink>
          <ProjectRouteLink class="text-link" to="/">回到首页</ProjectRouteLink>
        </div>
      </footer>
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

.fmp-case {
  --case-paper: #f6efe2;
  --case-ink: #1b1816;
  --case-muted: #655c51;
  --case-red: #b7162a;
  --case-rule: #c9bca9;
  --case-display: Oswald, 'Arial Narrow', sans-serif;
  color: var(--case-ink);
  color-scheme: light;
  background: var(--case-paper);
  border-top: 4px solid var(--red);
  font-family: 'Projects Noto Sans SC', var(--body);
}

.case-frame {
  width: min(100% - clamp(2.25rem, 10vw, 10rem), 76rem);
  margin-inline: auto;
}

.topline {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: .75rem;
  padding-block: 1rem;
  border-bottom: 1px solid var(--case-rule);
  font-size: .85rem;
}

.version,
.section-label {
  color: var(--case-muted);
  font: 700 .78rem/1.3 var(--case-display);
  letter-spacing: .12em;
}

.text-link,
.source-note a,
.test-list a {
  text-decoration: underline;
  text-decoration-color: var(--case-red);
  text-underline-offset: .24em;
}

.text-link { font-weight: 700; }
.fmp-case a:hover { color: var(--case-red); }
.fmp-case a:focus-visible { outline: 2px solid var(--case-red); outline-offset: .25rem; }

.hero {
  display: grid;
  grid-template-columns: minmax(0, 35fr) minmax(0, 65fr);
  gap: clamp(1.7rem, 4vw, 3.5rem);
  align-items: center;
  padding-block: clamp(2.5rem, 5vw, 4.85rem);
}

.section-label span,
.item-number {
  color: var(--case-red);
  font: 700 1.06rem/1 var(--case-display);
  letter-spacing: 0;
}

.section-label span { margin-inline-end: .45rem; }

.hero h1 {
  margin-top: .8rem;
  font: 700 clamp(3.9rem, 6.6vw, 6.25rem)/.99 var(--case-display);
  letter-spacing: -.035em;
}

.hero h1 span { color: var(--case-red); }
.subtitle { margin-top: .8rem; font: 700 clamp(1.2rem, 2.2vw, 1.8rem)/1.15 var(--case-display); }
.hero-intro { margin-top: 1rem; max-width: 25rem; line-height: 1.8; }

.stack {
  display: flex;
  flex-wrap: wrap;
  gap: .45rem 1rem;
  margin: 1.25rem 0 1rem;
  padding: .65rem 0 0;
  border-top: 1px solid var(--case-rule);
  list-style: none;
  font-size: .82rem;
  color: var(--case-muted);
}

.capture { min-width: 0; }
.capture img {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--case-rule);
  background: #ebe1d0;
}

.capture figcaption,
.source-note {
  margin-top: .55rem;
  color: var(--case-muted);
  font-size: .82rem;
  line-height: 1.65;
}

.section {
  border-top: 1px solid var(--case-ink);
  padding-block: clamp(2rem, 5vw, 4.15rem);
}

.split-section {
  display: grid;
  grid-template-columns: minmax(0, 23fr) minmax(0, 77fr);
  gap: clamp(1.35rem, 4vw, 3rem);
}

.section-heading { margin-bottom: clamp(1.4rem, 3vw, 2.4rem); }
.fmp-case footer { text-align: start; }

.section h2 {
  margin-top: .6rem;
  font-size: clamp(1.7rem, 2.9vw, 2.6rem);
  line-height: 1.23;
  letter-spacing: -.025em;
}

.split-section h2 { font-size: clamp(1.7rem, 2.5vw, 2.25rem); }
.reading { max-width: 44rem; }
.reading p + p { margin-top: .65rem; }
.reading p { line-height: 1.8; }
.section-deck { font-size: clamp(1.14rem, 2vw, 1.65rem); font-weight: 700; }

.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem clamp(1.4rem, 3vw, 2.8rem);
}

.feature { padding-top: .9rem; border-top: 1px solid var(--case-rule); }
.feature-heading { display: flex; align-items: baseline; gap: .7rem; }
.feature-heading h3 { margin: 0; font-size: clamp(1.08rem, 1.75vw, 1.4rem); line-height: 1.43; }
.item-number { flex: none; }
.feature .capture { margin-top: .8rem; }
.feature > p { margin-top: .6rem; line-height: 1.75; }

.architecture {
  padding: clamp(.85rem, 2.5vw, 2rem);
  border: 1px solid var(--case-rule);
}

.client-row, .service-row { display: grid; gap: 1rem; }
.client-row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.service-row { grid-template-columns: repeat(3, minmax(0, 1fr)); }

.diagram-node, .diagram-core {
  display: grid;
  gap: .3rem;
  padding: .75rem .9rem;
  overflow-wrap: anywhere;
}
.diagram-node { border-top: 1px solid var(--case-rule); background: #efe6d7; }
.service-row > div { display: grid; grid-template-rows: auto 1fr; }
.diagram-core {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: .75rem 1.25rem;
  color: var(--case-paper);
  background: var(--case-ink);
}
.diagram-core > div { display: grid; gap: .3rem; align-content: start; }
.worker-node { border-inline-start: 1px solid #76665d; padding-inline-start: 1rem; }
.diagram-node span, .diagram-core span { font-size: .9rem; line-height: 1.62; }
.connector { display: flex; gap: .5rem; align-items: baseline; padding: .45rem .2rem; font-size: .82rem; color: var(--case-muted); }
.connector span { flex: none; color: var(--case-red); }
.architecture figcaption { border-top: 1px solid var(--case-rule); margin-top: 1.15rem; padding-top: .8rem; font-size: .87rem; line-height: 1.7; }

.case-entry {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.85fr);
  gap: 1rem clamp(1.15rem, 3vw, 2.5rem);
  padding: 1.35rem 0;
  border-top: 1px solid var(--case-rule);
}

.case-entry--focus {
  border-top: 2px solid var(--case-red);
  background: #eee1d0;
  padding-inline: clamp(.8rem, 2vw, 1.55rem);
}

.case-entry--focus h3 { font-size: clamp(1.2rem, 2vw, 1.65rem); }

.import-steps {
  display: flex;
  flex-wrap: wrap;
  gap: .45rem .8rem;
  list-style-position: inside;
  margin: 0 0 .85rem;
  padding: 0;
  font-size: .82rem;
  font-weight: 700;
}
.import-steps li::marker { color: var(--case-red); }

.test-totals {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: .8rem;
  margin: 0;
}

.test-totals div { display: grid; align-content: start; border-top: 2px solid var(--case-red); padding-top: .55rem; }
.test-totals dd { grid-row: 1; margin: 0; font: 700 clamp(2.35rem, 5vw, 4.5rem)/1 var(--case-display); }
.test-totals dt { margin-top: .4rem; font-size: .9rem; }
.test-list, .limits { display: grid; gap: .55rem; padding-inline-start: 1.2rem; line-height: 1.75; }
.test-list { margin: 1.2rem 0 0; }
.limits { margin: 0; }
.test-list li::marker, .limits li::marker { color: var(--case-red); }

.link-block { display: flex; align-items: baseline; flex-wrap: wrap; gap: .85rem 1.7rem; }

@media (max-width: 56rem) {
  .hero { grid-template-columns: minmax(0, 1fr); }
  .hero h1 { font-size: clamp(3.6rem, 9.5vw, 5.8rem); }
  .split-section { grid-template-columns: minmax(0, 1fr); }
}

@media (max-width: 39rem) {
  .feature-grid, .case-entry, .service-row, .diagram-core { grid-template-columns: minmax(0, 1fr); }
  .worker-node { border-inline-start: 0; border-top: 1px solid #76665d; padding: .65rem 0 0; }
  .service-row { gap: .3rem; border-inline-start: 1px solid var(--case-rule); padding-inline-start: .65rem; }
  .service-row .connector span { transform: rotate(-90deg); }
  .hero h1 { overflow-wrap: anywhere; }
  .topline { font-size: .8rem; }
  .version { font-size: .7rem; }
  .test-totals dt { font-size: .8rem; }
}
</style>
