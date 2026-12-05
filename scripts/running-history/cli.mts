import { randomUUID } from 'node:crypto'
import { readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { parseArgs } from 'node:util'
import { readActivitiesCsv } from './csv.mts'
import { makeActivity, makeSummary } from './model.mts'
import type { Visibility } from './model.mts'
import { openHistory, privatePath } from './store.mts'

const help = `
NakiTong 训练历史 · 本机工具（Node.js 24）

  add-activity --date YYYY-MM-DD --distance-m <米> --duration-s <秒> [--type E]
  add-summary --period YYYY-MM|YYYY --distance-m <米> [--sessions <次数>]
  import-csv <文件>
  list
  visibility <活动 ID 或汇总期间> <private|stats|featured>
  export [--write-public]

可用 --db <仓库外的数据库文件> 指定库。默认是 ~/.nakitong-private/training-history.sqlite。
新活动、导入活动和汇总默认私有；export 默认只在终端预览。
`
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    db: { type: 'string' }, date: { type: 'string' }, period: { type: 'string' },
    'distance-m': { type: 'string' }, 'duration-s': { type: 'string' }, sessions: { type: 'string' },
    type: { type: 'string' }, source: { type: 'string' }, 'external-id': { type: 'string' },
    'avg-heart-rate': { type: 'string' }, location: { type: 'string' }, notes: { type: 'string' },
    'write-public': { type: 'boolean' }, help: { type: 'boolean', short: 'h' }
  }
})

function run() {
  const [command, id, visibility, ...extra] = positionals
  if (!command || values.help) {
    console.log(help.trim())
    return
  }
  const inputs = {
    date: values.date, period: values.period, distance_m: values['distance-m'], duration_s: values['duration-s'],
    sessions: values.sessions, type: values.type, source: values.source, external_id: values['external-id'],
    avg_heart_rate: values['avg-heart-rate'], location: values.location, notes: values.notes
  }
  const csv = command === 'import-csv' && id ? readActivitiesCsv(readFileSync(privatePath(id), 'utf8')) : null
  const accepted = ['add-activity', 'add-summary', 'import-csv', 'list', 'visibility', 'export']
  if (!accepted.includes(command) || extra.length
    || (command === 'import-csv' && (!id || visibility))
    || (command === 'visibility' && (!id || !visibility))
    || (command !== 'import-csv' && command !== 'visibility' && id)
    || (values['write-public'] && command !== 'export')) throw new Error('参数无效。用 --help 查看命令。')
  const db = openHistory(values.db)
  try {
    if (command === 'add-activity') {
      const inserted = db.insertActivity(makeActivity(inputs, 'manual'))
      console.log(inserted ? `已作为私人活动保存，ID 为 ${inserted}。` : '已存在相同活动，未重复录入。')
    } else if (command === 'add-summary') {
      db.saveSummary(makeSummary(inputs))
      console.log('已保存私人汇总。')
    } else if (csv) {
      console.log(JSON.stringify(db.insertBatch(csv), null, 2))
    } else if (command === 'list') {
      console.log(JSON.stringify(db.list(), null, 2))
    } else if (command === 'visibility') {
      db.setVisibility(id, visibility as Visibility)
      console.log('已更新数据库中的公开范围。')
    } else {
      const data = JSON.stringify(db.snapshot(), null, 2) + '\n'
      if (!values['write-public']) {
        process.stdout.write(data)
        return
      }
      const output = new URL('../../public/running/history.json', import.meta.url)
      const temporary = new URL(`../../.history-export-${randomUUID()}.tmp`, import.meta.url)
      try {
        writeFileSync(temporary, data, { flag: 'wx' })
        renameSync(temporary, output)
      } finally {
        rmSync(temporary, { force: true })
      }
      console.log('已更新 public/running/history.json。')
    }
  } finally {
    db.close()
  }
}

try {
  run()
} catch (error) {
  console.error((error as Error).message)
  process.exitCode = 1
}
