<script setup lang="ts">
definePageMeta({ navSection: 'projects' })

useSeoMeta({
  title: '时政自习室 PoliticalNews · NakiTong',
  description: '面向备考的时政资料整理与阅读工具，记录多来源采集、可解释初筛和静态阅读版的发布实践。'
})

const repository = 'https://github.com/C2006L/politicalNews'
const revision = 'd91a5bc03078cc549ea3a0a21c565a3cd557625b'
const source = `${repository}/blob/${revision}/`
const readingEdition = 'http://43.153.144.83:3011/today/'
const upstream = 'https://github.com/WangBaoHe333/political-news'
const links = [
  { label: '公开阅读版', url: readingEdition },
  { label: '个人 GitHub', url: repository },
  { label: '上游项目', url: upstream }
]
const stack = ['Python', 'FastAPI', 'SQLite', 'SQLAlchemy', '原生 JavaScript', '静态化发布']

const features = [
  { number: '01', title: '每日时政', description: '按资料日期组织新闻，在时政初筛和全部收录之间切换。沿阅读方向和主题浏览，并查看原文来源、入选依据和分类理由。' },
  { number: '02', title: '往期回顾', description: '本机工作台按月归档。公开阅读版支持用日期关键词、主题、阅读方向和来源查找已发布的历史新闻。' },
  { number: '03', title: '公众号研读', description: '本机从独立 WeRSS 项目的 SQLite 副本只读导入，整理后的资料随静态版发布，读者可按来源与类型查阅。' },
  { number: '04', title: '统一检索', description: '本机覆盖新闻、公众号资料及考点。公开版只检索已发布目录，支持关键词与方向、主题或来源等条件组合。' }
]

const featureCaptures = [
  {
    path: '/images/projects/political-news-archive.webp',
    label: '往期回顾',
    alt: '公开版往期回顾使用日期关键词 2026-11-17 查询，显示匹配数、新闻标题和来源',
    caption: '往期回顾 · 日期关键词筛选实拍，隐藏正文摘要'
  },
  {
    path: '/images/projects/political-news-search.webp',
    label: '统一检索',
    alt: '公开版统一检索返回医保主题的结果，显示 32 篇匹配及前两条新闻的标题和来源',
    caption: '统一检索 ·「医保」检索结果实拍，隐藏正文摘要'
  }
]

const releaseSteps = [
  { title: '一致性快照', detail: 'SQLite backup()' },
  { title: '静态导出', detail: 'HTML / JSON' },
  { title: '生成清单', detail: 'manifest 与文件哈希' },
  { title: '打包', detail: '全量 / 增量' },
  { title: '校验发布包', detail: '路径与文件哈希' },
  { title: '切换当前版本', detail: 'apply' },
  { title: '回滚历史版本', detail: 'rollback' }
]
</script>

