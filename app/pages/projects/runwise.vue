<script setup lang="ts">
useSeoMeta({
  title: 'RunWise · NakiTong',
  description: 'RunWise 跑步训练助手的项目案例，展示训练记录、AI 计划及跨端架构的设计与验证。'
})

const repository = 'https://github.com/C2006L/RunWise_RAG'
const snapshot = repository + '/blob/fc9a62ba4b7e2aebcc7699c15aed9899c2a61ccd/'
const web = 'http://43.153.144.83:3012/'
const imageRoot = '/images/projects/'

const features = [
  {
    title: '跑步打卡与训练记录',
    text: '按日历查看记录和补录历史，录入距离、时长和体感。配速由后端根据距离和时长计算，统计使用实际打卡数据。',
    image: 'runwise-checkin.webp',
    caption: '打卡日历与当日记录 · 已遮挡个人数据'
  },
  {
    title: '个性化训练计划',
    text: '可在周课表维护训练安排，也可根据训练摘要、目标、开始日期和每周训练次数上限生成七天草稿。确认后写入课表。',
    image: 'runwise-training-plan.webp',
    caption: '按周查看和维护训练课表'
  },
  {
    title: 'AI 智能答疑',
    text: '回答训练、装备和恢复问题，并按会话保存历史。检索模式会在生成前召回跑步知识库片段，为回答提供可追溯的依据。',
    image: 'runwise-ai-qa.webp',
    caption: 'AI 答疑与历史会话'
  }
]

const challenges = [
  {
    title: '跨端数据共享与会话隔离',
    problem: '同一服务端账号下，Web 和微信小程序需要访问同一份训练记录，并独立登录和退出。',
    cause: '用户身份与单次登录会话有不同的生命周期。刷新请求也可能在退出或换号后才返回。',
    approach: '训练记录按用户 ID 共享，每次登录签发独立会话 ID，Redis 按两者保存凭证。刷新合并限于同一客户端实例，身份变化后丢弃旧响应。',
    result: '已提交的 Web 测试源码覆盖并发刷新、换号时迟到的响应和退出竞争。微信真机绑定和浏览器多标签页行为待验证。',
    evidence: { label: 'Web 会话回归测试源码', url: snapshot + 'runwise-web/tests/auth-races.test.js' }
  },
  {
    title: 'AI训练计划生成与确认写入',
    featured: true,
    problem: '模型可能返回越界的日期或跑量。同一草稿也可能被多次提交。',
    cause: '生成结果具有不确定性，确认时记录和课表可能已经变化。多个确认请求还会争用同一份草稿。',
    approach: 'Python 根据训练摘要构造七天候选，模型选择候选并给出解释，Java 校验日期和跑量等规则。生成阶段的计划只存为草稿。用户确认后，Java 通过事务和行锁写入正式课表，同一草稿重复确认会返回已应用结果。',
    result: '已提交的 H2 测试源码覆盖生成时不写课表、同一草稿重复与并发确认、过期、记录变化及失败回滚。生产 MySQL 的并发表现待验证。',
    evidence: { label: '训练计划 H2 测试源码', url: snapshot + 'RunWise_Backend/src/test/java/com/runwise/AiPlanningFlowTest.java' }
  },
  {
    title: 'Web SSE 流式答疑与保存',
    scope: '本地候选实现，线上部署未核实',
    problem: '用户需要看到逐步生成的内容，连接中断时还要能判断这次回答是否已保存。',
    cause: '模型、Python、Java、反向代理和浏览器都可能影响分块传递。收到文字片段与收到完成信号是两个阶段。',
    approach: 'Python 将模型流转成统一事件，Java 鉴权后向 Web 转发片段。Java 收到 Python 的最终结果后保存完整问答，再向 Web 发送带记录 ID 的 done 事件。',
    result: '本地测试源码覆盖片段先于保存、上游断流时未写入部分回答。历史运行记录使用受控模型替身。小程序源码仍调用普通答疑接口。'
  }
]
</script>

