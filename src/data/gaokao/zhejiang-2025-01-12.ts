import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_12: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-12',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 12,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '双介质双波源机械波相遇时间、波长与加强点个数',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['vibration-2-1', 'vibration-2-2'],
  masterModelId: 'model-harmonic-wave',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P7–P8',
  diagramId: 'prob-2025-zhejiang-01-12',
  stem:
    '如图 1 所示，两波源 $S_1$ 和 $S_2$ 分别位于 $x = 0$ 与 $x = 12\\text{ m}$ 处，以 $x = 6\\text{ m}$ 为边界，两侧为不同的均匀介质。$t = 0$ 时两波源同时开始振动，其振动图像相同，如图 2 所示。$t = 0.1\\text{ s}$ 时 $x = 4\\text{ m}$ 与 $x = 6\\text{ m}$ 两处的质点开始振动。不考虑反射波的影响，则（　　）\n\n' +
    'A. $t = 0.15\\text{ s}$ 时两列波开始相遇\n' +
    'B. 在 $6\\text{ m} < x \\le 12\\text{ m}$ 间 $S_2$ 波的波长为 $1.2\\text{ m}$\n' +
    'C. 两列波叠加稳定后，$x = 8.4\\text{ m}$ 处的质点振动减弱\n' +
    'D. 两列波叠加稳定后，在 $0 < x < 6\\text{ m}$ 间共有 $7$ 个加强点',
  officialAnswer: 'BC',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P7–P8）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-wave-interference',
    presetParams: { viewMode: 0, phaseMode: 0, lambda: 1.2 },
    presetDescription: '载入波的干涉动画，观察同相波叠加加强与半波长奇数倍减弱分布',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '波速跨介质折射与频率不变', textbookModule: '选择性必修一 · 机械波', coreIdea: '由图 2 读出周期 $T = 0.02\\text{ s}$；左侧波速 $v_1 = 40\\text{ m/s}$（$\\lambda_1 = 0.8\\text{ m}$），右侧波速 $v_2 = 60\\text{ m/s}$（$\\lambda_2 = 1.2\\text{ m}$）。', knowledgeId: 'vibration-2-1' },
        { name: '两列波传播相位差（时间差）判干涉', textbookModule: '选择性必修一 · 波的干涉', coreIdea: '不同介质波速不同，不能直接套波程差！必须用**传播时间差 $\\Delta t$ 与周期 $T$ 之比**判定加强（整数倍）或减弱（半奇数倍）！', knowledgeId: 'vibration-2-2', animId: 'anim-wave-interference', animParams: { viewMode: 0, phaseMode: 0, lambda: 1.2 }, animLabel: '打开波的干涉动画' },
      ],
      stitchingPoints: ['用“波从波源到目标点的总用时之差”通杀一切跨介质干涉题：在 $x = 8.4\\text{ m}$ 处 $t_1 = 0.19\\text{ s}, t_2 = 0.06\\text{ s}$，差值 $0.13\\text{ s} = 6.5T$（反相减弱）！'],
      disguises: ['D 项在 $0 < x < 6\\text{ m}$ 间右侧波传到 $x=6\\text{ m}$ 用时恰好 $0.1\\text{ s} = 5T$（同相），因此加强点满足 $x - (6-x) = 0.8n$，$n$ 可取 $0, \\pm 1, \\dots, \\pm 7$ 共 **$15$ 个**加强点而非 $7$ 个！'],
    },
    conditionTable: [
      { signal: '$t=0.1\\text{ s}$ 到 $x=4$ 与 $x=6$；图 2 周期 $T = 0.02\\text{ s}$', triggeredModel: '两介质波速与波长', hiddenTrap: '频率/周期跨介质不变，波速和波长按介质改变', firstAction: '$v_1 = 40, v_2 = 60\\text{ m/s}$；$\\lambda_1 = 0.8, \\lambda_2 = 1.2\\text{ m}$' },
      { signal: '判 $x = 8.4\\text{ m}$ 强弱与 $0 < x < 6\\text{ m}$ 加强点数', triggeredModel: '时间差法 $\\Delta t / T$', hiddenTrap: '相遇时刻是 $t = 0.12\\text{ s}$；左侧共 $15$ 个加强点', firstAction: '算 $t_1 - t_2 = 0.19 - 0.06 = 0.13\\text{ s} = 6.5T$（减弱）' },
    ],
    logicSteps: [
      { id: 'step-1', title: '算两介质波速、波长与相遇时刻（判 A、B）', scorePoint: '2 分', derivation: '由图 2 知周期 $T = 0.02\\text{ s}$。\n由 $t = 0.1\\text{ s}$ 分别到达 $x = 4\\text{ m}$ 与 $x = 6\\text{ m}$ 得：\n$$v_1 = \\frac{4}{0.1} = 40\\,\\text{m/s}, \\quad v_2 = \\frac{6}{0.1} = 60\\,\\text{m/s}$$\n两波相遇时间 $t\' = \\frac{12}{40 + 60}\\text{ s} = 0.12\\text{ s}$，A 错。\n在右侧介质中 $S_2$ 波的波长 $\\lambda_2 = v_2 T = 60 \\times 0.02 = 1.2\\text{ m}$，B 正确。' },
      { id: 'step-2', title: '胜负手：时间差法判 x = 8.4 m 与左侧加强点计数（判 C、D）', scorePoint: '2 分', isDecisiveMove: true, motivation: '跨介质干涉别算路程差！直接算两列波跑到 $x = 8.4\\text{ m}$ 各花几秒，差值是 $6.5T$ 立刻判减弱！', derivation: 'C. $S_1$ 波传到 $x = 8.4\\text{ m}$ 用时 $t_1 = \\frac{6}{40} + \\frac{2.4}{60} = 0.15 + 0.04 = 0.19\\text{ s}$；$S_2$ 波传到 $x = 8.4\\text{ m}$ 用时 $t_2 = \\frac{12 - 8.4}{60} = 0.06\\text{ s}$。时间差 $\\Delta t = 0.19 - 0.06 = 0.13\\text{ s} = 6.5T$（半周期的奇数倍），故为**振动减弱点**，C 正确。\nD. $S_2$ 波传到界线 $x = 6\\text{ m}$ 用时 $0.1\\text{ s} = 5T$，故在 $x = 6\\text{ m}$ 处与 $S_1$ 同相。在 $0 < x < 6\\text{ m}$ 内波波长 $\\lambda_1 = 40 \\times 0.02 = 0.8\\text{ m}$，加强点满足 $|x - (6 - x)| = k\\lambda_1$，即 $|2x - 6| = 0.8k < 6$，得 $k = 0, 1, 2, \\dots, 7$，加上对称正负共 $15$ 个加强点，D 错。故选 BC。' },
    ],
    hintCards: [
      { level: 1, stage: '算波速', prompt: '$0.1\\text{ s}$ 分别走了 $4\\text{ m}$ 和 $6\\text{ m}$，波速 $v_1, v_2$ 各是多少？相遇时间呢？' },
      { level: 2, stage: '时间差法', prompt: '分别算 $S_1$ 和 $S_2$ 传到 $x = 8.4\\text{ m}$ 的时间 $t_1, t_2$，差值是周期 $0.02\\text{ s}$ 的几倍？' },
      { level: 3, stage: '数加强点', prompt: '在 $0 < x < 6\\text{ m}$ 内加强点满足 $x = 3 + 0.4n$，$n$ 可以取正、负和零，一共有几个？' },
    ],
    microVariant: {
      title: '微变式：检查界面 x = 6 m 处是加强还是减弱？',
      statement: '两列波叠加稳定后，介质分界面 $x = 6\\text{ m}$ 处的质点是振动加强点还是减弱点？',
      oralRequirement: '口述计算依据。',
      referenceApproach: '$S_1$ 传到 $x=6$ 用时 $6/40 = 0.15\\text{ s}$，$S_2$ 用时 $6/60 = 0.10\\text{ s}$，时间差 $0.05\\text{ s} = 2.5T$（半周期奇数倍），故界面处为**振动减弱点**！',
    },
  },
  coachScript: {
    openingMessage: '跨介质双波源干涉题记住唯一通法：用**传播时间差 $\\Delta t / T$** 代替路程差！',
    checkpoints: [
      { id: 'cp-1', title: '算波速、波长与相遇时刻', prompt: '$v_1 = 40\\text{ m/s}, v_2 = 60\\text{ m/s}, T = 0.02\\text{ s}$。两波何时相遇？右侧波长 $\\lambda_2$ 是多少？', expectedKeywords: ['0.12', '1.2'], successFeedback: '精准！相遇于 $0.12\\text{ s}$（A 错），$\\lambda_2 = 1.2\\text{ m}$（B 对）。', diagnostics: { missed_condition: '$\\lambda = vT$。', wrong_model: '相遇时间 $12 / (40+60) = 0.12\\text{ s}$。', tool_conversion_stuck: '$60 \\times 0.02 = 1.2\\text{ m}$。', calculation_slip: '核对 0.12 和 1.2。' } },
      { id: 'cp-2', title: '判 C、D 选答案', prompt: '在 $x = 8.4\\text{ m}$ 处两波传播时间差 $0.13\\text{ s} = 6.5T$，是加强还是减弱？本题选哪两项？', expectedKeywords: ['减弱', 'BC'], successFeedback: '通关！选 BC！', diagnostics: { missed_condition: '半周期奇数倍为减弱点。', wrong_model: '左侧有 15 个加强点，不是 7 个。', tool_conversion_stuck: '对照 B、C。', calculation_slip: '核对字母 BC。' } },
    ],
    closingSummary: ['第一，跨介质机械波周期不变，波速与波长同步变化。', '第二，不同介质干涉必须用传播时间差 $\\Delta t/T$ 判强弱。', '第三，数区间内加强点数目别漏掉正负对称解和 $n=0$ 中点。'],
    variantQuestion: '若把 $x = 0$ 处的波源改成反相起振，则 $x = 8.4\\text{ m}$ 处变为加强还是减弱？',
  },
}