<template>
  <article class="political-case" aria-labelledby="political-title">
    <div class="case-frame">
      <div class="topline">
        <ProjectRouteLink class="text-link" to="/projects">← 返回项目列表</ProjectRouteLink>
        <span lang="en">SELECTED WORKS / 02</span>
      </div>

      <header class="hero">
        <div>
          <p class="section-label" lang="en"><span>01</span> PROJECT INTRODUCTION</p>
          <h1 id="political-title">时政自习室 <span class="english-title" lang="en">PoliticalNews<span aria-hidden="true">.</span></span></h1>
          <p class="subtitle">面向备考的时政资料整理与阅读工具。</p>
          <p class="hero-intro">把公开新闻与公众号研读资料整理成每日阅读、往期回顾、专题和检索入口。</p>
          <ul class="stack" aria-label="技术栈摘要">
            <li v-for="item in stack" :key="item">{{ item }}</li>
          </ul>
          <ul class="project-links" aria-label="时政自习室项目链接">
            <li v-for="link in links" :key="link.url"><a class="text-link" :href="link.url">{{ link.label }} <span aria-hidden="true">↗</span></a></li>
          </ul>
        </div>
        <figure class="capture">
          <img src="/images/projects/political-news-home.webp" width="1440" height="900" fetchpriority="high" decoding="async" alt="时政自习室公开阅读版桌面首页，显示资料日期、时政初筛、阅读方向、主题和新闻来源">
          <figcaption>公开阅读版实拍 · 2026-11-18 数据快照</figcaption>
        </figure>
      </header>

      <section class="section" aria-labelledby="political-experience">
        <div class="section-heading">
          <p class="section-label" lang="en"><span>02</span> PRODUCT EXPERIENCE</p>
          <h2 id="political-experience">产品体验</h2>
        </div>
        <div class="experience-layout">
          <div class="feature-list">
            <article v-for="feature in features" :key="feature.number" class="feature">
              <span class="item-number" aria-hidden="true">{{ feature.number }}</span>
              <div>
                <h3>{{ feature.title }}</h3>
                <p>{{ feature.description }}</p>
              </div>
            </article>
          </div>
          <figure class="capture mobile-capture">
            <img src="/images/projects/political-news-mobile.webp" width="390" height="844" loading="lazy" decoding="async" alt="手机端每日时政，展示日期、检索栏、初筛与全部收录入口及主题筛选">
            <figcaption>同一公开快照 · 手机端每日时政</figcaption>
          </figure>
        </div>
        <div class="feature-captures">
          <figure v-for="capture in featureCaptures" :key="capture.path" class="capture">
            <a class="capture-link" :href="capture.path" :aria-label="`查看${capture.label}实拍大图（新标签页）`" target="_blank" rel="noopener">
              <img :src="capture.path" width="1440" height="930" :alt="capture.alt" loading="lazy" decoding="async">
            </a>
            <figcaption>{{ capture.caption }}</figcaption>
          </figure>
        </div>
      </section>

      <section class="section" aria-labelledby="political-architecture">
        <div class="section-heading">
          <p class="section-label" lang="en"><span>03</span> TECHNICAL ARCHITECTURE</p>
          <h2 id="political-architecture">技术架构</h2>
        </div>
        <figure class="architecture">
          <div class="architecture-grid">
            <div class="environment">
              <h3><span class="item-number" aria-hidden="true">A</span> 本机工作台</h3>
              <ol class="flow" aria-label="本机采集、处理与存储">
                <li><strong>数据来源</strong><span>RSS、JSON 列表、HTML 页面、WeRSS SQLite 副本</span></li>
                <li class="flow-core"><strong>FastAPI / APScheduler</strong><span>调度新闻采集、正文提取与资料导入。应用内提供内容初筛、分类审核、事件关联与统一检索。</span></li>
                <li><strong>本机 SQLite / SQLAlchemy</strong><span>保存新闻、研读资料及其版本、分类决定和事件关系。</span></li>
              </ol>
            </div>
            <div class="snapshot-handoff">
              <span>一致性快照</span>
              <code>SQLite backup()</code>
              <span class="handoff-arrow" aria-hidden="true">→</span>
            </div>
            <div class="environment">
              <h3><span class="item-number" aria-hidden="true">B</span> 公开静态阅读版</h3>
              <ol class="flow" aria-label="公开阅读版生成、发布与浏览">
                <li><strong>HTML / JSON 静态导出</strong><span>从快照生成阅读页面与 JSON 检索目录。</span></li>
                <li class="flow-core"><strong>manifest 与发布包校验</strong><span>生成全量或增量包，按清单校验文件路径与哈希。</span></li>
                <li><strong>版本切换与回退</strong><span><code>apply</code> 切换到通过校验的新版本。需要恢复时，<code>rollback</code> 切回上一版本。</span></li>
                <li><strong>静态 HTTP 服务</strong><span>提供当前版本的静态文件。浏览器检索发布目录，收藏和已读写入 <code>localStorage</code>。</span></li>
              </ol>
            </div>
          </div>
          <figcaption><strong>两个环境通过静态发布包交接。</strong> 公开 HTTP 服务只读取当前发布目录。本机练习功能使用浏览器 <code>IndexedDB</code> 保存练习数据。</figcaption>
        </figure>
      </section>

      <section class="section" aria-labelledby="political-engineering">
        <div class="section-heading">
          <p class="section-label" lang="en"><span>04</span> ENGINEERING CASES</p>
          <h2 id="political-engineering">工程实践</h2>
        </div>
        <article class="case-entry">
          <header class="case-heading"><span class="item-number" aria-hidden="true">01</span><h3>多来源采集与正文质量控制</h3></header>
          <dl class="case-facts reading">
            <div><dt>问题</dt><dd>各来源的列表、日期和正文结构不同，残缺页面也可能被误存为正文。</dd></div>
            <div><dt>实现</dt><dd>按来源解析 RSS、JSON 或 HTML，校验链接域名与发布日期，再按链接去重。提取时记录正文质量，事务写入时保护已有的有效正文。WeRSS 资料按来源标识与内容指纹只读增量导入，保存修订版本。</dd></div>
            <div><dt>验证</dt><dd>测试源码覆盖域名白名单、日期回退和正文质量清单。
              <p class="source-note"><a :href="source + 'app/fetch_news.py#L856'">采集与写入 ↗</a><a :href="source + 'app/materials.py#L128'">资料导入 ↗</a><a :href="source + 'tests/test_fetch_news.py#L162'">采集测试 ↗</a><a :href="source + 'tests/test_news_quality.py#L8'">质量测试 ↗</a></p>
            </dd></div>
          </dl>
        </article>
        <article class="case-entry">
          <header class="case-heading"><span class="item-number" aria-hidden="true">02</span><h3>可解释的内容初筛、事件归并与检索</h3></header>
          <dl class="case-facts reading">
            <div><dt>问题</dt><dd>转载容易挤占当天的阅读列表，读者需要查到材料的入选依据和原始来源。</dd></div>
            <div><dt>实现</dt><dd>
              <p>按标题、正文证据与阅读方向初筛，人工决定可覆盖规则结果。按标题与日期或已确认的事件关系归并，并保留来源。</p>
              <p>本机统一检索用 SQLite 查询，另有新闻查询使用 jieba 和 FTS5。公开版在浏览器筛选已发布的 JSON 目录。</p>
            </dd></div>
            <div><dt>验证</dt><dd>测试源码覆盖人工纠正、筛选组合、分页和旧修订排除。
              <p class="source-note"><a :href="source + 'app/editorial.py#L52'">规则初筛 ↗</a><a :href="source + 'app/study.py#L56'">事件归并 ↗</a><a :href="source + 'tests/test_editorial.py#L117'">纠正测试 ↗</a><a :href="source + 'tests/test_unified_search.py#L19'">检索测试 ↗</a></p>
            </dd></div>
          </dl>
        </article>
        <article class="case-entry case-entry--focus">
          <header class="case-heading"><span class="item-number" aria-hidden="true">03</span><h3>从业务数据库快照<wbr><span class="title-fragment">到可回滚发布</span></h3></header>
          <div class="reading">
            <p>采集和审核期间业务库仍可能写入。导出先固定一致性快照，再生成可公开的页面、检索目录和校验清单，避免一次发布混入不同时间点的数据。</p>
            <ol class="release-steps" aria-label="静态版本生成、切换和回滚流程">
              <li v-for="step in releaseSteps" :key="step.title"><strong>{{ step.title }}</strong><span>{{ step.detail }}</span></li>
            </ol>
            <p>发布脚本支持全量包和增量包。新版本在独立目录完成校验，失败时保留当前版本。需要恢复时可切回已保存的历史版本。</p>
            <p class="source-note"><a :href="source + 'scripts/export_static.py#L14'">快照脚本 ↗</a><a :href="source + 'app/static_export.py#L179'">静态导出 ↗</a><a :href="source + 'scripts/static_release.py#L76'">发布与回滚 ↗</a><a :href="source + 'tests/test_static_release.py#L27'">发布测试 ↗</a></p>
          </div>
        </article>
      </section>

      <section class="section split-section" aria-labelledby="political-verification">
        <div>
          <p class="section-label" lang="en"><span>05</span> VERIFICATION</p>
          <h2 id="political-verification">测试与验证</h2>
        </div>
        <div class="reading">
          <dl class="snapshot-totals">
            <div><dt>已发布新闻</dt><dd>2,556<span> 条</span></dd></div>
            <div><dt>公众号研读资料</dt><dd>229<span> 篇</span></dd></div>
          </dl>
          <dl class="snapshot-meta">
            <div><dt>线上发布版本</dt><dd><a class="text-link" href="http://43.153.144.83:3011/manifest.json"><code>69c2e170468b18982b0b</code> <span aria-hidden="true">↗</span></a></dd></div>
            <div><dt>发布时间</dt><dd><time datetime="2026-11-18T19:25:00+08:00">2026-11-18 19:25（北京时间）</time></dd></div>
          </dl>
          <p><time datetime="2026-12-04">2026-12-04</time> 复核时，公开阅读版仍在提供上述快照。「每日时政」是栏目名称，线上更新频率与自动发布尚未核实。</p>
          <p>基准提交 <code>d91a5bc</code> 的 CI 运行通过。测试源码覆盖采集、初筛、检索、静态导出、失败时保留当前版本和回滚。本轮通过浏览器复核公开版和作品集页面，原项目本地未提交修改尚未完整重测。</p>
          <p class="source-note"><a href="https://github.com/C2006L/politicalNews/actions/runs/44879320172">查看基准 CI ↗</a></p>
        </div>
      </section>

      <footer class="section split-section" aria-labelledby="political-results">
        <div>
          <p class="section-label" lang="en"><span>06</span> PROJECT RESULTS</p>
          <h2 id="political-results">项目成果</h2>
        </div>
        <div class="reading">
          <p class="section-deck">从分散来源到可追溯、可回退的阅读版本。</p>
          <p>本机保留正文质量、内容版本和审核记录，发布侧用快照与清单固定每次交付。读者可以在同一界面浏览和检索已公开的时政资料。</p>
          <p>项目在 <a class="text-link" :href="upstream">WangBaoHe333/political-news</a> 基础上改造。新闻与公众号内容的权利归相应权利人，代码许可不覆盖第三方正文或图片。</p>
          <ul class="project-links result-links" aria-label="项目外链">
            <li v-for="link in links" :key="link.url"><a class="text-link" :href="link.url">{{ link.label }} <span aria-hidden="true">↗</span></a></li>
          </ul>
          <nav class="footer-navigation" aria-label="返回导航">
            <ProjectRouteLink class="text-link" to="/projects">← 返回 PROJECTS 列表</ProjectRouteLink>
            <ProjectRouteLink class="text-link" to="/">回到首页</ProjectRouteLink>
          </nav>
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

