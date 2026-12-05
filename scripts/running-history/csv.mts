import { makeActivity } from './model.mts'

const requiredFields = ['date', 'distance_m', 'duration_s']
const optionalFields = ['type', 'source', 'external_id', 'avg_heart_rate', 'location', 'notes']

function csvRows(input: string): string[][] {
  const content = input.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let state: 'start' | 'plain' | 'quoted' | 'closed' = 'start'
  for (let index = 0; index < content.length; index++) {
    const char = content[index]
    if (state === 'quoted') {
      if (char !== '"') {
        field += char
      } else if (content[index + 1] === '"') {
        field += '"'
        index++
      } else {
        state = 'closed'
      }
    } else if (char === ',' || char === '\n') {
      row.push(field)
      field = ''
      state = 'start'
      if (char === '\n') {
        if (row.length > 1 || row[0]) rows.push(row)
        row = []
      }
    } else if (char === '"' && state === 'start') {
      state = 'quoted'
    } else if (char === '"' || state === 'closed') {
      throw new Error('CSV 引号位置不合法。')
    } else {
      state = 'plain'
      field += char
    }
  }
  if (state === 'quoted') throw new Error('CSV 引号未闭合。')
  if (row.length || field || state === 'closed') rows.push([...row, field])
  return rows
}

export function readActivitiesCsv(input: string) {
  const [header, ...rows] = csvRows(input)
  const fields = header?.map(value => value.trim().toLowerCase()) ?? []
  const allowed = new Set([...requiredFields, ...optionalFields])
  if (fields.some(field => !allowed.has(field))
    || fields.length !== new Set(fields).size
    || !requiredFields.every(field => fields.includes(field))) {
    throw new Error('CSV 表头必须包含 date、distance_m、duration_s，且列名有效、无重复。')
  }
  return rows.map((row, index) => {
    if (row.length !== fields.length) throw new Error(`CSV 第 ${index + 1} 条记录列数不正确。`)
    try {
      return makeActivity(Object.fromEntries(fields.map((field, column) => [field, row[column].trim()])), 'csv')
    } catch (error) {
      throw new Error(`CSV 第 ${index + 1} 条记录：${(error as Error).message}`)
    }
  })
}
