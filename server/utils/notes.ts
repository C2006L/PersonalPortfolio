import articles from '#portfolio-notes'

export const noteSummaries = articles.map(({ slug, title, date, description, tags }) => ({ slug, title, date, description, tags }))

export function findNote(slug: string | undefined) {
  const index = articles.findIndex(article => article.slug === slug)
  const article = articles[index]
  if (!article) return null

  return {
    article,
    previous: noteSummaries[index + 1] ?? null,
    next: noteSummaries[index - 1] ?? null
  }
}
