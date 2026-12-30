import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_16: GaokaoProblem = {
  id: 'prob-2025-shandong-16',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 16,
  totalScore: 8,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '带滑动摩擦轻质活塞四状态热力学循环与净吸热量',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-2-1', 'thermodynamics-3-1'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P14–P15',
  diagramId: 'prob-2025-shandong-16',
  stem:
    '如图所示，上端开口，下端封闭的足够长玻璃管竖直固定于调温装置内。玻璃管导热性能良好，管内横截面积为 $S$，用轻质活塞封闭一定质量的理想气体。大气压强为 $p_0$，活塞与玻璃管之间的滑动摩擦力大小恒为 $f_0 = \\frac{1}{21}p_0 S$，等于最大静摩擦力。用调温装置对封闭气体缓慢加热，$T_1 = 330\\text{ K}$ 时，气柱高度为 $h_1$，活塞开始缓慢上升；继续缓慢加热至 $T_2 = 440\\text{ K}$ 时停止加热，活塞不再上升；再缓慢降低气体温度，活塞位置保持不变，直到降温至 $T_3 = 400\\text{ K}$ 时，活塞才开始缓慢下降；温度缓慢降至 $T_4 = 330\\text{ K}$ 时，保持温度不变，活塞不再下降。求：\n' +
    '（1）$T_2 = 440\\text{ K}$ 时，气柱高度 $h_2$；\n' +
    '（2）从 $T_1$ 状态到 $T_4$ 状态的过程中，封闭气体吸收的净热量 $Q$（扣除放热后净吸收的热量）。',
  officialAnswer: '（1）$h_2 = \\frac{4}{3}h_1$；（2）$Q = \\frac{8}{63}p_0 h_1 S$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P14–P15）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-first-law',
    presetParams: { mode: 0, W: 0, Q: 20, adiabatic: 0, T: 330 },
    presetDescription: '载入热力学第一定律动画，验证初末温度相等（ΔU = 0）时净吸热等于对外总功 Q = -W',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '摩擦活塞双压力阈值（上滑 vs 下滑）',
          textbookModule: '选择性必修三 · 气体实验定律',
          coreIdea: '向上滑动时摩擦向下，$p_1 = p_0 + \\frac{f_0}{S} = \\frac{22}{21}p_0$；向下滑动时摩擦向上，$p_3 = p_0 - \\frac{f_0}{S} = \\frac{20}{21}p_0$！',
          knowledgeId: 'thermodynamics-2-1',
        },
        {
          name: '三段功相加与热力学第一定律',
          textbookModule: '选择性必修三 · 热力学第一定律',
          coreIdea: '初末温度都是 $330\\text{ K}$，故全过程内能变化 $\\Delta U = 0$，由 $\\Delta U = W + Q$ 得净吸热 $Q = -W = -(W_1 + 0 + W_3)$。',
          knowledgeId: 'thermodynamics-3-1',
          animId: 'anim-first-law',
          animParams: { mode: 0, W: 0, Q: 20, adiabatic: 0, T: 330 },
          animLabel: '打开热力学第一定律动画',
        },
      ],
      stitchingPoints: ['四状态构成一条漂亮的梯形滞回圈：等压膨胀（$p_1$）→ 等容降温（不做功）→ 等压压缩（$p_3$），净吸热就是这个压强滞回矩形的面积！'],
      disguises: ['特意给出怪分数 $f_0 = \\frac{1}{21}p_0 S$，其实是为了让 $p_1 = \\frac{22}{21}p_0$ 与 $p_3 = \\frac{20}{21}p_0$ 恰好配合 $T_1:T_2 = 3:4$ 和 $T_3:T_4 = 400:330$ 把所有分数约分得干干净净！'],
    },
    conditionTable: [
      {
        signal: '活塞缓慢上升（$T_1\\to T_2$）与缓慢下降（$T_3\\to T_4$）',
        triggeredModel: '摩擦力方向反向导致气压不同',
        hiddenTrap: '上滑气压是 $\\frac{22}{21}p_0$，下滑气压是 $\\frac{20}{21}p_0$；$T_2\\to T_3$ 等容不做功',
        firstAction: '算 $h_2 = \\frac{4}{3}h_1$，$h_4 = \\frac{33}{40}h_2 = \\frac{11}{10}h_1$',
      },
      {
        signal: '初态 $T_1 = 330\\text{ K}$，末态 $T_4 = 330\\text{ K}$',
        triggeredModel: '理想气体内能仅取决于温度',
        hiddenTrap: '$\\Delta U = 0$，无需分别算每段吸放热',
        firstAction: '$Q = -W_1 - W_3 = p_1(h_2 - h_1)S - p_3(h_2 - h_4)S$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：上滑平衡气压与盖-吕萨克定律求 h₂',
        scorePoint: '3 分',
        derivation:
          '活塞开始缓慢上升时摩擦力竖直向下，平衡方程：$p_0 S + f_0 = p_1 S$，得 $p_1 = \\frac{22}{21}p_0$。\n' +
          '$T_1 \\to T_2$ 为等压膨胀，由盖-吕萨克定律 $\\frac{h_1 S}{T_1} = \\frac{h_2 S}{T_2}$ 得：\n' +
          '$$h_2 = \\frac{440}{330}h_1 = \\frac{4}{3}h_1$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：锁定 ΔU = 0 与滞回三段做功',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation: '千万别去算三段各自的热量！初末温度都是 $330\\text{ K}$，总内能变化 $\\Delta U = 0$，净吸热 $Q$ 等于全过程气体对外界做的总功！',
        derivation:
          '- $T_1 \\to T_2$ 等压膨胀，外界对气体做功：$W_1 = -p_1(h_2 - h_1)S = -\\frac{22}{21}p_0\\cdot\\frac{1}{3}h_1 S = -\\frac{22}{63}p_0 h_1 S$。\n' +
          '- $T_2 \\to T_3$ 等容降温，活塞不动，做功 $W_2 = 0$。\n' +
          '- 活塞开始缓慢下降时摩擦力竖直向上，平衡方程：$p_0 S = f_0 + p_3 S$，得 $p_3 = \\frac{20}{21}p_0$。\n' +
          '- $T_3 \\to T_4$ 等压压缩，由盖-吕萨克定律 $\\frac{h_2}{400} = \\frac{h_4}{330}$ 得：\n' +
          '$$h_4 = \\frac{33}{40} \\times \\frac{4}{3}h_1 = \\frac{11}{10}h_1$$\n' +
          '外界对气体做功：$W_3 = p_3(h_2 - h_4)S = \\frac{20}{21}p_0\\left(\\frac{4}{3} - \\frac{11}{10}\\right)h_1 S = \\frac{20}{21}p_0\\cdot\\frac{7}{30}h_1 S = \\frac{14}{63}p_0 h_1 S$。\n' +
          '全过程总功 $W = W_1 + W_2 + W_3 = -\\frac{8}{63}p_0 h_1 S$。\n' +
          '因 $T_1 = T_4$，故 $\\Delta U = 0$。由热力学第一定律 $\\Delta U = W + Q$ 得净吸热量：\n' +
          '$$Q = -W = \\frac{8}{63}p_0 h_1 S$$',
      },
    ],
    hintCards: [
      { level: 1, stage: '摩擦力方向', prompt: '活塞上升和下降时，滑动摩擦力方向相反，压强 $p_1$ 和 $p_3$ 分别是多少个 $p_0$？' },
      { level: 2, stage: '求 h₄', prompt: '降温等压过程用 $\\frac{h_2}{400} = \\frac{h_4}{330}$ 算出末态高度 $h_4$。' },
      { level: 3, stage: '热力学第一定律', prompt: '注意到 $T_1 = T_4 = 330\\text{ K}$，总内能变化 $\\Delta U$ 是多少？把 $W_1, W_2, W_3$ 相加取负即得 $Q$！' },
    ],
    microVariant: {
      title: '微变式：检查净吸热 Q 与活塞摩擦生热的关系',
      statement: '在 $T_1 \\to T_4$ 过程中，气体净吸收了热量 $\\frac{8}{63}p_0 h_1 S$。为什么最终气柱高度 $h_4 = 1.1h_1 > h_1$？',
      oralRequirement: '口述能量去向。',
      referenceApproach: '气柱没有回到原高度，部分净吸热用来克服摩擦力做功生热（$\\frac{1}{21}p_0 S [(h_2-h_1)+(h_2-h_4)] = \\frac{17}{630}p_0 h_1 S$），另一部分用来顶开大气压做功 $p_0 S(h_4-h_1) = \\frac{1}{10}p_0 h_1 S$！',
    },
  },
  coachScript: {
    openingMessage: '带有摩擦活塞的热学题最喜欢考“滞回环”。盯紧两个气压阈值和初末同温 $\\Delta U = 0$！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求 h₂ 与上下两阶段气压',
        prompt: '活塞上滑气压 $p_1$ 和下滑气压 $p_3$ 各是多少个 $p_0$？$T_2 = 440\\text{ K}$ 时 $h_2$ 是多少个 $h_1$？',
        expectedKeywords: ['22/21', '20/21', '4/3'],
        successFeedback: '精准！$p_1 = \\frac{22}{21}p_0$，$p_3 = \\frac{20}{21}p_0$，$h_2 = \\frac{4}{3}h_1$。',
        diagnostics: {
          missed_condition: '上滑摩擦向下，下滑摩擦向上。',
          wrong_model: '等压膨胀：$h_2 / h_1 = 440 / 330 = 4/3$。',
          tool_conversion_stuck: '$1 + 1/21 = 22/21$，$1 - 1/21 = 20/21$。',
          calculation_slip: '核对分数。',
        },
      },
      {
        id: 'cp-2',
        title: '求净吸热 Q',
        prompt: '由 $h_4 = \\frac{11}{10}h_1$ 算出 $W_1 = -\\frac{22}{63}p_0 h_1 S$、$W_3 = \\frac{14}{63}p_0 h_1 S$。因 $\\Delta U = 0$，净吸热 $Q$ 是多少？',
        expectedKeywords: ['8/63'],
        successFeedback: '通关！$Q = -W = \\frac{8}{63}p_0 h_1 S$！',
        diagnostics: {
          missed_condition: '$T_2 \\to T_3$ 等容过程做功为零。',
          wrong_model: '初末同温 $\\Delta U = 0$，故 $Q = -(W_1 + W_3)$。',
          tool_conversion_stuck: '$22/63 - 14/63 = 8/63$。',
          calculation_slip: '答案是 $\\frac{8}{63}p_0 h_1 S$。',
        },
      },
    ],
    closingSummary: [
      '第一，含摩擦活塞上升与下降气压差 $2f_0/S$，中间过渡态必为等容不做功。',
      '第二，只要初末温度相等，全过程 $\\Delta U = 0$，净吸热直接等于气体对外做的总功。',
      '第三，利用通分 $63$ 保持分数运算，末尾误差为零。',
    ],
    variantQuestion: '在 $T_2 \\to T_3$ 的等容降温阶段，气体压强从 $\\frac{22}{21}p_0$ 降到 $\\frac{20}{21}p_0$，正好验证 $\\frac{p_1}{p_3} = \\frac{T_2}{T_3}$ 吗？',
  },
}
