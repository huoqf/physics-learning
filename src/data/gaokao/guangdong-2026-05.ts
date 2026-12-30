import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2026_05: GaokaoProblem = {
  id: 'prob-2026-guangdong-05',
  subject: 'physics',
  year: 2026,
  province: '广东',
  paper: '广东卷',
  questionNumber: 5,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '月球圆柱形阴影坑平抛着陆的初速度临界区间',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-5-2'],
  masterModelId: 'model-projectile-motion',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2026年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P2–P3',
  diagramId: 'prob-2026-guangdong-05',
  stem:
    '如图是月球上一圆柱形阴影坑竖直截面图。假定某飞行器在月面上空 $H = 1.28\\text{ km}$ 向坑中心方向以速度 $v_0$ 匀速水平飞行。在距坑边 $l = 1.2\\text{ km}$ 的 $P$ 点正上方关闭动力，此后只受月球重力，直至抵达着陆线。已知坑直径 $d = 3\\text{ km}$，月面至着陆线深度 $h = 1.6\\text{ km}$，月面重力加速度取 $g_{\\text{月}} = 1.6\\text{ m/s}^2$，飞行器可视为质点。飞行器安全到达着陆线，则 $v_0$ 的大小可能是（　　）\n\n' +
    'A. $20\\text{ m/s}$\n' +
    'B. $50\\text{ m/s}$\n' +
    'C. $110\\text{ m/s}$\n' +
    'D. $120\\text{ m/s}$',
  officialAnswer: 'B. $50\\text{ m/s}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 广东卷教师版 .pdf（P2–P3）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-projectile',
    presetParams: { v0x: 10, g: 1.6, t: 0, modelMode: 0, airResistance: 0, showProjections: 1 },
    presetDescription: '载入平抛运动仿真（g=1.6 m/s²），直观观察水平匀速与竖直自由落体的分解规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '平抛运动双边界临界分析',
          textbookModule: '必修二 · 抛体运动的规律',
          coreIdea: '关闭动力后做平抛运动，竖直自由落体 $y = \\frac{1}{2}g_{\\text{月}}t^2$，水平匀速 $x = v_0 t$；分别用“擦过左坑边”和“命中右坑底”锁定 $v_{\\min}$ 与 $v_{\\max}$。',
          knowledgeId: 'mechanics-5-2',
          animId: 'anim-projectile',
          animParams: { v0x: 10, g: 1.6, t: 0, modelMode: 0, airResistance: 0, showProjections: 1 },
          animLabel: '打开平抛运动动画',
        },
      ],
      stitchingPoints: [
        '将“安全到达坑底着陆线”转化为两条不同的几何边界约束：左侧卡月面坑口高度 $H$，右侧卡坑底总落差 $H + h$。',
      ],
      disguises: [
        '所有长度均以 $\\text{km}$ 给出，计算前必须统一换算成 $\\text{m}$；最容易把最小速度边界误算成“打到左坑底”，漏掉撞到左侧坑壁的风险。',
      ],
    },
    conditionTable: [
      {
        signal: '安全到达着陆线的最小速度边界',
        triggeredModel: '平抛恰好擦过左侧月面坑边',
        hiddenTrap: '忽略左侧坑沿遮挡，误用总高度 $H + h$ 算最小速度',
        firstAction: '竖直用 $H = 1280\\text{ m}$ 求 $t_1$，水平用 $l = 1200\\text{ m}$ 求 $v_{\\min}$',
      },
      {
        signal: '安全到达着陆线的最大速度边界',
        triggeredModel: '平抛恰好到达坑底右端边缘',
        hiddenTrap: '忘记把 $l$ 与坑宽 $d$ 相加',
        firstAction: '竖直用 $H + h = 2880\\text{ m}$ 求 $t_2$，水平用 $l + d = 4200\\text{ m}$ 求 $v_{\\max}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：精准识别左右两条平抛几何边界',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '为什么题目特意给了月面高度 $H$ 和坑深 $h$ 两个高度？因为左边界怕撞上月面左坑沿（落差 $H$、水平距 $l$），右边界怕飞过坑底右侧（落差 $H+h$、水平距 $l+d$）。先统一单位成米再算，数字特别整齐！',
        derivation:
          '统一换算为国际单位：$H = 1280\\text{ m}$，$l = 1200\\text{ m}$，$d = 3000\\text{ m}$，$h = 1600\\text{ m}$。\n' +
          '① **最小速度**：恰好擦过左侧月面坑边缘时，下落高度 $H = \\frac{1}{2}g_{\\text{月}}t_1^2$：\n' +
          '$$t_1 = \\sqrt{\\frac{2 \\times 1280}{1.6}}\\,\\text{s} = \\sqrt{1600}\\,\\text{s} = 40\\,\\text{s}$$\n' +
          '水平方向 $l = v_{\\min}t_1$，得 $v_{\\min} = \\frac{1200}{40}\\,\\text{m/s} = 30\\,\\text{m/s}$。\n' +
          '② **最大速度**：恰好落在着陆线最右端时，下落总高度 $H + h = 2880\\text{ m} = \\frac{1}{2}g_{\\text{月}}t_2^2$：\n' +
          '$$t_2 = \\sqrt{\\frac{2 \\times 2880}{1.6}}\\,\\text{s} = \\sqrt{3600}\\,\\text{s} = 60\\,\\text{s}$$\n' +
          '水平方向 $l + d = 4200\\text{ m} = v_{\\max}t_2$，得 $v_{\\max} = \\frac{4200}{60}\\,\\text{m/s} = 70\\,\\text{m/s}$。',
      },
      {
        id: 'step-2',
        title: '区间核对选出合法初速度',
        scorePoint: '结果核验',
        derivation:
          '飞行器安全到达着陆线需满足：\n' +
          '$$30\\,\\text{m/s} \\le v_0 \\le 70\\,\\text{m/s}$$\n' +
          '对照四个选项，只有 $50\\text{ m/s}$ 落在此区间内，故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '单位统一',
        prompt: '把题中的 $H, l, d, h$ 全部从 $\\text{km}$ 换算成 $\\text{m}$，方便和 $g_{\\text{月}} = 1.6\\text{ m/s}^2$ 配套计算。',
      },
      {
        level: 2,
        stage: '最小速度边界',
        prompt: '要落进坑里不撞月面，至少要恰好擦过左坑沿：下落高度是多少？水平位移是多少？',
      },
      {
        level: 3,
        stage: '最大速度边界',
        prompt: '最远能飞到着陆线最右端：总下落高度是 $H + h$，总水平位移是 $l + d$。算出 $t_2$ 和 $v_{\\max}$。',
      },
    ],
    microVariant: {
      title: '微变式：若恰以 v_0 = 30 m/s 擦过左坑沿进入坑内',
      statement: '当飞行器以 $v_0 = 30\\text{ m/s}$ 恰好擦过左侧坑沿进入坑内，它最终落在着陆线上距离左坑壁多远？',
      oralRequirement: '口述落地总时间与水平总位移减去 $l$ 的计算。',
      referenceApproach:
        '落地总时间仍为 $t_2 = 60\\text{ s}$，水平总位移 $x = 30 \\times 60 = 1800\\text{ m}$，故距左坑壁 $1800 - 1200 = 600\\text{ m}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道月球平抛题设计得很贴近航天工程，记住一句话：左边界防撞坑口，右边界防飞过坑底。先算最小速度！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求最小速度 v_min',
        prompt: '恰好擦过左侧月面坑边时，下落高度 $H = 1280\\text{ m}$，水平距离 $l = 1200\\text{ m}$，$g_{\\text{月}} = 1.6\\text{ m/s}^2$。求 $t_1$ 和 $v_{\\min}$。',
        expectedKeywords: ['40', '30'],
        successFeedback: '漂亮！$t_1 = 40\\text{ s}$，$v_{\\min} = 30\\text{ m/s}$。',
        diagnostics: {
          missed_condition: '记得把 $H = 1.28\\text{ km}$ 和 $l = 1.2\\text{ km}$ 换算为米。',
          wrong_model: '最小速度卡的是左坑沿高度 $H$，不是坑底深度 $H+h$。',
          tool_conversion_stuck: '由 $t_1 = \\sqrt{2H/g_{\\text{月}}}$ 得 $40\\text{ s}$，再用 $l/t_1$。',
          calculation_slip: '$1200 / 40 = 30\\text{ m/s}$。',
        },
      },
      {
        id: 'cp-2',
        title: '求最大速度 v_max 并选答案',
        prompt: '飞到着陆线最右端时，总高度 $2880\\text{ m}$，总水平距 $4200\\text{ m}$。求 $t_2$、$v_{\\max}$ 并选出选项。',
        expectedKeywords: ['60', '70', 'B'],
        successFeedback: '通关！$t_2 = 60\\text{ s}$，$v_{\\max} = 70\\text{ m/s}$，区间 $[30, 70]$ 内只有 B 选项 $50\\text{ m/s}$。',
        diagnostics: {
          missed_condition: '总水平位移要算上 $l + d = 4200\\text{ m}$。',
          wrong_model: '总下落高度是 $H + h = 2880\\text{ m}$。',
          tool_conversion_stuck: '$t_2 = \\sqrt{2\\times 2880/1.6} = 60\\text{ s}$，$v_{\\max} = 4200/60$。',
          calculation_slip: '$30 \\le v_0 \\le 70$，选 B。',
        },
      },
    ],
    closingSummary: [
      '第一，平抛进坑/过窗问题先把所有长度单位统一为米，再找两条极限轨迹。',
      '第二，最小速度卡左侧上沿（高度 $H$），最大速度卡右侧底沿（高度 $H + h$）。',
      '第三，利用 $t = \\sqrt{2y/g}$ 和 $v_0 = x/t$ 分别求出端点速度即得安全区间。',
    ],
    variantQuestion:
      '如果飞行器正好以最小速度 $30\\text{ m/s}$ 擦过左坑沿，口述它最终落在着陆线距左坑壁多远处？',
  },
}
