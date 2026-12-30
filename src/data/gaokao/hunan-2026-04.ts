import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2026_04: GaokaoProblem = {
  id: 'prob-2026-hunan-04',
  subject: 'physics',
  year: 2026,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 4,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '二维平面点波源简谐横波的波程差与波长多解判定',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['vibration-2-1'],
  masterModelId: 'model-harmonic-wave',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2026年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P2–P3',
  diagramId: 'prob-2026-hunan-04',
  stem:
    '如图，均匀介质中有且仅有一个点波源产生简谐横波在 $xy$ 平面内传播，$A(4, 3)$、$B(4, 0)$ 在 $xy$ 平面内。某时刻，$A$ 处质点位于波峰，$B$ 处质点位于波谷。下列说法正确的是（　　）\n\n' +
    'A. 若波源在 $(0, 0)$ 处，波长可能为 $1\\text{ m}$\n' +
    'B. 若波源在 $(0, 0)$ 处，波长可能为 $2\\text{ m}$\n' +
    'C. 若波源在 $(0, 3)$ 处，波长可能为 $3\\text{ m}$\n' +
    'D. 若波源在 $(0, 3)$ 处，波长可能为 $4\\text{ m}$',
  officialAnswer: 'B',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖南卷教师版 .pdf（P2–P3）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-mechanical-wave',
    presetParams: { A: 2, f: 1, v: 2, mode: 0, showLinks: 1, showLambda: 1 },
    presetDescription: '载入机械波传播仿真，直观观察波峰到波谷的最小距离为半波长 λ/2',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '波峰与波谷的波程差条件',
          textbookModule: '选择性必修一 · 波的描述',
          coreIdea: '同一时刻位于波峰和波谷的两质点，到同一个点波源的距离差必为半波长的奇数倍：$\\Delta r = \\left(n + \\frac{1}{2}\\right)\\lambda$（$n = 0, 1, 2, \\dots$）。',
          knowledgeId: 'vibration-2-1',
          animId: 'anim-mechanical-wave',
          animParams: { A: 2, f: 1, v: 2, mode: 0, showLinks: 1, showLambda: 1 },
          animLabel: '打开机械波传播动画',
        },
      ],
      stitchingPoints: [
        '将二维平面坐标几何（3-4-5 直角三角形）与一维波程差公式衔接起来。',
      ],
      disguises: [
        '题干把波源位置分别放在 $(0, 0)$ 与 $(0, 3)$，对称性使两种情况的波程差完全相同（都是 $5 - 4 = 1\\text{ m}$）。',
      ],
    },
    conditionTable: [
      {
        signal: '有且仅有一个点波源，某时刻 $A$ 在波峰、$B$ 在波谷',
        triggeredModel: '波程差为半波长奇数倍',
        hiddenTrap: '把 $A$、$B$ 两点间的直线距离 $3\\text{ m}$ 误当作波程差',
        firstAction: '分别算 $r_A$、$r_B$，取 $|r_A - r_B| = \\left(n + \\frac{1}{2}\\right)\\lambda$',
      },
      {
        signal: '波源在 $(0, 0)$ 或 $(0, 3)$',
        triggeredModel: '勾股定理求距离',
        hiddenTrap: '忽略“$n$ 必须是非负整数”的整数约束',
        firstAction: '由 $3^2 + 4^2 = 5^2$ 得两种情况均 $\\Delta r = 1\\text{ m}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '计算两种波源位置下的波程差 Δr',
        scorePoint: '几何计算',
        derivation:
          '当波源在 $(0, 0)$ 时，$r_A = \\sqrt{4^2 + 3^2}\\,\\text{m} = 5\\,\\text{m}$，$r_B = 4\\,\\text{m}$，波程差 $\\Delta r = |r_A - r_B| = 1\\,\\text{m}$。\n' +
          '当波源在 $(0, 3)$ 时，$r_A\' = 4\\,\\text{m}$，$r_B\' = \\sqrt{4^2 + 3^2}\\,\\text{m} = 5\\,\\text{m}$，波程差同样为 $\\Delta r = 1\\,\\text{m}$。',
      },
      {
        id: 'step-2',
        title: '胜负手：由半波长奇数倍筛选合法波长',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '波源在二维平面发出同心圆波前，决定 $A$、$B$ 相位差的是“到波源的距离差”而非 $AB$ 间距；锁定 $\\Delta r = 1\\text{ m}$ 后代入 $\\lambda = \\frac{2}{2n+1}\\text{ m}$ 逐个检验整数解。',
        derivation:
          '同一时刻 $A$ 在波峰、$B$ 在波谷，故波程差满足：\n' +
          '$$\\Delta r = \\left(n + \\frac{1}{2}\\right)\\lambda \\quad (n = 0, 1, 2, \\dots)$$\n' +
          '代入 $\\Delta r = 1\\text{ m}$ 得 $\\lambda = \\frac{2}{2n+1}\\,\\text{m}$。\n' +
          '依次取 $n = 0, 1, 2, \\dots$，可能的波长为 $2\\,\\text{m},\\, \\frac{2}{3}\\,\\text{m},\\, \\frac{2}{5}\\,\\text{m}, \\dots$\n' +
          '对照四个选项：只有 $2\\text{ m}$ 对应 $n = 0$ 满足条件，故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '波程差概念',
        prompt: '二维点波源的波面是同心圆，决定 $A$、$B$ 反相的是 $AB$ 间距还是 $|r_A - r_B|$？',
      },
      {
        level: 2,
        stage: '距离计算',
        prompt: '分别计算波源在 $(0, 0)$ 和 $(0, 3)$ 时，点 $A(4, 3)$ 与 $B(4, 0)$ 到波源的距离差。',
      },
      {
        level: 3,
        stage: '整数筛选',
        prompt: '将 $\\Delta r = 1\\text{ m}$ 代入 $\\left(n + \\frac{1}{2}\\right)\\lambda = \\Delta r$，检验 $n = 0, 1, 2$ 时哪个选项能匹配。',
      },
    ],
    microVariant: {
      title: '微变式：若 A、B 同时位于波峰',
      statement: '若某时刻 $A$、$B$ 两质点均位于波峰，波源仍在 $(0, 0)$，最大可能波长是多少？',
      oralRequirement: '口述同相点的波程差条件与最大波长。',
      referenceApproach:
        '同相点满足 $\\Delta r = n\\lambda$（$n = 1, 2, \\dots$），代入 $\\Delta r = 1\\text{ m}$ 得 $\\lambda = \\frac{1}{n}\\text{ m}$，故最大可能波长为 $1\\text{ m}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道波动题有一个超级经典的小陷阱：千万别拿 $AB$ 线段长 $3\\text{ m}$ 当波程差。先算出波源在 $(0, 0)$ 时 $A$、$B$ 到波源的距离差！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '计算波程差 Δr',
        prompt: '波源在 $(0, 0)$ 时，$A(4, 3)$ 和 $B(4, 0)$ 到波源的距离各是多少？波程差 $\\Delta r$ 等于多少？',
        expectedKeywords: ['5', '4', '1'],
        successFeedback: '精准！$r_A = 5\\text{ m}$、$r_B = 4\\text{ m}$，所以 $\\Delta r = 1\\text{ m}$；波源在 $(0, 3)$ 时波程差也是 $1\\text{ m}$。',
        diagnostics: {
          missed_condition: '决定相位差的是两质点到波源的距离之差，不是 $AB$ 间距 $3\\text{ m}$。',
          wrong_model: '用勾股定理求 $A$ 到波源距离 $\\sqrt{4^2 + 3^2}$。',
          tool_conversion_stuck: '分别计算 $r_A$、$r_B$ 再作差 $|r_A - r_B|$。',
          calculation_slip: '$5 - 4 = 1\\text{ m}$。',
        },
      },
      {
        id: 'cp-2',
        title: '筛选合法波长',
        prompt: '$A$ 在波峰、$B$ 在波谷，满足 $\\Delta r = (n + \\frac{1}{2})\\lambda$。代入 $\\Delta r = 1\\text{ m}$，哪个选项正确？',
        expectedKeywords: ['2', 'B'],
        successFeedback: '通关！当 $n = 0$ 时 $\\lambda = 2\\text{ m}$，唯一符合，选 B。',
        diagnostics: {
          missed_condition: '$n$ 必须是非负整数（$0, 1, 2, \\dots$）。',
          wrong_model: '波峰到波谷差半波长的奇数倍，不是整波长。',
          tool_conversion_stuck: '把选项代入 $\\lambda = \\frac{2}{2n+1}$ 看 $n$ 是否为整数。',
          calculation_slip: '$n = 0$ 得 $\\lambda = 2\\text{ m}$，对应 B。',
        },
      },
    ],
    closingSummary: [
      '第一，二维波源问题必须计算到波源的距离差 $|r_A - r_B|$，不能误用两点间距。',
      '第二，波峰配波谷对应半波长的奇数倍 $\\Delta r = (n + \\frac{1}{2})\\lambda$。',
      '第三，反解出 $\\lambda = \\frac{2\\Delta r}{2n+1}$ 后，依次代整数 $n = 0, 1, 2$ 核对选项最不易漏。',
    ],
    variantQuestion:
      '如果题目改为 $A$、$B$ 同时在波峰，波源仍在 $(0, 0)$，口述最大可能波长是多少？',
  },
}
