import type { KnowledgeSlug } from '../types/running-knowledge'
import { knowledgeArticles } from '../data/running-knowledge/articles'

const storageKey = 'nakitong.running-knowledge.v1'
export const knowledgeStorageNotice = '无需登录，记录仅保存在当前浏览器，不支持跨设备同步。'
export const knowledgeReadError = '无法读取本机记录。请检查浏览器存储设置，或重试读取。'

interface ArticleStatus {
  slug: KnowledgeSlug
  saved: boolean
  savedAt: string | null
  read: boolean
  progress: number
}

type ReadingIndex = Partial<Record<KnowledgeSlug, ArticleStatus>>
type ReadingMark = 'saved' | 'read'
type ReadState = 'loading' | 'ready' | 'error'

export function articleReadingLabel(record?: ArticleStatus) {
  if (record?.read) return '已读（本机）'
  return record?.progress ? `已浏览至 ${record.progress}%` : '未开始'
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readStorage(): ReadingIndex {
  const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '{}')
  if (!isObject(stored)) throw new Error('Invalid reading record')

  const records: ReadingIndex = {}
  for (const { slug } of knowledgeArticles) {
    if (!Object.hasOwn(stored, slug)) continue
    const record = stored[slug]
    if (!isObject(record)
      || (record.slug !== undefined && record.slug !== slug)
      || (record.saved !== undefined && typeof record.saved !== 'boolean')
      || (record.read !== undefined && typeof record.read !== 'boolean')) {
      throw new Error('Invalid article record')
    }
    const saved = record.saved === true
    records[slug] = {
      slug,
      saved,
      // Earlier records have flags without a timestamp.
      savedAt: saved && typeof record.savedAt === 'string' && Number.isFinite(Date.parse(record.savedAt)) ? record.savedAt : null,
      read: record.read === true,
      progress: typeof record.progress === 'number' && Number.isFinite(record.progress)
        ? Math.max(0, Math.min(100, Math.round(record.progress)))
        : 0
    }
  }
  return records
}

export function useKnowledgeReading() {
  const status = useState<ReadingIndex>('running-knowledge-reading', () => ({}))
  const readState = useState<ReadState>('running-knowledge-read-state', () => 'loading')

  function refresh() {
    try {
      status.value = readStorage()
      readState.value = 'ready'
      return true
    } catch {
      status.value = {}
      readState.value = 'error'
      return false
    }
  }

  function sync(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) refresh()
  }

  onMounted(() => {
    refresh()
    window.addEventListener('storage', sync)
  })
  onUnmounted(() => window.removeEventListener('storage', sync))

  function currentRecord(slug: KnowledgeSlug): ArticleStatus {
    return status.value[slug] ?? { slug, saved: false, savedAt: null, read: false, progress: 0 }
  }

  function persist(record: ArticleStatus) {
    const next = { ...status.value, [record.slug]: record }
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      return false
    }
    status.value = next
    return true
  }

  function saveProgress(slug: KnowledgeSlug, progress: number) {
    if (!refresh()) return false
    const record = currentRecord(slug)
    return record.progress >= progress || persist({ ...record, progress })
  }

  function changeMark(slug: KnowledgeSlug, key: ReadingMark, desired?: boolean) {
    if (!refresh()) return { ok: false, message: '无法读取本机记录，本次更改未保存。' }

    const previous = currentRecord(slug)
    const enabled = desired ?? !previous[key]
    const record: ArticleStatus = { ...previous, [key]: enabled }
    if (key === 'saved' && previous.saved !== enabled) {
      record.savedAt = enabled ? new Date().toISOString() : null
    }
    if (!persist(record)) {
      return { ok: false, message: '无法写入浏览器存储，本次更改未保存。' }
    }

    const messages = { saved: ['已取消收藏。', '已收藏到本机。'], read: ['已取消已读标记。', '已在本机标记为已读。'] }
    return { ok: true, message: messages[key][enabled ? 1 : 0] }
  }

  return { status, readState, refresh, changeMark, saveProgress }
}
