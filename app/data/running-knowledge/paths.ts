import type { KnowledgeLink } from '../../types/running-knowledge'

export const beginnerReading: { title: string; summary: string; reading: KnowledgeLink; inDevelopment?: boolean }[] = [
  {
    title: '跑步训练的基本结构',
    summary: '了解有氧跑和质量课各自的目的，以及为什么一周训练要有轻有重。',
    reading: { slug: 'training-cycle', label: '从一个训练周读起', anchor: 'weekly-structure' }
  },
  {
    title: '理解跑步配速',
    summary: '先分清全程平均配速与各段配速，再了解为什么轻松跑有自己的速度。',
    reading: { slug: 'e-running', label: '阅读 E 轻松跑', anchor: 'aerobic-base' }
  },
  {
    title: '认识训练强度',
    summary: '比较配速、心率和 RPE（主观用力程度），学会回看一堂课的负荷。',
    reading: { slug: 't-running', label: '先读配速、体感和心率', anchor: 'effort' },
    inDevelopment: true
  },
  {
    title: '训练恢复与伤病预防',
    summary: '理解休息日的作用，从睡眠、训练负荷和身体反馈入手观察恢复。',
    reading: { slug: 'recovery-fueling', label: '阅读恢复与负荷管理' }
  }
]

export const knowledgeCategories: { title: string; english: string; topics: string; links: KnowledgeLink[] }[] = [
  {
    title: '有氧基础与跑步经济性', english: 'AEROBIC BASE & ECONOMY',
    topics: '区分轻松跑带来的有氧积累和同一速度下的跑步成本。',
    links: [{ slug: 'e-running', label: '有氧基础', anchor: 'aerobic-base' }, { slug: 'r-running', label: '跑步经济性', anchor: 'running-economy' }]
  },
  {
    title: '乳酸阈值与节奏跑', english: 'THRESHOLD & TEMPO',
    topics: '理解阈值的生理定义，并学会用持续时间和体感执行 T 课。',
    links: [{ slug: 't-running', label: 'T 阈值训练' }]
  },
  {
    title: '间歇训练与最大摄氧量', english: 'INTERVALS & VO₂MAX',
    topics: '理解间歇段与恢复如何影响摄氧刺激。',
    links: [{ slug: 'i-running', label: 'I 间歇训练' }, { slug: 'vdot', label: 'VDOT 与实测 VO₂max' }]
  },
  {
    title: '长距离训练', english: 'LONG DISTANCE',
    topics: '把持续跑的长度、强度和恢复放进同一周训练来判断。',
    links: [{ slug: 'long-run', label: 'L 长距离训练' }]
  },
  {
    title: '力量训练与跑步技术', english: 'STRENGTH & TECHNIQUE',
    topics: '阅读力量干预的研究证据，也可以从铃木清和的示范里观察跑姿和节奏。',
    links: [
      { slug: 'strength-technique', label: '力量、动作与经济性' },
      { slug: 'r-running', label: 'R 重复跑' },
      { slug: 'suzuki-running', label: '细胞分裂跑与骨骼跑法' }
    ]
  },
  {
    title: '恢复、营养与伤病预防', english: 'RECOVERY & FUELING',
    topics: '记录睡眠、补给耐受和负荷变化，理解伤病研究的适用范围。',
    links: [{ slug: 'recovery-fueling', label: '恢复、补给与训练负荷' }]
  },
  {
    title: '半程马拉松专项训练', english: 'HALF MARATHON',
    topics: '连接比赛节奏、长跑与减量，逐步验证自己的比赛准备。',
    links: [{ slug: 'half-marathon', label: '半马专项' }, { slug: 'training-cycle', label: '周期与赛前减量', anchor: 'taper' }]
  }
]

export const knowledgePaths: { english: string; title: string; description: string; steps: KnowledgeLink[] }[] = [
  {
    english: 'START RUNNING', title: '初学者',
    description: '先体会轻松强度，再理解配速估算、持续跑与恢复。',
    steps: [{ slug: 'e-running', label: 'E 轻松跑' }, { slug: 'vdot', label: '认识 VDOT' }, { slug: 'long-run', label: 'L 长距离' }, { slug: 'recovery-fueling', label: '训练与恢复' }]
  },
  {
    english: 'DANIELS SYSTEM', title: '进阶跑者',
    description: '用近期表现校准强度，逐个理解丹尼尔斯训练体系的课次目的。',
    steps: [{ slug: 'vdot', label: 'VDOT' }, { slug: 'e-running', label: 'E 轻松跑' }, { slug: 'm-running', label: 'M 马拉松配速' }, { slug: 't-running', label: 'T 阈值' }, { slug: 'i-running', label: 'I 间歇' }, { slug: 'r-running', label: 'R 重复跑' }]
  },
  {
    english: 'RACE PREPARATION', title: '专项跑者',
    description: '从训练周的强度分配出发，把周期、赛前减量和比赛节奏组织起来。',
    steps: [{ slug: 'training-cycle', label: '训练周与强度分配', anchor: 'weekly-structure' }, { slug: 'training-cycle', label: '周期与比赛日期', anchor: 'cycle-planning' }, { slug: 'long-run', label: '长跑与恢复', anchor: 'weekly-context' }, { slug: 'half-marathon', label: '半马比赛准备' }]
  }
]
