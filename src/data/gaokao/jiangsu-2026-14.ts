import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2026_14: GaokaoProblem = {
  id: 'prob-2026-jiangsu-14',
  subject: 'physics',
  year: 2026,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 14,
  totalScore: 8,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '拱形桥最高点汽车向心加速度与切向/法向合力合成',
  topic: 'circular-gravitation',
  topicLabel: '圆周与万有引力',
  knowledgeIds: ['mechanics-5-5', 'mechanics-5-6'],
  masterModelId: 'model-circular-critical',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2026年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P8–P9',
  diagramId: 'prob-2026-jiangsu-14',
  stem:
    '如图所示，质量为 $2\\times 10^3\\text{ kg}$ 的汽车驶上圆弧半径为 $20\\text{ m}$ 的拱形桥，通过桥的最高点时汽车速度大小为 $10\\text{ m/s}$，牵引力为 $2\\times 10^3\\text{ N}$，所受阻力为 $1\\times 10^3\\text{ N}$。求在桥面最高点处，汽车：\n' +
    '（1）向心加速度的大小 $a_n$；\n' +
    '（2）所受合力的大小 $F$。',
  officialAnswer:
    '（1）$5\\text{ m/s}^2$；\n' +
    '（2）$1000\\sqrt{101}\\text{ N}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 江苏卷教师版 .pdf（P8–P9）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-vertical-circular',
    presetParams: { r: 3, v0: 5, m: 1, trackType: 0, showAcceleration: 1 },
    presetDescription: '载入竖直圆周运动仿真，回顾最高点向心加速度 a_n = v²/R 与法向合力计算',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '向心加速度公式',
          textbookModule: '必修二 · 向心加速度',
          coreIdea: '最高点处向心加速度大小 $a_n = \\frac{v^2}{R} = \\frac{10^2}{20} = 5\\text{ m/s}^2$，方向竖直向下。',
          knowledgeId: 'mechanics-5-5',
          animId: 'anim-vertical-circular',
          animParams: { r: 3, v0: 5, m: 1, trackType: 0, showAcceleration: 1 },
          animLabel: '打开竖直圆周运动动画',
        },
        {
          name: '非匀速圆周运动正交合力合成',
          textbookModule: '必修二 · 生活中的圆周运动',
          coreIdea: '汽车同时有切向加速度（水平方向 $F_x = F_{\\text{牵}} - f$）和法向加速度（竖直方向 $F_y = ma_n$），总合力必须勾股合成 $F = \\sqrt{F_x^2 + F_y^2}$！',
          knowledgeId: 'mechanics-5-6',
        },
      ],
      stitchingPoints: [
        '将变速拱桥运动拆分为互相垂直的水平切向（牵引力减阻力）和竖直法向（向心力 $ma_n$）。',
      ],
      disguises: [
        '最经典的失分点是把“合力”当成“向心力”，直接答 $1\\times 10^4\\text{ N}$ 而漏掉了水平切向净力 $1\\times 10^3\\text{ N}$！',
      ],
    },
    conditionTable: [
      {
        signal: '圆弧半径 $R = 20\\text{ m}$，最高点速度 $v = 10\\text{ m/s}$',
        triggeredModel: '$a_n = \\frac{v^2}{R}$',
        hiddenTrap: '忘记把速度平方',
        firstAction: '算 $a_n = \\frac{100}{20} = 5\\text{ m/s}^2$',
      },
      {
        signal: '牵引力 $2\\times 10^3\\text{ N}$，阻力 $1\\times 10^3\\text{ N}$，求**所受合力**',
        triggeredModel: '切向力与法向力正交合成',
        hiddenTrap: '只算向心力 $F_y = 1\\times 10^4\\text{ N}$ 漏掉水平切向力 $F_x$',
        firstAction: '算 $F_x = 10^3\\text{ N}$、$F_y = 10^4\\text{ N}$，再开根号',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：计算最高点向心加速度',
        scorePoint: '3 分',
        derivation:
          '在拱形桥最高点处，向心加速度大小为：\n' +
          '$$a_n = \\frac{v^2}{R} = \\frac{10^2}{20}\\,\\text{m/s}^2 = 5\\,\\text{m/s}^2$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：切向力与法向力互相垂直，须做矢量合成',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '题目专门给了牵引力和阻力，且二者不相等，说明汽车不是匀速过桥！这时“总合力”等于水平切向净力与竖直向心力的勾股合成，而不是只有向心力。',
        derivation:
          '在桥面最高点处，水平切向方向合力大小为：\n' +
          '$$F_x = F_{\\text{牵}} - f = 2\\times 10^3\\,\\text{N} - 1\\times 10^3\\,\\text{N} = 1\\times 10^3\\,\\text{N}$$\n' +
          '竖直法向方向合力（即向心力）大小为：\n' +
          '$$F_y = ma_n = 2\\times 10^3 \\times 5\\,\\text{N} = 1\\times 10^4\\,\\text{N}$$\n' +
          '由于 $F_x$ 与 $F_y$ 相互垂直，汽车所受合力的大小为：\n' +
          '$$F = \\sqrt{F_x^2 + F_y^2} = \\sqrt{(1\\times 10^3)^2 + (1\\times 10^4)^2}\\,\\text{N} = 1000\\sqrt{101}\\,\\text{N}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '算向心加速度',
        prompt: '用 $a_n = \\frac{v^2}{R}$ 直接代入 $v = 10\\text{ m/s}$、$R = 20\\text{ m}$ 计算。',
      },
      {
        level: 2,
        stage: '两方向分解',
        prompt: '最高点处水平方向的净力 $F_x$ 是多少？竖直方向的向心力 $F_y = ma_n$ 是多少？',
      },
      {
        level: 3,
        stage: '矢量合成',
        prompt: '提取公因数 $1000\\text{ N}$ 后用勾股定理 $\\sqrt{1^2 + 10^2}$ 计算总合力。',
      },
    ],
    microVariant: {
      title: '微变式：此时桥面对汽车的支持力是多少',
      statement: '若取重力加速度 $g = 10\\text{ m/s}^2$，求汽车通过最高点时桥面对汽车的支持力大小。',
      oralRequirement: '口述竖直方向牛顿第二定律 $mg - F_N = ma_n$ 的结果。',
      referenceApproach:
        '$mg - F_N = ma_n \\implies F_N = m(g - a_n) = 2\\times 10^3 \\times (10 - 5)\\,\\text{N} = 1\\times 10^4\\,\\text{N}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道拱桥大题最容易白丢 5 分的地方就是把“合力”误当成“向心力”。记住牵引力大于阻力，还有水平切向力！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '计算 a_n 和总合力 F',
        prompt: '先算出向心加速度 $a_n$；再把水平净力 $F_x = 10^3\\text{ N}$ 和竖直向心力 $F_y = ma_n$ 勾股合成，求总合力 $F$。',
        expectedKeywords: ['5', '101'],
        successFeedback: '满分通关！$a_n = 5\\text{ m/s}^2$，$F = 1000\\sqrt{101}\\text{ N}$！',
        diagnostics: {
          missed_condition: '牵引力 $2\\times 10^3\\text{ N}$ 大于阻力 $1\\times 10^3\\text{ N}$，水平方向有切向净力。',
          wrong_model: '非匀速圆周运动总合力为 $\\sqrt{F_x^2 + F_y^2}$。',
          tool_conversion_stuck: '提公因数 $1000$ 得 $1000\\sqrt{1^2 + 10^2}$。',
          calculation_slip: '$a_n = 5\\text{ m/s}^2$，$F = 1000\\sqrt{101}\\text{ N}$。',
        },
      },
    ],
    closingSummary: [
      '第一，拱桥最高点向心加速度大小 $a_n = \\frac{v^2}{R}$，方向竖直向下。',
      '第二，只要速率在变化，总合力就**不等于**向心力，必须把切向力与法向力勾股合成。',
      '第三，大数开方先提公因数（如 $10^3$），心算 $\\sqrt{1^2 + 10^2} = \\sqrt{101}$ 又快又稳。',
    ],
    variantQuestion:
      '取 $g = 10\\text{ m/s}^2$，口述此时桥面对汽车的支持力是多少牛？',
  },
}
