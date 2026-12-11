import type { RunningStageId } from '../types/running-history'
import type { RaceSlug } from '../types/running-races'

export const runningHighlights: Partial<Record<RunningStageId, readonly { race: RaceSlug; label: string; result?: string }[]>> = {
  'first-halves': [
    { race: 'sdu-track', label: '校运会 · 5000 米', result: '20:11.04 · 综合第 20' },
    { race: 'gaobai-jinan-2025', label: '高百济南站 · 浩然无境二队' },
    { race: 'naxianghai-half-2025', label: '那香海 · 第一场半马', result: '1:27:05 净计时' },
    { race: 'linyi-half-2025', label: '临沂 · 第二场半马', result: '1:24:23 净计时' }
  ],
  specialization: [
    { race: 'xianlin-half-2026', label: '南京仙林半马', result: '1:18:25 净计时' },
    { race: 'sdu-track', label: '校运会 · 3000 米及 5000 米', result: '第 4／第 3' },
    { race: 'campus-run-2026', label: '校园长跑 · 竞技组', result: '43:59 · 第 3' },
    { race: 'gaobai-jinan-2026', label: '高百济南站', result: '19:50.043 · 团队递补第 5' }
  ],
  return: [
    { race: 'college-relay', label: '高百全国总决赛', result: '16.14 km · 1:01:18（设备）' }
  ]
}