.political-case {
  --case-paper: #f6efe2;
  --case-ink: #1b1816;
  --case-muted: #655c51;
  --case-red: #b7162a;
  --case-rule: #c9bca9;
  --case-display: Oswald, 'Arial Narrow', sans-serif;
  border-top: 4px solid var(--red);
  background: var(--case-paper);
  color: var(--case-ink);
  color-scheme: light;
  font-family: 'Projects Noto Sans SC', var(--body);
}

.case-frame { width: min(100% - clamp(2.25rem, 10vw, 10rem), 76rem); margin-inline: auto; }
.topline {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: .5rem 1.25rem;
  padding-block: 1rem;
  border-bottom: 1px solid var(--case-rule);
  font-size: .88rem;
}

.topline > span, .section-label {
  font: 700 .82rem/1.3 var(--case-display);
  letter-spacing: .11em;
  color: var(--case-muted);
}

.section-label span, .item-number {
  color: var(--case-red);
  font: 700 1.06rem/1 var(--case-display);
  letter-spacing: 0;
}

.section-label span { margin-inline-end: .45rem; }
.text-link, .source-note a { font-weight: 700; text-decoration: underline; text-decoration-color: var(--case-red); text-underline-offset: .23em; }
.text-link:hover, .source-note a:hover { color: var(--case-red); }
.text-link:focus-visible, .source-note a:focus-visible { outline: 2px solid var(--case-red); outline-offset: 4px; }

