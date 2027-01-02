import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2025_06: GaokaoProblem = {
  id: 'prob-2025-hunan-06',
  subject: 'physics',
  year: 2025,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 6,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '理想变压器原线圈串联档位电阻与等效电阻法调光',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应与交变电流',
  knowledgeIds: ['electricity-5-3', 'electricity-2-2'],
  masterModelId: 'model-transformer-transmission',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2025年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P5–P6',
  diagramId: 'prob-2025-hunan-06',
  stem:
    '如图，某小组设计了灯泡亮度可调的电路，$a$、$b$、$c$ 为固定的三个触点，理想变压器原、副线圈匝数比为 $k$，灯泡 $L$ 和三个电阻的阻值均恒为 $R$，交变电源输出电压的有效值恒为 $U$。开关 $S$ 与不同触点相连，下列说法正确的是（　　）\n\n' +
    'A. $S$ 与 $a$ 相连，灯泡的电功率最大\n' +
    'B. $S$ 与 $a$ 相连，灯泡两端的电压为 $\\frac{kU}{k^2 + 3}$\n' +
    'C. $S$ 与 $b$ 相连，流过灯泡的电流为 $\\frac{U}{(k^2 + 2)R}$\n' +
    'D. $S$ 与 $c$ 相连，灯泡的电功率为 $\\frac{U^2}{(k^2 + 1)^2 R}$',
  officialAnswer: 'B',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖南卷教师版 .pdf（P5–P6）+ 公开原卷交叉核对 + 独立物理验算确认；注：选项 A 中 S 接 a 时串入 3 个电阻（总阻值 3R 最大），原线圈电流最小、灯泡功率最小而非最大。',
  targetAnimation: {
    animId: 'anim-transformer',
    presetParams: { mode: 0, n1: 200, n2: 100, U1: 220, R: 100 },
    presetDescription: '载入理想变压器原理动画，对比匝数比 k 与原副线圈电压电流换算关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '理想变压器折算等效电阻',
          textbookModule: '选择性必修二 · 变压器',
          coreIdea: '匝数比 $n_1:n_2 = k$ 时，副线圈负载 $R$ 折算到原线圈一侧的等效电阻为 $R_{\\text{等}} = k^2 R$。',
          knowledgeId: 'electricity-5-3',
          animId: 'anim-transformer',
          animParams: { mode: 0, n1: 200, n2: 100, U1: 220, R: 100 },
          animLabel: '打开变压器原理动画',
        },
        {
          name: '串联电路分压与电流分配',
          textbookModule: '必修三 · 串并联电路',
          coreIdea: '把变压器右侧折算成 $R_{\\text{等}} = k^2 R$ 后，整个电路退化为电源 $U$ 串联若干个 $R$ 与 $k^2 R$ 的普通串联分压电路。',
          knowledgeId: 'electricity-2-2',
        },
      ],
      stitchingPoints: [
        '只要算出 $R_{\\text{等}} = k^2 R$，就可以用普通串联分压直接写出原线圈电流 $I_1$ 与电压 $U_1$，再按匝数比 $k$ 换算回副线圈电流 $I_2 = kI_1$ 与电压 $U_2 = U_1/k$。',
      ],
      disguises: [
        '原线圈回路串联的电阻数量随档位变化（$a$ 接 $3R$、$b$ 接 $2R$、$c$ 接 $R$），若不折算等效电阻而硬设 $U_1, U_2, I_1, I_2$ 四个未知数容易算乱。',
      ],
    },
    conditionTable: [
      {
        signal: '理想变压器原、副线圈匝数比为 $k$，副线圈接灯泡 $R$',
        triggeredModel: '等效电阻折算 $R_{\\text{等}} = k^2 R$',
        hiddenTrap: '匝数比 $k = n_1/n_2$ 时，等效电阻是乘以 $k^2$ 而不是除以 $k^2$',
        firstAction: '由 $\\frac{U_1}{U_2} = k$、$\\frac{I_1}{I_2} = \\frac{1}{k}$ 写出 $R_{\\text{等}} = \\frac{U_1}{I_1} = k^2 R$',
      },
      {
        signal: '开关 $S$ 分别接 $a, b, c$ 三个触点',
        triggeredModel: '串联分压与电流换算',
        hiddenTrap: '别忘了 $S$ 接 $a$ 时串联电阻最多（$3R$），灯泡反而最暗',
        firstAction: '分别代入串入电阻 $nR$（$n=3, 2, 1$）：$I_1 = \\frac{U}{(k^2+n)R}$，$I_2 = kI_1$，$U_2 = I_2 R$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：把副线圈负载折算为原线圈等效电阻 k²R',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '变压器原线圈串联了外部电阻时，原线圈电压不再等于电源电压 $U$！把整个变压器和灯泡看成一个等效电阻 $R_{\\text{等}} = U_1/I_1 = k^2 R$，就能一秒退化成初中串联分压题。',
        derivation:
          '设原、副线圈电压、电流分别为 $U_1, I_1$ 与 $U_2, I_2$。\n' +
          '由理想变压器关系：$\\frac{U_1}{U_2} = k$，$\\frac{I_1}{I_2} = \\frac{1}{k}$，且副线圈有 $U_2 = I_2 R$。\n' +
          '故原线圈两端等效电阻为：\n' +
          '$$R_{\\text{等}} = \\frac{U_1}{I_1} = \\frac{kU_2}{I_2/k} = k^2 R$$',
      },
      {
        id: 'step-2',
        title: '逐档代入串联分压公式核验四个选项',
        scorePoint: '2 分',
        derivation:
          'A. 灯泡功率等于原线圈等效电阻的功率 $P_L = I_1^2 R_{\\text{等}}$。由于 $S$ 接 $a, b, c$ 时串入电阻依次为 $3R, 2R, R$，接 $a$ 时总电阻最大、电流 $I_1$ 最小，因此灯泡功率最小而非最大，A 错误。\n' +
          'B. $S$ 接 $a$ 时，总电阻为 $(k^2 + 3)R$，原线圈电压 $U_1 = \\frac{k^2 R}{(k^2 + 3)R}U = \\frac{k^2 U}{k^2 + 3}$，灯泡电压 $U_2 = \\frac{U_1}{k} = \\frac{kU}{k^2 + 3}$，B 正确。\n' +
          'C. $S$ 接 $b$ 时，串入电阻 $2R$，原线圈电流 $I_1 = \\frac{U}{(k^2 + 2)R}$，副线圈电流 $I_2 = kI_1 = \\frac{kU}{(k^2 + 2)R}$，C 漏了分子上的 $k$，错误。\n' +
          'D. $S$ 接 $c$ 时，串入电阻 $R$，$I_2 = \\frac{kU}{(k^2 + 1)R}$，灯泡功率 $P_L = I_2^2 R = \\frac{k^2 U^2}{(k^2 + 1)^2 R}$，D 错误。\n' +
          '故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '等效折算',
        prompt: '已知 $n_1/n_2 = k$，副线圈接阻值为 $R$ 的灯泡，它在原线圈一侧等效于多大的电阻？',
      },
      {
        level: 2,
        stage: '档位电阻',
        prompt: '看图数清开关 $S$ 分别接 $a, b, c$ 时，原线圈串联了几个电阻 $R$？',
      },
      {
        level: 3,
        stage: '换算回副线圈',
        prompt: '用 $I_1 = \\frac{U}{(k^2 + n)R}$ 求出原线圈电流后，别忘了 $I_2 = kI_1$、$U_2 = I_2 R$、$P_L = I_2^2 R$！',
      },
    ],
    microVariant: {
      title: '微变式：求灯泡功率最大时开关接哪一档及对应匝数比讨论',
      statement: '在原电路结构不变、$S$ 接 $c$（仅串入 $1$ 个电阻 $R$）的条件下，若允许调整匝数比 $k$，当 $k$ 取何值时灯泡电功率最大？',
      oralRequirement: '口述利用均值不等式求 $k$ 的过程。',
      referenceApproach:
        '$P_L = \\frac{k^2 U^2}{(k^2+1)^2 R} = \\frac{U^2}{(k + 1/k)^2 R}$，当 $k = 1$（即 $R_{\\text{等}} = R$）时分母最小，灯泡电功率最大。',
    },
  },
  coachScript: {
    openingMessage:
      '原线圈串联电阻时，千万别硬写 $U_1 = U$！最快的方法是把副线圈灯泡折算到原线圈一侧做等效电阻。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '计算等效电阻',
        prompt: '理想变压器匝数比 $n_1/n_2 = k$，副线圈电阻为 $R$，原线圈等效电阻 $R_{\\text{等}} = U_1/I_1$ 等于多少？',
        expectedKeywords: ['k^2R', 'k^2'],
        successFeedback: '精准！$R_{\\text{等}} = k^2 R$，现在整个原线圈就是简单的串联电路。',
        diagnostics: {
          missed_condition: '注意题目定义的是 $k = n_1/n_2$。',
          wrong_model: '电压放大 $k$ 倍、电流缩小 $k$ 倍，比值电阻变成 $k^2$ 倍。',
          tool_conversion_stuck: '写 $U_1 = kU_2$、$I_1 = I_2/k$，两式相除即得 $k^2 R$。',
          calculation_slip: '是 $k^2 R$ 而不是 $kR$。',
        },
      },
      {
        id: 'cp-2',
        title: '求解 S 接 a 时的灯泡电压',
        prompt: '$S$ 接 $a$ 时原线圈串入了 $3$ 个电阻（$3R$），求出灯泡两端的电压 $U_2$，并选出正确选项。',
        expectedKeywords: ['kU', 'k^2+3', 'B'],
        successFeedback: '通关！$U_2 = \\frac{kU}{k^2+3}$，故选 B。',
        diagnostics: {
          missed_condition: '看图确认 $S$ 接 $a$ 时 3 个电阻全部串联进电路。',
          wrong_model: '先算原线圈电流 $I_1 = \\frac{U}{(k^2+3)R}$，再算 $I_2 = kI_1$，最后 $U_2 = I_2 R$。',
          tool_conversion_stuck: '别漏掉 $U_2 = U_1 / k$ 这一步换算。',
          calculation_slip: '核对选项字母为 B。',
        },
      },
    ],
    closingSummary: [
      '第一，变压器原线圈串电阻时，先用 $R_{\\text{等}} = (n_1/n_2)^2 R$ 把副线圈折算到原线圈。',
      '第二，副线圈的电流和电压必须按匝数比换算回来，特别防漏分子或分母里的 $k$。',
      '第三，串联电阻越多（接 $a$ 为 $3R$），总电阻越大，电流越小，负载功率越小。',
    ],
    variantQuestion:
      '如果开关 $S$ 固定接在 $c$ 处（原线圈外串一个 $R$），改变匝数比 $k$，当 $k$ 等于多少时灯泡最亮？',
  },
}
