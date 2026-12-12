<script setup lang="ts">
const interests = [
  { zh: ['跑步', '享受奔跑的过程，也喜欢不断挑战自己。'], en: ['Running', 'I enjoy every mile and like challenging myself along the way.'] },
  { zh: ['游泳', '偶尔游泳，享受运动带来的放松。'], en: ['Swimming', 'I swim occasionally to unwind.'] },
  { zh: ['音乐', '喜欢听音乐，也喜欢发现新的音乐。'], en: ['Music', 'I love listening to music and finding something new to play.'] },
  { zh: ['游戏与番剧', '平时不太玩游戏，但喜欢做些小游戏。比起玩游戏，我更喜欢看番剧。'], en: ['Games & Anime', 'I rarely play games, but I like making little ones. I enjoy watching anime even more.'] },
  { zh: ['Vibe Coding', '喜欢借助 AI，把脑海中的想法变成实际的小项目。'], en: ['Vibe Coding', 'I use AI to turn ideas into small, working projects.'] }
]

const walineServerUrl = useRuntimeConfig().public.walineServerUrl.trim()

useSeoMeta({
  title: '关于我 About Me · NakiTong',
  description: '认识 NakiTong，山东大学软件学院 2024 级本科生。这里有我的兴趣、社交账号和个人站点介绍。'
})
</script>

<template>
  <div class="about-page">
    <div class="about-inner">
      <header class="about-intro">
        <h1>关于我 <span lang="en">About Me</span></h1>
        <div class="about-columns">
          <div>
            <p class="about-greeting">你好，我是 NakiTong。</p>
            <p class="about-school">山东大学软件学院 2024 级本科生。</p>
            <p>我对网页视觉设计、交互体验和 AI 感兴趣，平时用 HTML/CSS、JavaScript、Java 和 Python。喜欢探索新技术，也喜欢把自己的想法做成精致、有趣又实用的作品。</p>
          </div>
          <div lang="en">
            <p class="about-greeting">Hi, I'm NakiTong.</p>
            <p class="about-school">I'm an undergraduate at the School of Software, Shandong University, in the 2024 intake.</p>
            <p>I'm interested in web design, interactive experiences, and AI. I work with HTML/CSS, JavaScript, Java, and Python. I enjoy exploring new technologies and turning ideas into polished, engaging, and practical projects.</p>
          </div>
        </div>
      </header>

      <section class="about-section" aria-labelledby="about-interests">
        <h2 id="about-interests">兴趣爱好 <span lang="en">Interests</span></h2>
        <ul class="about-interests">
          <li v-for="interest in interests" :key="interest.en[0]" class="about-columns">
            <p><strong>{{ interest.zh[0] }}</strong>{{ interest.zh[1] }}</p>
            <p lang="en"><strong>{{ interest.en[0] }}</strong>{{ interest.en[1] }}</p>
          </li>
        </ul>
      </section>

      <section class="about-section" aria-labelledby="about-social">
        <h2 id="about-social">在这里找到我 <span lang="en">Find Me</span></h2>
        <dl class="about-social">
          <div>
            <dt lang="en">GitHub</dt>
            <dd><a href="https://github.com/C2006L/" lang="en">C2006L</a></dd>
          </div>
          <div>
            <dt>小红书 <span lang="en">Xiaohongshu</span></dt>
            <dd>26269359546</dd>
          </div>
          <div>
            <dt>抖音 <span lang="en">Douyin</span></dt>
            <dd>60043808639</dd>
          </div>
        </dl>
      </section>

      <section class="about-section" aria-labelledby="about-site">
        <h2 id="about-site">关于站点 <span lang="en">About This Site</span></h2>
        <div class="about-columns">
          <div>
            <p>这个站点用 Nuxt 4、Vue 3 和 TypeScript 搭建，页面的红黑配色和米白底色由 CSS 实现。技术笔记用 Markdown 写，在构建时由 markdown-it 渲染。</p>
            <p class="about-site-links">
              <NuxtLink to="/projects">项目</NuxtLink>
              <NuxtLink to="/running">跑步</NuxtLink>
              <NuxtLink to="/notes">笔记</NuxtLink>
            </p>
          </div>
          <div lang="en">
            <p>This site is built with Nuxt 4, Vue 3, and TypeScript. CSS gives it its red, black, and cream palette. The technical notes are written in Markdown and rendered at build time with markdown-it.</p>
            <p class="about-site-links">
              <NuxtLink to="/projects">Projects</NuxtLink>
              <NuxtLink to="/running">Running</NuxtLink>
              <NuxtLink to="/notes">Notes</NuxtLink>
            </p>
          </div>
        </div>
      </section>

      <section v-if="walineServerUrl" id="guestbook" class="about-section" aria-labelledby="about-guestbook">
        <h2 id="about-guestbook">留言板 <span lang="en">Guestbook</span></h2>
        <AboutGuestbook :server-url="walineServerUrl" />
      </section>
    </div>
  </div>
