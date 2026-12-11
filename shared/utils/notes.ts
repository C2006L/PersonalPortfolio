export interface NoteSummary {
  slug: string
  title: string
  date: string
  description: string
  tags: string[]
}

export interface NoteHeading {
  id: string
  title: string
  level: number
}

export interface NoteArticle extends NoteSummary {
  html: string
  readingMinutes: number
  headings: NoteHeading[]
}

export interface NoteDetail {
  article: NoteArticle
  previous: NoteSummary | null
  next: NoteSummary | null
}

export function notePath(slug: string) {
  return `/notes/${encodeURIComponent(slug)}`
}

export function notesSiteOrigin(configured: string, requestOrigin: string, prerendering = false) {
  if (!configured) return prerendering ? '' : requestOrigin

  const url = new URL(configured)
  if (!['https:', 'http:'].includes(url.protocol) || url.origin !== url.href.slice(0, -1)) {
    throw new Error('NUXT_PUBLIC_NOTES_SITE_URL must be an HTTP(S) origin, e.g. https://example.com')
  }
  return url.origin
}
