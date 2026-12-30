import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_12: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-12',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 12,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '氢原子 n=4,6→2 光子色散、全反射、劈尖干涉与光电效应',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['modern-1-4', 'modern-1-2', 'optics-1-3', 'wave-optics-1-5'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P8',
  diagramId: 'prob-2025-zhejiang-06-12',
  stem:
    '氢原子从 $n = 4$、$6$ 的能级向 $n = 2$ 的能级跃迁时分别发出光 $P$、$Q$。则（　　）\n\n' +
    'A. $P$、$Q$ 经过甲图（三棱镜色散）装置时屏上谱线分别为 $2$、$1$\n' +
    'B. 若乙图弯曲玻璃棒能导出 $P$ 光，则一定也能导出 $Q$ 光\n' +
    'C. 若丙图是 $P$ 入射时的劈尖干涉条纹，则 $Q$ 入射时条纹间距减小\n' +
    'D. $P$、$Q$ 照射某金属发生光电效应，丁图（$E_k\\text{-}\\nu$ 图像）中的点 $1$、$2$ 分别对应 $P$、$Q$',
  officialAnswer: 'BC',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P8）+ 原扫描参考答案交叉核对确认。',
  targetAnimation: {
    animId: 'anim-dispersion',
    presetParams: { mode: 0, incidenceAngle: 45, showAngleMarks: 1 },
    presetDescription: '载入光的色散动画，观察高频光折射率更大、经三棱镜偏折更显著',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '光频排序串联四大光学/近代实验', textbookModule: '选必一/三 · 光学与原子物理', coreIdea: '$P$（$4\\to 2$）能量小、频率低、波长长、折射率小、临界角大；$Q$（$6\\to 2$）能量大、频率高、波长短、折射率大、临界角小！', knowledgeId: 'modern-1-4', animId: 'anim-dispersion', animParams: { mode: 0, incidenceAngle: 45, showAngleMarks: 1 }, animLabel: '打开光的色散动画' },
      ],
      stitchingPoints: ['只要先写准一行不等式链：$\\nu_P < \\nu_Q \\implies n_P < n_Q,\\ \\lambda_P > \\lambda_Q,\\ C_P > C_Q$，四幅图一秒全判完！'],
      disguises: ['A 和 D 故意把 $P, Q$ 的顺序对调设陷阱。'],
    },
    conditionTable: [{ signal: '$P$: $4\\to 2$；$Q$: $6\\to 2$', triggeredModel: '频率-波长-折射率-临界角连锁', hiddenTrap: '能量越小→频率越小→波长越长→折射率越小→临界角越大', firstAction: '写出 $n_P < n_Q,\\ C_P > C_Q,\\ \\lambda_P > \\lambda_Q$' }],
    logicSteps: [{ id: 'step-1', title: '胜负手：排出 P、Q 光学性质连锁链判四图', scorePoint: '4 分', isDecisiveMove: true, motivation: '光学综合多选第一步永远先把两束光的所有量比出来！', derivation: '因 $E_4 - E_2 < E_6 - E_2$，故 $P$ 光能量/频率较小、波长较长、折射率较小、全反射临界角较大：\n- A. $P$ 折射率小偏折程度小，落在靠上的谱线 $1$，$Q$ 落在 $2$，A 错。\n- B. 因 $C_Q < C_P$，$P$ 能全反射导光，则 $Q$ 更易全反射，一定能导出 $Q$ 光，B 正确。\n- C. 劈尖干涉条纹间距正比于波长，因 $\\lambda_Q < \\lambda_P$，故 $Q$ 入射时条纹间距减小，C 正确。\n- D. 丁图中点 $1$ 频率高于点 $2$，故点 $1$、$2$ 分别对应 $Q$、$P$，D 错。故选 BC。' }],
    hintCards: [
      { level: 1, stage: '排频率', prompt: '$4\\to 2$ 和 $6\\to 2$ 哪次跃迁释放的光子频率更大？' },
      { level: 2, stage: '导光全反射', prompt: '折射率越大的光，临界角越小还是越大？越容易还是越难全反射导光？' },
      { level: 3, stage: '干涉间距', prompt: '波长越短，劈尖干涉条纹间距是变大还是变小？' },
    ],
    microVariant: { title: '微变式：比较 P、Q 在玻璃中的传播速度', statement: '在同一种玻璃中，光 $P$ 与光 $Q$ 谁的传播速度更快？', oralRequirement: '口述依据。', referenceApproach: '$P$ 更快！因为 $n_P < n_Q$，由 $v = c/n$ 知 $v_P > v_Q$。' },
  },
  coachScript: {
    openingMessage: '四图光学与量子综合题！先比较 $P$（$4\\to 2$）和 $Q$（$6\\to 2$）的频率、波长与折射率。',
    checkpoints: [
      { id: 'cp-1', title: '排出关键不等式', prompt: '$P$ 光频率比 $Q$ 光小，那么 $P$ 光的波长更长还是更短？临界角更大还是更小？', expectedKeywords: ['长', '大'], successFeedback: '精准！$\\lambda_P > \\lambda_Q$，$C_P > C_Q$。', diagnostics: { missed_condition: '频率低→波长长→折射率小→临界角大。', wrong_model: '$\\sin C = 1/n$。', tool_conversion_stuck: '答“长”和“大”。', calculation_slip: '核对长、大。' } },
      { id: 'cp-2', title: '选出全部正确项', prompt: '综合四幅图，本题选哪两项？', expectedKeywords: ['BC'], successFeedback: '通关！选 BC！', diagnostics: { missed_condition: 'A 和 D 顺序都写反了。', wrong_model: '选 BC。', tool_conversion_stuck: '对照 B、C。', calculation_slip: '核对字母 BC。' } },
    ],
    closingSummary: ['第一，频高→能大→折大→偏大→临小→波短→速慢，一条口诀通杀所有光学题。', '第二，玻璃棒导光靠全反射，临界角越小的光越容易导通。', '第三，干涉条纹间距正比于波长。'],
    variantQuestion: '若 $P$、$Q$ 分别射入同一双缝干涉装置，哪束光的亮纹间距更宽？',
  },
}