.hero, .experience-layout, .architecture-grid, .case-entry, .split-section { display: grid; }
.hero {
  grid-template-columns: minmax(0, 38fr) minmax(0, 62fr);
  align-items: center;
  gap: clamp(1.65rem, 4vw, 3.5rem);
  padding-block: clamp(2.4rem, 5.7vw, 5.1rem);
}

.hero h1 { margin-top: .7rem; font-size: clamp(2.65rem, 4.65vw, 4.45rem); line-height: 1.12; letter-spacing: -.055em; }
.english-title {
  display: block;
  margin-top: .2em;
  font: 700 clamp(2.2rem, 4vw, 3.8rem)/1.04 var(--case-display);
  letter-spacing: -.035em;
}

.english-title span { color: var(--case-red); }
.subtitle { margin-top: 1.1rem; font-size: clamp(1rem, 1.55vw, 1.28rem); line-height: 1.5; font-weight: 700; }
.hero-intro { max-width: 27rem; margin-top: .6rem; line-height: 1.8; }
.stack, .project-links { display: flex; flex-wrap: wrap; align-items: baseline; list-style: none; margin: 0; padding: 0; }
.stack {
  gap: .35rem .7rem;
  margin-block: 1.15rem .95rem;
  padding-top: .65rem;
  border-top: 1px solid var(--case-rule);
  color: var(--case-muted);
  font-size: .84rem;
}