<template>
  <article class="runwise-case" aria-labelledby="runwise-case-title">
    <div class="case-shell">
      <div class="case-topline">
        <ProjectRouteLink class="back-link" to="/projects"><span aria-hidden="true">←</span> 返回项目列表</ProjectRouteLink>
        <p lang="en">NAKITONG / PROJECTS</p>
      </div>

      <header class="case-hero">
        <div class="hero-copy">
          <p class="section-index" lang="en"><span>01</span> PROJECT CASE STUDY</p>
          <h1 id="runwise-case-title" lang="en">RunWise<span>.</span></h1>
          <p class="hero-subtitle" lang="en">A Running Training Assistant</p>
          <p class="hero-lead">面向大学生跑者，把日常训练记录、周计划和跑步知识问答放在同一个工具里。</p>
          <dl class="case-facts">
            <div><dt>项目状态</dt><dd>核心功能已实现</dd></div>
            <div><dt>项目类型</dt><dd>全栈训练助手 · Web / 微信小程序</dd></div>
            <div><dt>技术摘要</dt><dd>Vue 3 · uni-app · Spring Boot · FastAPI</dd></div>
          </dl>
        </div>
        <figure class="case-figure hero-figure">
          <img src="/images/projects/runwise-home.webp" width="1600" height="880" alt="RunWise Web 训练首页，展示打卡、计划、答疑和伤病预防入口" fetchpriority="high" decoding="async">
          <figcaption>RunWise Web · 训练首页实拍</figcaption>
        </figure>
      </header>

      <section class="case-section" aria-labelledby="rw-overview">
        <div class="section-heading">
          <p class="section-index" lang="en"><span>02</span> OVERVIEW</p>
          <h2 id="rw-overview">项目概览</h2>
        </div>
        <div class="overview-copy">
          <p class="overview-lead">记录跑了什么，也能据此决定下一周怎么跑。</p>
          <p>RunWise 从大学生跑者的训练与恢复问题切入，把训练日志、下一周的安排和跑步知识放进同一套流程。用途包括日常跑步记录，以及围绕训练节奏、装备和恢复提出具体问题。</p>
          <p>Web 和管理端使用 Vue 3 / Vite，微信小程序使用 uni-app。Spring Boot 负责业务接口、权限校验和数据持久化，FastAPI 提供 AI 答疑、知识检索和计划生成接口。</p>
        </div>
      </section>

      <section class="case-section" aria-labelledby="rw-features">
        <div class="section-heading">
          <p class="section-index" lang="en"><span>03</span> FEATURES</p>
          <h2 id="rw-features">核心功能</h2>
        </div>
        <div class="feature-list">
          <article v-for="(feature, index) in features" :key="feature.image" class="feature-row">
            <div>
              <p class="item-index" aria-hidden="true">0{{ index + 1 }}</p>
              <h3>{{ feature.title }}</h3>
              <p>{{ feature.text }}</p>
            </div>
            <figure class="case-figure">
              <img :src="imageRoot + feature.image" width="1600" height="880" :alt="feature.caption" loading="lazy" decoding="async">
              <figcaption>{{ feature.caption }}</figcaption>
            </figure>
          </article>
        </div>
      </section>

      <section class="case-section" aria-labelledby="rw-architecture">
        <div class="section-heading">
          <p class="section-index" lang="en"><span>04</span> TECHNICAL ARCHITECTURE</p>
          <h2 id="rw-architecture">技术架构</h2>
        </div>
        <div>
          <p class="section-intro">客户端通过 Spring Boot 访问业务数据。处理答疑或计划请求时，Spring Boot 读取跑者的训练摘要，再调用内部 AI 服务。</p>
          <figure class="architecture">
            <figcaption>从客户端到业务数据与 AI 服务</figcaption>
            <div class="architecture-node">
              <strong>客户端</strong><span>Vue 3 / Vite Web 与管理端 · uni-app 微信小程序</span>
            </div>
            <p class="architecture-connector"><span aria-hidden="true">↓</span> 发送业务请求</p>
            <div class="architecture-node">
              <strong>Spring Boot API</strong><span>业务接口 · 权限校验 · 数据持久化</span>
            </div>
            <div class="architecture-branches">
              <div>
                <p class="architecture-connector"><span aria-hidden="true">↓</span> 读写业务数据与会话</p>
                <div class="architecture-node">
                  <strong>MySQL / Redis</strong><span>MySQL 保存用户、训练记录、课表、计划草稿和问答历史。Redis 保存会话凭证、支持令牌轮换并记录登录失败次数。</span>
                </div>
              </div>
              <div>
                <p class="architecture-connector"><span aria-hidden="true">↓</span> 传递问题或计划请求与训练摘要</p>
                <div class="architecture-node">
                  <strong>FastAPI / RunWise RAG</strong><span>提供答疑、检索和计划生成接口。使用 LangChain 工具构建知识索引，检索模式结合 ChromaDB 向量召回与 BM25。</span>
                </div>
                <p class="architecture-connector"><span aria-hidden="true">↓</span> 调用生成模型</p>
                <div class="architecture-node">
                  <strong>模型适配层</strong><span>模型调用可配置为 Ollama 或 OpenAI 兼容接口。</span>
                </div>
              </div>
            </div>
          </figure>
          <p class="case-note">图示为源码支持的检索模式。线上使用的模式和模型尚未核实。<a :href="snapshot + 'code/README.md'">检索服务说明 ↗</a> · <a :href="snapshot + 'docs/ai-model-configuration.md'">模型配置说明 ↗</a></p>
        </div>
      </section>

      <section class="case-section" aria-labelledby="rw-challenges">
        <div class="section-heading">
          <p class="section-index" lang="en"><span>05</span> ENGINEERING CHALLENGES</p>
          <h2 id="rw-challenges">工程问题与验证</h2>
        </div>
        <div class="challenge-list">
          <article v-for="(challenge, index) in challenges" :key="challenge.title" class="challenge" :class="{ 'challenge--featured': challenge.featured }">
            <header class="challenge-title">
              <span class="item-index" aria-hidden="true">0{{ index + 1 }}</span>
              <h3>{{ challenge.title }}</h3>
            </header>
            <p v-if="challenge.scope" class="challenge-scope">{{ challenge.scope }}</p>
            <dl class="challenge-details">
              <div><dt>遇到的问题</dt><dd>{{ challenge.problem }}</dd></div>
              <div><dt>原因</dt><dd>{{ challenge.cause }}</dd></div>
              <div><dt>解决方式</dt><dd>{{ challenge.approach }}</dd></div>
              <div><dt>验证结果</dt><dd>{{ challenge.result }}</dd></div>
            </dl>
            <p v-if="challenge.evidence" class="case-note"><a :href="challenge.evidence.url">{{ challenge.evidence.label }} ↗</a></p>
            <p v-else class="case-note">历史运行记录见本地《流式回答与手机适配更新》，2026-11-16。</p>
          </article>
        </div>
      </section>

      <section class="case-section case-results" aria-labelledby="rw-results">
        <div class="section-heading">
          <p class="section-index" lang="en"><span>06</span> PROJECT RESULTS</p>
          <h2 id="rw-results">运行结果</h2>
        </div>
        <div>
          <p class="overview-lead">历史 Web 实拍展示了训练记录、周课表和问答。</p>
          <p>实拍画面来自已脱敏的操作录像。会话与计划案例可查已提交代码和测试源码，Web SSE 仍为本地候选实现。公网入口可达性、小程序发布情况及线上 AI 部署状态待验证。</p>
          <ul class="result-links" aria-label="RunWise 项目入口">
            <li><a :href="web">RunWise Web 入口 <small>可达性待验证</small> <span aria-hidden="true">↗</span></a></li>
            <li><a :href="repository">查看 GitHub 源码 <span aria-hidden="true">↗</span></a></li>
          </ul>
        </div>
      </section>
      <footer class="case-footer">
        <ProjectRouteLink class="back-link" to="/projects"><span aria-hidden="true">←</span> 返回项目列表</ProjectRouteLink>
        <p lang="en">NAKITONG / RUNWISE</p>
      </footer>
    </div>
  </article>
