import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_06: GaokaoProblem = {
  id: 'prob-2026-shandong-06',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 6,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '外骨骼机器人斜坡匀速拉物的拉力功率增量',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-7-2', 'mechanics-4-6'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P4',
  diagramId: 'prob-2026-shandong-06',
  stem:
    '“外骨骼机器人”是一种能增强运动能力的可穿戴装置。如图所示，在倾角为 $\\theta$ 的斜坡上，某同学最多能拉着质量为 $m$ 的物体以恒定速度 $v$ 沿斜坡向上运动；穿戴“外骨骼机器人”后，最多能拉着质量为 $1.4m$ 的物体仍以相同的速度沿斜坡向上运动，绳子始终平行于斜坡，物体与斜坡之间的动摩擦因数为 $\\mu$，重力加速度大小为 $g$，则该同学穿戴装置后，拉力的功率增加了（　　）\n\n' +
    'A. $0.4mgv(\\sin\\theta + \\mu\\cos\\theta)$\n' +
    'B. $1.4mgv(\\cos\\theta + \\mu\\sin\\theta)$\n' +
    'C. $0.4mgv(\\sin\\theta - \\mu\\cos\\theta)$\n' +
    'D. $1.4mgv(\\cos\\theta - \\mu\\sin\\theta)$',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P4）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-power',
    presetParams: { P: 60000, m: 2000, f: 2000, a: 1.5, mode: 0 },
    presetDescription: '载入功率仿真，回顾匀速运动时牵引力功率 P = Fv 的计算方法',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '斜面匀速上滑受力平衡',
          textbookModule: '必修一 · 斜面模型',
          coreIdea: '绳子平行斜坡匀速上拉时，拉力 $F = mg\\sin\\theta + \\mu mg\\cos\\theta$。',
          knowledgeId: 'mechanics-4-6',
        },
        {
          name: '功率定义式 P = Fv',
          textbookModule: '必修二 · 功率',
          coreIdea: '拉力与速度同向，功率 $P = Fv$；质量增加 $\\Delta m = 0.4m$ 对应功率增量 $\\Delta P = \\Delta F \\cdot v$。',
          knowledgeId: 'mechanics-7-2',
          animId: 'anim-power',
          animParams: { P: 60000, m: 2000, f: 2000, a: 1.5, mode: 0 },
          animLabel: '打开功率动画',
        },
      ],
      stitchingPoints: [
        '将“最多能拉着匀速上滑”转化为拉力与重力下滑分力加滑动摩擦力严格平衡。',
      ],
      disguises: [
        '选项 B、D 用 $1.4m$ 混淆“功率增加了多少”与“穿戴后的总功率”，并故意对调 $\\sin\\theta$ 和 $\\cos\\theta$。',
      ],
    },
    conditionTable: [
      {
        signal: '拉着物体以恒定速度 $v$ 沿斜坡向上运动',
        triggeredModel: '平衡态 $F = mg\\sin\\theta + \\mu mg\\cos\\theta$',
        hiddenTrap: '把摩擦力的正负号写反成减号',
        firstAction: '画出重力下滑分力与沿斜面向下的滑动摩擦力',
      },
      {
        signal: '问“拉力的功率**增加了**多少”',
        triggeredModel: '$\\Delta P = P_2 - P_1$',
        hiddenTrap: '误求成穿戴后的功率 $P_2$（系数 $1.4$）',
        firstAction: '用 $\\Delta m = 1.4m - m = 0.4m$ 计算 $\\Delta P$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：由匀速平衡求出拉力增量并乘以速度 v',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '匀速上滑时重力分力和滑动摩擦力都沿斜面向下阻碍上拉，两者是“相加”不是“相减”；题目问的是“增加了”，系数是 $1.4 - 1 = 0.4$。',
        derivation:
          '穿戴前物体匀速上滑，拉力大小为 $F_1 = mg\\sin\\theta + \\mu mg\\cos\\theta$，功率 $P_1 = F_1 v = mgv(\\sin\\theta + \\mu\\cos\\theta)$。\n' +
          '穿戴后物体质量变为 $1.4m$、速度仍为 $v$，拉力功率 $P_2 = 1.4mgv(\\sin\\theta + \\mu\\cos\\theta)$。\n' +
          '故拉力的功率增加量为：\n' +
          '$$\\Delta P = P_2 - P_1 = 0.4mgv(\\sin\\theta + \\mu\\cos\\theta)$$\n' +
          '故选 A。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '斜面受力',
        prompt: '沿斜坡向上拉物体时，重力的下滑分力和滑动摩擦力方向相同还是相反？',
      },
      {
        level: 2,
        stage: '算增量',
        prompt: '题目问的是“功率增加了多少”，质量从 $m$ 变成 $1.4m$，增量系数是多少？',
      },
      {
        level: 3,
        stage: '对照选项',
        prompt: '将拉力增量乘以速度 $v$，核对三角函数与加减号。',
      },
    ],
    microVariant: {
      title: '微变式：若改为匀速沿斜坡向下控制',
      statement: '若物体沿倾角较大（$\\tan\\theta > \\mu$）的斜坡向下匀速运动，所需的控制拉力与质量关系是什么？',
      oralRequirement: '口述摩擦力方向改变后的拉力表达式。',
      referenceApproach:
        '向下运动时滑动摩擦力沿斜面向上，故平衡拉力变为 $F = mg(\\sin\\theta - \\mu\\cos\\theta)$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道力学送分题只需抓牢两点：向上拉时阻力是两项相加，且题目问的是“增加了”。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '计算功率增量',
        prompt: '质量从 $m$ 增至 $1.4m$，均以速度 $v$ 沿斜坡匀速上拉。拉力功率增加了多少？选哪一项？',
        expectedKeywords: ['0.4', 'A'],
        successFeedback: '通关！$\\Delta P = 0.4mgv(\\sin\\theta + \\mu\\cos\\theta)$，选 A。',
        diagnostics: {
          missed_condition: '题目问的是“功率增加了”，系数是 $1.4 - 1 = 0.4$。',
          wrong_model: '向上拉时下滑分力与摩擦力均向下，两项相加。',
          tool_conversion_stuck: '用 $P = Fv$ 分别写出 $P_1, P_2$ 再相减。',
          calculation_slip: '唯一正确的选项是 A。',
        },
      },
    ],
    closingSummary: [
      '第一，斜面匀速上拉时拉力为 $mg(\\sin\\theta + \\mu\\cos\\theta)$，两项阻力同向相加。',
      '第二，审题圈出“增加了”还是“变为”，避免误选总功率系数 $1.4$。',
      '第三，匀速阶段功率直接用 $P = Fv$ 求解即可。',
    ],
    variantQuestion:
      '如果改为拉着物体沿倾角较大的斜坡匀速向下走，口述括号里的加号会变成什么？',
  },
}
