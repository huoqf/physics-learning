import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2026_06: GaokaoProblem = {
  id: 'prob-2026-hunan-06',
  subject: 'physics',
  year: 2026,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 6,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '三平行金属板对称接地体系中的场强与中点电势比较',
  topic: 'electrostatics-circuits',
  topicLabel: '电场与恒定电流',
  knowledgeIds: ['electricity-1-6', 'electricity-1-2'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2026年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P3–P4',
  diagramId: 'prob-2026-hunan-06',
  stem:
    '如图，三个足够大的金属板 $A$、$B$、$C$ 平行放置，$B$ 板到 $A$、$C$ 板的距离分别为 $d_1$、$d_2$，$d_1 < d_2$。$a$ 点到 $A$、$B$ 板的距离相等，$b$ 点到 $B$、$C$ 板的距离相等。$A$、$C$ 板均接地，$B$ 板带电。关于 $a$、$b$ 两点的电场强度 $E_a$、$E_b$ 和电势 $\\varphi_a$、$\\varphi_b$，下列关系正确的是（　　）\n\n' +
    'A. $E_a > E_b$\n' +
    'B. $E_a < E_b$\n' +
    'C. $\\varphi_a > \\varphi_b$\n' +
    'D. $\\varphi_a < \\varphi_b$',
  officialAnswer: 'A. $E_a > E_b$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖南卷教师版 .pdf（P3–P4）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-electric-potential',
    presetParams: { baseEField: 150, qProbe: 1.0, zeroRef: 0, drawMode: 0, hoverX: 0.5 },
    presetDescription: '载入电势与匀强电场关系仿真，直观对比匀强电场中电势差与场强的线性关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '等势体与接地零电势',
          textbookModule: '必修三 · 静电场中的能量',
          coreIdea: '金属板静电平衡时是等势体，接地极板电势恒为 $0$，因此 $BA$ 间与 $BC$ 间的电势差大小均等于 $|\\varphi_B|$。',
          knowledgeId: 'electricity-1-6',
          animId: 'anim-electric-potential',
          animParams: { baseEField: 150, qProbe: 1.0, zeroRef: 0, drawMode: 0, hoverX: 0.5 },
          animLabel: '打开电势与电场关系动画',
        },
        {
          name: '匀强电场电势差与场强关系',
          textbookModule: '必修三 · 电势差与电场强度的关系',
          coreIdea: '足够大的平行金属板间为匀强电场，场强大小 $E = \\frac{|U|}{d}$；距零电势板一半距离处电势恒为 $\\frac{\\varphi_B}{2}$。',
          knowledgeId: 'electricity-1-2',
        },
      ],
      stitchingPoints: [
        '用“$A$、$C$ 均接地 + $B$ 为等势体”一键锁定两侧电势差完全相等，无需知道 $B$ 板电性正负。',
      ],
      disguises: [
        '题干没有说明 $B$ 板带正电还是负电，有意引导误判 $\\varphi_a$ 与 $\\varphi_b$ 的高低；事实上无论正负，中点电势始终相等（$\\varphi_a = \\varphi_b = \\frac{\\varphi_B}{2}$）。',
      ],
    },
    conditionTable: [
      {
        signal: '三个足够大的金属板平行，$A$、$C$ 均接地，$B$ 带电',
        triggeredModel: '静电平衡等势体 + 匀强电场',
        hiddenTrap: '误以为 $B$ 板两侧电荷面密度相等从而误判 $E_a = E_b$',
        firstAction: '标出 $\\varphi_A = \\varphi_C = 0$，得 $|U_{BA}| = |U_{BC}| = |\\varphi_B|$',
      },
      {
        signal: '$d_1 < d_2$，$a$、$b$ 分别为 $AB$、$BC$ 中点',
        triggeredModel: '$E = \\frac{|U|}{d}$ 与线性电势分布',
        hiddenTrap: '没注意 $a$、$b$ 在中点时电势均等于 $\\frac{\\varphi_B}{2}$',
        firstAction: '分别写出 $E_a = \\frac{|\\varphi_B|}{d_1}$、$E_b = \\frac{|\\varphi_B|}{d_2}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：由接地与等势体锁定两侧电势差相等',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '题干没给 $B$ 板电荷量怎么分布，说明不能直接用库仑定律或电荷密度硬算；看到 $A$、$C$ 接地且 $B$ 是等势金属板，立刻得到两侧电势差大小完全相等。',
        derivation:
          '$A$、$C$ 两板均接地，电势 $\\varphi_A = \\varphi_C = 0$；金属板 $B$ 处于静电平衡状态为等势体，设其电势为 $\\varphi_B$（$\\varphi_B \\ne 0$）。\n' +
          '因此 $BA$ 间与 $BC$ 间的电势差相等：$U_{BA} = U_{BC} = \\varphi_B$。\n' +
          '因金属板足够大，两区间均为匀强电场，场强大小分别为：\n' +
          '$$E_a = \\frac{|\\varphi_B|}{d_1}, \\quad E_b = \\frac{|\\varphi_B|}{d_2}$$\n' +
          '由于 $d_1 < d_2$，故 $E_a > E_b$，A 正确、B 错误。',
      },
      {
        id: 'step-2',
        title: '中点电势比较：排除 C、D',
        scorePoint: '选项核验',
        derivation:
          '在匀强电场中电势沿电场线均匀变化。$a$ 到 $A$ 板距离为 $\\frac{d_1}{2}$，故 $\\varphi_a = \\frac{1}{2}\\varphi_B$；\n' +
          '$b$ 到 $C$ 板距离为 $\\frac{d_2}{2}$，故 $\\varphi_b = \\frac{1}{2}\\varphi_B$。\n' +
          '因此无论 $B$ 板带正电还是负电，均有 $\\varphi_a = \\varphi_b$，C、D 均错误。故选 A。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '找等势面',
        prompt: '$A$、$C$ 接地电势为 $0$，金属板 $B$ 是等势体。$BA$ 间和 $BC$ 间的电势差有什么关系？',
      },
      {
        level: 2,
        stage: '比较场强',
        prompt: '两区域都是匀强电场，已知 $d_1 < d_2$，用 $E = \\frac{|U|}{d}$ 比较 $E_a$ 和 $E_b$。',
      },
      {
        level: 3,
        stage: '比较中点电势',
        prompt: '匀强电场中电势随距离均匀变化，$a$、$b$ 分别位于两侧正中，它们的电势各等于多少 $\\varphi_B$？',
      },
    ],
    microVariant: {
      title: '微变式：比较 B 板上下表面电荷密度',
      statement: '根据本题结论 $E_a > E_b$，判断金属板 $B$ 的上表面与下表面哪一侧的电荷面密度更大？',
      oralRequirement: '口述场强与导体表面电荷面密度的定性关系。',
      referenceApproach:
        '平行板附近匀强电场越强，对应极板表面电荷越密集，因此 $B$ 板上表面（靠近较近的 $A$ 板一侧）电荷分布更密。',
    },
  },
  coachScript: {
    openingMessage:
      '三板接地问题是静电平衡的经典好题。先抓最稳的抓手：$A$、$C$ 接地后，$BA$ 和 $BC$ 两个空间的电压有什么关系？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '比较两侧场强',
        prompt: '$A$、$C$ 电势均为 $0$，$B$ 是等势体（电势 $\\varphi_B$）。已知 $d_1 < d_2$，$E_a$ 和 $E_b$ 谁更大？',
        expectedKeywords: ['>', 'Ea', '大'],
        successFeedback: '准确！两侧电压大小都是 $|\\varphi_B|$，间距越小场强越大，所以 $E_a > E_b$。',
        diagnostics: {
          missed_condition: '注意 $d_1 < d_2$，且 $A$、$C$ 都接地。',
          wrong_model: '金属板 $B$ 静电平衡是等势体，两侧电势差相等，不是场强相等。',
          tool_conversion_stuck: '套用 $E = |U|/d$ 对比 $\\frac{|\\varphi_B|}{d_1}$ 与 $\\frac{|\\varphi_B|}{d_2}$。',
          calculation_slip: '分子相同，分母 $d_1 < d_2$ 则 $E_a > E_b$。',
        },
      },
      {
        id: 'cp-2',
        title: '判断中点电势',
        prompt: '$a$、$b$ 分别是 $AB$ 和 $BC$ 的中点，$\\varphi_a$ 和 $\\varphi_b$ 是什么关系？选哪个选项？',
        expectedKeywords: ['相等', '=', 'A'],
        successFeedback: '通关！无论 $B$ 带正电还是负电，$\\varphi_a = \\varphi_b = \\frac{\\varphi_B}{2}$，故选 A。',
        diagnostics: {
          missed_condition: '$a$ 和 $b$ 都在各自板间距的正中位置。',
          wrong_model: '匀强电场中电势随距离线性变化，中点电势恰好是两端平均值。',
          tool_conversion_stuck: '算 $\\varphi_a = E_a \\cdot \\frac{d_1}{2} = \\frac{U}{2}$，同理 $\\varphi_b = \\frac{U}{2}$。',
          calculation_slip: '两中点电势相等，只有 A 项正确。',
        },
      },
    ],
    closingSummary: [
      '第一，金属板接地表示电势为 $0$，带电金属板本身是等势体，因此两侧电压相等。',
      '第二，匀强电场中 $E = \\frac{|U|}{d}$，间距越小的地方场强越大。',
      '第三，板间中点的电势始终是两端电势的平均值，与间距大小及电荷正负无关。',
    ],
    variantQuestion:
      '如果把 $a$ 点向上移近 $A$ 板（不再是中点），口述 $\\varphi_a$ 与 $\\varphi_b$ 的大小关系会与 $B$ 板电性有关吗？',
  },
}
