import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2025_12: GaokaoProblem = {
  id: 'prob-2025-jiangsu-12',
  subject: 'physics',
  year: 2025,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 12,
  totalScore: 8,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '江门中微子实验室光电倍增管与光电效应方程',
  topic: 'vibration-modern-experiment',
  topicLabel: '近代物理',
  knowledgeIds: ['modern-1-2'],
  masterModelId: 'model-photoelectric',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2025年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P9',
  stem:
    '江门中微子实验室使用我国自主研发的光电倍增管，利用光电效应捕捉中微子信息。光电倍增管阴极金属材料的逸出功为 $W_0$，普朗克常量为 $h$。\n\n' +
    '（1）求该金属的截止频率 $\\nu_0$；\n\n' +
    '（2）若频率为 $\\nu$ 的入射光能使该金属发生光电效应，求光电子的最大初动能 $E_k$。',
  officialAnswer: '（1）$\\frac{W_0}{h}$；（2）$h\\nu - W_0$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 江苏卷教师版 .pdf（P9）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-photoelectric',
    presetParams: { frequency: 6.0, intensity: 50, voltage: 0, mode: 1 },
    presetDescription: '载入爱因斯坦光电效应仿真，直观理解截止频率与最大初动能关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '爱因斯坦光电效应方程',
          textbookModule: '选择性必修三 · 波粒二象性',
          coreIdea: '光电子最大初动能 $E_k = h\\nu - W_0$；刚好发生光电效应时 $E_k = 0$，得截止频率 $\\nu_0 = \\frac{W_0}{h}$。',
          knowledgeId: 'modern-1-2',
          animId: 'anim-photoelectric',
          animParams: { frequency: 6.0, intensity: 50, voltage: 0, mode: 1 },
          animLabel: '打开光电效应动画',
        },
      ],
      stitchingPoints: ['第(1)问就是光电效应方程在 $E_k = 0$ 处的临界特例。'],
      disguises: ['“江门中微子实验室”“光电倍增管”为前沿科技背景包装，实质为教材最基础的两步公式书写。'],
    },
    conditionTable: [
      {
        signal: '阴极金属材料逸出功为 $W_0$，普朗克常量为 $h$',
        triggeredModel: '$W_0 = h\\nu_0$',
        hiddenTrap: '符号必须与题干一致（使用 $\\nu_0$ 与 $E_k$）',
        firstAction: '写 $\\nu_0 = \\frac{W_0}{h}$',
      },
      {
        signal: '频率为 $\\nu$ 的入射光能发生光电效应',
        triggeredModel: '光电效应方程',
        hiddenTrap: '漏写或写反两项顺序',
        firstAction: '写 $E_k = h\\nu - W_0$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '写出截止频率与光电效应方程',
        scorePoint: '8 分',
        isDecisiveMove: true,
        motivation: '两问直接由爱因斯坦光电效应方程导出，规范书写即可拿满。',
        derivation:
          '（1）根据爱因斯坦光电效应方程 $E_k = h\\nu - W_0$，当光电子最大初动能恰好为 $0$ 时对应的频率即截止频率 $\\nu_0$，有：\n' +
          '$$h\\nu_0 - W_0 = 0 \\implies \\nu_0 = \\frac{W_0}{h}$$\n' +
          '（2）若频率为 $\\nu$ 的入射光能使该金属发生光电效应，则光电子的最大初动能为：\n' +
          '$$E_k = h\\nu - W_0$$',
      },
    ],
    hintCards: [
      { level: 1, stage: '写核心方程', prompt: '爱因斯坦光电效应方程中，最大初动能 $E_k$、光子能量 $h\\nu$ 和逸出功 $W_0$ 的关系是什么？' },
      { level: 2, stage: '取临界条件', prompt: '刚好能打出光电子时 $E_k = 0$，截止频率 $\\nu_0$ 等于什么？' },
      { level: 3, stage: '规范符号', prompt: '确认第(2)问直接写出 $E_k = h\\nu - W_0$，符号与题干完全一致。' },
    ],
    microVariant: {
      title: '微变式：求对应的遏止电压',
      statement: '若电子电荷量大小为 $e$，求该频率为 $\\nu$ 的入射光对应的遏止电压 $U_c$。',
      oralRequirement: '口述结果。',
      referenceApproach: '由 $eU_c = E_k = h\\nu - W_0$ 得 $U_c = \\frac{h\\nu - W_0}{e}$。',
    },
  },
  coachScript: {
    openingMessage: '白给的 8 分送分大题！规范写出截止频率和爱因斯坦光电效应方程即可满分。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '写出两个表达式',
        prompt: '用 $W_0, h, \\nu$ 分别写出截止频率 $\\nu_0$ 和光电子最大初动能 $E_k$。',
        expectedKeywords: ['W0/h', 'hν-W0'],
        successFeedback: '满分通关！$\\nu_0 = \\frac{W_0}{h}$，$E_k = h\\nu - W_0$！',
        diagnostics: {
          missed_condition: '题目要求用 $W_0, h, \\nu$ 表示。',
          wrong_model: '光电效应方程 $E_k = h\\nu - W_0$。',
          tool_conversion_stuck: '令 $E_k = 0$ 解出 $\\nu_0$。',
          calculation_slip: '核对两式顺序与符号。',
        },
      },
    ],
    closingSummary: [
      '第一，截止频率 $\\nu_0$ 满足 $h\\nu_0 = W_0$。',
      '第二，爱因斯坦光电效应方程为 $E_k = h\\nu - W_0$。',
      '第三，大题作答注意严格使用题目给定的物理量符号。',
    ],
    variantQuestion: '若入射光频率为 $2\\nu_0$，光电子最大初动能等于多少倍逸出功？',
  },
}
