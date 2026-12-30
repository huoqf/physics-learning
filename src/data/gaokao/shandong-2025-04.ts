import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_04: GaokaoProblem = {
  id: 'prob-2025-shandong-04',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 4,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '曝光照片圆弧径迹估算竖直圆最低点细线拉力',
  topic: 'circular-gravitation',
  topicLabel: '圆周与天体',
  knowledgeIds: ['mechanics-5-5', 'mechanics-5-6'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P2',
  stem:
    '某同学用不可伸长的细线系一个质量为 $0.1\\text{ kg}$ 的发光小球，让小球在竖直面内绕一固定点做半径为 $0.6\\text{ m}$ 的圆周运动。在小球经过最低点附近时拍摄了一张照片，曝光时间为 $\\frac{1}{50}\\text{ s}$。由于小球运动，在照片上留下了一条长度约为半径 $\\frac{1}{5}$ 的圆弧形径迹。根据以上数据估算小球在最低点时细线的拉力大小为（　　）\n\n' +
    'A. $11\\text{ N}$\n' +
    'B. $9\\text{ N}$\n' +
    'C. $7\\text{ N}$\n' +
    'D. $5\\text{ N}$',
  officialAnswer: 'C',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P2）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-vertical-circular',
    presetParams: { r: 0.6, v0: 6, m: 0.1, trackType: 0, showAcceleration: 1 },
    presetDescription: '载入竖直圆周运动模型动画，观察最低点处拉力与重力的合力提供向心力',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '极短曝光时间估算瞬时线速度',
          textbookModule: '必修一 · 速度定义',
          coreIdea: '弧长 $\\Delta l = \\frac{1}{5}r = 0.12\\text{ m}$，由 $v = \\frac{\\Delta l}{\\Delta t}$ 得最低点速率约为 $6\\text{ m/s}$。',
          knowledgeId: 'mechanics-5-5',
        },
        {
          name: '竖直圆最低点向心力公式',
          textbookModule: '必修二 · 圆周运动',
          coreIdea: '最低点拉力向上、重力向下，合力提供向心力：$T - mg = m\\frac{v^2}{r}$。',
          knowledgeId: 'mechanics-5-6',
          animId: 'anim-vertical-circular',
          animParams: { r: 0.6, v0: 6, m: 0.1, trackType: 0, showAcceleration: 1 },
          animLabel: '打开竖直圆模型动画',
        },
      ],
      stitchingPoints: ['用摄影曝光时间与圆弧拖影长度求平均速率代替最低点瞬时速率，再代入 $T = mg + m\\frac{v^2}{r}$。'],
      disguises: ['题目给的是“半径 $\\frac{1}{5}$ 的圆弧形径迹”，直接算 $\\Delta l = 0.12\\text{ m}$ 即可，不要被“圆弧”吓住去算弦长。'],
    },
    conditionTable: [
      {
        signal: '径迹弧长 $\\Delta l = \\frac{1}{5}r$，曝光时间 $\\Delta t = \\frac{1}{50}\\text{ s}$',
        triggeredModel: '线速度估算 $v = \\Delta l / \\Delta t$',
        hiddenTrap: '注意单位均为标准单位：m 与 s',
        firstAction: '算 $v = \\frac{0.12}{1/50} = 6\\text{ m/s}$',
      },
      {
        signal: '最低点时细线拉力 $T$，$m = 0.1\\text{ kg}, r = 0.6\\text{ m}$',
        triggeredModel: '牛顿第二定律（向心力）',
        hiddenTrap: '不要漏加重力 $mg = 1\\text{ N}$',
        firstAction: '$T = mg + m\\frac{v^2}{r} = 1 + 6 = 7\\text{ N}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：弧长除以曝光时间得 v = 6 m/s，再代最低点公式',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation: '摄影曝光时间极短（0.02 s），直接用圆弧长度除以曝光时间就是最低点线速度！',
        derivation:
          '曝光时间内小球运动的弧长为 $\\Delta l = \\frac{1}{5}r = \\frac{1}{5} \\times 0.6\\text{ m} = 0.12\\text{ m}$。\n' +
          '最低点附近速度大小约为 $v = \\frac{\\Delta l}{\\Delta t} = \\frac{0.12}{1/50}\\text{ m/s} = 6\\text{ m/s}$。\n' +
          '在最低点，由牛顿第二定律得：\n' +
          '$$T - mg = m\\frac{v^2}{r} \\implies T = 0.1 \\times 10 + 0.1 \\times \\frac{6^2}{0.6}\\,\\text{N} = 1 + 6 = 7\\,\\text{N}$$\n' +
          '故选 C。',
      },
    ],
    hintCards: [
      { level: 1, stage: '算速度', prompt: '曝光时间内走了 $\\frac{1}{5} \\times 0.6 = 0.12\\text{ m}$，除以 $\\frac{1}{50}\\text{ s}$ 得多少？' },
      { level: 2, stage: '算向心力', prompt: '把 $m = 0.1\\text{ kg}, v = 6\\text{ m/s}, r = 0.6\\text{ m}$ 代入 $m\\frac{v^2}{r}$。' },
      { level: 3, stage: '加重力', prompt: '最低点拉力 $T = mg + m\\frac{v^2}{r}$，别忘了加上 $mg = 1\\text{ N}$！' },
    ],
    microVariant: {
      title: '微变式：估算小球能否通过最高点',
      statement: '若最低点速度确实是 $6\\text{ m/s}$，该小球摆到最高点时还能保持细线绷直吗？',
      oralRequirement: '口述机械能守恒验算。',
      referenceApproach: '最高点临界速度平方为 $gr = 6\\text{ m}^2/\\text{s}^2$，所需最低点速度平方为 $5gr = 30\\text{ m}^2/\\text{s}^2$。本题 $v^2 = 36 > 30$，故能安全通过最高点！',
    },
  },
  coachScript: {
    openingMessage: '把“曝光留下的圆弧径迹”翻译成物理量：这就是 $\\Delta l$ 和 $\\Delta t$！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '估算最低点速率',
        prompt: '已知 $r = 0.6\\text{ m}$，弧长 $\\Delta l = \\frac{1}{5}r$，曝光时间 $\\Delta t = \\frac{1}{50}\\text{ s}$。速率 $v$ 约是多少？',
        expectedKeywords: ['6'],
        successFeedback: '精准！$v = 0.12 \\times 50 = 6\\text{ m/s}$。',
        diagnostics: {
          missed_condition: '$\\Delta l = 0.12\\text{ m}$。',
          wrong_model: '用 $v = \\Delta l / \\Delta t$。',
          tool_conversion_stuck: '除以 $\\frac{1}{50}$ 等于乘以 $50$。',
          calculation_slip: '$0.12 \\times 50 = 6$。',
        },
      },
      {
        id: 'cp-2',
        title: '求最低点细线拉力',
        prompt: '代入 $T - mg = m\\frac{v^2}{r}$（$m=0.1\\text{ kg}, g=10\\text{ m/s}^2$），拉力 $T$ 是多少？选哪项？',
        expectedKeywords: ['7', 'C'],
        successFeedback: '通关！$T = 1 + 6 = 7\\text{ N}$，选 C！',
        diagnostics: {
          missed_condition: '别漏掉重力 $mg = 1\\text{ N}$。',
          wrong_model: '最低点拉力向上减重力向下等于向心力。',
          tool_conversion_stuck: '$0.1 \\times 36 / 0.6 = 6\\text{ N}$。',
          calculation_slip: '$1 + 6 = 7\\text{ N}$，对应 C。',
        },
      },
    ],
    closingSummary: [
      '第一，极短曝光时间下的径迹弧长除以曝光时间即为瞬时线速度的估算值。',
      '第二，竖直圆最低点拉力等于重力加上向心力：$T = mg + mv^2/r$。',
      '第三，做完顺手核对是否超过 $5gr$，可判断能否做完整圆周运动。',
    ],
    variantQuestion: '如果把曝光时间改为 $\\frac{1}{100}\\text{ s}$，照片上留下的弧长会变为半径的几分之几？',
  },
}
