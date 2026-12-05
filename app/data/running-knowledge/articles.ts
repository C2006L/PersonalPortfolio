import type { KnowledgeArticle, KnowledgeSlug } from '../../types/running-knowledge'
import type { WorkoutType } from '../../types/running-training'
import { topicArticles } from './topics'

export const knowledgeRoot = '/running/knowledge'
export const danielsRoot = knowledgeRoot + '/daniels'
export const topicsRoot = knowledgeRoot + '/topics'
export function articlePath(slug: KnowledgeSlug) {
  return (topicArticles.some(article => article.slug === slug) ? topicsRoot : danielsRoot) + '/' + slug
}

export const workoutKnowledge = {
  E: 'e-running', M: 'm-running', T: 't-running', I: 'i-running', R: 'r-running', L: 'long-run'
} as const satisfies Partial<Record<WorkoutType, KnowledgeSlug>>

export function workoutKnowledgePath(type: WorkoutType) {
  return type === 'REST' ? undefined : articlePath(workoutKnowledge[type])
}

export const articleCategory = (article: KnowledgeArticle) => article.category ?? '丹尼尔斯训练体系'

export const danielsArticles: KnowledgeArticle[] = [
  {
    slug: 'vdot', code: 'VDOT', title: '从比赛成绩理解 VDOT', englishTitle: 'VDOT',
    difficulty: '入门', minutes: 4, tags: ['比赛成绩', '训练强度', 'VO₂max', '跑步经济性'],
    purpose: '用近期比赛表现校准训练强度',
    summary: '如何选择输入成绩，理解等效表现，并把一个能力估计转化为 E、M、T、I、R 的强度参考。',
    takeaway: '先用可信的近期表现建立参考，再按训练目的和当天条件使用配速。',
    quick: {
      definition: 'VDOT 是用比赛距离和用时估算的跑步表现指标，可以据此查到不同训练类型的参考配速。',
      audience: '有近期代表性成绩、希望组织结构化训练的跑者。缺少比赛成绩时，估算值只适合作为初始参考。',
      effect: '让轻松跑、阈值跑和间歇跑各自回到对应的训练目的。'
    },
    deep: [
      { id: 'performance', title: '从距离与用时到等效表现', paragraphs: [
        '距离除以用时给出平均速度，但不同距离允许持续的强度不同。VDOT 将距离和成绩一起解释，给出训练强度及其他距离的等效表现。',
        '等效预测假定具备相应的专项准备。短距离成绩推算出的马拉松表现，还要接受耐力准备、节奏和赛道条件的检验。'
      ], citations: [{ id: 'equivalent-performances', note: '官方说明区分等效表现与比赛预测，并讨论距离、天气与专项准备。' }] },
      { id: 'vo2max', title: 'VDOT、VO₂max 与经济性', paragraphs: [
        '实验室 VO₂max 描述最大摄氧能力，通常需要在递增运动测试中测量呼吸气体。VDOT 来自赛场表现，两者的输入与含义不同。',
        '跑步经济性关注给定速度下的耗氧成本。即使两名跑者的最大摄氧能力相近，他们的耗氧成本与可持续速度也可能不同。'
      ], citations: [{ id: 'vdot-definition', note: '官方定义区分了比赛表现估算与实验室测试。' }, { id: 'economy-study', note: '原研究比较了跑者的最大摄氧量及不同速度下的耗氧，测试速度会影响经济性比较。' }] }
    ],
    practice: {
      steps: ['选一场近期、距离可信、努力程度能代表当前水平的比赛，记下比赛条件。', '按训练目标选 E、M、T、I 或 R 的强度参考，再结合地形、天气和身体反馈调整。', '在复盘中保留输入成绩和调整理由。能力变化后用新的代表性表现重新校准。'],
      mistake: '直接用目标 PB 决定日常强度，或把等效预测当作参赛结果。',
      boundary: '炎热、起伏赛道和未充分发挥的成绩会影响估计。保留成绩情境，避免用单次换算过度解释能力差异。'
    },
    reading: [{ id: 'daniels', note: '第 5 章是 VDOT 体系入口，第 3 章提供训练与生理指标的背景。此处仅定位目录。' }],
    related: ['e-running', 'i-running', 'r-running']
  },
  {
    slug: 'e-running', code: 'E', title: 'E 跑 · 轻松跑', englishTitle: 'Easy Running',
    difficulty: '入门', minutes: 4, tags: ['有氧基础', '恢复', '长距离', '谈话测试'],
    purpose: '积累可重复的有氧训练',
    summary: '用可交谈的强度积累训练量，在天气、坡度与恢复状态变化时调整配速。',
    takeaway: '给下一次训练留余量，比把每次轻松跑都跑到区间最快端更重要。',
    quick: {
      definition: 'E 是低压力、通常可以连续交谈的跑步强度。',
      audience: '建立规律训练的跑者，以及把轻松日安排在专项课之间的跑者。',
      effect: '承担大部分有氧训练时间，也可用于热身、放松或低负荷的恢复安排。'
    },
    deep: [
      { id: 'aerobic-base', title: '有氧基础与可重复的负荷', paragraphs: [
        '同样的速度在平路、上坡和炎热环境下需要不同的相对努力。E 跑要求的是舒适、可控的刺激，因此天气与路况可以改变合适的速度。',
        '跑得更久会增加累计负荷，即使主观强度保持轻松。长距离 L 描述课次安排，课内仍可以采用 E 强度。'
      ], citations: [{ id: 'paces', note: 'Easy Pace 条目说明有氧基础和可交谈的强度。' }, { id: 'heart-rate', note: '作者以坡度、热环境和逆风说明相对努力如何变化。' }] },
      { id: 'recovery', title: '轻松跑如何放进恢复日', paragraphs: [
        '轻松跑和休息是两个可选安排。回顾前一课留下的疲劳，再决定是否继续跑、缩短或休息。',
        '对比周训练时，区分跑步时间、距离和主观压力。连续多个轻松日都感觉吃力，比单次偏慢更值得在训练笔记里记录。'
      ], citations: [{ id: 'daniels-principles', note: '作者强调跑者间的反应差异，及训练安排要随情境调整。' }] }
    ],
    practice: {
      steps: ['用舒适节奏起跑，让呼吸逐渐稳定。', '主段保持可交谈的努力程度。上坡或天气变化时先调整速度。', '以轻松结束，记下体感和第二天恢复情况。'],
      mistake: '为追配速让最后一段变成新的强度课。',
      boundary: '谈话能力是实用线索，不能据此精确判断乳酸阈值。'
    },
    reading: [{ id: 'physiology', note: '有氧训练适应和心肺反应为后续核对入口，本文未从教材推导具体 E 配速。' }],
    related: ['vdot', 'm-running', 't-running']
  },
  {
    slug: 'm-running', code: 'M', title: 'M 跑 · 马拉松配速跑', englishTitle: 'Marathon-Pace Running',
    difficulty: '入门', minutes: 4, tags: ['马拉松', '半程马拉松', '专项训练', '长距离', '减量'],
    purpose: '练习马拉松专项节奏',
    summary: '明确 M 的赛事含义，理解如何在训练中练习马拉松节奏，以及半马准备时如何使用这类参考。',
    takeaway: 'M 锚定马拉松。半马目标配速和训练课目的需要分别判断。',
    quick: {
      definition: '丹尼尔斯体系中的 M 是按马拉松比赛能力设置的专项配速。',
      audience: '已有稳定训练基础，需要练习马拉松节奏的跑者。',
      effect: '提供练习距离感、节奏分配与赛事情境的机会。'
    },
    deep: [
      { id: 'specificity', title: '专项价值：复现要求与情境', paragraphs: [
        'M 段的价值来自与比赛要求的相似性。其节奏通常可以放进已有的耐力训练结构，观察配速控制与相应体感。',
        '累计时间、地形和此前疲劳会改变同样速度的训练压力。先决定这次长跑要积累时间还是练比赛节奏，再决定是否安排 M 段。'
      ], citations: [{ id: 'paces', note: 'Marathon Pace 条目说明练习马拉松比赛节奏的用途。' }] },
      { id: 'half-marathon', title: '半马、长距离和赛前减量', paragraphs: [
        '半马与全马的比赛持续时间不同，M 配速不能直接作为半马比赛配速。半马备赛可以先用 E 保持有氧积累，再用 T 练习较高强度下的持续输出。',
        '长跑可以继续承担耐力课的任务。将比赛节奏练习和赛前减量单独规划，避免临赛前临时把常规长跑升级为大负荷试跑。'
      ], citations: [{ id: 'half-marathon', note: 'Daniels 的原答复讨论半马比赛配速练习的适用情境。' }, { id: 'advanced', note: '第 1、6 章分别定位全马专项与减量主题，半马课表仍需另行核对。' }] }
    ],
    practice: {
      steps: ['用 E 强度热身。', '在主段放入预先安排的 M 配速片段，观察体感是否与课次目标一致。', '回到 E 强度结束。记录赛道条件、节奏稳定性和恢复情况。'],
      mistake: '把所有长跑都做成 M 跑，或把目标半马配速直接填成 M。',
      boundary: '安排取决于已有跑量、长跑经验和近期恢复，参考章不是可以直接套用的周课表。'
    },
    reading: [{ id: 'daniels', note: '第 15 章与第 16 章分列 15K–30K 和马拉松，第 4 章是 M 强度的入口。' }],
    related: ['e-running', 't-running', 'vdot']
  },
  {
    slug: 't-running', code: 'T', title: 'T 跑 · 阈值训练', englishTitle: 'Threshold Running',
    difficulty: '进阶', minutes: 5, tags: ['乳酸阈值', '最大乳酸稳态', '临界速度', '半程马拉松'],
    purpose: '练习较高有氧强度下的持续输出',
    summary: '了解稳定的阈值跑和巡航间歇，厘清训练配速、乳酸指标与临界速度的联系。',
    takeaway: 'T 跑应当吃力而稳，心率和手表配速需要与体感、场地一起解释。',
    quick: {
      definition: 'T 是可控且能稳定维持一段时间的较高强度，可以用连续节奏跑或短恢复分段组织。',
      audience: '能够规律完成轻松跑，并可稳定控制速度和恢复的跑者。',
      effect: '练习在高于轻松跑的强度下持续输出，减少配速失控带来的额外疲劳。'
    },
    deep: [
      { id: 'lactate-threshold', title: '阈值有多种操作定义', paragraphs: [
        '乳酸仍会被机体利用。用递增测试寻找血乳酸变化，与用恒定负荷测试观察能否稳定，是两种测量问题。',
        '最大乳酸稳态（MLSS）取决于规定的测试流程和判据。临界速度（CS）从速度与可持续时间或距离的关系估计，与 MLSS 不能无条件互换。T 课采用教练定义的训练强度。'
      ], citations: [{ id: 'lactate-oxidation', note: '人体示踪研究记录了运动时乳酸作为氧化底物的利用。' }, { id: 'critical-speed', note: '原研究在训练良好的跑者中比较 MLSS 与临界速度，结果受受试者和测量方案限制。' }] },
      { id: 'effort', title: '配速、体感和心率如何配合', paragraphs: [
        '从近期能力估计可控的节奏，结合坡度、热环境和当天疲劳判断相对强度。段尾仍能稳定跑完，比追一段最快配速更能保留课次原意。',
        '心率用于回看负荷和解释偏差。单个固定心率值无法概括所有跑者与环境。'
      ], citations: [{ id: 'heart-rate', note: 'Daniels 的公开回答以坡度、天气和逆风说明心率相对强度的变化。' }, { id: 'threshold-example', note: '作者在公开问答中给出含短恢复的阈值分段实例。' }] }
    ],
    practice: {
      steps: ['先轻松热身。', '主训练用一段稳定 T，或拆为几段且保持短而轻松的恢复。', '用 E 放松，复盘后段体感、配速与完成质量。'],
      mistake: '把每段末尾都提到接近全力，或者只为达到某个心率数字而加速。',
      boundary: '无需从一次 T 训练反推精确的实验室阈值。对照数据要使用一致的测量条件。'
    },
    reading: [{ id: 'physiology', note: '从运动强度、能量代谢及乳酸相关主题继续了解。仅定位教材主题。' }],
    related: ['e-running', 'i-running', 'm-running']
  },
  {
    slug: 'i-running', code: 'I', title: 'I 跑 · 间歇训练', englishTitle: 'Interval Running',
    difficulty: '进阶', minutes: 5, tags: ['VO₂max', '最大摄氧量', '间歇', '强度', '恢复'],
    purpose: '刺激最大摄氧量相关的有氧功率',
    summary: '从摄氧反应与组间恢复理解为什么同一个配速也可以产生不同的训练刺激。',
    takeaway: 'I 跑追求可重复的高有氧刺激，第一组跑得最快通常帮不上忙。',
    quick: {
      definition: 'I 是间歇组织的高强度跑，目标在于获得接近最大摄氧能力的刺激。',
      audience: '已有稳定训练基础，能在安排强度后保证恢复的跑者。',
      effect: '通过工作段与恢复段，把高有氧负荷拆成若干可以维持质量的重复。'
    },
    deep: [
      { id: 'oxygen-uptake', title: '速度改变后，摄氧量需要时间跟上', paragraphs: [
        '加速后的即时配速不是即时摄氧量。工作段长度、恢复强度和前面几段的负荷会改变留在高摄氧水平的时间。',
        'Billat 等在小样本跑者中比较了特定的交替跑和持续高强度跑。结果支持间歇结构会改变单次课在 VO₂max 附近的停留时间，无法据此确定每位跑者的最佳处方。'
      ], citations: [{ id: 'interval-study', note: '八位长跑者的急性对照，比较特定工作与恢复结构。' }] },
      { id: 'session-control', title: '间歇恢复如何服务主训练', paragraphs: [
        '丹尼尔斯把 I 用于有氧功率刺激。恢复需要让下一段保持质量，但把恢复拉得越来越长，也会改变工作段之间的生理衔接。',
        '地形、气温和疲劳改变实际强度。先看各段是否可控、最后几段质量是否下降，再解释手表配速。'
      ], citations: [{ id: 'interval-guide', note: '官方说明讨论速度过快如何改变目标刺激，以及工作段与恢复安排。' }] }
    ],
    practice: {
      steps: ['以轻松跑热身，选能稳定控制速度的场地。', '安排能重复完成的高强度工作段，段间保留轻松恢复。', '最后回到轻松跑。记录分段质量、恢复和后段体感。'],
      mistake: '把每一段都跑成测试，或只看固定配速而忽略最后几段的完成质量。',
      boundary: '实验中的特定间歇结构用于解释机制，不直接移植为个人训练计划。'
    },
    reading: [{ id: 'daniels', note: '第 4 章是 I 课强度与课次结构的章节入口。' }],
    related: ['vdot', 't-running', 'r-running']
  },
  {
    slug: 'r-running', code: 'R', title: 'R 跑 · 重复跑', englishTitle: 'Repetition Running',
    difficulty: '进阶', minutes: 4, tags: ['速度', '神经肌肉协调', '跑步经济性', '动作质量', '恢复'],
    purpose: '练习速度与轻快的动作质量',
    summary: '理解短而快的重复段、充分恢复和跑步经济性之间的关系，避免把 R 跑成冲刺比赛。',
    takeaway: '给下一次重复留出足够恢复，使速度提高时仍能保持放松。',
    quick: {
      definition: 'R 指较短的快速重复段，组间安排充分恢复。',
      audience: '已经能稳定训练，并希望练习高速下动作控制的跑者。',
      effect: '提供练习速度、神经肌肉协调与跑步经济性的机会。'
    },
    deep: [
      { id: 'running-economy', title: '跑步经济性关注同速耗氧成本', paragraphs: [
        '经济性常用稳态速度下的耗氧衡量。测试速度及方法会影响比较，所以看到更快的短段成绩，仍不能推断同速耗氧下降了多少。',
        'Daniels 把改善速度和经济性列为 R 的训练目的。这是课次设计意图，个人变化仍需独立观察与验证。'
      ], citations: [{ id: 'economy-study', note: '原研究比较不同专项运动员在多种速度下的耗氧成本。' }, { id: 'repetition-guide', note: '官方说明解释短段速度、经济性与足够恢复的关系。' }] },
      { id: 'recovery', title: '充分恢复怎样保住动作质量', paragraphs: [
        '如果下一段起跑时仍明显僵硬或动作失控，先增加恢复或缩短课次。R 中的休息服务于每段表现。',
        '缩短休息来追求累积疲劳，会把重复课推向另一种刺激。与 I 相比，R 更重视短段速度下的动作控制。'
      ], citations: [{ id: 'repetition-guide', note: 'R 专项说明强调轻松动作与组间恢复。' }, { id: 'interval-guide', note: '对照 I 课的有氧功率目标。' }] }
    ],
    practice: {
      steps: ['逐渐热身，等动作自然后再开始主训练。', '做短而快、仍可控制的重复，每次之间充分恢复。', '用轻松跑结束，复盘每次的动作与节奏。'],
      mistake: '把 R 跑成短距离全力冲刺，用更短的恢复弥补不够快的感觉。',
      boundary: '快段长度和数量需要适应已有训练基础。动作质量下降时，优先保住课次目的。'
    },
    reading: [{ id: 'lore', note: '以跑步生理和训练部分为延伸入口，书中具体观点仍需逐项核对。' }],
    related: ['i-running', 'e-running', 'vdot']
  }
]

export const knowledgeArticles = [...danielsArticles, ...topicArticles]