.project-links { gap: .55rem 1.2rem; font-size: .9rem; }
.capture { min-width: 0; margin: 0; }
.capture img { display: block; width: 100%; height: auto; border: 1px solid var(--case-rule); background: #ebe1d0; }
.capture figcaption, .source-note { margin-top: .55rem; font-size: .82rem; line-height: 1.65; color: var(--case-muted); }

.section { padding-block: clamp(2rem, 5vw, 4.15rem); border-top: 1px solid var(--case-ink); }
.section-heading { margin-bottom: clamp(1.4rem, 3vw, 2.4rem); }
.section h2 { margin-top: .6rem; font-size: clamp(1.7rem, 2.9vw, 2.6rem); line-height: 1.23; letter-spacing: -.025em; }
.section h3 { font-size: clamp(1.08rem, 1.75vw, 1.4rem); line-height: 1.42; }
.experience-layout { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); align-items: start; gap: clamp(1.45rem, 5vw, 4.5rem); }
.feature { display: grid; grid-template-columns: 2rem minmax(0, 1fr); gap: .7rem; border-top: 1px solid var(--case-rule); padding-block: .95rem; }
.feature .item-number { padding-top: .2rem; }
.feature p { margin-top: .4rem; line-height: 1.75; }
.mobile-capture { width: min(100%, 17rem); justify-self: center; }
.feature-captures {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.1rem, 3vw, 2rem);
  margin-top: clamp(1.5rem, 4vw, 3rem);
}

.capture-link { display: block; }
.capture-link:focus-visible { outline: 2px solid var(--case-red); outline-offset: 4px; }

.architecture { margin: 0; padding: clamp(.9rem, 2.5vw, 2rem); border: 1px solid var(--case-rule); }
.architecture-grid {
  grid-template-columns: minmax(0, 1fr) minmax(6rem, .27fr) minmax(0, 1.12fr);
  gap: clamp(.6rem, 2vw, 1.5rem);
  align-items: start;
}

.environment h3 { display: flex; align-items: baseline; gap: .7rem; margin-bottom: .9rem; }
.snapshot-handoff {
  display: grid;
  align-self: center;
  gap: .25rem;
  text-align: center;
  font-size: .85rem;
  font-weight: 700;
  line-height: 1.4;
  color: var(--case-red);
}