</template>

<style scoped>
/* Subset of the local Noto Sans SC variable font for this case study. */
@font-face {
  font-family: 'RunWise Noto Sans SC';
  src: url('/assets/noto-sans-sc-runwise.woff') format('woff');
  font-weight: 400 700;
  font-display: swap;
}

.runwise-case {
  --case-paper: #f6efe2;
  --case-ink: #1b1816;
  --case-muted: #655c51;
  --case-accent: #b7162a;
  --case-line: #c9bca9;
  --case-display: Oswald, 'Arial Narrow', sans-serif;
  background: var(--case-paper);
  color: var(--case-ink);
  color-scheme: light;
  font-family: 'RunWise Noto Sans SC', var(--body);
  border-top: 4px solid var(--red);
}

.case-shell { width: min(100% - clamp(2.25rem, 10vw, 10rem), 78rem); margin-inline: auto; }

.case-topline,
.case-footer {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: .8rem;
  padding-block: 1.25rem;
  font-size: .85rem;
}
.case-topline p,
.case-footer p { color: var(--case-muted); font: 700 .76rem/1.4 var(--case-display); letter-spacing: .12em; }
.back-link {
  display: inline-flex;
  align-items: center;
  gap: .3rem;
  min-height: 2rem;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: .24em;
}
.back-link span,
.section-index span,
.item-index,
.hero-copy h1 span,
.result-links a span,
.result-links small { color: var(--case-accent); }
.runwise-case a:hover,
.runwise-case a:focus-visible { color: var(--case-accent); }

