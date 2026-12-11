import type { RaceArticle, RaceImage, RaceMetric, RaceSource } from '../types/running-races'

export const raceSources: Record<RaceSource, string> = {
  timing: '赛事查询截图',
  'official-result': '官方成绩（本人提供）',
  certificate: '官方成绩证书（结果由本人提供）',
  account: '个人提供',
  huawei: '华为运动健康导出',
  keep: '个人提供的 Keep 记录',
  device: '设备截图',
  'event-photo': '赛事现场照片',
  award: '奖杯铭文'
}

const xianlin = { label: '净计时', value: '1:18:25', source: 'certificate' } satisfies RaceMetric
const linyi = { label: '净计时', value: '1:24:23', source: 'certificate' } satisfies RaceMetric
const naxianghai = { label: '净计时', value: '1:27:05', source: 'certificate' } satisfies RaceMetric
const sduThreeK = { label: '3000 米（4 月 24 日）', value: '10:08.58', source: 'timing' } satisfies RaceMetric
const sduFiveK = { label: '2026 · 5000 米', value: '17:12.12', source: 'timing' } satisfies RaceMetric
const campus = { label: '竞技组成绩', value: '43:59', source: 'timing' } satisfies RaceMetric
const qingdaoFinish = { label: '净时成绩', value: '1:28:43', source: 'certificate' } satisfies RaceMetric
const qingdaoMediaDir = '/images/running/races/qingdao-campus-marathon-2026'
const relayFinal = { label: '个人赛事计时', value: '1:01:15.876', source: 'timing' } satisfies RaceMetric
const finalMediaDir = '/images/running/races/gaobai-national-final-2026'
const gaobaiResult = { label: '个人成绩', value: '18:56.59', source: 'certificate' } satisfies RaceMetric
const gaobaiJinan2026Result = { label: '5 km 官方计时', value: '19:50.043', source: 'timing' } satisfies RaceMetric
const gaobaiCourse = {
  src: '/images/running/races/gaobai-jinan-2025-course.jpg',
  alt: '穿山东大学队服的跑者在济南华山的接力赛道上奔跑',
  caption: '2025 高百济南站，华山赛道',
  width: 800,
  height: 534
}

function gaobaiJinan2026Photo(file: string, width: number, height: number, alt: string, caption: string): RaceImage {
  return { src: `/images/running/races/gaobai-jinan-2026/${file}.jpg`, width, height, alt, caption }
}

const gaobaiJinan2026Course = {
  ...gaobaiJinan2026Photo('course', 1440, 960, '我穿着山东大学队服，手持接力棒在济南站赛道上奔跑', '2026 高百济南站，B 组第二棒。'),
  credit: '海右人才节赛事照片'
}
const medal = {
  src: '/images/running/races/xianlin-finisher-medal.jpg',
  alt: '南京仙林半程马拉松完赛奖牌正面与蓝色奖带',
  caption: '南京仙林半程马拉松完赛奖牌',
  width: 1706,
  height: 1280
}
const xianlinCourse = {
  src: '/images/running/races/xianlin/course-front.jpg',
  alt: '戴红色发带、穿山东大学白色队服的跑者在雨后赛道上奔跑，膝盖贴有蓝色肌贴',
  caption: '南京仙林半马赛道，雨后路面还湿着。',
  width: 1280,
  height: 1920
}

