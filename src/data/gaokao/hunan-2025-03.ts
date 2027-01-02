import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2025_03: GaokaoProblem = {
  id: 'prob-2025-hunan-03',
  subject: 'physics',
  year: 2025,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 3,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '半圆柱体透明介质折射与圆弧面全反射条件判断',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['optics-1-2', 'optics-1-3'],
  masterModelId: 'model-optics-refraction',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2025年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P2–P3',
  diagramId: 'prob-2025-hunan-03',
  stem:
    '如图，$ABC$ 为半圆柱体透明介质的横截面，$AC$ 为直径，$B$ 为 $\\widehat{ABC}$ 的中点。真空中一束单色光从 $AC$ 边射入介质，入射点为 $A$ 点，折射光直接由 $B$ 点出射。不考虑光的多次反射，下列说法正确的是（　　）\n\n' +
    'A. 入射角 $\\theta$ 小于 $45^\\circ$\n' +
    'B. 该介质折射率大于 $\\sqrt{2}$\n' +
    'C. 增大入射角，该单色光在 $\\widehat{BC}$ 上可能发生全反射\n' +
    'D. 减小入射角，该单色光在 $\\widehat{AB}$ 上可能发生全反射',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖南卷教师版 .pdf（P2–P3）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-total-reflection',
    presetParams: { mode: 0, theta1: 50, depth: 2, n: 1.35 },
    presetDescription: '载入全反射与临界角仿真，观察折射率与全反射临界角 sin C = 1/n 的关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '光的折射定律与半圆几何',
          textbookModule: '选择性必修一 · 光的折射',
          coreIdea: '由半圆直径 $AC$ 与弧中点 $B$ 可知弦 $AB$ 与竖直法线夹角（折射角）为 $45^\\circ$，结合 $n = \\frac{\\sin\\theta}{\\sin 45^\\circ}$ 与 $n > 1$ 得范围。',
          knowledgeId: 'optics-1-2',
        },
        {
          name: '全反射条件与圆弧面法线',
          textbookModule: '选择性必修一 · 全反射',
          coreIdea: '圆弧面上任意一点的法线都过圆心 $O$。由临界角 $\\sin C = \\frac{1}{n} > \\frac{\\sqrt{2}}{2}$ 知 $C > 45^\\circ$，因此只有入射角大于 $45^\\circ$ 的位置才可能全反射。',
          knowledgeId: 'optics-1-3',
          animId: 'anim-total-reflection',
          animParams: { mode: 0, theta1: 50, depth: 2, n: 1.35 },
          animLabel: '打开全反射与临界角动画',
        },
      ],
      stitchingPoints: [
        '在半圆内，$A$ 点折射光打到圆弧上任意点 $P$ 时，因 $OA = OP$ 组成等腰三角形，$P$ 点入射角与 $A$ 点折射角 $r$ 互余，恒等于 $90^\\circ - r$！',
      ],
      disguises: [
        '题目没有直接给折射率数值，而是通过“$n > 1$”和“$\\sin\\theta \\le 1$”夹出 $1 < n < \\sqrt{2}$、$C > 45^\\circ$ 的隐含不等式。',
      ],
    },
    conditionTable: [
      {
        signal: '$AC$ 为直径，$B$ 为弧中点，光线从 $A$ 射至 $B$',
        triggeredModel: '等腰直角三角形几何 + 折射定律',
        hiddenTrap: '法线垂直于 $AC$，故折射角 $r = 45^\\circ$',
        firstAction: '写出 $n = \\frac{\\sin\\theta}{\\sin 45^\\circ} = \\sqrt{2}\\sin\\theta$',
      },
      {
        signal: '增大或减小入射角，判断在 $BC$ 或 $AB$ 弧上能否全反射',
        triggeredModel: '全反射临界角 $\\sin C = \\frac{1}{n}$',
        hiddenTrap: '误以为增大入射角折射角更大就更容易全反射（实际上 $OA = OP$ 使圆弧处入射角变小）',
        firstAction: '先由 $1 < n < \\sqrt{2}$ 得 $C > 45^\\circ$；再利用等腰 $\\triangle OAP$ 比较新折射角与 $45^\\circ$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由折射定律锁定 θ 与 n 的范围',
        scorePoint: '2 分',
        derivation:
          '设圆心为 $O$。因 $AC$ 为直径、$B$ 为半圆弧中点，故 $OB \\perp AC$ 且 $OA = OB$，折射角 $r = \\angle OAB = 45^\\circ$。\n' +
          '由折射定律 $n = \\frac{\\sin\\theta}{\\sin 45^\\circ} = \\sqrt{2}\\sin\\theta$。\n' +
          '因为介质折射率 $n > 1$ 且 $\\sin\\theta < 1$，所以：\n' +
          '$$\\frac{\\sqrt{2}}{2} < \\sin\\theta < 1 \\implies \\theta > 45^\\circ, \\quad 1 < n < \\sqrt{2}$$\n' +
          '故 A、B 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：利用等腰三角形证明圆弧面入射角与临界角的关系',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '圆弧面全反射题最怕瞎画法线！只要连半径 $OP$，等腰三角形 $OAP$ 立刻给出“圆弧面入射角等于 $A$ 点折射角 $r$”这个神仙结论（注：对垂直直径的法线夹角为 $r$，由 $\\angle OAP = 90^\\circ - r$ 得圆弧入射角 $\\angle OPA = 90^\\circ - r$）！',
        derivation:
          '由 $1 < n < \\sqrt{2}$ 得全反射临界角满足 $\\sin C = \\frac{1}{n} > \\frac{\\sqrt{2}}{2}$，即 $C > 45^\\circ$。\n' +
          '设光线射至圆弧上某点 $P$，法线沿半径 $OP$。在等腰 $\\triangle OAP$ 中，$\\angle OPA = \\angle OAP = 90^\\circ - r$（其中 $r$ 为 $A$ 点处折射角）。\n' +
          '- 增大入射角 $\\theta$ 时，$r$ 增大并大于 $45^\\circ$，光线射到 $\\widehat{BC}$ 上，此时圆弧入射角 $90^\\circ - r < 45^\\circ < C$，不可能发生全反射，C 错误。\n' +
          '- 减小入射角 $\\theta$ 时，$r$ 减小并小于 $45^\\circ$，光线射到 $\\widehat{AB}$ 上，此时圆弧入射角 $90^\\circ - r > 45^\\circ$，有可能大于临界角 $C$ 而发生全反射，D 正确。\n' +
          '故选 D。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '几何读角',
        prompt: '在 $A$ 点处法线垂直于直径 $AC$，而 $B$ 是半圆弧中点，折射光线 $AB$ 与法线的夹角（折射角）是多少度？',
      },
      {
        level: 2,
        stage: '不等式范围',
        prompt: '利用 $n = \\frac{\\sin\\theta}{\\sin 45^\\circ}$ 以及 $n > 1$、$\\sin\\theta < 1$，求出 $\\theta$、$n$ 和临界角 $C$ 的范围。',
      },
      {
        level: 3,
        stage: '圆弧入射角',
        prompt: '连接圆心 $O$ 与光线打在圆弧上的点 $P$，等腰 $\\triangle OAP$ 中 $\\angle OPA = 90^\\circ - r$。要使它超过 $C > 45^\\circ$，应增大还是减小 $\\theta$？',
      },
    ],
    microVariant: {
      title: '微变式：若要求光线在圆弧面恰好不射出（临界）',
      statement: '若某种单色光从 $A$ 点以 $\\theta = 60^\\circ$ 射入，折射光线恰好射至 $B$ 点，求该介质的折射率和临界角的正弦值。',
      oralRequirement: '口述计算步骤与结果。',
      referenceApproach:
        '$n = \\frac{\\sin 60^\\circ}{\\sin 45^\\circ} = \\frac{\\sqrt{6}}{2}$，临界角正弦 $\\sin C = \\frac{1}{n} = \\frac{\\sqrt{6}}{3}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道半圆光学题几何非常漂亮！先抓住 $B$ 是半圆弧中点，把 $A$ 点的折射角和折射率范围算出来。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求折射率 n 与临界角 C 范围',
        prompt: '$A$ 点折射角是 $45^\\circ$，由 $n = \\frac{\\sin\\theta}{\\sin 45^\\circ} = \\sqrt{2}\\sin\\theta$，结合 $\\sin\\theta < 1$ 和 $n > 1$，临界角 $C$ 大于还是小于 $45^\\circ$？',
        expectedKeywords: ['大于', '45'],
        successFeedback: '精准！因为 $n < \\sqrt{2}$，所以 $\\sin C = \\frac{1}{n} > \\frac{\\sqrt{2}}{2}$，即 $C > 45^\\circ$。',
        diagnostics: {
          missed_condition: '光线能从空气射入介质且发生偏折，必有 $n > 1$ 且 $\\sin\\theta < 1$。',
          wrong_model: '折射率越大临界角越小，这里是 $n < \\sqrt{2}$。',
          tool_conversion_stuck: '代入 $\\sin C = \\frac{1}{n} > \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$。',
          calculation_slip: '核对 $\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$。',
        },
      },
      {
        id: 'cp-2',
        title: '判定哪个弧面可能全反射',
        prompt: '圆弧上点 $P$ 处入射角等于 $90^\\circ - r$。想让它大于 $45^\\circ$，应该增大还是减小入射角 $\\theta$？对应哪个弧面？',
        expectedKeywords: ['减小', 'AB', 'D'],
        successFeedback: '通关！减小 $\\theta$ 使 $r < 45^\\circ$，圆弧入射角 $> 45^\\circ$，可能在 $\\widehat{AB}$ 上全反射，选 D。',
        diagnostics: {
          missed_condition: '记住圆弧面的法线是半径 $OP$，不是竖直线！',
          wrong_model: '减小 $\\theta$ 时折射角 $r$ 减小，光线偏向法线左侧即打在 $\\widehat{AB}$ 上。',
          tool_conversion_stuck: '利用等腰三角形 $OA = OP$，底角 $\\angle OPA = \\angle OAP = 90^\\circ - r$。',
          calculation_slip: '核对选项字母为 D。',
        },
      },
    ],
    closingSummary: [
      '第一，半圆或圆形介质题先用半径作法线，利用等腰三角形 $OA=OP$ 把圆弧入射角转化成底角。',
      '第二，由 $\\sin\\theta \\le 1$ 结合几何折射角常能直接卡出折射率上限与临界角下限。',
      '第三，光由空气斜射入半圆直径端 $A$ 时，只有减小入射角才会使圆弧面上的入射角变大。',
    ],
    variantQuestion:
      '如果将半圆换成折射率 $n = 2$ 的介质，从 $A$ 点射向 $B$ 点的光线在 $B$ 点会发生全反射吗？',
  },
}
