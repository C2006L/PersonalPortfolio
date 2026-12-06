import type { RaceArticle, RaceMetric, RaceSource } from '../types/running-races'

export const raceSources: Record<RaceSource, string> = {
  timing: '赛事查询截图',
  'official-result': '官方成绩（本人提供）',
  certificate: '官方成绩证书（结果由本人提供）',
  account: '个人提供',
  huawei: '华为运动健康导出',
  keep: '个人提供的 Keep 记录',
  device: '设备截图'
}

const xianlin = { label: '净计时', value: '1:18:25', source: 'official-result' } satisfies RaceMetric
const linyi = { label: '净计时', value: '1:24:23', source: 'account' } satisfies RaceMetric
const naxianghai = { label: '净计时', value: '1:27:05', source: 'account' } satisfies RaceMetric
const sduFiveK = { label: '2026 · 5000 米', value: '17:12.12', source: 'account' } satisfies RaceMetric
const campus = { label: '竞技组成绩', value: '43:59', source: 'account' } satisfies RaceMetric
const relayFinal = { label: '总决赛设备用时', value: '1:01:18', source: 'huawei' } satisfies RaceMetric
const gaobaiResult = { label: '个人成绩', value: '18:56.59', source: 'certificate' } satisfies RaceMetric
const gaobaiCourse = {
  src: '/images/running/races/gaobai-jinan-2025-course.jpg',
  alt: '穿山东大学队服的跑者在济南华山的接力赛道上奔跑',
  caption: '2025 高百济南站，华山赛道',
  width: 800,
  height: 534
}
const medal = {
  src: '/images/running/races/xianlin-finisher-medal.jpg',
  alt: '南京仙林半程马拉松完赛奖牌正面与蓝色奖带',
  caption: '南京仙林半程马拉松完赛奖牌',
  width: 1706,
  height: 1280
}

