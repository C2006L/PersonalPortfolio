import { notePath, notesSiteOrigin } from '#shared/utils/notes'
import { noteSummaries } from '../utils/notes'

export default defineEventHandler((event) => {
  const origin = notesSiteOrigin(useRuntimeConfig(event).public.notesSiteUrl, getRequestURL(event, { xForwardedProto: true }).origin, import.meta.prerender)
  if (!origin) throw createError({ statusCode: 404, statusMessage: 'Sitemap requires a configured site origin' })

  const notes = noteSummaries.map(note => `  <url><loc>${origin}${notePath(note.slug)}</loc></url>`)
  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    `  <url><loc>${origin}/notes</loc></url>`,
    ...notes,
    '</urlset>'
  ].join('\n')
})
