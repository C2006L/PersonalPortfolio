import type { KnowledgeSource, SourceId } from '../../types/running-knowledge'

export const knowledgeSources = {
  daniels: {
    title: "Daniels' Running Formula",
    credit: 'Jack Daniels · 第 4 版 · ©2022 · ISBN 9781718203662',
    url: 'https://us.humankinetics.com/products/daniels-running-formula-4th-edition',
    kind: '书目与目录'
  },
  advanced: {
    title: 'Advanced Marathoning',
    credit: 'Pete Pfitzinger、Scott Douglas · 第 4 版 · ©2026 · 电子书 ISBN 9781718237483',
    url: 'https://us.humankinetics.com/products/advanced-marathoning-4th-edition-epub',
    kind: '书目与目录'
  },
  lore: {
    title: 'Lore of Running',
    credit: 'Timothy Noakes · 第 4 版 · ©2003 · ISBN 9780873229593',
    url: 'https://us.humankinetics.com/products/lore-of-running-4th-edition',
    kind: '书目与目录'
  },
  physiology: {
    title: 'Physiology of Sport and Exercise',
    credit: 'W. Larry Kenney、Jack H. Wilmore、David L. Costill · 第 9 版 · ©2025 · ISBN 9781718228429',
    url: 'https://us.humankinetics.com/products/physiology-of-sport-and-exercise-9th-edition-with-hkpropel-access',
    kind: '书目与目录'
  },
  paces: {
    title: 'Understanding Effort, Not Just Pace',
    credit: 'V.O2',
    url: 'https://news.vdoto2.com/2017/07/understanding-effort-not-just-pace/',
    kind: '官方训练说明'
  },
  'vdot-definition': {
    title: 'What Is VDOT?',
    credit: 'V.O2 · 2017',
    url: 'https://news.vdoto2.com/2017/11/what-is-vdot/',
    kind: '官方训练说明'
  },
  'equivalent-performances': {
    title: 'Equivalent Performances',
    credit: 'V.O2 · 2022',
    url: 'https://news.vdoto2.com/2022/03/equivalent-performances/',
    kind: '官方训练说明'
  },
  'daniels-principles': {
    title: 'The basic laws of running according to Jack Daniels',
    credit: "Jack Daniels · Daniels' Running Formula 第 4 版公开节选",
    url: 'https://us.humankinetics.com/blogs/excerpt/the-basic-laws-of-running-according-to-jack-daniels',
    kind: '作者公开原文'
  },
  'half-marathon': {
    title: 'Training At Half Marathon Pace',
    credit: 'Jack Daniels · V.O2 公开问答 · 2018',
    url: 'https://news.vdoto2.com/2018/07/training-half-marathon-pace/',
    kind: '作者公开原文'
  },
  'heart-rate': {
    title: 'Jack Daniels On Leveraging Heart Rate Training',
    credit: 'Jack Daniels · V.O2 公开问答 · 2017',
    url: 'https://news.vdoto2.com/2017/06/jack-daniels-on-leveraging-heart-rate-training/',
    kind: '作者公开原文'
  },
  'threshold-example': {
    title: 'Ask Dr. Jack Daniels · 阈值分段训练问答',
    credit: 'Jack Daniels · V.O2 公开问答 · 2018',
    url: 'https://news.vdoto2.com/2018/06/ask-dr-jack-daniels-crowdsourced-edition/',
    kind: '作者公开原文'
  },
  'interval-guide': {
    title: 'What’s Your Interval Pace?',
    credit: 'V.O2 · 2017',
    url: 'https://news.vdoto2.com/2017/12/whats-interval-pace/',
    kind: '官方训练说明'
  },
  'repetition-guide': {
    title: 'What’s Your Repetition Pace?',
    credit: 'V.O2 · 2018',
    url: 'https://news.vdoto2.com/2018/01/whats-repetition-pace/',
    kind: '官方训练说明'
  },
  'critical-speed': {
    title: 'Steady-state VO₂ above MLSS: evidence that critical speed better represents maximal metabolic steady state in well-trained runners',
    credit: 'Nixon、Kranen、Vanhatalo、Jones · 2021 · European Journal of Applied Physiology',
    url: 'https://link.springer.com/article/10.1007/s00421-021-04780-8',
    kind: '原始研究'
  },
  'lactate-oxidation': {
    title: 'Direct and indirect lactate oxidation in trained and untrained men',
    credit: 'Emhoff 等 · 2013 · Journal of Applied Physiology · PMID 23788576',
    url: 'https://pubmed.ncbi.nlm.nih.gov/23788576/',
    kind: '原始研究'
  },
  'interval-study': {
    title: 'Intermittent runs at the velocity associated with maximal oxygen uptake',
    credit: 'Billat 等 · 2000 · European Journal of Applied Physiology · PMID 10638376',
    url: 'https://pubmed.ncbi.nlm.nih.gov/10638376/',
    kind: '原始研究'
  },
  'economy-study': {
    title: 'Running economy of elite male and elite female runners',
    credit: 'J. Daniels、N. Daniels · 1992 · Medicine & Science in Sports & Exercise · PMID 1560747',
    url: 'https://pubmed.ncbi.nlm.nih.gov/1560747/',
    kind: '原始研究'
  },
  'daniels-sample': {
    title: 'Sample running program from Daniels’ Running Formula',
    credit: 'Jack Daniels · 第 4 版公开节选',
    url: 'https://us.humankinetics.com/blogs/excerpt/sample-running-program-from-daniels-running-formula',
    kind: '作者公开原文'
  },
  'strength-trial': {
    title: 'Maximal strength training improves running economy in distance runners',
    credit: 'Støren 等 · 2008 · PMID 18460997',
    url: 'https://pubmed.ncbi.nlm.nih.gov/18460997/',
    kind: '原始研究'
  },
  'taper-trial': {
    title: 'Physiological effects of tapering in highly trained athletes',
    credit: 'Shepley 等 · 1992 · PMID 1559951',
    url: 'https://pubmed.ncbi.nlm.nih.gov/1559951/',
    kind: '原始研究'
  },
  'distance-injury-cohort': {
    title: 'Excessive progression in weekly running distance and risk of running-related injuries: an association which varies according to type of injury',
    credit: 'Nielsen 等 · 2014 · PMID 25155475',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25155475/',
    kind: '原始研究'
  },
  'carbohydrate-trial': {
    title: 'Metabolic Responses to Carbohydrate Ingestion during Exercise: Associations between Carbohydrate Dose and Endurance Performance',
    credit: 'Newell 等 · 2018 · Nutrients 10(1), 37',
    url: 'https://doi.org/10.3390/nu10010037',
    kind: '原始研究'
  },
  'sleep-experiment': {
    title: 'Extended sleep maintains endurance performance better than normal or restricted sleep',
    credit: 'Roberts 等 · 2019 · PMID 31246714',
    url: 'https://pubmed.ncbi.nlm.nih.gov/31246714/',
    kind: '原始研究'
  },
  'suzuki-marathon': {
    title: 'マラソンは「骨格」で走りなさい',
    credit: '铃木清和 · SB Creative · 2014 · ISBN 9784797375893',
    url: 'https://www.hanmoto.com/bd/isbn/9784797375893',
    kind: '书目与目录'
  },
  'suzuki-form-videos': {
    title: '《骨格ランニング》配套视频',
    credit: '铃木清和 · 讲谈社 Editorial',
    url: 'https://kodansha-beck.co.jp/mov/kokkaku/',
    kind: '官方训练说明'
  },
  'stride-economy-study': {
    title: 'Self-optimization of Stride Length Among Experienced and Inexperienced Runners',
    credit: 'Hunter 等 · 2017 · International Journal of Exercise Science · PMID 28515840',
    url: 'https://pubmed.ncbi.nlm.nih.gov/28515840/',
    kind: '原始研究'
  },
  'breathing-switch-study': {
    title: 'The switching point from nasal to oronasal breathing',
    credit: 'Niinimaa 等 · 1980 · Respiratory Physiology · PMID 7444224',
    url: 'https://pubmed.ncbi.nlm.nih.gov/7444224/',
    kind: '原始研究'
  },
  'nasal-cycling-trial': {
    title: 'Restricted nasal-only breathing during self-selected low intensity training does not affect training intensity distribution',
    credit: 'Rappelt 等 · 2023 · Frontiers in Physiology',
    url: 'https://doi.org/10.3389/fphys.2023.1134778',
    kind: '原始研究'
  }
} satisfies Record<SourceId, KnowledgeSource>

export const runningBooks = [
  { id: 'daniels', role: '核心训练体系', use: '第 4 章查训练类型与强度，第 5 章查 VDOT，第 15、16 章分别进入中长距离公路赛与马拉松应用。' },
  { id: 'advanced', role: '耐力与马拉松专项', use: '从第 1 章理解马拉松训练要素，第 3 章看负荷与恢复，第 6 章查减量主题。' },
  { id: 'lore', role: '跑步运动科学', use: '结合跑步生理部分阅读运动表现机制，从第 9、10 章查半马与马拉松背景。历史性观点需结合较新研究复核。' },
  { id: 'physiology', role: '运动生理学基础', use: '从能量代谢、运动时的心肺反应和有氧训练适应入手，区分生理测量与教练处方。' }
] as const