export const runningRaces: RaceArticle[] = [
  {
    slug: 'xianlin-half-2026', title: '南京仙林半程马拉松',
    displayPeriod: '2026.04.12', location: '南京 · 仙林', discipline: '半程马拉松', headline: xianlin,
    summary: '那香海、临沂之后，仙林这一场跑到了 1:18:25。',
    cover: medal,
    editions: [{
      title: '2026 南京仙林半程马拉松', when: '2026-04-12',
      results: [xianlin,
        { label: '枪声计时', value: '1:19:14', source: 'official-result' },
        { label: '平均配速', value: '3:43/km', source: 'official-result' },
        { label: '男子净排名', value: '第 124', source: 'account' },
        { label: '总净排名', value: '第 131', source: 'account' },
        { label: '对应设备活动', value: '21.40 km · 1:18:28', source: 'huawei' }
      ],
      evidence: [
        { source: 'official-result', description: '净计时、枪声和平均配速采用本人提供的官方成绩，成绩证书待补。' },
        { source: 'huawei', description: '4 月 12 日有一条 21.40 km 的同日活动。设备用时与赛事计时分别保留。' }
      ]
    }],
    journal: {
      title: '南京仙林半马：从 sub 120 到 1:18:25',
      goal: '半马跑进1小时20分',
      companions: ['吴明昊', '段庆卫'],
      sections: [
        {
          title: '赛前',
          paragraphs: [
            '这次是和同学吴明昊、段庆卫一起去南京的。赛前给自己定的目标很明确：跑进1小时20分。',
            '赛前几天气温比较高，空气里还有不少杨柳絮，我其实挺担心比赛当天能不能发挥好。好在周六晚上下了一场雨，气温降了下来，杨柳絮也被冲掉了不少。比赛当天的体感比预想中舒服很多。',
            '前一天晚上我其实挺兴奋的，不过还是睡得不错，早上四点多就起来了。简单吃了点面包，我们便出发坐地铁去赛场。车厢里几乎全是和我们一样去参加比赛的人，大家都穿着跑步装备，气氛很特别。'
          ],
          photo: {
            src: '/images/running/races/xianlin/race-kit.jpg',
            alt: '赛前平铺的山东大学队服、号码布、跑鞋、手表和补给',
            caption: '赛前装备',
            width: 1706, height: 1280
          }
        },
        {
          title: '起跑：第一公里的怀疑',
          paragraphs: [
            '起跑后，赛道先经过一段比较窄的公园路，人比较多，跑起来并不顺畅。第一公里大概跑了4分左右，比我冲击120的目标配速慢了十多秒。当时其实挺难受的，一度觉得自己可能跑不进120了。',
            '后来出了公园，路面逐渐宽了起来，我才慢慢把速度提上去，重新找回自己的节奏。'
          ],
          photo: {
            src: '/images/running/races/xianlin/course-front.jpg',
            alt: '戴红色发带、穿山东大学白色队服的跑者在雨后赛道上奔跑，双膝贴有蓝色肌贴',
            caption: '仙林赛道正面照',
            width: 1280, height: 1920
          }
        },
        {
          title: '折返之后：追上120兔子',
          paragraphs: [
            '十多公里经过水站的时候，我看到一个明显掉速的120配速员，当时还有点好奇，怎么120兔子会跑得这么慢。真正追上120兔子是在折返之后。',
            '我知道，追上他就意味着自己已经有机会跑进120了。不过兔子周围围着很多人，我没有选择跟在方队后面，而是继续加速，直接超过了这一整群人。',
            '现在回想起来，比赛中间的很多细节其实已经记不太清了。只记得自己经过了两个水站，一个在折返前，一个在折返后。中途想补能量胶的时候，甚至连把它从裤子腰上的袋子里掏出来都觉得费劲。那时候真的很累，基本没有精力想别的事情，只能继续往前跑。'
          ],
          photo: {
            src: '/images/running/races/xianlin/course-alongside.jpg',
            alt: '戴红色发带的跑者与另一位选手同框，双脚踏过湿润的赛道',
            caption: '仙林赛道同框照',
            width: 1280, height: 1920
          }
        },
        {
          title: '最后一公里：1:18:25',
          paragraphs: [
            '拐弯进入最后一公里的时候，我感觉自己已经快要虚脱了。最后还是咬着牙，几乎是面目狰狞地冲过了终点。',
            '看到成绩的时候，我才发现自己跑了1:18:25（净计时），枪声计时是1:19:14。赛前只是想跑进120，最后居然跑到了118。',
            '那一刻想起了冬训时每个月三百多公里的跑量，也想起髂胫束受伤后，疼到上下楼梯都费劲的那段时间。至少，那些训练没有白费。',
            '这场比赛其实没有太多戏剧性的情节。跑的时候太累，很多事情都记不清了。现在能想起来的，就是雨后的天气、地铁里一车的跑者、折返之后超过120兔子的那一段，还有最后一公里几乎透支的自己。',
            '1:18:25。对当时的我来说，这就够了。'
          ]
        }
      ]
    },
    gallery: [medal, {
      src: '/images/running/races/xianlin-medal-reverse.jpg',
      alt: '仙林半马完赛奖牌背面与比赛日期',
      caption: '奖牌背面刻有比赛日期',
      width: 1280,
      height: 1706
    }]
  },
  {
    slug: 'linyi-half-2025', title: '临沂半程马拉松',
    displayPeriod: '2025.10.26', location: '临沂', discipline: '半程马拉松', headline: linyi,
    summary: '第二场半马，净计时 1:24:23。华为活动保留了设备测得的距离和用时。',
    editions: [{
      title: '2025 临沂半程马拉松', when: '2025-10-26（对应设备日期）',
      results: [linyi,
        { label: '枪声计时', value: '1:27:56', source: 'account' },
        { label: '设备记录', value: '21.41 km · 1:24:32 · 3:57/km', source: 'huawei' }
      ],
      evidence: [
        { source: 'account', description: '枪声与净计时来自本人提供的赛事数据。' },
        { source: 'huawei', description: '导出中 10 月 26 日的活动距离与用时与所给华为记录吻合。配速按该活动的距离与用时取整。' }
      ]
    }],
    reflection: '临沂是第二个半马参照，和那香海、仙林一起保留。'
  },
  {
    slug: 'naxianghai-half-2025', title: '那香海半程马拉松',
    displayPeriod: '2025.09.20', location: '那香海', discipline: '半程马拉松', headline: naxianghai,
    summary: '第一场半马。赛事成绩与同日的华为活动都保留下来，作为半马入门的起点。',
    editions: [{
      title: '2025 那香海半程马拉松', when: '2025-09-20',
      results: [naxianghai,
        { label: '枪声计时', value: '1:27:46', source: 'account' },
        { label: '平均配速', value: '4:08/km', source: 'account' },
        { label: '对应设备活动', value: '21.21 km · 1:27:10', source: 'huawei' }
      ],
      evidence: [
        { source: 'account', description: '参赛日期、枪声、净计时和平均配速来自本人提供的信息。' },
        { source: 'huawei', description: '9 月 20 日的半马距离活动对应此场比赛。' }
      ]
    }],
    reflection: '第一场留下一条基准。后面的临沂和仙林，终于有了可以回看的起点。'
  },
  {
    slug: 'sdu-track', title: '山东大学田径运动会',
    displayPeriod: '2025.04.26 / 2026.04.25', location: '山东大学', discipline: '男子学生组 · 3000 米 / 5000 米', headline: sduFiveK,
    summary: '两年校运会的场地成绩。2025 年 5000 米综合第 20，2026 年 3000 米第 4、5000 米第 3。',
    editions: [{
      title: '2025 山东大学田径运动会', when: '2025-04-26',
      results: [
        { label: '5000 米', value: '20:11.04', source: 'timing' },
        { label: '5000 米综合排名', value: '第 20', source: 'timing' }
      ],
      evidence: [{ source: 'timing', description: '2025 校运会查询截图显示 4 月 26 日男子学生组 5000 米决赛结果。华为导出中未找到同日跑步。' }]
    }, {
      title: '2026 山东大学田径运动会', when: '2026-04-25',
      results: [
        { label: '3000 米', value: '10:08.58', source: 'account' },
        { label: '3000 米排名', value: '第 4', source: 'account' },
        { ...sduFiveK, label: '5000 米' },
        { label: '5000 米排名', value: '第 3', source: 'account' },
        { label: '同日 5 公里设备活动', value: '5.01 km · 17:16', source: 'huawei' }
      ],
      evidence: [
        { source: 'account', description: '2026 年场地成绩与名次来自本人提供的信息。' },
        { source: 'huawei', description: '同日的 5 公里设备活动仅作对照，3000 米按赛事成绩记录。' }
      ]
    }],
    reflection: '同一个 5000 米项目，两年两次计时。3000 米另列，便于以后分别回看。'
  },
  {
    slug: 'campus-run-2026', title: '校园长跑 · 竞技组',
    displayPeriod: '2026.05.23', location: '校园赛道', discipline: '校园长跑 · 竞技组', headline: campus,
    summary: '竞技组第三名。赛事成绩 43:59，设备记录 44:01。',
    editions: [{
      title: '2026 校园长跑', when: '2026-05-23',
      results: [campus,
        { label: '竞技组排名', value: '第 3', source: 'account' },
        { label: 'Keep 活动', value: '11.77 km · 44:01 · 3:44/km', source: 'keep' }
      ],
      evidence: [
        { source: 'account', description: '比赛成绩和名次来自本人提供的信息。' },
        { source: 'huawei', description: '5 月 23 日存在同距离、同用时的活动，对应所提供的 Keep 记录。' }
      ]
    }],
    reflection: '成绩和设备活动都保留，复盘时可以回到同一天的记录。'
  },
  {
    slug: 'college-relay', title: '高校百英里系列赛',
    displayPeriod: '2026.06.19 — 2026.11.29', location: '济南站 / 全国总决赛', discipline: '高校接力', headline: relayFinal,
    summary: '从浩然无境二队跑到第二次济南站，再从夏季的中断走回全国总决赛。',
    series: { label: '高百系列', related: 'gaobai-jinan-2025', relatedLabel: '第 01 篇 · 第一次带队代表山大出战' },
    editions: [{
      title: '2026 高校百英里济南站 · 浩然无境', when: '2026-06-19', location: '济南',
      results: [
        { label: '个人计时', value: '19:50.043', source: 'timing' },
        { label: '个人排名', value: '第 69', source: 'timing' },
        { label: '团队排名', value: '第 5', source: 'timing' },
        { label: '团队用时', value: '3:27:36', source: 'timing' },
        { label: '设备记录', value: '5.66 km · 19:44 · 3:29/km', source: 'device' }
      ],
      evidence: [
        { source: 'timing', description: '个人查询与团队榜单分别支持个人和团队成绩。' },
        { source: 'huawei', description: '6 月 19 日的设备距离、用时与截图吻合。两届济南站的设备距离不同。' }
      ]
    }, {
      title: '2026 高校百英里全国总决赛', when: '2026-11-29',
      results: [
        { label: '设备距离', value: '16.14 km', source: 'huawei' },
        { ...relayFinal, label: '设备用时' },
        { label: '设备平均配速', value: '3:48/km', source: 'huawei' }
      ],
      evidence: [{ source: 'huawei', description: '11 月 29 日对应的 16.14 km 活动用时 1:01:18。平均配速按活动距离与用时取整，官方成绩待补。' }]
    }],
    reflection: '六月济南站和十一月总决赛在这里先连成一条线。中间那段停跑和恢复，等正式赛记写完再展开。'
  },
  {
    slug: 'gaobai-jinan-2025',
    title: '2025 高百接力赛济南站',
    displayPeriod: '2025.06.15',
    location: '济南 · 华山',
    discipline: '10×5 km 接力',
    headline: gaobaiResult,
    archiveNote: '团队第20名',
    summary: '从招募队员到跑完第三棒，这是我第一次带队代表山东大学参加校际路跑。',
    cover: gaobaiCourse,
    series: { label: '高百系列 · 第 01 篇', related: 'college-relay', relatedLabel: '接着看 · 2026 济南站与全国总决赛' },
    editions: [{
      title: '2025 高百接力赛济南站', when: '2025-06-15', location: '济南 · 华山',
      team: '山东大学-浩然无境（二队）', role: '队长、A组第三棒',
      results: [
        gaobaiResult,
        { label: '证书性别排名', value: '210/341', source: 'certificate' },
        { label: '查询页名次', value: '232', source: 'timing' },
        { label: '团队成绩', value: '03:14:52.08', source: 'certificate' },
        { label: '团队排名', value: '第20名', source: 'certificate' },
        { label: '设备记录', value: '4.91 km · 19:06 · 3:53/km', source: 'device' }
      ],
      evidence: [
        { source: 'certificate', title: '个人成绩证书', description: '个人成绩 18:56.59，性别排名 210/341。证书原图待补。' },
        { source: 'certificate', title: '团队成绩证书', description: '团队成绩 03:14:52.08，排名第20。证书原图待补。' },
        { source: 'timing', description: '完赛查询显示耗时 18:56.590、名次 232。查询页未标明该名次的排名口径。' },
        { source: 'huawei', description: '6 月 15 日导出的 4.91 km 活动用时 19:06，与设备截图吻合。' }
      ]
    }],
    journal: {
      title: '第一次带队代表山大出战：2025 高百济南站',
      sections: [
        {
          title: '01 组建二队',
          paragraphs: ['社团团长给了我当二队队长的机会。我在 QQ 群和微信群里招募队员，组起了浩然无境二队。这是我第一次代表山东大学参加校际路跑比赛。那时候我跑得还不算突出，很珍惜这次机会。']
        },
        {
          title: '02 第一次走进高百赛场',
          paragraphs: ['比赛当天不到六点我就起来了。大家在学校门口集合，然后一起去华山。到了赛场，我第一次真正感受到省内高校路跑赛事的现场氛围。']
        },
        {
          title: '03 绕着华山跑两圈',
          paragraphs: ['我跑 A 组第三棒。那天气温比较高，赛道绕着华山跑两圈。第一圈还可以，第二圈就慢慢吃力了。中途几次经过喷淋，我借着水降了降温，最后跑了 18:56.59。'],
          photo: gaobaiCourse
        },
        {
          title: '04 这场比赛之后',
          paragraphs: ['这是我第一次见识省内高校里那些跑得很好的选手。回来以后，我也更清楚自己为什么要继续训练。2025 年我是二队队长，到了 2026 年，我成了一队的主力。']
        }
      ]
    }
  }
]

export const racePath = (slug: string) => '/running/races/' + slug
