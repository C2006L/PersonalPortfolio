import type { RaceImage } from '../types/running-races'

interface NoteSection {
  id: string
  title: string
  paragraphs: string[]
  items?: { label?: string; text: string }[]
  links?: { label: string; to: string }[]
  sources?: { label: string; url: string }[]
  shoes?: {
    entries: { name: string; mileage: string }[]
    photo: RaceImage
  }
}

interface RunningNote {
  slug: string
  title: string
  summary: string
  intro: string[]
  sections: NoteSection[]
  closing?: string
}

const runwiseLink = { label: 'RunWise 项目', to: '/projects/runwise' }

export const runningNotePath = (slug: string) => `/running/notes/${slug}`

export const runningNotes: RunningNote[] = [
  {
    slug: 'training-that-fits',
    title: '没有完美的训练计划，只有适合自己的训练方式',
    summary: '从轻松跑、力量练习到繁忙时的安排，记下我现在是怎么选训练课的。',
    intro: [
      '刚开始跑步的时候，我常常一出门就想跑快一点。距离多了、配速快了，才觉得这趟跑得值。跑过几场比赛之后，我开始关心的是，这堂课为什么这样跑，它会不会影响我接下来几天的训练。',
      '比赛还是会跑，成绩也还是会在意。不过学习和生活都有自己的节奏，我更希望平常有空就能跑一跑，忙起来也能留一点时间运动。'
    ],
    sections: [
      {
        id: 'aerobic-base', title: '有氧训练是基础',
        paragraphs: [
          '我最想积累起来的是有氧能力。轻松跑看起来没什么特别，却能让我用相对轻松的强度多跑一段时间。手表显示配速变快时，有时很容易顺势提速。我会一起看心率、体感和能不能从容说完一句话。',
          '从 2025 年到 2026 年 4 月，我一直想学铃木清和的细胞分裂跑。那时想慢慢把跑量积起来，也想试试鼻呼吸。现在轻松跑时我还会用它提醒自己放松。需要多换气时就自然张嘴，鼻呼吸只是我判断体感时的一条线索。'
        ],
        links: [{ label: '细胞分裂跑与骨骼跑法', to: '/running/knowledge/topics/suzuki-running#nasal-breathing' }]
      },
      {
        id: 'workout-purpose', title: '先想清楚这堂课的目的',
        paragraphs: ['我把常用的课放进一个菜单。选之前，先看上一次跑了什么、今天腿怎么样，以及之后有没有时间恢复。'],
        items: [
          { label: '轻松跑', text: '用舒服的强度跑一跑，维持运动习惯，也给前后的训练留出恢复空间。' },
          { label: '有氧跑', text: '积累稳定的有氧运动时间。这项和轻松跑有重叠，我会按当天的目的来记。' },
          { label: '节奏跑', text: '练习在较高但可控的强度下维持节奏。' },
          { label: '间歇跑', text: '把较快的跑段和恢复段交替安排，按主课目的决定速度与恢复。' },
          { label: '长距离', text: '比平常多跑一段时间，练习长时间维持动作和节奏。' }
        ]
      },
      {
        id: 'strength', title: '给力量练习留一点时间',
        paragraphs: [
          '这还是我做得不够的一块。以前的训练主要就是跑步，现在我也想给腿部、臀髋、小腿足踝和核心的力量留一点时间。深蹲、弓步、提踵这些动作，可以先从自己做得稳的难度开始。',
          '有小型干预研究分别在受训跑者中观察到，最大力量训练或增强式训练可以改善特定测试速度下的跑步经济性。对我来说，这些结果提供了一个练力量的理由。具体怎么练，还要看动作能不能做稳、第二天的跑步受不受影响。'
        ],
        sources: [
          { label: 'Støren 等的最大力量训练研究', url: 'https://pubmed.ncbi.nlm.nih.gov/18460997/' },
          { label: 'Saunders 等的增强式训练研究', url: 'https://pubmed.ncbi.nlm.nih.gov/17149987/' }
        ]
      },
      {
        id: 'flexible-plan', title: '把课表留成可以调整的菜单',
        paragraphs: [
          '我不太喜欢规定星期几一定要跑哪堂课。时间充裕时，轻松跑、有氧跑、节奏跑、间歇和长距离都可以选，怎么组合要看恢复。忙的时候，两次有氧跑加一次长距离是我会参考的结构。实在没时间或者状态不好，也可以少跑一点。',
          '做 RunWise 时，我把训练日志和下一周的安排放在一起。回头看记录，能知道这周实际跑了什么，然后再想下次怎么安排。Running 页的训练计划也是这样做的，参考菜单和实际完成的训练各自有自己的位置。'
        ],
        links: [runwiseLink, { label: 'Running 训练参考菜单与本周记录', to: '/running#current-training' }]
      },
      {
        id: 'keep-running', title: '我想跑得久一点',
        paragraphs: ['以前一次训练跑得不顺，我会失落。现在还是会，但过两天能再出门跑一趟，就觉得挺好。比赛有比赛的乐趣，平日换上跑鞋、出去跑一圈也值得。有比赛就认真准备，没比赛的日子也可以接着跑。']
      }
    ],
    closing: 'Run your own race. Keep your own record.'
  },
  {
    slug: 'choosing-running-shoes',
    title: '跑鞋不是越贵越好：让装备服务于训练',
    summary: '从日常训练到比赛选鞋，也整理了我自己几双鞋的装备里程。',
    intro: [
      '高中刚开始跑步时，我穿过 ASICS Gel-Contend 4、Nike Winflo 7 和 Mizuno Wave Ultima 14，那时还不太懂怎么选。后来接触的鞋多了，缓震材料、碳板和各种测评都容易看得心动。现在看到一双鞋，我会先问自己，平常哪堂课真能穿上它。'
    ],
    sections: [
      {
        id: 'shoe-types', title: '先按用途认识跑鞋',
        paragraphs: ['鞋的类别只是选鞋时的起点。我会看它穿到训练里是什么感受，再决定用在哪儿。'],
        items: [
          { label: '日常缓震训练鞋', text: '主要应对轻松跑、有氧跑和常规长距离。我更关心合脚、稳定，以及跑久了脚还舒不舒服。' },
          { label: '轻量训练鞋', text: '可以用来跑节奏或间歇。鞋轻一点之外，我也会留意提速和转弯时脚下稳不稳。' },
          { label: '碳板竞速鞋', text: '主要用于比赛和部分专项课。实验比较的是整双鞋在特定配速下的能耗，挑鞋时仍要看自己是否适应这双鞋。' },
          { label: '薄底及极简跑鞋', text: '薄底鞋的脚感通常更直接，极简鞋还可能有更少的结构支撑。两类鞋都需要给身体留出适应时间。' }
        ],
        sources: [{ label: 'Hoogkamer 等的马拉松竞速鞋能耗实验', url: 'https://pubmed.ncbi.nlm.nih.gov/29143929/' }]
      },
      {
        id: 'training-uses', title: '不同训练怎么选',
        paragraphs: [
          '日常轻松跑和有氧跑，我更愿意穿普通训练鞋。节奏跑和间歇可以看习惯，用轻量训练鞋或已经适应的竞速鞋。比赛再把距离、路面和穿这双鞋跑过几次考虑进去。',
          '我把薄底鞋当作多一种脚感的选择，先放在短一点、熟悉的跑步里。跑台实验观察到极简鞋可能增加前掌压力，另一项实验也发现鞋和着地方式会改变跟腱的负荷。换鞋时给足踝和小腿一点适应时间，我会比看鞋底厚不厚更在意这一点。'
        ],
        sources: [
          { label: '极简跑鞋与前掌压力的对照实验', url: 'https://pubmed.ncbi.nlm.nih.gov/25024135/' },
          { label: '鞋与着地方式对跟腱负荷的实验', url: 'https://pubmed.ncbi.nlm.nih.gov/28460179/' }
        ]
      },
      {
        id: 'fit', title: '试穿时我会看什么',
        paragraphs: ['我会先确定用途，再看前掌宽度、脚背和鞋楦合不合。体重是判断脚感时可以考虑的因素，缓震和稳定还得穿起来试。有足底、跟腱或膝盖不适的经历时，我会把这些部位的反馈也考虑进去。', '只凭静态足型选支撑鞋，能提供的信息有限。一项新兵试验里，按足底形态分配跑鞋对受伤率的影响很小。实际试穿时，我更想知道脚趾能不能舒展、后跟稳不稳，走动和短跑时有没有压迫或打滑。'],
        sources: [{ label: 'Knapik 等按足底形态分配跑鞋的随机试验', url: 'https://pubmed.ncbi.nlm.nih.gov/20576837/' }]
      },
      {
        id: 'my-shoes', title: '我的装备记录和选鞋原则',
        paragraphs: [
          '翻这张装备截图，乔丹强风 2.0 的累计里程已经是 1,418.35 公里。把几双鞋放在一起看，我最关心的是它们在自己的训练里穿过多少，以及现在穿起来是什么感觉。下面这些是截图当时的记录。',
          '下次买鞋前，我会先想想现在缺的是哪一类训练用鞋。有合脚、用得顺的鞋，就接着穿。能服务平常训练的鞋，对我来说就已经很好了。'
        ],
        shoes: {
          entries: [
            { name: '361° 栗蜂 SL', mileage: '301.22' },
            { name: '安踏 C202 6.0 Pro', mileage: '271.64' },
            { name: '多威 征途 3', mileage: '458.31' },
            { name: '乔丹 强风 2.0', mileage: '1,418.35' },
            { name: '乔丹 飞影 PB 4.0', mileage: '782.72' },
            { name: '361° 飞燃 ET', mileage: '675.48' }
          ],
          photo: {
            src: '/images/running/notes/shoe-mileage.jpg', alt: '我的装备页面截图，列出跑鞋和累计跑步里程',
            caption: '个人装备记录截图。', width: 1080, height: 2397
          }
        },
        links: [{ label: '训练历程', to: '/running#training-history' }]
      }
    ]
  },
  {
    slug: 'injury-and-recovery',
    title: '跑者的必修课：伤病管理与身体恢复',
    summary: '从一次膝外侧疼痛想起，记录我怎么留意身体反应、调整负荷和慢慢恢复跑步。',
    intro: [
      '写仙林半马那篇赛记时，我又想起过髂胫束不舒服、上下楼梯都疼的那段时间。跑步习惯好不容易建立起来，忽然得停一停，心里确实不好受。我自己的力量训练做得还不够系统，跑得久了也越来越在意身体能不能从一次训练恢复过来。'
    ],
    sections: [
      {
        id: 'what-changed', title: '先回想最近改变了什么',
        paragraphs: [
          '跑步的负荷是一趟一趟叠起来的。出现不舒服时，我会回想最近有没有跑得更勤、更远，或者把间歇、长距离和坡道一下子加了进去。睡眠、吃饭、力量基础和以前受过的伤，也都值得一起看。',
          '这些情况能帮助我把经过说清楚。至于具体哪里出了问题、为什么疼，还要结合症状和专业评估。'
        ],
        links: [{ label: '南京仙林半马赛记', to: '/running/races/xianlin-half-2026' }]
      },
      {
        id: 'pain-signals', title: '什么情况值得停下来',
        paragraphs: [
          '普通的肌肉疲劳常会随着休息慢慢缓解。我会更留意局部疼痛，尤其是跑着越来越疼、为了避痛改变跑姿，或者停下来后仍然疼。明显肿胀、活动受限、跛行，或夜间和静息时也在疼，都值得暂停跑步，尽早请运动医学或康复专业人员评估。'
        ],
        sources: [
          { label: 'NHS 关于常见跑步伤病的说明', url: 'https://www.nhs.uk/live-well/exercise/knee-pain-and-other-running-injuries/' },
          { label: '美国骨科医师学会关于骨应力损伤的说明', url: 'https://www.orthoinfo.org/diseases--conditions/sports-injuries/stress-fractures/' }
        ]
      },
      {
        id: 'training-load', title: '回看整周负荷',
        paragraphs: [
          '即使两周跑量一样，长跑占比变大，或者多了一次间歇，恢复的感觉也会变。看训练记录时，我会把频率、强度、坡度、场地和近期睡眠一并考虑。忙到没睡好，或者刚结束一段停跑，我会先把训练要求降下来。',
          '每周加 10% 常被当作经验规则。一项针对初跑者的随机试验中，使用这条规则的渐进方案与标准方案相比，伤病发生率没有显著差异。对我来说，更实际的是一次少改几项，给质量课留出恢复时间，再根据跑完和第二天的反应决定怎么加。',
          'RunWise 能把训练日志集中起来。我更希望自己除了记距离配速，也记一下哪里开始不舒服、当天有没有调整。过几天回头看，这些细节比单看一条跑量曲线更容易解释当时发生了什么。'
        ],
        links: [runwiseLink, { label: 'Running 训练记录', to: '/running#training-records' }],
        sources: [{ label: 'Buist 等对每周 10% 渐进方案的随机试验', url: 'https://doi.org/10.1177/0363546507307505' }]
      },
      {
        id: 'strength-and-rest', title: '力量和恢复也要留时间',
        paragraphs: [
          '力量练习是我想逐渐补上的。臀髋、大腿前后侧、小腿足踝和核心都可以关注。平常可以从能做稳的深蹲、弓步、提踵和髋部动作开始。有伤时，具体做什么、做多少，以评估后适合自己的安排为准。',
          '睡够、正常吃饭和留休息时间，也会影响下一堂课的状态。行程排得满的时候，我宁愿先少安排一堂质量课，看看自己缓过来没有。'
        ],
        links: [{ label: '恢复、补给与训练负荷', to: '/running/knowledge/topics/recovery-fueling' }]
      },
      {
        id: 'return-to-running', title: '恢复跑步，先试能适应的那一步',
        paragraphs: [
          '疼痛刚缓下来，最容易想立刻跑回以前的配速。恢复的起点要看伤病类型和评估结果。适合回跑时，可以按专业人员的建议从步行、走跑结合或轻松跑起步，再逐渐加时间和强度。',
          '我会留意跑的时候、跑完以后和第二天的反应。如果症状又出现，或者比前一次更重，就及时收回来，必要时重新评估。'
        ],
        sources: [{ label: '约翰斯·霍普金斯医学关于膝踝伤后回跑的说明', url: 'https://johnshopkinsbmcib.staywellsolutionsonline.com/RelatedItems/3%2Cadp5722' }]
      },
      {
        id: 'long-view', title: '有时停下来也很正常',
        paragraphs: ['我还是会因为跑不顺而着急，有时候也会惦记以前的状态。不过既然想跑得久一点，就得接受有的阶段要少跑，有的阶段得先休息。等身体允许，再从当时能做的地方开始。']
      }
    ],
    closing: '希望很多年以后，我依然能够穿上跑鞋，自由地跑在自己喜欢的道路上。'
  }
]
