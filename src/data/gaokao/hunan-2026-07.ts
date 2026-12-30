import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2026_07: GaokaoProblem = {
  id: 'prob-2026-hunan-07',
  subject: 'physics',
  year: 2026,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 7,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '定容心形气球内嵌弹性小气球升温的压强差与体积变化',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-2-2', 'thermodynamics-2-1'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2026年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P4–P5',
  diagramId: 'prob-2026-hunan-07',
  stem:
    '如图，一心形玩具气球内密封一定质量的理想气体和一个充有同种气体的弹性小气球，心形气球体积始终不变。在心形气球内，小气球内部气体压强大于外部气体压强，整个系统导热良好。初始时，小气球的体积为心形气球体积的一半。当温度缓慢升高时，忽略温度变化对气球材料性质的影响，下列说法正确的是（　　）\n\n' +
    'A. 小气球外部气体压强不变\n' +
    'B. 小气球内部气体分子数与外部相等\n' +
    'C. 小气球内部气体体积不变\n' +
    'D. 小气球内部气体体积变大',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖南卷教师版 .pdf（P4–P5）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-clapeyron',
    presetParams: { mode: 0, V: 0.005, T: 300 },
    presetDescription: '载入理想气体状态方程仿真，辅助理解等容升温时压强随热力学温度正比增大的规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '理想气体状态方程 pV = nRT',
          textbookModule: '选择性必修三 · 理想气体状态方程',
          coreIdea: '两部分气体均导热良好且体积之和恒为 $V$，分别满足 $p_1 V_1 = n_1 RT$、$p_2 V_2 = n_2 RT$。',
          knowledgeId: 'thermodynamics-2-2',
          animId: 'anim-clapeyron',
          animParams: { mode: 0, V: 0.005, T: 300 },
          animLabel: '打开理想气体状态方程动画',
        },
        {
          name: '假设法判断弹性膜动态平衡',
          textbookModule: '选择性必修三 · 气体实验定律',
          coreIdea: '先假设小气球体积不变，比较升温引起的压强差增量与弹性膜平衡所需压差，立即判断膨胀方向。',
          knowledgeId: 'thermodynamics-2-1',
        },
      ],
      stitchingPoints: [
        '通过“心形外气球总体积恒定 $V_1 + V_2 = V$”与“弹性小气球压强差 $\\Delta p = p_1 - p_2 > 0$”把两部分气体耦合在一起。',
      ],
      disguises: [
        '题干没有直接给出弹性小气球压差 $\\Delta p$ 随半径的具体函数关系，实则只需假设体积不变，算出 $\\Delta p$ 必随 $T$ 成正比增大，即可判定小气球一定膨胀。',
      ],
    },
    conditionTable: [
      {
        signal: '初始时 $V_1 = V_2 = \\frac{V}{2}$，且 $p_1 > p_2$',
        triggeredModel: '$pV = nRT$ 比较物质的量（分子数）',
        hiddenTrap: '误以为体积各半、温度相同，分子数就相等',
        firstAction: '由 $n = \\frac{pV}{RT}$ 得 $n_1 > n_2$，排除 B',
      },
      {
        signal: '温度缓慢升高，忽略温度对材料性质的影响',
        triggeredModel: '假设法（假设 $V_1$ 不变）',
        hiddenTrap: '忽视内部初始压强更大，升温时内部压强增加量也更大',
        firstAction: '算 $\\Delta p = p_1 - p_2 = \\left(\\frac{n_1}{V_1} - \\frac{n_2}{V - V_1}\\right)RT$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '初始分子数比较：排除 B',
        scorePoint: '初态分析',
        derivation:
          '设心形气球总体积为 $V$（恒定），初始时小气球内部与外部气体体积相等（$V_1 = V_2 = \\frac{V}{2}$），导热良好故温度 $T$ 相同。\n' +
          '由理想气体状态方程 $pV = nRT$ 及已知 $p_1 > p_2$，可得物质的量 $n_1 > n_2$，即小气球内部气体分子数大于外部，B 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：假设体积不变，判定压差随 T 增大而推动小气球膨胀',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '两边气体同时升温、同时受总体积约束，直接想很容易绕晕。最稳的做法是“先假设小气球不动”：初始 $p_1 > p_2$，等容升温时压强差 $\\Delta p$ 会跟着 $T$ 等比例变大，弹性膜被顶开，小气球必然变大！',
        derivation:
          '假设升温过程中小气球体积 $V_1$ 不变（则 $V_2 = V - V_1$ 也不变）。\n' +
          '由查理定律，内部与外部气体压强均与 $T$ 成正比，故内外压强差：\n' +
          '$$\\Delta p = p_1 - p_2 = RT\\left(\\frac{n_1}{V_1} - \\frac{n_2}{V - V_1}\\right)$$\n' +
          '当温度 $T$ 升高时，若 $V_1$ 不变，则 $\\Delta p$ 按比例增大，大于原来体积下弹性膜所能维持的平衡压差（忽略温度对材料性质的影响）。\n' +
          '因此小气球会向外膨胀，$V_1$ 变大（即使考虑弹性膜压差恒定，$\\frac{n_1}{V_1} - \\frac{n_2}{V - V_1}$ 也须随 $T$ 升高而减小，同样推出 $V_1$ 增大），故 C 错误、D 正确。',
      },
      {
        id: 'step-3',
        title: '判断外部压强变化：排除 A',
        scorePoint: '选项核验',
        derivation:
          '升温后 $V_1$ 变大，因总体积恒定，外部气体体积 $V_2 = V - V_1$ 变小。\n' +
          '由 $p_2 = \\frac{n_2 RT}{V_2}$，分子 $T$ 增大而分母 $V_2$ 减小，故外部气体压强 $p_2$ 一定增大，A 错误。故选 D。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '初态分子数',
        prompt: '初始时内外体积相等、温度相同，但内部压强大于外部，由 $pV = nRT$ 比较内外分子数。',
      },
      {
        level: 2,
        stage: '假设体积不变',
        prompt: '如果升温时小气球体积暂时不动，那么 $p_1$ 和 $p_2$ 都按 $T$ 正比增大，它们的差值 $\\Delta p = p_1 - p_2$ 会怎么变？',
      },
      {
        level: 3,
        stage: '联动外部压强',
        prompt: '小气球膨胀意味着外部气体体积 $V_2$ 变小，再加上温度 $T$ 升高，外部压强 $p_2$ 会不变吗？',
      },
    ],
    microVariant: {
      title: '微变式：若心形气球导热且温度缓慢降低',
      statement: '若将整个系统从室温缓慢降温（忽略温度对材料性质的影响），小气球内部气体体积如何变化？',
      oralRequirement: '口述用假设法判断降温时压强差与体积的变化方向。',
      referenceApproach:
        '假设 $V_1$ 不变，降温时 $\\Delta p = p_1 - p_2$ 按 $T$ 正比减小，小于弹性膜维持当前体积所需压差，因此小气球会收缩，体积变小。',
    },
  },
  coachScript: {
    openingMessage:
      '这道热学压轴选择题外形可爱，内里是个经典的“假设法”模型。先比较一下初始状态：内外体积各占一半，谁的分子数更多？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '初态分子数比较',
        prompt: '初始时 $V_1 = V_2$、温度 $T$ 相同，且 $p_1 > p_2$。根据 $pV = nRT$，内部与外部气体分子数相等吗？',
        expectedKeywords: ['不相等', '大于', '多'],
        successFeedback: '准确！内部压强更大，说明 $n_1 > n_2$，B 错误。',
        diagnostics: {
          missed_condition: '题干明确说明“小气球内部气体压强大于外部气体压强”。',
          wrong_model: '同温同体积下，分子数与压强成正比。',
          tool_conversion_stuck: '写出 $p_1 V_1 = n_1 RT$ 和 $p_2 V_2 = n_2 RT$ 对比。',
          calculation_slip: '$p_1 > p_2$ 则 $n_1 > n_2$，B 选项错误。',
        },
      },
      {
        id: 'cp-2',
        title: '假设法判断体积与压强',
        prompt: '假设升温时小气球体积不变，压差 $\\Delta p = p_1 - p_2$ 会变大还是变小？据此小气球体积和外部压强各怎么变？',
        expectedKeywords: ['变大', 'D'],
        successFeedback: '通关！压差想变大却被弹性膜释放，小气球膨胀（$V_1$ 变大），外部 $V_2$ 减小且 $T$ 升高导致 $p_2$ 增大，选 D。',
        diagnostics: {
          missed_condition: '总体积恒定，所以 $V_1$ 增大必然导致 $V_2$ 减小。',
          wrong_model: '等容升温时 $\\Delta p = RT(\\frac{n_1}{V_1} - \\frac{n_2}{V_2})$ 会随 $T$ 增大而增大。',
          tool_conversion_stuck: '内外气体压差增大就会把弹性膜往外推，所以 $V_1$ 变大。',
          calculation_slip: '唯一正确的选项是 D。',
        },
      },
    ],
    closingSummary: [
      '第一，比较两团气体分子数时，直接看 $pV/T$ 的大小，初始压强更大的一侧分子数更多。',
      '第二，遇到弹性隔膜两侧同时升温，先假设隔膜不动，看压差 $\\Delta p$ 如何随 $T$ 变化来定移动方向。',
      '第三，总体积恒定时，内部体积增大必然压缩外部体积，外部温度升、体积减，压强一定增大。',
    ],
    variantQuestion:
      '如果把整个气球系统缓慢降温，口述小气球内部气体体积会变大还是变小？',
  },
}
