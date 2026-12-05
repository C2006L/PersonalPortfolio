import type { KnowledgeArticle, TrainingTopicSlug } from '../../types/running-knowledge'

export const topicArticles: (KnowledgeArticle & { slug: TrainingTopicSlug })[] = [
  {
    slug: 'long-run', code: 'L', title: 'L · 长距离训练', englishTitle: 'THE LONG RUN',
    category: '长距离训练', difficulty: '入门', minutes: 5, tags: ['长距离', 'LSD', '有氧', '跑量'],
    purpose: '积累较长的连续跑步时间',
    summary: '从一周的负荷来理解长跑，决定它是轻松有氧课，还是有明确目的的专项课。',
    takeaway: 'L 标记这堂课的长度和位置。若计划需要轻松跑或专项段，另写清楚对应强度。',
    quick: {
      definition: '相对该跑者平常课次持续较久的一次跑步。',
      audience: '已经形成一定跑步规律，希望延长连续跑步时间的跑者。',
      effect: '为持续有氧跑、长时间节奏控制和比赛补给演练提供机会。'
    },
    deep: [
      {
        id: 'duration-and-effort', title: '把持续时间和强度分开',
        paragraphs: [
          '丹尼尔斯用 E、M、T、I、R 区分课次的强度和目的。在公开课表示例里，L 标出长跑，E 和 M 分别标出轻松、有氧与马拉松配速的内容。两种标记回答的问题不同。',
          '基础练习可以把注意力放在持续、放松和稳定体感上。若加入专项段，这堂课同时占用长跑与质量课的恢复预算，安排下一堂课时需要把这笔负荷算进去。'
        ],
        citations: [{ id: 'daniels-sample', note: '对照节选中的 L 标记以及组合课次的强度标记。' }]
      },
      {
        id: 'weekly-context', title: '从本周安排判断长跑的代价',
        paragraphs: [
          '相同距离在丘陵、炎热天气或疲劳状态下可能有不同体感。复盘时，把用时、路线和后半程的体感一起记下来，再看下一课能否按原目的完成。',
          '如果想延长长跑，先观察近几周能稳定完成什么。一次同时改变距离、末段速度和路线，会让下一周很难判断该保留哪项调整。'
        ],
        citations: [{ id: 'daniels-principles', note: '关于渐进负荷、训练反应和个体差异，参见作者公开节选。' }]
      }
    ],
    practice: {
      steps: ['在周计划中标出长跑，并写清持续跑或专项练习的目的。', '先确定前后两天怎么恢复，再决定是否延长时间或加入专项段。', '对照下次轻松跑的体感，判断这次长跑是否打乱后续训练。'],
      mistake: '每次长跑都安排末段提速，会改变课次目的并增加本周恢复需求。',
      boundary: '课表示例供理解结构。距离与时长应结合实际训练记录和近期恢复调整。'
    },
    reading: [{ id: 'daniels', note: '查第 4 章的强度分类，并对照专项章节的课表结构。' }],
    related: ['e-running', 'training-cycle', 'half-marathon']
  },
  {
    slug: 'training-cycle', code: 'PLAN', title: '如何组织训练周与训练周期', englishTitle: 'TRAINING CYCLES',
    category: '训练计划', difficulty: '进阶', minutes: 7, tags: ['周期', '训练周', '减量', '强度分配'],
    purpose: '将课次目的、恢复窗口和比赛日期放在同一张计划里',
    summary: '从一周的轻松跑与质量课开始，理解基础积累、专项提高和赛前减量如何衔接。',
    takeaway: '先决定这个阶段需要完成的适应，再安排可以稳定重复的训练周。',
    quick: {
      definition: '按阶段调整主要训练刺激，并用每周反馈修订安排。',
      audience: '已经持续训练，想为一场比赛组织若干周训练的跑者。',
      effect: '把不同课次放进同一恢复框架，给专项训练和比赛留出准备时间。'
    },
    deep: [
      {
        id: 'weekly-structure', title: '先给本周每堂课一个主要目的',
        paragraphs: [
          '先看上一周的实际跑量和恢复，再定本周真正需要的刺激。E 可以承担大部分轻松积累，L 解决较长持续跑的问题。T、I、R 可能分别服务于持续强度、摄氧刺激和快速而放松的动作，选课要服从阶段目标。',
          '把主要质量课放进可恢复的时段，再补轻松跑和休息。M 段或带提速的长跑也要纳入负荷判断。统计强度分配时，先定清用课次、距离还是分钟作分母，跨周比较时保持同一口径。'
        ],
        citations: [{ id: 'paces', note: '用官方强度说明判断每一课的目的。' }, { id: 'daniels-sample', note: '从实际课表示例观察不同强度和长跑的组合。' }]
      },
      {
        id: 'cycle-planning', title: '从比赛日期倒推阶段目标',
        paragraphs: [
          '先为比赛与赛前减量预留时间。基础阶段优先建立连续训练能力，提高阶段围绕当前短板安排质量课，临近比赛再增加与赛道、节奏和持续时间有关的练习。',
          '阶段名称便于沟通，转换时机应由训练历史、可用时间和恢复决定。如果当前训练还无法稳定重复，可以推迟增加专项负荷，并在实际记录里留下修改理由。'
        ],
        citations: [{ id: 'daniels', note: '第 10 章的赛季组织与后续各距离章节提供不同赛程下的规划背景。' }]
      },
      {
        id: 'taper', title: '减量需要分别处理训练量与强度',
        paragraphs: [
          '减量时先明确希望减少哪种疲劳。缩减训练总量、保留少量熟悉的刺激及控制课间恢复，是可以分别调整的决定。',
          'Shepley 等在高水平运动员中比较了不同短时减量方案，观察到表现反应随方案而异。研究对象和试验条件有限，应用时应保留比赛日期、训练背景和个人反应的信息。'
        ],
        citations: [{ id: 'taper-trial', note: '比较不同减量安排的原始实验。' }]
      }
    ],
    practice: {
      steps: ['写下比赛日期、本阶段最重要的适应和能稳定完成的训练量。', '排进关键课与恢复窗口，保留原计划和实际执行两套记录。', '根据实际完成情况和主观疲劳决定下一周维持、减少或增加哪一类刺激。'],
      mistake: '试图每周集齐五种配速，会让课次安排脱离阶段目标。',
      boundary: '这里给出计划编排方法。本站真实课表在 Running 训练计划发布。'
    },
    reading: [{ id: 'daniels-principles', note: '用作者提出的应激与适应原则判断何时调整计划。' }],
    related: ['vdot', 'long-run', 'half-marathon', 'recovery-fueling']
  },
  {
    slug: 'strength-technique', code: 'FORM', title: '力量训练、跑步动作与经济性', englishTitle: 'STRENGTH & TECHNIQUE',
    category: '力量训练与跑步技术', difficulty: '进阶', minutes: 5, tags: ['力量', '步态', '跑步经济性', '技术'],
    purpose: '理解力量训练与快速动作练习各自能提供的刺激',
    summary: '从跑步经济性的测量出发，区分对力量练习的研究证据与对个人跑姿的判断。',
    takeaway: '先确定要改善的能力，再看该训练是否干扰关键跑课。',
    quick: {
      definition: '跑步经济性可用稳定配速下的氧耗衡量。力量和跑步技术是不同的训练切入点。',
      audience: '想在规律跑步之外安排力量练习或短段动作练习的跑者。',
      effect: '帮助区分训练动作、短段跑的执行质量和实验测得的指标。'
    },
    deep: [
      {
        id: 'strength-evidence', title: '力量研究测量了什么',
        paragraphs: [
          'Støren 等在一组受过训练的长距离跑者中，比较了八周最大力量训练后的变化。训练组在规定测试速度下的跑步经济性改善，最大摄氧量未同步改变。',
          '这个结果讨论的是受试者在给定速度下的耗氧和试验规定的训练方式。把它用于自己的计划时，要先分清训练经验和恢复条件，再看力量安排是否影响跑步的完成质量。'
        ],
        citations: [{ id: 'strength-trial', note: '原始研究提供受试者、干预方案和测试指标。' }]
      },
      {
        id: 'form-and-repetition', title: '在短段练习里观察动作',
        paragraphs: [
          'R 的组织方式可以提供短时间的快速跑练习，段间恢复留得足，才能用相近的动作质量完成下一段。记录路线、速度和疲劳，比单看某一时刻的步频更容易解释变化。',
          '力量课与 R 都会占用训练预算。若力量课后腿部疲劳已经影响步态，可以先调整练习量或间隔，再比较相同跑课的感受。'
        ],
        citations: [{ id: 'repetition-guide', note: '对照 V.O2 对重复跑结构与恢复的说明。' }]
      }
    ],
    practice: {
      steps: ['写明本阶段希望观察的是力量动作控制、短段跑姿还是耐久性。', '让新增练习与关键跑课有足够的恢复间隔。', '复盘时对照同类跑课的体感和动作质量。'],
      mistake: '用固定步频判断所有跑者的跑姿，会忽略速度、地形与个人差异。',
      boundary: '文中实验针对受训跑者。单项动作研究无法给出普遍的伤病预防保证。'
    },
    reading: [{ id: 'economy-study', note: '了解氧耗与跑步速度的比较方式。' }],
    related: ['r-running', 'e-running', 'recovery-fueling']
  },
  {
    slug: 'recovery-fueling', code: 'REST', title: '恢复、补给与训练负荷管理', englishTitle: 'RECOVERY & FUELING',
    category: '恢复、营养与伤病预防', difficulty: '入门', minutes: 6, tags: ['睡眠', '营养', '碳水', '伤病预防', '恢复'],
    purpose: '把睡眠、补给与训练反馈纳入复盘',
    summary: '读懂睡眠、耐力补给和周跑量研究各自回答的问题，并把它们转成可观察的训练记录。',
    takeaway: '先记录负荷改变和身体反馈，再决定下一周需要调整哪一项。',
    quick: {
      definition: '通过记录训练之外的条件，给下一次训练的强度和安排提供依据。',
      audience: '正在增加跑量或开始尝试较长课次的跑者。',
      effect: '保留能够解释训练表现的上下文，包括睡眠、补给耐受与近期负荷。'
    },
    deep: [
      {
        id: 'sleep-and-recovery', title: '用睡眠记录解释训练波动',
        paragraphs: [
          'Roberts 等比较了连续数晚延长睡眠、限制睡眠与正常睡眠后的耐力骑行表现。它提供的是短期耐力表现证据，研究条件无法为每位跑者确定固定睡眠时长。',
          '实际复盘可以把最近几晚的睡眠变化和关键课体感一起看。连续出现恢复困难时，先检查强度课、长跑和生活作息是否集中在同一时间段。'
        ],
        citations: [{ id: 'sleep-experiment', note: '运动表现指标来自耐力骑行实验。' }]
      },
      {
        id: 'fueling-practice', title: '记录长课中的补给耐受',
        paragraphs: [
          'Newell 等的原始实验在特定耐力骑行条件下比较碳水摄入、代谢反应和表现。研究能帮助理解补给如何影响长时间运动，给跑者选补给策略时还要考虑跑步中的胃肠耐受。',
          '将时间、补给品、饮水与胃肠感受一起记录。选择熟悉的长课逐项检验，复盘时保留路线、天气和运动时长，便于理解结果。'
        ],
        citations: [{ id: 'carbohydrate-trial', note: '研究对象与运动形式均需纳入解释。' }]
      },
      {
        id: 'load-and-injury', title: '用总负荷理解伤病风险',
        paragraphs: [
          'Nielsen 等追踪新手跑者，研究中不同周距离进展组的总体跑步损伤发生率差异未达统计显著；部分距离相关损伤的探索性比较仍有不确定性。',
          '训练记录可以同时保留距离、持续时间、质量课和疼痛变化，避免把负荷判断压缩成单个周增量阈值。'
        ],
        citations: [{ id: 'distance-injury-cohort', note: '查队列的总体结果以及按损伤类型的探索性分析。' }]
      }
    ],
    practice: {
      steps: ['在关键课之后记录睡眠、疲劳和近期课程变化。', '长课饮食调整一次只更换一项，保留耐受记录。', '把恢复观察写入周复盘，注明下一周准备保留或调整的内容。'],
      mistake: '把周跑量增长率当作伤病保证，会忽略其他负荷、恢复状况及症状。',
      boundary: '持续疼痛或影响正常活动的症状应交由合格专业人员评估。'
    },
    reading: [{ id: 'daniels-principles', note: '把恢复观察与训练刺激、个体反应一起理解。' }],
    related: ['long-run', 'training-cycle', 'e-running']
  },
  {
    slug: 'half-marathon', code: 'HM', title: '半程马拉松专项训练', englishTitle: 'HALF MARATHON TRAINING',
    category: '半程马拉松专项训练', difficulty: '进阶', minutes: 6, tags: ['半马', '阈值', '比赛节奏', '减量'],
    purpose: '将比赛节奏、持续能力和赛前准备组织成专项训练',
    summary: '从当前可持续的速度出发，理解轻松跑、长距离、阈值和比赛节奏练习如何衔接。',
    takeaway: '以近期表现和实际课次校准半马节奏，并为验证节奏的训练预留恢复。',
    quick: {
      definition: '围绕半程比赛的预计持续时间、目标节奏与场景安排的训练阶段。',
      audience: '已有连续训练记录，准备参加半程马拉松的跑者。',
      effect: '把有氧基础、持续强度和赛场执行组合成可以验证的准备过程。'
    },
    deep: [
      {
        id: 'race-pace', title: '区分比赛配速、M 与 T',
        paragraphs: [
          'M 指马拉松配速。半马比赛能维持的强度还取决于预计完赛时间和耐力准备，不能用 M 的名称直接推定。T 课提供持续强度训练，具体执行也要受该课次持续时间与恢复约束。',
          '先用近期可靠比赛建立参考，再结合持续跑、路线和气候校准。丹尼尔斯关于半马配速的公开问答把训练段的安排放在比赛时长背景里，便于解释同一课对不同跑者为何有不同要求。'
        ],
        citations: [{ id: 'half-marathon', note: '参见 Daniels 对半马持续时间和训练节奏的问答。' }, { id: 'equivalent-performances', note: '对照等效表现的用途及前提。' }]
      },
      {
        id: 'half-marathon-build', title: '从可重复的专项练习走到比赛',
        paragraphs: [
          '用轻松跑维持整体训练，长跑检验持续时间，T 课练习受控的持续强度；具备恢复余量时，再用有明确上限的比赛节奏段熟悉目标体感。用一次课的完成质量判断下一次调整方向。',
          '比赛前把路线、补给和节奏验证安排在有恢复余量的周内。减量阶段可减少总量并保留少量熟悉的节奏，给比赛留出恢复时间。'
        ],
        citations: [{ id: 'daniels', note: '第 15 章涵盖 15 至 30 公里公路赛，包含半程马拉松的训练背景。' }, { id: 'taper-trial', note: '减量方案改变可用恢复与刺激，实验结果需结合对象解读。' }]
      }
    ],
    practice: {
      steps: ['用近期比赛和持续训练记录建立半马节奏的初始假设。', '设计一次可控的验证课，记下环境、节奏、体感及恢复。', '赛前复盘：哪些节奏与补给已有实际依据，哪些需要保守安排。'],
      mistake: '仅按目标成绩倒推每次训练的配速，会让目标能力替代当前能力。',
      boundary: '范例用于理解专项准备。等效成绩和单次课表现无法承诺比赛结果。'
    },
    reading: [{ id: 'daniels-principles', note: '用当前训练表现和个人恢复反应确定进阶速度。' }],
    related: ['vdot', 't-running', 'm-running', 'long-run', 'training-cycle']
  }
]
