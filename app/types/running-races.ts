export type RaceSlug = 'xianlin-half-2026' | 'linyi-half-2025' | 'naxianghai-half-2025' | 'sdu-track' | 'campus-run-2026' | 'college-relay' | 'gaobai-jinan-2025'
export type RaceSource = 'timing' | 'official-result' | 'certificate' | 'account' | 'huawei' | 'keep' | 'device'

export interface RaceMetric {
  label: string
  value: string
  source: RaceSource
}

export interface RaceImage {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export interface RaceJournal {
  title: string
  goal?: string
  companions?: string[]
  sections: { title: string; paragraphs: string[]; photo?: RaceImage }[]
}

export interface RaceEdition {
  title: string
  when: string
  location?: string
  team?: string
  role?: string
  results: RaceMetric[]
  evidence: { source: RaceSource; title?: string; description: string; image?: RaceImage }[]
  splits?: { distance: string; result: string }[]
}

export interface RaceArticle {
  slug: RaceSlug
  title: string
  displayPeriod: string
  location: string
  discipline: string
  headline: RaceMetric
  summary: string
  archiveNote?: string
  series?: { label: string; related: RaceSlug; relatedLabel: string }
  editions: RaceEdition[]
  story?: { before: string; during: string; after: string }
  journal?: RaceJournal
  reflection?: string
  cover?: RaceImage
  gallery?: RaceImage[]
}
