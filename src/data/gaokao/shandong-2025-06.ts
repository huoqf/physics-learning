import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_06: GaokaoProblem = {
  id: 'prob-2025-shandong-06',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 6,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '轨道舱沿切线弹射返回舱的动量守恒计算',
  topic: 'circular-gravitation',
  topicLabel: '圆周与天体',
  knowledgeIds: ['mechanics-6-3', 'mechanics-8-4'],
  masterModelId: 'model-gravitational-orbit',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P3–P4',
  diagramId: 'prob-2025-shandong-06',
  stem:
    '轨道舱与返回舱的组合体，绕质量为 $M$ 的行星做半径为 $r$ 的圆周运动，轨道舱与返回舱的质量比为 $5 : 1$。如图所示，轨道舱在 $P$ 点沿运动方向向前弹射返回舱，分开瞬间返回舱相对行星的速度大小为 $2\\sqrt{\\frac{GM}{r}}$，$G$ 为引力常量，此时轨道舱相对行星的速度大小为（　　）\n\n' +
    'A. $\\frac{2}{5}\\sqrt{\\frac{GM}{r}}$\n' +
    'B. $\\frac{3}{5}\\sqrt{\\frac{GM}{r}}$\n' +
    'C. $\\frac{4}{5}\\sqrt{\\frac{GM}{r}}$\n' +
    'D. $\\sqrt{\\frac{GM}{r}}$',
  officialAnswer: 'C',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P3–P4）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-satellite',
    presetParams: { r: 2, mode: 0, v0: 7, isLaunched: 1, showChart: 0, showCompare: 0 },
    presetDescription: '载入人造卫星动画，直观对照圆周轨道线速度公式 v = √(GM/r)',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '圆周轨道线速度公式',
          textbookModule: '必修二 · 宇宙航行',
          coreIdea: '分开前组合体做匀速圆周运动的线速度 $v = \\sqrt{\\frac{GM}{r}}$。',
          knowledgeId: 'mechanics-6-3',
          animId: 'anim-satellite',
          animParams: { r: 2, mode: 0, v0: 7, isLaunched: 1, showChart: 0, showCompare: 0 },
          animLabel: '打开人造卫星动画',
        },
        {
          name: '极短时间分离动量守恒',
          textbookModule: '选择性必修一 · 动量守恒定律',
          coreIdea: '沿切线方向分离瞬间内力远大于引力，动量守恒：$(5m + m)v = 5mv_1 + mv_2$。',
          knowledgeId: 'mechanics-8-4',
        },
      ],
      stitchingPoints: ['设返回舱质量 $m$、轨道舱质量 $5m$，总动量 $6mv$ 直接代入 $v_2 = 2v$ 即可心算 $v_1 = \\frac{4}{5}v$。'],
      disguises: ['题目给的是相对**行星**的速度（正是惯性参考系），可直接套动量守恒，不需要再做相对速度变换。'],
    },
    conditionTable: [
      {
        signal: '质量比 $5:1$，向前弹射，$v_2 = 2v$',
        triggeredModel: '切线方向动量守恒',
        hiddenTrap: '总质量是 $6m$ 不是 $5m$',
        firstAction: '列 $6mv = 5mv_1 + m(2v)$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：组合体圆周速度 + 分离瞬间动量守恒',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation: '设返回舱质量为 $m$、轨道速度为 $v = \\sqrt{GM/r}$，题目瞬间变成最干净的 $6 = 5x + 2$！',
        derivation:
          '设返回舱质量为 $m$，则轨道舱质量为 $5m$。分开前组合体做圆周运动，由万有引力提供向心力得线速度：\n' +
          '$$G\\frac{M(6m)}{r^2} = 6m\\frac{v^2}{r} \\implies v = \\sqrt{\\frac{GM}{r}}$$\n' +
          '沿运动方向弹射瞬间系统动量守恒：$6mv = 5mv_1 + mv_2$。\n' +
          '代入 $v_2 = 2v$ 解得 $v_1 = \\frac{4}{5}v = \\frac{4}{5}\\sqrt{\\frac{GM}{r}}$。\n' +
          '故选 C。',
      },
    ],
    hintCards: [
      { level: 1, stage: '初速度', prompt: '分开前组合体的圆周速度 $v$ 用 $G, M, r$ 怎么表示？' },
      { level: 2, stage: '动量守恒', prompt: '设返回舱质量为 $m$，写出分离前后的切线动量守恒方程。' },
      { level: 3, stage: '求解', prompt: '把 $v_2 = 2v$ 代入方程解出 $v_1$。' },
    ],
    microVariant: {
      title: '微变式：分离后两舱各自进入什么轨道？',
      statement: '在 $P$ 点分离后，轨道舱速度降为 $\\frac{4}{5}v$，返回舱速度升为 $2v$，它们接下来分别向内侧还是外侧变轨？',
      oralRequirement: '口述两舱变轨趋势。',
      referenceApproach: '轨道舱速度低于圆周速度做近心运动向内侧降低轨道；返回舱速度高于圆周速度（且大于逃逸速度 $\\sqrt{2}v$）将脱离行星飞向无穷远！',
    },
  },
  coachScript: {
    openingMessage: '把轨道速度记为 $v = \\sqrt{\\frac{GM}{r}}$，这道题就成了一行口算动量守恒！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '列动量守恒求 v₁',
        prompt: '总质量 $6m$，初速 $v$，返回舱（$m$）向前速度为 $2v$，求轨道舱（$5m$）的速度 $v_1$ 是多少个 $v$？',
        expectedKeywords: ['4/5', '0.8'],
        successFeedback: '精准！$6mv = 5mv_1 + 2mv \\implies v_1 = \\frac{4}{5}v$。',
        diagnostics: {
          missed_condition: '总质量是 $5m + m = 6m$。',
          wrong_model: '向前弹射，$v_2$ 与原速度同向取正号。',
          tool_conversion_stuck: '解 $5v_1 = 6v - 2v = 4v$。',
          calculation_slip: '$4/5 = 0.8$。',
        },
      },
      {
        id: 'cp-2',
        title: '选出选项',
        prompt: '本题选哪个字母？',
        expectedKeywords: ['C'],
        successFeedback: '通关！选 C。',
        diagnostics: {
          missed_condition: '对照选项 C。',
          wrong_model: '核对 $\\frac{4}{5}\\sqrt{\\frac{GM}{r}}$。',
          tool_conversion_stuck: '选 C。',
          calculation_slip: '核对选项字母为 C。',
        },
      },
    ],
    closingSummary: [
      '第一，天体圆周线速度 $v = \\sqrt{GM/r}$ 与卫星质量无关。',
      '第二，分离瞬间沿切线方向内力远大于外力，直接列动量守恒。',
      '第三，分离速度大于 $\\sqrt{2}v$ 时将直接脱离中心天体引力束缚。',
    ],
    variantQuestion: '若返回舱改为向后弹射，且速率仍为 $2\\sqrt{GM/r}$，轨道舱速度会变成多大？',
  },
}