.case-hero {
  display: grid;
  grid-template-columns: minmax(0, 37fr) minmax(0, 63fr);
  gap: clamp(1.45rem, 4vw, 4rem);
  align-items: start;
  padding-block: clamp(1.65rem, 4vw, 4rem) clamp(2.65rem, 6vw, 5.15rem);
}

.section-index {
  display: flex;
  align-items: baseline;
  gap: .65rem;
  color: var(--case-muted);
  font: 700 .8rem/1.35 var(--case-display);
  letter-spacing: .115em;
}

.section-index span,
.item-index { font: 700 1.2rem/1 var(--case-display); letter-spacing: 0; }
.hero-copy h1 { margin-top: .75rem; font: 700 clamp(4.25rem, 8vw, 8rem)/.95 var(--case-display); letter-spacing: -.035em; }
.hero-subtitle { margin-top: .7rem; font: 700 clamp(1.2rem, 2.1vw, 1.85rem)/1.18 var(--case-display); }
.hero-lead { max-width: 33ch; margin-top: 1.3rem; line-height: 1.8; }

.case-facts {
  display: grid;
  gap: .42rem;
  margin: 1.55rem 0 0;
  padding-top: 1rem;
  border-top: 1px solid var(--case-line);
  font-size: .88rem;
}
.case-facts div,
.challenge-details div { display: grid; grid-template-columns: 5.25rem minmax(0, 1fr); gap: .65rem; }
.case-facts dt { color: var(--case-muted); }
.case-facts dd,
.challenge-details dd { margin: 0; }