.snapshot-handoff code, .flow code { overflow-wrap: anywhere; font-size: .92em; }
.snapshot-handoff code { color: var(--case-ink); }
.handoff-arrow { font-size: 1.35rem; line-height: 1; }
.flow { list-style: none; display: grid; gap: 1.15rem; padding: 0; margin: 0; }
.flow li { position: relative; display: grid; gap: .3rem; padding: .7rem .85rem; border-top: 1px solid var(--case-rule); background: #efe6d7; }
.flow li + li::before { content: '↓'; position: absolute; left: .85rem; top: -1.1rem; color: var(--case-red); line-height: 1; }
.flow .flow-core { background: var(--case-ink); color: var(--case-paper); }
.flow li span { font-size: .9rem; line-height: 1.65; overflow-wrap: anywhere; }
.architecture figcaption { margin-top: 1rem; padding-top: .8rem; border-top: 1px solid var(--case-rule); font-size: .87rem; line-height: 1.7; }

.case-entry { grid-template-columns: minmax(0, 1fr) minmax(0, 1.85fr); gap: .9rem clamp(1.15rem, 3vw, 2.5rem); border-top: 1px solid var(--case-rule); padding-block: 1.35rem; }
.case-heading { display: flex; align-items: baseline; gap: .72rem; }
.case-heading .item-number { flex: none; }
.title-fragment { display: inline-block; }
.case-entry--focus { padding-inline: clamp(.8rem, 2vw, 1.55rem); border-top: 2px solid var(--case-red); background: #eee1d0; }
.case-entry--focus h3 { font-size: clamp(1.2rem, 2vw, 1.65rem); }
.reading { max-width: 46rem; }
.reading p { line-height: 1.8; }
.reading p + p { margin-top: .65rem; }
.case-facts { display: grid; gap: .7rem; margin: 0; }
.case-facts > div { display: grid; grid-template-columns: 2.75rem minmax(0, 1fr); gap: .65rem; }
.case-facts dt { color: var(--case-red); font-size: .85rem; font-weight: 700; line-height: 1.95; }
.case-facts dd { margin: 0; line-height: 1.72; }
.case-facts dd p { line-height: inherit; }
.case-facts dd .source-note { margin-top: .35rem; }
.source-note { display: flex; flex-wrap: wrap; gap: .25rem 1rem; }
.release-steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: .75rem;
  margin: 1rem 0;
  padding: 0;
  list-style: none;
  counter-reset: release-step;
}

.release-steps li { counter-increment: release-step; border-top: 1px solid var(--case-rule); padding-top: .4rem; font-size: .86rem; line-height: 1.5; }
.release-steps li::before { content: counter(release-step, decimal-leading-zero); margin-right: .35rem; color: var(--case-red); font: 700 .82rem var(--case-display); }
.release-steps span { display: block; color: var(--case-muted); font-size: .8rem; overflow-wrap: anywhere; }

.split-section { grid-template-columns: minmax(0, 23fr) minmax(0, 77fr); gap: clamp(1.35rem, 4vw, 3rem); }
.split-section h2 { font-size: clamp(1.7rem, 2.5vw, 2.25rem); }
.snapshot-totals { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .8rem; max-width: 28rem; margin: 0; }
.snapshot-totals div { display: grid; align-content: start; border-top: 2px solid var(--case-red); padding-top: .55rem; }
.snapshot-totals dt { margin-top: .4rem; font-size: .9rem; }
.snapshot-totals dd { grid-row: 1; margin: 0; font: 700 clamp(2.6rem, 5vw, 4.5rem)/1 var(--case-display); }
.snapshot-totals dd span { font: 600 .88rem 'Projects Noto Sans SC', var(--body); }
.snapshot-meta { display: grid; gap: .3rem; margin: 1.15rem 0 .9rem; font-size: .9rem; }
.snapshot-meta div { display: flex; flex-wrap: wrap; gap: .1rem .8rem; }
.snapshot-meta dt { color: var(--case-muted); }
.snapshot-meta dd { margin: 0; overflow-wrap: anywhere; }
.political-case footer { text-align: start; font-weight: 400; }
.section-deck { font-size: clamp(1.14rem, 2vw, 1.6rem); font-weight: 700; }
.result-links { margin-top: 1rem; }
.footer-navigation {
  display: flex;
  flex-wrap: wrap;
  gap: .55rem 1.2rem;
  margin-top: 1.1rem;
  padding-top: .8rem;
  border-top: 1px solid var(--case-rule);
  font-size: .9rem;
}

@media (max-width: 56rem) {
  .hero, .split-section { grid-template-columns: minmax(0, 1fr); }
  .hero h1 { font-size: clamp(2.65rem, 8vw, 4.25rem); }
  .english-title { font-size: clamp(2.2rem, 6.5vw, 3.6rem); }
}

@media (max-width: 39rem) {
  .experience-layout, .feature-captures, .architecture-grid, .case-entry { grid-template-columns: minmax(0, 1fr); }
  .mobile-capture { width: min(100%, 15rem); }
  .snapshot-handoff { justify-self: start; padding: .3rem 0 .45rem .85rem; text-align: start; }
  .handoff-arrow { rotate: 90deg; justify-self: start; }
  .case-facts > div { grid-template-columns: 2.2rem minmax(0, 1fr); gap: .45rem; }
  .release-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .topline { font-size: .8rem; }
  .topline > span { font-size: .72rem; }
}
</style>
