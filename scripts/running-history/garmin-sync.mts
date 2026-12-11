import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { createGarminClient } from './garmin-api.mts'
import { rollbackGarmin, syncGarmin } from './garmin-state.mts'
import { privatePath } from './store.mts'

function readMatches(path: string) {
  const value = JSON.parse(readFileSync(privatePath(path), 'utf8'))
  if (!value || typeof value !== 'object' || Array.isArray(value) ||
    !Object.values(value).every(id => typeof id === 'string' && /^[1-9]\d*$/.test(id))) {
    throw new Error('迁移文件必须以人工记录 ID 为键、Garmin Activity ID 字符串为值。')
  }
  return value as Record<string, string>
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      db: { type: 'string' },
      matches: { type: 'string' },
      backfill: { type: 'boolean' },
      help: { type: 'boolean' }
    }
  })
  const [command] = positionals
  if (!command || values.help) {
    console.log('Node.js 24 · garmin-sync.mts <preview|sync|rollback> [--db <私人 SQLite>] [--matches <私人 JSON>] [--backfill]')
    return
  }
  if (positionals.length !== 1 || !['preview', 'sync', 'rollback'].includes(command)) throw new Error('未知 Garmin 同步命令。')
  const paths = {
    database: values.db ?? resolve(homedir(), '.nakitong-private', 'garmin-sync.sqlite'),
    baseline: fileURLToPath(new URL('../../public/running/history.json', import.meta.url)),
    output: fileURLToPath(new URL('../../public/running/garmin-activities.json', import.meta.url))
  }
  if (command === 'rollback') {
    if (values.matches || values.backfill) throw new Error('rollback 只接受 --db。')
    console.log(JSON.stringify({ at: new Date().toISOString(), event: 'garmin-rollback', ...rollbackGarmin(paths) }))
    return
  }

  const key = process.env.GARMIN_PERSONAL_API_KEY?.trim()
  if (!key) throw new Error('请在私有任务环境中设置 GARMIN_PERSONAL_API_KEY。')
  const region = process.env.GARMIN_REGION?.trim() || 'global'
  if (region !== 'global' && region !== 'cn') throw new Error('GARMIN_REGION 必须是 global 或 cn，与创建 Key 的 Garmin Connect 地区一致。')
  const through = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai', dateStyle: 'short' }).format(new Date())
  const result = await syncGarmin({
    ...paths,
    through,
    fetchRuns: createGarminClient(key, { region }),
    preview: command === 'preview',
    backfill: values.backfill,
    matches: values.matches ? readMatches(values.matches) : undefined
  })
  console.log(JSON.stringify({ at: new Date().toISOString(), event: 'garmin-' + command, ...result }))
}

try {
  await main()
} catch (error) {
  console.error(JSON.stringify({ at: new Date().toISOString(), event: 'garmin-error', error: (error as Error).message }))
  process.exitCode = 1
}
