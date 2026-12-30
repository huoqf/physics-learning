import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2026_06: GaokaoProblem = {
  id: 'prob-2026-guangdong-06',
  subject: 'physics',
  year: 2026,
  province: '广东',
  paper: '广东卷',
  questionNumber: 6,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '行星对卫星潮汐“引力差值”与开普勒第三定律比值',
  topic: 'circular-gravitation',
  topicLabel: '圆周与万有引力',
  knowledgeIds: ['mechanics-6-1', 'mechanics-6-2'],
  masterModelId: 'model-gravitational-orbit',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2026年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P3–P4',
  diagramId: 'prob-2026-guangdong-06',
  stem:
    '如图所示，某行星对单个卫星表面最远点与最近点的单位质量物体的“引力差值”可近似为 $F = k\\frac{MR}{r^3}$，其中 $k$ 为常量，$M$ 为行星质量，$R$ 为卫星球体半径，$r$ 为行星中心到卫星中心的距离。两卫星 $P$ 和 $Q$ 的球体半径之比 $R_P : R_Q$ 为 $2 : 1$，它们绕该行星做匀速圆周运动的周期之比 $T_P : T_Q$ 为 $8 : 1$，该行星对卫星 $P$、$Q$ 的“引力差值”分别为 $F_P$、$F_Q$，则 $F_P : F_Q$ 为（　　）\n\n' +
    'A. $1 : 4$\n' +
    'B. $1 : 16$\n' +
    'C. $1 : 32$\n' +
    'D. $1 : 64$',
  officialAnswer: 'C. $1 : 32$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 广东卷教师版 .pdf（P3–P4）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-kepler',
    presetParams: { a: 4.5, e: 0.75, mass: 36, mode: 0, a2: 7.5, e2: 0.6 },
    presetDescription: '载入开普勒定律仿真，回顾同一中心天体下 r³ 与 T² 的正比关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '开普勒第三定律（r³ ∝ T²）',
          textbookModule: '必修二 · 行星的运动',
          coreIdea: '绕同一中心天体运行的卫星满足 $\\frac{r^3}{T^2} = \\frac{GM}{4\\pi^2} = \\text{常量}$。',
          knowledgeId: 'mechanics-6-1',
          animId: 'anim-kepler',
          animParams: { a: 4.5, e: 0.75, mass: 36, mode: 0, a2: 7.5, e2: 0.6 },
          animLabel: '打开开普勒定律动画',
        },
        {
          name: '比例代换与公式迁移',
          textbookModule: '必修二 · 万有引力定律',
          coreIdea: '将 $r^3 \\propto T^2$ 直接整体代进题给“引力差值”公式 $F = k\\frac{MR}{r^3}$，立即得 $F \\propto \\frac{R}{T^2}$。',
          knowledgeId: 'mechanics-6-2',
        },
      ],
      stitchingPoints: [
        '潮汐引力差公式分母恰好是 $r^3$，与开普勒第三定律 $\\frac{r^3}{T^2} = \\text{定值}$ 无缝咬合，不需要先开立方算 $r$！',
      ],
      disguises: [
        '新定义物理量“引力差值”看起来陌生，但题干已直接给出公式，只需整体替换 $r^3$。',
      ],
    },
    conditionTable: [
      {
        signal: '题给 $F = k\\frac{MR}{r^3}$，且绕同一行星运行',
        triggeredModel: '开普勒第三定律整体替换 $r^3$',
        hiddenTrap: '先去计算 $r_P : r_Q = 4 : 1$ 再立方容易兜弯算错',
        firstAction: '由 $G\\frac{Mm}{r^2} = m\\frac{4\\pi^2}{T^2}r$ 直接写出 $r^3 = \\frac{GMT^2}{4\\pi^2}$',
      },
      {
        signal: '$R_P : R_Q = 2 : 1$，$T_P : T_Q = 8 : 1$',
        triggeredModel: '连比求解 $F_P : F_Q$',
        hiddenTrap: '漏乘 $R_P : R_Q = 2 : 1$ 误选 D',
        firstAction: '算 $\\frac{F_P}{F_Q} = \\frac{R_P}{R_Q}\\cdot\\left(\\frac{T_Q}{T_P}\\right)^2$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：用开普勒第三定律整体替换分母 r³',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '看到公式分母正好是 $r^3$，而条件给的是周期比 $T_P : T_Q$，立刻想到开普勒第三定律 $r^3 = \\frac{GMT^2}{4\\pi^2}$，连开方都不用做就能一步代换！',
        derivation:
          '两卫星绕同一行星做匀速圆周运动，由万有引力提供向心力：\n' +
          '$$G\\frac{Mm}{r^2} = m\\frac{4\\pi^2}{T^2}r \\implies r^3 = \\frac{GMT^2}{4\\pi^2}$$\n' +
          '代入题给“引力差值”公式 $F = k\\frac{MR}{r^3}$ 得：\n' +
          '$$F = \\frac{4\\pi^2 k}{G}\\cdot\\frac{R}{T^2} \\propto \\frac{R}{T^2}$$',
      },
      {
        id: 'step-2',
        title: '代入比例求出 F_P : F_Q',
        scorePoint: '比例计算',
        derivation:
          '由于 $k$、$M$、$G$ 均相同：\n' +
          '$$\\frac{F_P}{F_Q} = \\frac{R_P}{R_Q} \\cdot \\left(\\frac{T_Q}{T_P}\\right)^2 = \\frac{2}{1} \\times \\left(\\frac{1}{8}\\right)^2 = \\frac{2}{64} = \\frac{1}{32}$$\n' +
          '故选 C。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '找桥梁',
        prompt: '公式里出现了 $r^3$，题目给的是 $T_P : T_Q = 8 : 1$。哪条定律直接连接 $r^3$ 和 $T^2$？',
      },
      {
        level: 2,
        stage: '整体代换',
        prompt: '直接用 $\\frac{r_P^3}{r_Q^3} = \\frac{T_P^2}{T_Q^2}$ 算出 $r^3$ 的比值，不要先开立方！',
      },
      {
        level: 3,
        stage: '别漏半径比',
        prompt: '代入 $\\frac{F_P}{F_Q} = \\frac{R_P}{R_Q} \\cdot \\frac{r_Q^3}{r_P^3}$，算出最终比值。',
      },
    ],
    microVariant: {
      title: '微变式：若改为比较卫星轨道半径之比 r_P : r_Q',
      statement: '在题中 $T_P : T_Q = 8 : 1$ 的条件下，求两卫星的轨道半径之比 $r_P : r_Q$。',
      oralRequirement: '口述 $r_P^3 : r_Q^3$ 开立方后的数值比。',
      referenceApproach:
        '$\\frac{r_P^3}{r_Q^3} = \\left(\\frac{8}{1}\\right)^2 = 64$，开立方得 $r_P : r_Q = 4 : 1$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道天体信息题看起来新颖，其实把 $r^3$ 整体换成 $T^2$ 就能一行出答案！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '计算 r³ 的比值',
        prompt: '两卫星绕同一行星运行，周期比 $T_P : T_Q = 8 : 1$。由开普勒第三定律，$r_P^3 : r_Q^3$ 是多少？',
        expectedKeywords: ['64'],
        successFeedback: '漂亮！$r_P^3 : r_Q^3 = T_P^2 : T_Q^2 = 64 : 1$。',
        diagnostics: {
          missed_condition: '两卫星绕的是同一颗中心行星。',
          wrong_model: '开普勒第三定律是 $r^3 \\propto T^2$。',
          tool_conversion_stuck: '直接算 $8^2 = 64$。',
          calculation_slip: '$r_P^3 : r_Q^3 = 64 : 1$。',
        },
      },
      {
        id: 'cp-2',
        title: '求引力差值之比',
        prompt: '已知 $R_P : R_Q = 2 : 1$，代入 $F = k\\frac{MR}{r^3}$ 求 $F_P : F_Q$，选哪一项？',
        expectedKeywords: ['32', 'C'],
        successFeedback: '通关！$\\frac{2}{1} \\times \\frac{1}{64} = \\frac{1}{32}$，选 C。',
        diagnostics: {
          missed_condition: '别忘了乘上半径之比 $R_P : R_Q = 2 : 1$。',
          wrong_model: '$F$ 与 $R$ 成正比，与 $r^3$ 成反比。',
          tool_conversion_stuck: '$\\frac{F_P}{F_Q} = \\frac{R_P}{R_Q} \\cdot \\frac{r_Q^3}{r_P^3}$。',
          calculation_slip: '$2 / 64 = 1 / 32$，对应 C。',
        },
      },
    ],
    closingSummary: [
      '第一，看到公式里有 $r^3$ 而条件给周期 $T$，第一时间用开普勒第三定律 $r^3 \\propto T^2$ 整体替换。',
      '第二，做比例题时先把 $F$ 化简成只含可变物理量的形式 $F \\propto \\frac{R}{T^2}$，再代数值最不容易漏项。',
      '第三，注意分子和分母的角标顺序别写反。',
    ],
    variantQuestion:
      '如果题目直接问两卫星的轨道半径之比 $r_P : r_Q$，口述结果是多少？',
  },
}
