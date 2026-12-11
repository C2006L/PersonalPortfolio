export type DanielsSlug = 'vdot' | 'e-running' | 'm-running' | 't-running' | 'i-running' | 'r-running'
export type TrainingTopicSlug = 'long-run' | 'training-cycle' | 'strength-technique' | 'recovery-fueling' | 'half-marathon' | 'suzuki-running'
export type KnowledgeSlug = DanielsSlug | TrainingTopicSlug
export type SourceId =
  | 'daniels' | 'advanced' | 'lore' | 'physiology'
  | 'paces' | 'vdot-definition' | 'equivalent-performances' | 'daniels-principles' | 'half-marathon' | 'heart-rate'
  | 'threshold-example' | 'interval-guide' | 'repetition-guide'
  | 'critical-speed' | 'lactate-oxidation' | 'interval-study' | 'economy-study'
  | 'daniels-sample' | 'strength-trial' | 'taper-trial' | 'distance-injury-cohort' | 'carbohydrate-trial' | 'sleep-experiment'
  | 'suzuki-marathon' | 'suzuki-form-videos' | 'stride-economy-study' | 'breathing-switch-study' | 'nasal-cycling-trial'

export interface KnowledgeSource {
  title: string
  credit: string
  url: string
  kind: '书目与目录' | '作者公开原文' | '官方训练说明' | '原始研究'
}

export interface KnowledgeCitation {
  id: SourceId
  note: string
}

export interface KnowledgeBlock {
  id: string
  title: string
  paragraphs: string[]
  citations?: KnowledgeCitation[]
}

export interface KnowledgeArticle {
  slug: KnowledgeSlug
  code: string
  title: string
  englishTitle: string
  category?: string
  difficulty: '入门' | '进阶'
  minutes: number
  tags: string[]
  purpose: string
  summary: string
  takeaway: string
  quick: { definition: string, audience: string, effect: string }
  deep: KnowledgeBlock[]
  practice: { steps: string[], mistake: string, boundary: string }
  reading: KnowledgeCitation[]
  related: KnowledgeSlug[]
  personalNote?: string
}

export interface KnowledgeLink {
  slug: KnowledgeSlug
  label: string
  anchor?: string
}
