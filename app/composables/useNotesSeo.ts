import { notesSiteOrigin } from '#shared/utils/notes'

export function useNotesSeo(options: { title: string, description: string, path: string, date?: string, tags?: string[] }) {
  const config = useRuntimeConfig()
  const requestURL = useRequestURL({ xForwardedProto: true })
  const origin = useState('notes-site-origin', () =>
    notesSiteOrigin(config.public.notesSiteUrl, requestURL.origin, import.meta.prerender)
  ).value
  const title = options.title + ' · NakiTong'
  const canonical = origin + options.path
  useHead({ link: [{ rel: 'canonical', href: canonical }] })
  useSeoMeta({
    title,
    description: options.description,
    ogTitle: title,
    ogDescription: options.description,
    ogType: options.date ? 'article' : 'website',
    ogUrl: origin ? canonical : undefined,
    ogSiteName: 'NakiTong',
    ogLocale: 'zh_CN',
    articlePublishedTime: options.date,
    articleTag: options.tags
  })
}
