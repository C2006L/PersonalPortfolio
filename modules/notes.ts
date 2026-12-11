/// <reference types="node" />

import { readFile, readdir } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { env } from 'node:process'
import { addServerTemplate, defineNuxtModule } from 'nuxt/kit'
import hljs from 'highlight.js'
import MarkdownIt from 'markdown-it'
import { parse } from 'yaml'
import { notePath, notesSiteOrigin, type NoteArticle, type NoteHeading } from '../shared/utils/notes'

const markdown = new MarkdownIt({
  html: false,
  highlight(code, language) {
    return language && hljs.getLanguage(language) ? hljs.highlight(code, { language }).value : ''
  }
})

// Wide tables and code blocks can be scrolled using the keyboard.
markdown.renderer.rules.table_open = () => '<div class="notes-article-scroll" tabindex="0" role="region" aria-label="表格"><table>' + '\n'
markdown.renderer.rules.table_close = () => '</table></div>\n'
for (const rule of ['fence', 'code_block'] as const) {
  const render = markdown.renderer.rules[rule]!
  markdown.renderer.rules[rule] = (...args) =>
    '<div class="notes-article-scroll" tabindex="0" role="region" aria-label="代码块">' + render(...args) + '</div>\n'
}

function readFrontmatter(source: string) {
  const match = source.match(/^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/)
  if (!match) throw new Error('Missing YAML frontmatter')

  const fields = parse(match[1]!, { maxAliasCount: 0 })
  if (!fields || typeof fields !== 'object' || Array.isArray(fields)) throw new Error('Expected a YAML mapping')

  const { title, date, description, tags, draft } = fields
  if (typeof title !== 'string' || !title.trim()) throw new Error('title must be a non-empty string')
  if (typeof description !== 'string' || !description.trim()) throw new Error('description must be a non-empty string')
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('date must use YYYY-MM-DD')
  const utcDate = new Date(date + 'T00:00:00Z')
  if (!Number.isFinite(utcDate.getTime()) || utcDate.toISOString().slice(0, 10) !== date || date.startsWith('0000')) {
    throw new Error('date must be a valid calendar date')
  }
  if (!Array.isArray(tags) || !tags.every(tag => typeof tag === 'string' && tag.trim())) {
    throw new Error('tags must be an array of non-empty strings')
  }
  if (typeof draft !== 'boolean') throw new Error('draft must be true or false')

  const body = source.slice(match[0].length).trim()
  if (!body && !draft) throw new Error('Published notes must have a Markdown body')
  return { title: title.trim(), date, description: description.trim(), tags: [...new Set<string>(tags.map(tag => tag.trim()))], draft, body }
}

function renderMarkdown(body: string) {
  const env = {}
  const tokens = markdown.parse(body, env)
  const headings: NoteHeading[] = []
  const usedIds = new Set<string>()
  const text: string[] = []

  tokens.forEach((token, index) => {
    if (token.type === 'inline') {
      text.push(token.children?.map(child => child.content).join(' ') ?? token.content)
    }
    if (token.type !== 'heading_open') return

    const inline = tokens[index + 1]
    const title = (inline?.children?.map(child => child.content).join('') || inline?.content || '').trim()
    const level = Number(token.tag.slice(1))
    const slug = title.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '')
    const base = 'note-' + (slug || 'section')
    let id = base
    for (let suffix = 2; usedIds.has(id); suffix++) id = base + '-' + suffix
    usedIds.add(id)
    token.attrSet('id', id)
    if (title && level <= 3) headings.push({ id, title, level })
  })

  const readableText = text.join(' ')
  const han = readableText.match(/\p{Script=Han}/gu)?.length ?? 0
  const words = readableText.replace(/\p{Script=Han}/gu, ' ').match(/[\p{L}\p{N}]+/gu)?.length ?? 0
  const minutes = han / 320 + words / 220
  return {
    html: markdown.renderer.render(tokens, markdown.options, env),
    readingMinutes: Math.max(1, Math.ceil(minutes)),
    headings: minutes >= 1.5 && headings.length >= 3 ? headings : []
  }
}

async function readNotes(directory: string) {
  const files = await readdir(directory, { withFileTypes: true })
  const articles: NoteArticle[] = []
  for (const file of files) {
    if (!file.isFile() || !file.name.endsWith('.md')) continue
    try {
      const slug = file.name.slice(0, -3)
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error('Filename must use lowercase letters, digits and single hyphens')
      const { draft, body, ...summary } = readFrontmatter(await readFile(join(directory, file.name), 'utf8'))
      if (!draft) articles.push({ slug, ...summary, ...renderMarkdown(body) })
    } catch (error) {
      throw new Error('content/notes/' + file.name + ': ' + (error instanceof Error ? error.message : String(error)), { cause: error })
    }
  }

  articles.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug, 'en'))
  return articles
}

export default defineNuxtModule({
  meta: { name: 'portfolio-notes' },
  async setup(_options, nuxt) {
    const directory = resolve(nuxt.options.rootDir, 'content/notes')
    const articles = await readNotes(directory)
    if (nuxt.options.dev) {
      // Nuxt tests restart patterns against paths relative to app/, including ../content/notes/.
      nuxt.options.watch.push(directory, /(?:^|[\\/])content[\\/]notes[\\/][^\\/]+\.md$/)
    }

    addServerTemplate({ filename: '#portfolio-notes', getContents: () => 'export default ' + JSON.stringify(articles) })

    const siteOrigin = notesSiteOrigin(env.NUXT_PUBLIC_NOTES_SITE_URL ?? '', '', true)
    nuxt.options.runtimeConfig.public.notesSiteUrl = siteOrigin
    nuxt.hook('nitro:init', (nitro) => {
      if (!nitro.options.static) return
      nitro.hooks.hook('prerender:routes', (routes) => {
        routes.add('/notes')
        for (const article of articles) routes.add(notePath(article.slug))
        if (siteOrigin) routes.add('/sitemap.xml')
      })
    })
  }
})