</template>

<style scoped>
.about-page {
  min-height: 80vh;
  background: var(--paper);
  color: var(--black);
  border-top: 5px solid var(--red);
  line-height: 1.7;
  color-scheme: light;
}

.about-inner {
  width: min(68rem, calc(100% - 2 * clamp(1.25rem, 6vw, 5rem)));
  margin-inline: auto;
  padding-block: clamp(2.8rem, 7vw, 6.4rem);
}

.about-intro h1 {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: .15em .4em;
  margin: 0 0 clamp(1.5rem, 4vw, 2.8rem);
  font: 900 clamp(2.5rem, 7vw, 5.4rem)/1.1 var(--cn-title);
}

.about-intro h1 span {
  color: #ac152b;
  font: clamp(1.5rem, 4.4vw, 3.1rem)/1.1 var(--display);
  text-transform: uppercase;
}

.about-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: .6rem clamp(1.5rem, 6vw, 5rem);
}

.about-greeting {
  font-size: clamp(1.25rem, 2.3vw, 1.6rem);
  font-weight: 800;
}

.about-school {
  margin-block: .55rem;
  font-weight: 650;
}

.about-section {
  margin-top: clamp(2rem, 5.5vw, 4rem);
  border-top: 1px solid #0a09094d;
  padding-top: 1rem;
}

.about-section h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: .2rem .7rem;
  margin: 0 0 .9rem;
  font: 850 clamp(1.4rem, 3.1vw, 2rem)/1.2 var(--cn-title);
}

.about-section h2 span {
  color: #ac152b;
  font: .9rem/1.2 var(--display);
  letter-spacing: .05em;
  text-transform: uppercase;
}

.about-interests {
  margin: 0;
  padding: 0;
  list-style: none;
}

.about-interests li {
  padding-block: .66rem;
}

.about-interests li + li {
  border-top: 1px solid #0a090926;
}

.about-interests strong {
  margin-inline-end: .65em;
}

.about-social {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: .75rem 1.25rem;
  margin: 0;
}

.about-social dt {
  font-weight: 750;
}

.about-social dt span {
  color: #5a4845;
  font-size: .85em;
  font-weight: 500;
}

.about-social dd {
  margin: 0;
}

.about-site-links {
  display: flex;
  flex-wrap: wrap;
  gap: .25rem 1.15rem;
  margin-top: .65rem;
}

.about-page a {
  color: #ac152b;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: .2em;
}

.about-page a:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

@media (max-width: 44rem) {
  .about-columns,
  .about-social {
    grid-template-columns: minmax(0, 1fr);
  }

  .about-intro .about-columns,
  .about-section[aria-labelledby="about-site"] .about-columns {
    row-gap: 1.1rem;
  }

  .about-social > div {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: .15rem .65rem;
  }
}
</style>
