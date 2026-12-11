import type { RunningStage } from '../types/running-history'

export const runningStages: RunningStage[] = [
  {
    id: 'start', number: '01', period: '2021–2024', title: '起步阶段',
    dateRange: ['2021-01', '2024-12'],
    intro: '2021 年开始跑步。高一运动会跑了 1500 米和 3000 米，记得分别是七分多钟和十四分钟左右。那时也不懂怎么选跑鞋。',
    training: ['课余时间少，跑量不大，没有系统课表。出门跑的时候，经常一开始就想跑到最快。', '这一时期穿过 ASICS Gel-Contend 4、Nike Winflo 7 和 Mizuno Wave Ultima 14。'],
    closing: '那时还不会训练，但已经愿意花时间跑步。',
    coverageNote: '成绩来自个人回忆。设备导出只覆盖 2024 年 12 月 4 日至年底，早期跑量缺失。'
  },
  {
    id: 'first-halves', number: '02', period: '2025', title: '半马入门',
    dateRange: ['2025-01', '2025-12'],
    intro: '上半年跑了学校运动会和高校百英里济南站。九月在那香海第一次跑半马，随后参加临沂半马。',
    training: [
      '开始对照训练记录和比赛成绩，试着理解平时怎么跑、赛场上就能怎么跑。',
      '从 2025 年到 2026 年 4 月，我一直想学细胞分裂跑，想用慢跑积累跑量，也想试试只用鼻子呼吸来控制速度。'
    ],
    closing: '开始关心成绩是怎么跑出来的。'
  },
  {
    id: 'specialization', number: '03', period: '2026 春', title: '专项提升',
    dateRange: ['2026-03', '2026-06'],
    intro: '四月在南京参加仙林半马。接下来跑了校运会的 3000 米、5000 米和五月校园长跑，六月又回到济南站。',
    training: ['这一段既有半马，也有场地赛和接力。把这些成绩和训练记录放在一起，能看出不同距离下的表现。'],
    closing: '仙林是这一阶段的半马记录，校运会和接力留下了另外两种尺度。',
    coverageNote: '本阶段统计采用 3–6 月，包含六月济南站。'
  },
  {
    id: 'interruption', number: '04', period: '2026 夏', title: '训练中断',
    dateRange: ['2026-07', '2026-09'],
    intro: '挂科和补课挤占了时间，学习与生活没有平衡好，一度也不想跑了。那几个月主要做其他运动。',
    training: ['Keep 的跑步记录里，七月至九月的跑步次数逐月减少。'],
    closing: '这三个月也留在档案里。'
  },
  {
    id: 'return', number: '05', period: '2026 冬', title: '重新出发',
    dateRange: ['2026-11', '2026-12'],
    intro: '为了高校百英里全国总决赛重新恢复跑步。11 月 29 日跑完了总决赛这一棒。',
    training: ['重新积累跑步记录，在赛场上找回参赛节奏。'],
    closing: '这次最重要的是重新站上赛场。',
    coverageNote: '本阶段采用训练统计中 11–12 月的跑步记录。'
  }
]
