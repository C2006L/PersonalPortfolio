<script setup lang="ts">
import RacePhoto from '../../../components/running/RacePhoto.vue'
import KnowledgeFrame from '../../../components/running/knowledge/KnowledgeFrame.vue'
import { runningNotes } from '../../../data/running-notes'

definePageMeta({ navSection: 'running', key: route => route.path })

const route = useRoute()
const note = runningNotes.find(entry => entry.slug === route.params.slug)
if (!note) throw createError({ statusCode: 404, statusMessage: 'Training note not found', fatal: true })

useSeoMeta({ title: `${note.title} · NakiTong Running`, description: note.summary })
</script>

<template>
  <KnowledgeFrame>
    <article aria-labelledby="note-title">
      <header class="note-mast">
        <div class="knowledge-frame">
          <NuxtLink class="knowledge-link note-return" to="/running#training-notes">← 返回训练笔记</NuxtLink>
          <p class="knowledge-kicker note-kicker" lang="en">TRAINING NOTES</p>
          <h1 id="note-title">{{ note.title }}</h1>
        </div>
      </header>

      <div class="knowledge-frame note-body">
        <div class="note-prose">
          <p v-for="paragraph in note.intro" :key="paragraph">{{ paragraph }}</p>
          <nav class="note-toc" aria-label="本文目录">
            <ul role="list">
              <li v-for="section in note.sections" :key="section.id">
                <a class="knowledge-link" :href="'#' + section.id">{{ section.title }}</a>
              </li>
            </ul>
          </nav>

          <section v-for="section in note.sections" :id="section.id" :key="section.id" class="note-section" :aria-labelledby="'heading-' + section.id">
            <h2 :id="'heading-' + section.id">{{ section.title }}</h2>
            <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
            <ul v-if="section.items?.length" class="note-list">
              <li v-for="item in section.items" :key="item.text"><strong v-if="item.label">{{ item.label }}。</strong>{{ item.text }}</li>
            </ul>

            <template v-if="section.shoes">
              <table class="shoe-mileage">
                <caption>截图所示的累计跑步里程</caption>
                <thead><tr><th scope="col">跑鞋</th><th scope="col">累计里程</th></tr></thead>
                <tbody>
                  <tr v-for="entry in section.shoes.entries" :key="entry.name">
                    <th scope="row">{{ entry.name }}</th><td>{{ entry.mileage }} km</td>
                  </tr>
                </tbody>
              </table>
              <details class="shoe-snapshot">
                <summary>查看装备记录截图</summary>
                <RacePhoto :photo="section.shoes.photo" enlarge />
              </details>
            </template>

            <ul v-if="section.links?.length" class="note-links" aria-label="站内相关内容" role="list">
              <li v-for="link in section.links" :key="link.to">
                <NuxtLink class="knowledge-link" :to="link.to">{{ link.label }} <span aria-hidden="true">↗</span></NuxtLink>
              </li>
            </ul>
            <ul v-if="section.sources?.length" class="note-links note-sources" aria-label="参考资料" role="list">
              <li v-for="source in section.sources" :key="source.url"><a class="knowledge-link" :href="source.url">{{ source.label }} <span aria-hidden="true">↗</span></a></li>
            </ul>
          </section>
          <p v-if="note.closing" class="note-closing">{{ note.closing }}</p>
        </div>
      </div>
    </article>
  </KnowledgeFrame>
</template>

<style scoped>
.note-mast { padding-block: clamp(1.35rem, 4vw, 3.1rem); border-bottom: 4px solid var(--red); background: var(--black); color: var(--paper); }
.note-return { display: inline-flex; min-height: 2.75rem; align-items: center; text-decoration-color: #ff6575; color: var(--paper); font-size: .88rem; }
.note-return:hover, .note-mast .note-kicker { color: #ff7986; }
.note-kicker { margin-top: .55rem; }
.note-mast h1 { max-width: 19em; margin-top: .42rem; font-size: clamp(1.9rem, 4.45vw, 3.65rem); line-height: 1.2; letter-spacing: -.035em; text-wrap: balance; }
.note-body { padding-block: clamp(1.6rem, 4vw, 3.3rem) clamp(2.1rem, 5vw, 4.4rem); }
.note-prose { max-width: 43rem; margin-inline: auto; font-size: clamp(1rem, 1.3vw, 1.08rem); line-height: 1.88; }
.note-prose p + p { margin-top: .76rem; }
.note-toc { margin-top: 1.25rem; padding-block: .65rem; border-block: 1px solid var(--knowledge-rule); }
.note-section { margin-top: clamp(1.35rem, 3vw, 2.4rem); }
.note-section h2 { margin-bottom: .55rem; font-size: clamp(1.2rem, 2.3vw, 1.65rem); line-height: 1.38; }
.note-list { margin: .55rem 0 0; padding-inline-start: 1.35rem; }
.note-list li + li { margin-top: .28rem; }
.note-list li::marker { color: var(--knowledge-red); }
.note-toc ul, .note-links { display: flex; flex-wrap: wrap; gap: .25rem 1.15rem; margin: 0; padding: 0; list-style: none; font-size: .88rem; }
.note-links { margin-top: .7rem; }
.note-sources { color: var(--knowledge-muted); }
.shoe-mileage { width: 100%; margin-top: 1rem; border-collapse: collapse; font-size: .9rem; }
.shoe-mileage caption { padding-bottom: .35rem; color: var(--knowledge-muted); text-align: start; }
.shoe-mileage :is(th, td) { padding: .38rem .3rem; border-top: 1px solid var(--knowledge-rule); text-align: start; }
.shoe-mileage :is(th, td):last-child { text-align: end; white-space: nowrap; }
.shoe-snapshot { margin-top: .65rem; }
.shoe-snapshot summary { width: fit-content; min-height: 2.75rem; padding-block: .42rem; cursor: pointer; font-size: .88rem; font-weight: 700; }
.shoe-snapshot summary::marker { color: var(--knowledge-red); }
.shoe-snapshot .race-photo { max-width: 23rem; }
.note-closing { margin-top: 1.4rem; padding-inline-start: .8rem; border-inline-start: 2px solid var(--knowledge-red); font-weight: 700; }
</style>
