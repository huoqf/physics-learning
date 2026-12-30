import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_11: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-11',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 11,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '氢原子可见光光电效应伏安特性曲线、德布罗意波长与衍射',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['modern-1-2', 'modern-1-4', 'modern-1-5'],
  masterModelId: 'model-photoelectric',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P6–P7',
  diagramId: 'prob-2025-zhejiang-01-11',
  stem:
    '如图 1 所示，三束由氢原子发出的可见光 $P$、$Q$、$R$ 分别由真空玻璃管的窗口射向阴极 $K$。调节滑动变阻器，记录电流表与电压表示数，两者关系如图 2 所示。下列说法正确的是（　　）\n\n' +
    'A. 分别射入同一单缝衍射装置时，$Q$ 的中央亮纹比 $R$ 宽\n' +
    'B. $P$、$Q$ 产生的光电子在 $K$ 处最小德布罗意波长，$P$ 大于 $Q$\n' +
    'C. 氢原子向第一激发态跃迁发光时，三束光中 $Q$ 对应的能级最高\n' +
    'D. 对应于图 2 中的 $M$ 点，单位时间到达阳极 $A$ 的光电子数目，$P$ 多于 $Q$',
  officialAnswer: 'BC',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P6–P7）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-photoelectric',
    presetParams: { frequency: 6.5, intensity: 60, voltage: 0, mode: 1, workFunction: 2.3 },
    presetDescription: '载入光电效应动画，对照 I-U 图像横截距（遏止电压）比较三束光的频率与最大初动能',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '光电效应 I-U 图像与遏止电压', textbookModule: '选择性必修三 · 光电效应', coreIdea: '由横截距读出 $|U_{cQ}| > |U_{cP}| > |U_{cR}|$，即频率 $\\nu_Q > \\nu_P > \\nu_R$、波长 $\\lambda_Q < \\lambda_P < \\lambda_R$。', knowledgeId: 'modern-1-2', animId: 'anim-photoelectric', animParams: { frequency: 6.5, intensity: 60, voltage: 0, mode: 1, workFunction: 2.3 }, animLabel: '打开光电效应动画' },
        { name: '德布罗意波长与氢原子能级跃迁', textbookModule: '选择性必修三 · 粒子的波动性', coreIdea: '最小物质波波长 $\\lambda = \\frac{h}{\\sqrt{2mE_{km}}}$；$Q$ 光子能量最高，对应跃迁初能级最高。', knowledgeId: 'modern-1-5' },
      ],
      stitchingPoints: ['通过同一张 $I\\text{-}U$ 曲线横截距串联起单缝衍射宽度、光电子物质波波长、氢原子跃迁能级与光电流大小。'],
      disguises: ['D 项的 $M$ 点是 $P$ 和 $Q$ 曲线的**交点**（电流相同，即每秒到达阳极电子数相同），而非饱和光电流比较！'],
    },
    conditionTable: [
      { signal: '图 2 横截距 $|U_{cQ}| > |U_{cP}| > |U_{cR}|$', triggeredModel: '光电效应方程', hiddenTrap: '$Q$ 频率最大、波长最短', firstAction: '判 $Q$ 衍射最窄（A 错），$Q$ 对应能级最高（C 对）' },
      { signal: '$M$ 点为 $P, Q$ 曲线交点', triggeredModel: '电流定义 $I = ne/t$', hiddenTrap: '交点处电流相等，每秒到达阳极电子数相等', firstAction: '排除 D' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：由横截距排出三光频率与光电子最大初动能', scorePoint: '4 分', isDecisiveMove: true, motivation: '横截距越靠左，遏止电压越大，频率与最大初动能越大，四项全靠这一条排序！', derivation: '由图 2 横截距知 $|U_{cQ}| > |U_{cP}| > |U_{cR}|$，故 $\\nu_Q > \\nu_P > \\nu_R$、$\\lambda_Q < \\lambda_P < \\lambda_R$ 且 $E_{kmQ} > E_{kmP} > E_{kmR}$。\n- A. $Q$ 波长小于 $R$，衍射更不明显，中央亮纹更窄，A 错。\n- B. 由 $\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mE_{km}}}$ 知 $E_{kmP} < E_{kmQ} \\implies \\lambda_P > \\lambda_Q$，B 正确。\n- C. $Q$ 光子能量最大，向第一激发态（$n=2$）跃迁时初态能级最高，C 正确。\n- D. $M$ 点处 $P, Q$ 光电流相等，说明单位时间到达阳极 $A$ 的光电子数目相等，D 错。故选 BC。' },
    ],
    hintCards: [
      { level: 1, stage: '读横截距', prompt: '比较 $P, Q, R$ 三条曲线的遏止电压绝对值大小。' },
      { level: 2, stage: '物质波波长', prompt: '光电子动能越大，德布罗意波长 $\\lambda = h/\\sqrt{2mE_k}$ 越大还是越小？' },
      { level: 3, stage: '交点含义', prompt: '$M$ 点处 $P, Q$ 两条曲线相交，意味着它们的什么物理量相等？' },
    ],
    microVariant: {
      title: '微变式：比较三束光中 P 与 Q 的饱和光电流',
      statement: '由图 2 右侧饱和段可知，$P$ 与 $Q$ 相比哪一束光单位时间内打出的光电子总数更多？',
      oralRequirement: '口述依据。',
      referenceApproach: '$P$ 更多！因为图中右侧电压足够大时 $P$ 的饱和光电流明显高于 $Q$。',
    },
  },
  coachScript: {
    openingMessage: '光电效应 $I\\text{-}U$ 图一题多考：先看横截距排频率，再盯交点看电流！',
    checkpoints: [
      { id: 'cp-1', title: '排三光频率与最小物质波波长', prompt: '由横截距知 $Q$ 的遏止电压大于 $P$ 和 $R$，则 $P, Q$ 光电子的最小德布罗意波长谁大？', expectedKeywords: ['P'], successFeedback: '精准！$E_{kmP} < E_{kmQ}$，故 $\\lambda_P > \\lambda_Q$（B 对）。', diagnostics: { missed_condition: '德布罗意波长与动量成反比。', wrong_model: '$Q$ 最大初动能更大，故波长更短。', tool_conversion_stuck: '记 $\\lambda = h/p$。', calculation_slip: 'P 大于 Q。' } },
      { id: 'cp-2', title: '选出全部正确项', prompt: '在 $M$ 点交点处电流相等，D 错。本题选哪两项？', expectedKeywords: ['BC'], successFeedback: '通关！选 BC！', diagnostics: { missed_condition: 'Q 频率最高，对应跃迁能级最高。', wrong_model: '衍射亮纹越宽对应波长越长（R 更宽）。', tool_conversion_stuck: '对照 B、C。', calculation_slip: '核对字母 BC。' } },
    ],
    closingSummary: ['第一，$I\\text{-}U$ 图横截距越靠左，入射光频率越高、光电子最大初动能越大。', '第二，最小德布罗意波长反比于最大动量 $\\sqrt{2mE_{km}}$。', '第三，两条曲线的交点表示该电压下光电流相等，即每秒到达阳极的电子数相等。'],
    variantQuestion: '这三束光属于氢原子巴耳末系（跃迁至 $n=2$），其中 $Q$ 对应的初能级至少是多少？',
  },
}