.case-figure { min-width: 0; }
.case-figure img { display: block; width: 100%; height: auto; border: 1px solid var(--case-line); background: #ebe1d0; }
.case-figure figcaption { margin-top: .5rem; color: var(--case-muted); font-size: .82rem; }
.hero-figure { margin-top: .3rem; }

.case-section {
  display: grid;
  grid-template-columns: minmax(0, 23fr) minmax(0, 77fr);
  gap: clamp(1.4rem, 4vw, 3.75rem);
  padding-block: clamp(2rem, 5vw, 4.25rem);
  border-top: 1px solid var(--case-ink);
}

.section-heading h2 { margin-top: .7rem; font-size: clamp(1.65rem, 2.35vw, 2.4rem); line-height: 1.22; }
.overview-lead { margin-bottom: .8rem; font-size: clamp(1.15rem, 2vw, 1.6rem); font-weight: 700; line-height: 1.5; }
.overview-copy p + p,
.case-results p + p { margin-top: .65rem; }
.overview-copy p,
.section-intro,
.case-results p { max-width: 37rem; line-height: 1.8; }

.feature-row {
  display: grid;
  grid-template-columns: minmax(0, 30fr) minmax(0, 70fr);
  align-items: start;
  gap: clamp(1rem, 3vw, 2rem);
}
.feature-row + .feature-row,
.challenge + .challenge { margin-top: 1.6rem; padding-top: 1.6rem; border-top: 1px solid var(--case-line); }
.feature-row h3 { margin-top: .5rem; font-size: 1.15rem; line-height: 1.35; }
.feature-row h3 + p { margin-top: .65rem; font-size: .92rem; line-height: 1.8; }

.architecture { margin-top: 1.3rem; padding: clamp(.95rem, 3vw, 1.85rem); background: #211d1b; color: #f6efe2; }
.architecture figcaption { padding-bottom: .85rem; color: #ffadb1; font-weight: 700; font-size: .9rem; }
.architecture-node { display: grid; gap: .3rem; padding: .65rem .8rem; border: 1px solid #76665d; }
.architecture-node span { color: #dfd1c3; font-size: .94rem; line-height: 1.65; }
.architecture-connector { display: flex; gap: .45rem; align-items: baseline; padding: .38rem 0; color: #dfd1c3; font-size: .85rem; }
.architecture-connector span { color: #ffadb1; font-size: 1.1rem; }
.architecture-branches { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); gap: 1rem; }

.challenge-title { display: flex; align-items: baseline; gap: .7rem; }
.challenge-title .item-index { flex: none; }
.challenge-title h3 { font-size: clamp(1.12rem, 1.8vw, 1.4rem); line-height: 1.45; }
.challenge + .challenge--featured { border-top: 2px solid var(--case-accent); }
.challenge--featured .challenge-title h3 { font-size: clamp(1.25rem, 2vw, 1.65rem); }
.challenge-scope { margin-top: .35rem; color: var(--case-accent); font-size: .83rem; font-weight: 700; }
.challenge-details { display: grid; gap: .5rem; max-width: 51rem; margin: .95rem 0 0; font-size: .94rem; line-height: 1.75; }
.challenge-details dt { color: var(--case-muted); font-weight: 700; }
.case-note { margin-top: .75rem; color: var(--case-muted); font-size: .83rem; line-height: 1.7; }

.case-note a,
.result-links a { text-decoration: underline; text-decoration-color: var(--case-accent); text-underline-offset: .24em; }
.result-links { display: flex; flex-wrap: wrap; gap: .65rem 1.4rem; margin: 1.15rem 0 0; padding: 0; list-style: none; font-weight: 700; }
.case-footer { border-top: 1px solid var(--case-ink); padding-block: 1.35rem 2rem; }

@media (max-width: 57rem) {
  .case-hero,
  .case-section { grid-template-columns: minmax(0, 1fr); }
  .hero-copy h1 { font-size: clamp(4.3rem, 11vw, 7rem); }
  .hero-lead { max-width: 42ch; }
}

@media (max-width: 36rem) {
  .feature-row,
  .architecture-branches { grid-template-columns: minmax(0, 1fr); }

  .architecture-branches {
    margin-inline-start: .25rem;
    padding-inline-start: .75rem;
    border-inline-start: 1px solid #76665d;
  }

  .architecture-branches > div > .architecture-connector:first-child span { transform: rotate(-90deg); }
  .challenge-details { gap: .7rem; }
  .challenge-details div { grid-template-columns: minmax(0, 1fr); gap: .15rem; }
  .case-topline p,
  .case-footer p { font-size: .68rem; }
}
</style>
