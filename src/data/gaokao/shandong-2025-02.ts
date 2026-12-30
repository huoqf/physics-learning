import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_02: GaokaoProblem = {
  id: 'prob-2025-shandong-02',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 2,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '分子间作用力 F-r 图像与分子势能正负判别',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-1-3'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P1',
  diagramId: 'prob-2025-shandong-02',
  stem:
    '分子间作用力 $F$ 与分子间距离 $r$ 的关系如图所示，若规定两个分子间距离 $r$ 等于 $r_0$ 时分子势能 $E_p$ 为零，则（　　）\n\n' +
    'A. 只有 $r$ 大于 $r_0$ 时，$E_p$ 为正\n' +
    'B. 只有 $r$ 小于 $r_0$ 时，$E_p$ 为正\n' +
    'C. 当 $r$ 不等于 $r_0$ 时，$E_p$ 为正\n' +
    'D. 当 $r$ 不等于 $r_0$ 时，$E_p$ 为负',
  officialAnswer: 'C',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P1）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-intermolecular-forces',
    presetParams: { r: 1.2 },
    presetDescription: '载入分子间作用力与分子势能动画，拖动分子间距观察 r = r₀ 为势能极小值点',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '分子力做功与分子势能极小值',
          textbookModule: '选择性必修三 · 分子动理论',
          coreIdea: '在 $r = r_0$ 处分子力为零、分子势能取**最小值**；无论增大还是减小 $r$，分子力都做负功，分子势能都增大。',
          knowledgeId: 'thermodynamics-1-3',
          animId: 'anim-intermolecular-forces',
          animParams: { r: 1.2 },
          animLabel: '打开分子力与分子势能动画',
        },
      ],
      stitchingPoints: ['把教材默认“无穷远势能为零”的零势点平移到 $r_0$ 处，于是势能最低点变成 $0$，其余所有位置全部大于 $0$。'],
      disguises: ['故意修改零势能参考点（从 $r\\to\\infty$ 改为 $r = r_0$），专门考查是否背死结论“分子势能一定为负”。'],
    },
    conditionTable: [
      {
        signal: '规定 $r = r_0$ 时分子势能 $E_p = 0$',
        triggeredModel: '势能最小值平移',
        hiddenTrap: '势能零点改变后，势能的正负号随之改变',
        firstAction: '画出 $r_0$ 处是最低点（谷底），两侧都往上翘起',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：从 r₀ 向两侧移动，分子力均做负功',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation: '别背无穷远为零的旧结论！直接从 $r_0$ 出发判断分子力做正功还是负功，就能一秒确定势能增大还是减小。',
        derivation:
          '在 $r = r_0$ 时分子力为零，且规定此时 $E_p = 0$。\n' +
          '- 当 $r > r_0$ 时分子力表现为引力，随 $r$ 增大分子力做负功，$E_p$ 增大，故 $E_p > 0$。\n' +
          '- 当 $r < r_0$ 时分子力表现为斥力，随 $r$ 减小分子力做负功，$E_p$ 增大，故 $E_p > 0$。\n' +
          '因此只要 $r \\neq r_0$，$E_p$ 均为正。故选 C。',
      },
    ],
    hintCards: [
      { level: 1, stage: '引力区间', prompt: '$r > r_0$ 时分子间是引力还是斥力？把两分子拉远时分子力做正功还是负功？' },
      { level: 2, stage: '斥力区间', prompt: '$r < r_0$ 时分子间是斥力，把两分子压近时分子力做正功还是负功？' },
      { level: 3, stage: '判断正负', prompt: '既然 $r = r_0$ 是势能零点且往哪边走都增大，那么 $r \\neq r_0$ 时 $E_p$ 是正是负？' },
    ],
    microVariant: {
      title: '微变式：改回规定无穷远处分子势能为零',
      statement: '若改回规定 $r \\to \\infty$ 时 $E_p = 0$，则 $r = r_0$ 处的分子势能是正、负还是零？',
      oralRequirement: '口述依据与结论。',
      referenceApproach: '负值！因为从无穷远靠近到 $r_0$ 的过程中引力一直做正功，势能从 $0$ 持续减小到负的最小值。',
    },
  },
  coachScript: {
    openingMessage: '注意题目改了零势能面：规定 $r = r_0$ 时 $E_p = 0$！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判断势能增减方向',
        prompt: '从 $r = r_0$ 出发，无论拉远（$r > r_0$）还是压近（$r < r_0$），分子势能是增大还是减小？',
        expectedKeywords: ['增大'],
        successFeedback: '精准！两侧分子力都做负功，所以 $r_0$ 处是势能最低点。',
        diagnostics: {
          missed_condition: '拉远克服引力做功，压近克服斥力做功。',
          wrong_model: '克服分子力做功（分子力做负功），分子势能增大。',
          tool_conversion_stuck: '记口诀：$r_0$ 势能最底谷。',
          calculation_slip: '两侧都是增大。',
        },
      },
      {
        id: 'cp-2',
        title: '锁定正确选项',
        prompt: '既然 $r_0$ 处为 $0$ 且是最低点，本题选哪个选项？',
        expectedKeywords: ['C'],
        successFeedback: '通关！当 $r \\neq r_0$ 时 $E_p$ 恒为正，选 C！',
        diagnostics: {
          missed_condition: '注意 $r > r_0$ 和 $r < r_0$ 都是正。',
          wrong_model: '最低点为 0，其余任何位置都大于 0。',
          tool_conversion_stuck: '对照 C 项表述。',
          calculation_slip: '核对选项字母为 C。',
        },
      },
    ],
    closingSummary: [
      '第一，分子势能零点是人为规定的，但 $r = r_0$ 永远是分子势能的最小值点。',
      '第二，从 $r_0$ 向左压缩克服斥力、向右拉伸克服引力，分子势能都增大。',
      '第三，若定 $E_p(r_0) = 0$，则除 $r_0$ 外所有位置的分子势能全为正值。',
    ],
    variantQuestion: '若把 $r = r_0$ 处的分子力类比成弹簧原长处的弹力，这个势能曲线像什么？',
  },
}