export const runningRaces: RaceArticle[] = [
  {
    slug: 'xianlin-half-2026', title: '南京仙林半程马拉松',
    displayPeriod: '2026.04.12', location: '南京 · 仙林', discipline: '半程马拉松', headline: xianlin,
    summary: '赛前想跑进 1 小时 20 分。第一公里跑得比预想慢，折返之后，我才追上 1:20 的兔子。',
    cover: xianlinCourse,
    editions: [{
      title: '2026 南京仙林半程马拉松', when: '2026-04-12',
      results: [xianlin,
        { label: '枪声计时', value: '1:19:14', source: 'certificate' },
        { label: '平均配速', value: '3:43/km', source: 'certificate' },
        { label: '男子净排名', value: '第 124', source: 'certificate' },
        { label: '总净排名', value: '第 131', source: 'certificate' }
      ],
      deviceResults: [{ label: '同日跑步活动', value: '21.40 km · 1:18:28', source: 'keep' }],
      evidence: [
        { source: 'certificate', description: '证书列有净计时、枪声计时、排名和分段成绩。', image: {
          src: '/images/running/races/xianlin/certificate.jpg', alt: '南京仙林半马成绩证书，净计时 1:18:25，男子净排名第 124，总净排名第 131',
          caption: '2026 南京仙林半马成绩证书。', width: 1202, height: 1686
        } }
      ]
    }],
    journal: {
      title: '南京仙林半马：从 sub 120 到 1:18:25',
      goal: '半马跑进 1 小时 20 分',
      companions: ['两位同行的跑友'],
      sections: [
        {
          title: '赛前',
          paragraphs: [
            '这次是和两位同学一起去南京的。我给自己定的目标是跑进 1 小时 20 分。',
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
            '起跑后先经过一段比较窄的公园路，人多，跑起来不太顺。第一公里大概跑了 4 分钟，比目标配速慢了十多秒。我当时挺难受的，一度觉得自己可能跑不进 1:20 了。',
            '后来出了公园，路面逐渐宽了起来，我才慢慢把速度提上去，重新找回自己的节奏。'
          ]
        },
        {
          title: '折返之后：追上 1:20 兔子',
          paragraphs: [
            '十多公里经过水站的时候，我看到一个明显掉速的 1:20 配速员，当时还有点好奇，怎么兔子会跑得这么慢。真正追上 1:20 兔子是在折返之后。',
            '追上他的时候，我觉得自己有机会跑进 1:20 了。兔子身边围着很多人，我继续提速，从他们身边超过去。',
            '中间的细节已经记不太清了。我记得两个水站，一个在折返前，一个在折返后。想补能量胶的时候，连把它从裤子腰上的袋子里掏出来都费劲。那时候真的很累，只能继续往前跑。'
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
            '看到成绩才知道，净计时是 1:18:25，枪声计时是 1:19:14。赛前只想跑进 1:20，最后居然跑到了 1:18。',
            '那一刻，我想起冬训时每个月三百多公里的跑量，也想起髂胫束受伤后，疼到上下楼梯都费劲的那段时间。',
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
    summary: '这是我的第二场半马，净计时 1:24:23。',
    editions: [{
      title: '2025 临沂半程马拉松', when: '2025-10-26',
      results: [linyi,
        { label: '枪声计时', value: '1:27:56', source: 'certificate' },
        { label: '平均配速', value: '4:00/km', source: 'certificate' },
        { label: '男子净排名', value: '第 125', source: 'certificate' },
        { label: '总净排名', value: '第 129', source: 'certificate' }
      ],
      deviceResults: [{ label: '同日跑步活动', value: '21.41 km · 1:24:32 · 3:57/km', source: 'keep' }],
      evidence: [
        { source: 'certificate', description: '证书列有净计时、枪声计时、排名和分段成绩。', image: {
          src: '/images/running/races/linyi-half-2025-certificate.jpg', alt: '临沂半马成绩证书，净计时 1:24:23，男子净排名第 125，总净排名第 129',
          caption: '2025 临沂半马成绩证书。', width: 1280, height: 1811
        } }
      ]
    }]
  },
  {
    slug: 'naxianghai-half-2025', title: '那香海半程马拉松',
    displayPeriod: '2025.09.20', location: '那香海', discipline: '半程马拉松', headline: naxianghai,
    summary: '我的第一场半马，净计时 1:27:05。',
    editions: [{
      title: '2025 那香海半程马拉松', when: '2025-09-20',
      results: [naxianghai,
        { label: '枪声计时', value: '1:27:46', source: 'certificate' },
        { label: '平均配速', value: '4:08/km', source: 'certificate' },
        { label: '男子净排名', value: '第 125', source: 'certificate' },
        { label: '总净排名', value: '第 127', source: 'certificate' }
      ],
      deviceResults: [{ label: '同日跑步活动', value: '21.21 km · 1:27:10', source: 'keep' }],
      evidence: [
        { source: 'certificate', description: '证书列有净计时、枪声计时、排名和分段成绩。', image: {
          src: '/images/running/races/naxianghai-half-2025-certificate.jpg', alt: '那香海半马成绩证书，净计时 1:27:05，男子净排名第 125，总净排名第 127',
          caption: '2025 那香海荣成好运角半马成绩证书。', width: 1000, height: 1413
        } }
      ]
    }]
  },
  {
    slug: 'sdu-track', title: '山东大学田径运动会',
    displayPeriod: '2025.04.26 / 2026.04.24–25', location: '山东大学', discipline: '男子学生组 · 3000 米 / 5000 米', headline: sduFiveK,
    summary: '两年都参加了 5000 米。2025 年跑了 20:11.04，2026 年跑了 17:12.12。',
    cover: {
      src: '/images/running/races/sdu-track-2026/on-track.jpg', alt: '穿山东大学队服的选手跑在校运会蓝色跑道上',
      caption: '2026 年山东大学田径运动会赛道。', width: 1440, height: 2160
    },
    editions: [{
      title: '2025 山东大学田径运动会', when: '2025-04-26',
      results: [
        { label: '5000 米', value: '20:11.04', source: 'timing' },
        { label: '5000 米综合排名', value: '第 20', source: 'timing' }
      ],
      evidence: [{ source: 'timing', description: '男子学生组 5000 米决赛用时 20:11.04，综合第 20。', image: {
        src: '/images/running/races/sdu-track-2025-result.jpg', alt: '2025 校运会查询显示男子学生组 5000 米决赛结果',
        caption: '2025 校运会赛事查询节选，名次栏依次为小组和综合名次。', width: 548, height: 122
      } }]
    }, {
      title: '2026 山东大学田径运动会', when: '2026-04-24 至 2026-04-25',
      results: [
        sduThreeK,
        { label: '3000 米综合排名', value: '第 4', source: 'timing' },
        { ...sduFiveK, label: '5000 米（4 月 25 日）' },
        { label: '5000 米综合排名', value: '第 3', source: 'timing' }
      ],
      deviceResults: [{ label: '同日 5 公里活动', value: '5.01 km · 17:16', source: 'huawei' }],
      evidence: [
        { source: 'timing', description: '查询页分别列出 4 月 24 日 3000 米和 4 月 25 日 5000 米决赛。', image: {
          src: '/images/running/races/sdu-track-2026/results.png', alt: '男子学生组 3000 米和 5000 米的比赛日期、时间和排名',
          caption: '2026 校运会赛事查询节选。名次从左到右为小组、综合。', width: 1080, height: 320
        } },
        { source: 'huawei', description: '4 月 25 日同日设备活动为 5.01 km、17:16。' }
      ]
    }],
    gallery: [
      { src: '/images/running/races/sdu-track-2026/awards.jpg', alt: '选手戴着奖牌、手捧鲜花站在校运会颁奖背景前',
        caption: '校运会颁奖现场。', width: 1920, height: 2560 },
      { src: '/images/running/races/sdu-track-2026/medal.jpg', alt: '手掌中带有山东大学校徽的田径运动会奖牌',
        caption: '校运会奖牌细节。', width: 1440, height: 1920 },
      { src: '/images/running/races/sdu-track-2026/certificates.jpg', alt: '校运会的号码布、奖牌和两张成绩证书',
        caption: '3000 米、5000 米成绩证书和号码布。', width: 1440, height: 1920 }
    ]
  },
  {
    slug: 'campus-run-2026', title: '山东大学校园长跑',
    displayPeriod: '2026.05.23', location: '山东大学 · 兴隆山校区', discipline: '校园长跑 · 男子竞技组', headline: campus,
    archiveNote: '男子竞技组第三名',
    summary: '第一圈跟着阳光组跑快了，最后一圈又跑错了路。好在最后还是拿到了男子竞技组第三名。',
    cover: {
      src: '/images/running/races/campus-run-2026/finish.jpg', alt: '选手张开双臂跑过校园长跑终点，上方计时牌显示 43:59',
      caption: '比亚迪·中国青年跑山东大学站，冲线时计时牌显示 43:59。', width: 1920, height: 1280
    },
    editions: [{
      title: '2026 山东大学校园长跑', when: '2026-05-23',
      results: [campus, { label: '竞技组排名', value: '第 3', source: 'award' }],
      deviceResults: [{ label: 'Keep 活动', value: '11.77 km · 44:01 · 3:44/km', source: 'keep' }],
      evidence: []
    }],
    journal: {
      title: '山东大学校园长跑：兴隆山的最后一圈',
      sections: [
        {
          title: '在兴隆山起跑',
          paragraphs: [
            '我对兴隆山校区的路不太熟，有个兴隆山校区的同学说可以带我。谢谢他。',
            '这场比赛分阳光组和竞技组，阳光组只跑两圈。我报的是竞技组，起跑时跟着阳光组的选手跑，第一圈就快了。兴隆山校区有大坡，路也弯，天气又热，跑起来比我想的吃力，差点就跑崩了。'
          ]
        },
        {
          title: '最后一圈接到水，也跑错了路',
          paragraphs: [
            '最后一圈，一位老师给了我一瓶水。谢谢老师，我把水往身上一浇，凉快了一些，这才有余力冲刺。',
            '也是在最后一圈，我跑错了路，多耽误了一点时间。好在有惊无险，最后还是拿到了男子竞技组第三名。枪声成绩和净成绩都是 43:59。'
          ],
          photo: {
            src: '/images/running/races/campus-run-2026/splits.jpg',
            alt: '男子竞技组成绩截图，枪声成绩和净成绩均为 43 分 59 秒，下方列出各段用时和配速',
            caption: '男子竞技组成绩与分段计时。', width: 1080, height: 984
          },
          widePhoto: true
        }
      ]
    },
    gallery: [{ src: '/images/running/races/campus-run-2026/trophy.jpg', alt: '在赛事横幅前举起的男子竞技组第三名奖杯',
      caption: '比亚迪校园跑男子竞技组第三名奖杯。', width: 1920, height: 2560 }]
  },
  {
    slug: 'qingdao-campus-marathon-2026', title: '山东大学青岛校区校园马拉松',
    displayPeriod: '2026.10.31', location: '山东大学 · 青岛校区', discipline: '校园马拉松 · 21 公里挑战组', headline: qingdaoFinish,
    archiveNote: '净时成绩 · 总排名第 33',
    summary: '一个暑假没训练，我去青岛见了老朋友，也跑了一场没想到能进 1 小时 30 分的校园马拉松。',
    cover: {
      src: `${qingdaoMediaDir}/finish.jpg`, alt: '我举起双臂冲过青岛校区校园马拉松的终点线',
      caption: '青岛校区校园马拉松冲线。', width: 1440, height: 960
    },
    editions: [{
      title: '2026 山东大学第三届师生健康跑暨校园马拉松', when: '2026-10-31',
      results: [
        qingdaoFinish,
        { label: '枪声成绩', value: '1:28:45', source: 'certificate' },
        { label: '男子及总排名', value: '均为第 33（净时和枪声）', source: 'certificate' }
      ],
      deviceResults: [
        { label: '设备记录', value: '21.27 km · 1:28:45 · 4:10/km', source: 'device' }
      ],
      evidence: []
    }],
    journal: {
      title: '青岛校区校园马拉松：去见老朋友',
      sections: [
        {
          title: '一个暑假没训练',
          paragraphs: [
            '这场比赛在高百济南站之后、全国总决赛之前。那年暑假我没训练，到了十月底，基本上是直接去青岛跑了 21 公里挑战组。',
            '停了这么久，我原本也没指望能跑进 1 小时 30 分，真跑进了还有点意外。'
          ]
        },
        {
          title: '见到他们以后',
          paragraphs: [
            '那趟去青岛，我主要是想看看大一时的高数助教，也见见我的高中舍友。那段时间我过得不太顺，见到他们以后，心里松了一点。',
            '有些事自己闷着的时候，容易一直绕在里面。能和老朋友见一面，对那时候的我就有帮助。回头想想，停了一阵，还是可以再开始跑。以后再遇到过不去的时候，我希望自己还有从头再来的勇气。'
          ]
        }
      ]
    },
    gallery: [
      { src: `${qingdaoMediaDir}/medal-front.jpg`, alt: '带山东大学校徽和蓝色边纹的校园马拉松奖牌',
        caption: '校园马拉松奖牌正面。', width: 1440, height: 960 },
      { src: `${qingdaoMediaDir}/medal-reverse.jpg`, alt: '校园马拉松奖牌背面，刻有校门图案',
        caption: '校园马拉松奖牌背面。', width: 1440, height: 960 },
      { src: `${qingdaoMediaDir}/bib-and-medal.jpg`, alt: '21 公里挑战组号码布、蓝色挂带和奖牌',
        caption: '21 公里挑战组号码布和完赛奖牌。', width: 1440, height: 1920 },
      { src: `${qingdaoMediaDir}/device-record.jpg`, alt: '青岛校区跑步设备截图，距离 21.27 公里，用时 1 小时 28 分 45 秒',
        caption: '当天的设备记录。', width: 1080, height: 2400 },
      { src: `${qingdaoMediaDir}/certificate.jpg`, alt: '21 公里挑战组成绩证书，净时 1:28:43，枪声 1:28:45，男子及总排名均为第 33',
        caption: '21 公里挑战组成绩证书。', width: 1279, height: 1811 }
    ]
  },
  {
    slug: 'college-relay', title: '2026 高百全国总决赛',
    displayPeriod: '2026.11.29', location: '上海', discipline: '高校接力', headline: relayFinal,
    archiveNote: '个人赛事计时 · 团队第 44 名',
    summary: '济南站递补之后，我去了上海，站上了大一时就想去的总决赛赛道。',
    series: { label: '高百系列赛 · 第 03 篇', previous: { slug: 'gaobai-jinan-2026', label: '2026 高百济南站' } },
    cover: {
      src: `${finalMediaDir}/course.jpg`, alt: '穿黄衣、系蓝色接力带的我跑在树荫下',
      caption: '上海总决赛赛道上的我。', width: 1280, height: 1920
    },
    film: {
      src: '/videos/running/gaobai-national-final-2026.mp4', poster: `${finalMediaDir}/early-leg-poster.jpg`,
      caption: '第三棒刚开始，穿黄衣的我跟在北大选手身后。', width: 960, height: 540
    },
    editions: [{
      title: '2026 高校百英里全国总决赛', when: '2026-11-29', location: '上海',
      team: '山东大学－无境长跑队', role: '第三棒',
      results: [
        relayFinal,
        { label: '个人查询名次', value: '第 422 名', source: 'timing' },
        { label: '男子排名', value: '第 372 名 / 637 人', source: 'certificate' },
        { label: '团队排名', value: '第 44 名', source: 'certificate' },
        { label: '团队总用时', value: '10:36:18.127', source: 'timing' },
        { label: '团队完成圈数', value: '10 圈', source: 'timing' }
      ],
      deviceResults: [
        { label: '设备距离', value: '16.14 km', source: 'device' },
        { label: '设备用时', value: '1:01:18', source: 'device' },
        { label: '设备平均配速', value: '3:48/km', source: 'device' },
        { label: '设备平均心率', value: '177 bpm', source: 'device' }
      ],
      evidence: [
        { source: 'certificate', title: '个人成绩证书', description: '16 km 用时 1:01:15.88，男子第 372 名（共 637 人）。', image: {
          src: `${finalMediaDir}/individual-result.jpg`, alt: '总决赛个人成绩证书，16 公里用时 1:01:15.88，男子第 372 名，共 637 人',
          caption: '我的总决赛个人成绩证书。', width: 1080, height: 1528
        } },
        { source: 'certificate', title: '团队成绩证书', description: '山东大学无境长跑队完成 10 × 16 km 接力，用时 10:36:18.13，团队第 44 名。', image: {
          src: `${finalMediaDir}/team-result.jpg`, alt: '山东大学无境长跑队总决赛成绩证书，10 × 16 公里接力用时 10:36:18.13，团队第 44 名',
          caption: '山东大学无境长跑队的总决赛成绩证书。', width: 1080, height: 1528
        } },
        { source: 'device', title: '个人设备记录', description: '设备活动记录用时 1:01:18，平均配速 3:48/km，平均心率 177 bpm。', image: {
          src: `${finalMediaDir}/device-record.jpg`, alt: '个人设备活动显示 16.14 公里、1 小时 1 分 18 秒、每公里 3 分 48 秒、平均心率 177',
          caption: '11 月 29 日的设备记录节选。', width: 1044, height: 484
        } }
      ]
    }],
    journal: {
      title: '从大一的梦想到总决赛赛道：2026 高百全国总决赛',
      sections: [
        {
          title: '01 从二队到总决赛',
          paragraphs: [
            '2025 年高百济南站，我还是浩然无境二队的队长。那是我第一次组队代表山东大学参加高百接力赛。后来，我看到了学校一队参加全国总决赛的比赛，也知道了他们最终取得了全国第 13 名。',
            '那时候我就有了一个目标：以后，我也要成为一队的选手，以主力的身份站上高百全国总决赛的赛道。',
            '2026 年，这个愿望终于实现了。',
            '不过，今年队伍的情况比较特殊，最终参赛阵容并不完整。如果人员齐整，可能也轮不到停跑了一段时间的我。但既然队伍把这一棒交给了我，我就觉得这是对我的认可，也是一种荣耀。',
            '一位队友曾经告诉我，16 公里跑进 1 小时，就有一队的实力。我给自己定下的目标是 59 分钟。我很清楚这个目标并不容易，但还是希望能在总决赛上交出一份满意的答卷。'
          ],
          photo: { src: `${finalMediaDir}/race-kit.jpg`, alt: '黄色队服、山东大学号码布、橙色跑鞋和赛前装备',
            caption: '赛前摆好的队服、号码布和跑鞋。', width: 1279, height: 1706 }
        },
        {
          title: '02 起跑：先跟住北大的选手',
          paragraphs: [
            '比赛开始后，我跟上了一名北京大学的选手，他的配速大概在 3 分 30 秒左右。我跟了差不多一公里，第一公里跑出了 3 分 37 秒。',
            '但过了一公里，我就有些跟不住了。',
            '当天气温比较高，我带着袖套起跑也是一个失误。跑了一段时间觉得实在不舒服，只能把袖套拉下来，放在手腕的位置。',
            '到了水站，我伸手两次才拿到一杯水。刚喝了一口，就有两个不知道哪个学校的选手从身边超过去了。我也试着提速，但当时最多只能跑到 3 分 50 秒左右。'
          ],
          photo: { src: `${finalMediaDir}/handoff.jpg`, alt: '穿黄衣的我回头从山东大学队友手里接过蓝色接力带',
            caption: '第三棒出发前，队友把接力带交给我。', width: 1920, height: 1280 }
        },
        {
          title: '03 折返点前后：身体开始吃不消',
          paragraphs: [
            '快到折返点的时候，大概还有一公里，我的左腿髂胫束开始非常疼。',
            '我不想让速度掉得太多，只能尽量忍住，配速大概维持在 3 分 55 秒左右。',
            '过了折返点，我吃了一根能量胶，但附近没有水站。路边其他学校的私补给我递了一纸杯饮料，我接过来喝了一口，嗓子还是很难受。',
            '没过多久，重庆大学的选手超过了我。我也尝试加速，但已经很难追回去了。',
            '后来经过水站，我直接向工作人员要了一整瓶水，往身上浇了一些，这才没有彻底跑崩，速度又重新稳定在 3 分 50 秒左右。'
          ],
          photo: { src: `${finalMediaDir}/water-station.png`, alt: '我穿黄色队服跑过蓝色桌布的补给站',
            caption: '跑过水站时拍到的一张。', width: 1068, height: 1600 }
        },
        {
          title: '04 最后几公里：对手一个接一个超过我',
          paragraphs: [
            '再往前过桥的时候，华中科技大学的选手和中国科学院大学的 B 棒先后超过了我。',
            '我还是想努力维持速度，但身体已经很疲惫了。后来，大连理工大学的选手也追了上来，超过我的时候距离终点已经不到两公里。',
            '那一段路比较窄，我当时其实有些懊恼，觉得自己是不是还能再拼一拼，至少不应该这么轻易地被超过。',
            '但跑到那个时候，想提速和真正能提起速度已经是两回事了。',
            '我记得自己一直在努力往前跑，只是身体已经给不出更多的东西。'
          ],
          photo: { src: `${finalMediaDir}/being-passed.png`, alt: '两名蓝衣选手跑在前面，穿黄色队服的我在后面',
            caption: '被超过后，穿黄衣、跑在后面的是我。', width: 1067, height: 1600 }
        },
        {
          title: '05 冲线：1:01:15.876',
          paragraphs: [
            '最终，我以 1:01:15.876 完成了自己的这一棒。',
            '手表记录了 16.14 公里，运动时间 1:01:18，平均配速 3 分 48 秒，平均心率 177 次/分钟。',
            '我的目标是 59 分钟，最终还是没有实现。',
            '冲线之后，我哭了很久。',
            '其实我知道，今年队伍本来就不是完整阵容，我们也没有以最强的主力阵容参赛。我能被安排上场，已经是一种认可。但我还是很难过。',
            '让我难受的，不只是这一次比赛没有跑好。',
            '大一的时候，我是一个很有青春活力的人。那时我对跑步、对比赛、对未来都有很多期待。我一直希望有一天能够代表学校，作为一队的选手站上高百全国总决赛的赛道。',
            '后来转了专业，生活似乎慢慢变得不一样了。我觉得自己越来越麻木，对很多事情都提不起劲。曾经那个对未来充满期待的自己，好像离我越来越远。',
            '这一次，我终于站上了当初一直想去的赛道，却没有跑出自己期待的成绩。',
            '我觉得有些对不起大一的自己，也会因为自己好像什么都没做好而难过。',
            '日常训练是日常训练，比赛是比赛，梦想是梦想。它们并不能简单地画上等号。',
            '训练的积累不一定能在比赛当天全部兑现，一场比赛没跑好，也不能否定过去所有的努力。但遗憾不会因为这些道理就消失。',
            '这一次，我确实站上了总决赛的赛道，也确实没有跑进 59 分钟。'
          ],
          photo: { src: `${finalMediaDir}/timing-arch.jpg`, alt: '我经过红色赛道拱门，手搭在腕表上',
            caption: '赛道拱门下，手搭在腕表上。', width: 1440, height: 2160 }
        }
      ]
    },
    gallery: [
      { src: `${finalMediaDir}/finish-keepsakes.jpg`, alt: '山东大学蓝色接力带、号码布与总决赛纪念牌',
        caption: '赛后留下的接力带、号码布和纪念牌。', width: 1706, height: 1279 },
      { src: `${finalMediaDir}/leg-wrap.jpg`, alt: '腿上用绷带固定的敷袋',
        caption: '腿上用绷带固定的敷袋。', width: 1279, height: 1706 }
    ]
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
    series: { label: '高百系列赛 · 第 01 篇', next: { slug: 'gaobai-jinan-2026', label: '2026 高百济南站' } },
    editions: [{
      title: '2025 高百接力赛济南站', when: '2025-06-15', location: '济南 · 华山',
      team: '山东大学-浩然无境（二队）', role: '队长、A 组第三棒',
      results: [
        gaobaiResult,
        { label: '证书性别排名', value: '210/341', source: 'certificate' },
        { label: '查询页名次', value: '232', source: 'timing' },
        { label: '团队成绩', value: '03:14:52.08', source: 'certificate' },
        { label: '团队排名', value: '第 20 名', source: 'certificate' }
      ],
      deviceResults: [{ label: '同日跑步活动', value: '4.91 km · 19:06 · 3:53/km', source: 'device' }],
      evidence: [
        { source: 'certificate', title: '个人成绩证书数据', description: '本人提供的证书数据为 18:56.59、性别排名 210/341。' },
        { source: 'certificate', title: '团队成绩证书数据', description: '本人提供的证书数据为 03:14:52.08、团队第 20 名。' },
        { source: 'timing', description: '完赛查询显示耗时 18:56.590、名次 232。查询页未注明统计范围，证书上的 210/341 是性别排名。' },
        { source: 'huawei', description: '6 月 15 日导出的 4.91 km 活动用时 19:06，与设备截图吻合。' }
      ]
    }],
    journal: {
      title: '第一次带队代表山大出战：2025 高百济南站',
      sections: [
        {
          title: '01 组建二队',
          paragraphs: ['社团团长把组建二队的机会交给了我。我在 QQ 群和微信群里招募队员，最后组起了浩然无境二队，由我当队长。', '这是我第一次代表山东大学参加高百。那时候我跑得还不算突出，很珍惜这次机会。']
        },
        {
          title: '02 第一次走进高百赛场',
          paragraphs: ['比赛当天不到六点我就起来了。大家在学校门口集合，然后一起去华山。到了赛场，我第一次真正感受到省内高校路跑赛事的现场氛围。']
        },
        {
          title: '03 绕着华山跑两圈',
          paragraphs: ['我跑 A 组第三棒。那天挺热，赛道绕着华山跑两圈。第一圈还可以，第二圈就慢慢吃力了。中途几次靠喷淋降温，才没彻底跑崩，最后跑了 18:56.59。']
        },
        {
          title: '04 这场比赛之后',
          paragraphs: ['这是我第一次见识省内高校里那些跑得很好的选手。回来以后，我更想好好练，也想有一天能以一队主力的身份再来跑高百。']
        }
      ]
    }
  },
  {
    slug: 'gaobai-jinan-2026',
    title: '2026 高百济南站（初赛）',
    displayPeriod: '2026.06.19',
    location: '济南',
    discipline: '高校接力',
    headline: gaobaiJinan2026Result,
    archiveNote: '团队递补第 5 · 晋级上海',
    summary: '从第七名到递补第五，我们拿到了上海总决赛的门票。',
    cover: gaobaiJinan2026Course,
    series: {
      label: '高百系列赛 · 第 02 篇',
      previous: { slug: 'gaobai-jinan-2025', label: '2025 高百济南站' },
      next: { slug: 'college-relay', label: '2026 高百全国总决赛' }
    },
    film: { bvid: 'BV12t7A6aEac' },
    editions: [{
      title: '2026 高百济南站（初赛）', when: '2026-06-19', location: '济南',
      team: '山东大学-浩然无境', role: 'B 组第二棒',
      results: [
        { label: '个人项目', value: '5 km', source: 'official-result' },
        gaobaiJinan2026Result,
        { label: '团队初始排名', value: '第七名', source: 'event-photo' },
        { label: '团队递补排名', value: '第五名', source: 'timing' },
        { label: '团队总用时', value: '03:27:36', source: 'timing' },
        { label: '晋级结果', value: '递补获得上海站参赛资格', source: 'account' }
      ],
      deviceResults: [
        { label: '记录距离', value: '5.66 km', source: 'device' },
        { label: '记录用时', value: '19:44', source: 'device' },
        { label: '平均配速', value: '3:29/km', source: 'device' },
        { label: '平均心率', value: '185 bpm', source: 'device' }
      ],
      evidence: [
        { source: 'timing', title: '个人完赛查询', description: '查询耗时为 19:50.043。两版个人名次口径未核实，暂只列计时。',
          image: gaobaiJinan2026Photo('individual-result', 810, 249, '个人完赛查询显示队伍以及 19 分 50.043 秒的耗时', '个人完赛查询节选。') },
        { source: 'timing', title: '调整后团队榜单', description: '山东大学浩然无境递补第五，总用时 03:27:36。',
          image: gaobaiJinan2026Photo('updated-team-result', 2524, 68, '调整后榜单中，山东大学浩然无境排名第五，总用时 03:27:36', '调整后榜单中山大浩然无境所在的一行。') },
        { source: 'device', title: '个人设备记录', description: '设备记录 5.66 km、19:44、3:29/km、185 bpm，单独保留用于复盘。',
          image: gaobaiJinan2026Photo('device-record', 930, 465, '设备截图显示 5.66 公里、19 分 44 秒、每公里 3 分 29 秒、平均心率 185', '设备活动摘要，已裁去路线和账户区域。') }
      ]
    }],
    journal: {
      title: '从二队队长到一队主力：2026 高百济南站',
      sections: [
        {
          title: '01 从二队队长到一队主力',
          paragraphs: [
            '2025 年，我以浩然无境二队队长的身份参加了高百济南站。那时我还在读大一，第一次代表山东大学参加这样的比赛。',
            '一年之后，我又来到济南站。这一次，我已经成了队里的一名主力。第一次参赛时，我就希望有一天能以一队主力的身份站上更大的舞台。机会终于来了，我想跑出一个对得起这份信任的成绩。'
          ],
          photo: gaobaiJinan2026Photo('course-2025', 800, 534, gaobaiCourse.alt, gaobaiCourse.caption)
        },
        {
          title: '02 B 组第二棒：没能追回优势',
          paragraphs: [
            '我跑 B 组第二棒。接过学姐递来的接力棒后，我起跑有些快了。到了最后一公里多，已经很难再提速。',
            '我原本想在这一棒追回一些优势，最后没做到。冲过终点的时候，我其实挺难受的。',
            '后来回头看，初赛和全国总决赛，我的个人成绩在队里都是第四。可刚跑完的时候，我还是觉得没发挥出应有的水平，甚至为此哭了。'
          ],
          photo: gaobaiJinan2026Photo('handoff', 1440, 959, '我在交接区从队友手里接过接力棒', 'B 组第二棒交接。新黄河赛场照片。'),
          widePhoto: true
        },
        {
          title: '03 以为故事已经结束',
          paragraphs: [
            '最初公布的团队成绩是第七名，我们没能直接晋级。那时我以为，去上海这件事就没机会了。',
            '我甚至发了一条有些伤感的朋友圈，觉得这次大概就到这里了。'
          ],
          photo: gaobaiJinan2026Photo('initial-rank', 1600, 1067, '山东大学两支队伍的赛后合照，队员举起写有第七名的名次牌', '赛后合照，队伍举着最初的第七名名次牌。'),
          widePhoto: true
        },
        {
          title: '04 意外的递补',
          paragraphs: [
            '后来，赛事方取消了两支违规队伍的成绩。榜单调整后，我们递补到第五名，拿到了晋级资格。',
            '6 月 25 日，我又发了一条朋友圈：「之前的伤感小作文白发了，我们晋级了！上海见！」',
            '后来，我们真的去了上海。'
          ]
        },
        {
          title: '05 这一站留下的东西',
          paragraphs: [
            '这一年，我从二队队长变成了一队主力。成绩有遗憾，但我真正站到了以前想站上的位置。',
            '上海见。'
          ],
          photo: gaobaiJinan2026Photo('course-back', 1200, 900, '我背对镜头站在济南站赛道上举起右手', '济南站赛道，留在镜头里的一张背影。')
        }
      ]
    }
  }
]

export const racePath = (slug: string) => '/running/races/' + slug

// Publish only the individual marks selected for the profile, never source activity files.
export const runningPersonalBests = {
  trackThreeK: { label: '场地 3000 米', value: sduThreeK.value, detail: '2026 校运会 · 赛事查询', to: racePath('sdu-track') },
  track: { label: '场地 5000 米', value: sduFiveK.value, detail: '2026 校运会 · 赛事查询', to: racePath('sdu-track') },
  tenK: { label: '10 公里', value: '36:06', detail: '2026.01' },
  half: { label: '半程马拉松', value: xianlin.value, detail: '2026 南京仙林 · 净计时', to: racePath('xianlin-half-2026') }
}

export const raceArchive = runningRaces
  .map(race => ({ race, date: race.editions.map(edition => edition.when.slice(0, 10)).sort().at(-1) ?? '' }))
  .sort((a, b) => b.date.localeCompare(a.date))
  .map(({ race }) => race)
