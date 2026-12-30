import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2026_05: GaokaoProblem = {
  id: 'prob-2026-hunan-05',
  subject: 'physics',
  year: 2026,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 5,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '双电池组单接与串联接入的闭合电路欧姆定律求解',
  topic: 'electrostatics-circuits',
  topicLabel: '电场与恒定电流',
  knowledgeIds: ['electricity-2-3'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2026年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P3',
  diagramId: 'prob-2026-hunan-05',
  stem:
    '如图，电阻 $R$ 的阻值为 $10\\,\\Omega$，电流表为理想电表，两个电池组完全相同。若将 $a$、$b$ 端分别接入 $d$、$e$ 端，电流表示数为 $1.0\\text{ A}$；若将 $a$、$c$ 端分别接入 $d$、$e$ 端，电流表示数为 $1.5\\text{ A}$。则单个电池组的电动势和内阻分别为（　　）\n\n' +
    'A. $15\\text{ V}$，$5\\,\\Omega$\n' +
    'B. $15\\text{ V}$，$10\\,\\Omega$\n' +
    'C. $30\\text{ V}$，$5\\,\\Omega$\n' +
    'D. $30\\text{ V}$，$10\\,\\Omega$',
  officialAnswer: 'A. $15\\text{ V}$，$5\\,\\Omega$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖南卷教师版 .pdf（P3）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-closed-circuit',
    presetParams: { EMF: 6, r: 2, R: 10, mode: 1, highlightLoss: 0 },
    presetDescription: '载入闭合电路欧姆定律仿真，观察外电阻 R、内阻 r 与回路电流 I 的关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '闭合电路欧姆定律',
          textbookModule: '必修三 · 闭合电路的欧姆定律',
          coreIdea: '单电源闭合回路满足 $E = I(R + r)$；两个相同电池组同向串联时总电动势为 $2E$，总内阻为 $2r$。',
          knowledgeId: 'electricity-2-3',
          animId: 'anim-closed-circuit',
          animParams: { EMF: 6, r: 2, R: 10, mode: 1, highlightLoss: 0 },
          animLabel: '打开闭合电路欧姆定律动画',
        },
      ],
      stitchingPoints: [
        '通过改变接线端（单接 $a,b$ 与串联 $a,c$）构造两个独立方程，联立求解未知数 $E$ 与 $r$。',
      ],
      disguises: [
        '两个电池组串联时电动势加倍，但内阻也同时加倍，容易漏掉内阻的系数 $2$。',
      ],
    },
    conditionTable: [
      {
        signal: '$a$、$b$ 接 $d$、$e$ 时，$I_1 = 1.0\\text{ A}$',
        triggeredModel: '单电池组闭合电路',
        hiddenTrap: '电流表为理想电表，无分压内阻',
        firstAction: '列 $E = 1.0(10 + r)$',
      },
      {
        signal: '$a$、$c$ 接 $d$、$e$ 时，$I_2 = 1.5\\text{ A}$',
        triggeredModel: '双电池组串联闭合电路',
        hiddenTrap: '误以为总内阻仍为 $r$，导致算错 $r$',
        firstAction: '列 $2E = 1.5(10 + 2r)$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：串联电源时电动势与内阻同步加倍',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '为什么两节电池串联电流只从 $1.0\\text{ A}$ 涨到 $1.5\\text{ A}$ 而没翻倍到 $2.0\\text{ A}$？正是因为内阻也跟着变成了 $2r$，把这一点写进第二个方程即可一键求解。',
        derivation:
          '设单个电池组的电动势为 $E$，内阻为 $r$。\n' +
          '当 $a$、$b$ 接 $d$、$e$ 时，仅接入单个电池组：\n' +
          '$$E = I_1(R + r) = 1.0(10 + r)$$\n' +
          '当 $a$、$c$ 接 $d$、$e$ 时，两个相同电池组同向串联，总电动势为 $2E$，总内阻为 $2r$：\n' +
          '$$2E = I_2(R + 2r) = 1.5(10 + 2r)$$',
      },
      {
        id: 'step-2',
        title: '联立方程组求 E 与 r',
        scorePoint: '结果求解',
        derivation:
          '将第一式代入第二式得：\n' +
          '$$2(10 + r) = 1.5(10 + 2r) \\implies 20 + 2r = 15 + 3r \\implies r = 5\\,\\Omega$$\n' +
          '代回第一式得 $E = 1.0 \\times (10 + 5)\\,\\text{V} = 15\\,\\text{V}$。\n' +
          '故选 A。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '单接列式',
        prompt: '只接入单个电池组时，用 $E$、$r$、$R = 10\\,\\Omega$ 和 $I_1 = 1.0\\text{ A}$ 写出闭合电路欧姆定律。',
      },
      {
        level: 2,
        stage: '串联列式',
        prompt: '两个相同电池组同向串联后，总电动势和总内阻分别变成单个的几倍？写出第二个方程。',
      },
      {
        level: 3,
        stage: '消元求解',
        prompt: '把第一个方程的 $E$ 代入第二个方程先解出 $r$，再回代得到 $E$。',
      },
    ],
    microVariant: {
      title: '微变式：若两个电池组改为并联接入',
      statement: '若将题中两个完全相同的电池组并联后接到 $d$、$e$ 两端（$R = 10\\,\\Omega$），电流表示数变为多少？',
      oralRequirement: '口述并联电池组的等效电动势、等效内阻与电流计算。',
      referenceApproach:
        '相同电池并联等效电动势仍为 $E = 15\\text{ V}$，等效内阻为 $\\frac{r}{2} = 2.5\\,\\Omega$，故电流 $I = \\frac{15}{10 + 2.5}\\,\\text{A} = 1.2\\text{ A}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道电学题非常清爽，只需列两次闭合电路欧姆定律。先检查一下：两个相同电池组串联时，什么变了？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '写出两个电路方程',
        prompt: '设单组电动势 $E$、内阻 $r$。请写出单接（$1.0\\text{ A}$）和串联（$1.5\\text{ A}$）时的两个方程。',
        expectedKeywords: ['10+r', '2E', '2r'],
        successFeedback: '完全正确！$E = 1.0(10 + r)$ 且 $2E = 1.5(10 + 2r)$，没漏掉内阻的系数 2。',
        diagnostics: {
          missed_condition: '电池组串联时，总内阻也变成 $2r$。',
          wrong_model: '闭合电路欧姆定律为 $E_{\\text{总}} = I(R + r_{\\text{总}})$。',
          tool_conversion_stuck: '单接时 $E = I_1(R + r)$，串联时 $2E = I_2(R + 2r)$。',
          calculation_slip: '核对 $R = 10\\,\\Omega$、$I_1 = 1.0\\text{ A}$、$I_2 = 1.5\\text{ A}$。',
        },
      },
      {
        id: 'cp-2',
        title: '解出 E 和 r',
        prompt: '联立这两个方程，算出单个电池组的 $E$ 和 $r$，应该选哪个选项？',
        expectedKeywords: ['15', '5', 'A'],
        successFeedback: '通关！$r = 5\\,\\Omega$、$E = 15\\text{ V}$，选 A。',
        diagnostics: {
          missed_condition: '题目问的是“单个电池组”的电动势和内阻。',
          wrong_model: '直接把第一式乘 $2$ 与第二式相等消元。',
          tool_conversion_stuck: '由 $20 + 2r = 15 + 3r$ 解得 $r$。',
          calculation_slip: '$r = 5\\,\\Omega$ 代回得 $E = 15\\text{ V}$，对应 A。',
        },
      },
    ],
    closingSummary: [
      '第一，两个相同电池同向串联时，总电动势 $2E$ 与总内阻 $2r$ 必须同步加倍。',
      '第二，看到两次不同接法给出两组电流，立刻联立两次闭合电路欧姆定律。',
      '第三，算出结果后可快速回代：$15/(10+5)=1.0$、$30/(10+10)=1.5$，秒验无误。',
    ],
    variantQuestion:
      '如果把两个相同的电池组改为并联接到 $R = 10\\,\\Omega$ 上，口述等效电动势和内阻分别是多少？',
  },
}
