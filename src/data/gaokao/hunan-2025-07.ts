import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2025_07: GaokaoProblem = {
  id: 'prob-2025-hunan-07',
  subject: 'physics',
  year: 2025,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 7,
  totalScore: 5,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '二维平面双波源异步到达与半波长相消干涉判断',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动、波与近代物理',
  knowledgeIds: ['vibration-2-1', 'vibration-2-2'],
  masterModelId: 'model-harmonic-wave',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2025年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P6–P7',
  diagramId: 'prob-2025-hunan-07',
  stem:
    '如图，$A(0, 0)$、$B(4, 0)$、$C(0, 3)$ 在 $xy$ 平面内（单位：$\\text{m}$），两波源分别置于 $A$、$B$ 两点。$t = 0$ 时，两波源从平衡位置起振，起振方向相同且垂直于 $xy$ 平面，频率均为 $2.5\\text{ Hz}$。两波源持续产生振幅相同的简谐横波，波分别沿 $AC$、$BC$ 方向传播，波速均为 $10\\text{ m/s}$。下列说法正确的是（　　）\n\n' +
    'A. 两横波的波长均为 $4\\text{ m}$\n' +
    'B. $t = 0.4\\text{ s}$ 时，$C$ 处质点加速度为 $0$\n' +
    'C. $t = 0.4\\text{ s}$ 时，$C$ 处质点速度不为 $0$\n' +
    'D. $t = 0.6\\text{ s}$ 时，$C$ 处质点速度为 $0$',
  officialAnswer: 'AD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖南卷教师版 .pdf（P6–P7）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-wave-interference',
    presetParams: { viewMode: 0, phaseMode: 0, lambda: 4 },
    presetDescription: '载入波的干涉动画，观察两同相波源在波程差为半波长奇数倍处的相消点',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '波速、波长、周期与传播时间',
          textbookModule: '选择性必修一 · 机械波的描述',
          coreIdea: '由 $\\lambda = \\frac{v}{f}$ 和 $T = \\frac{1}{f}$ 求波长周期，并单独计算两列波各自传到 $C$ 点所需的传播时间 $t_1, t_2$。',
          knowledgeId: 'vibration-2-1',
        },
        {
          name: '同相双波源干涉相消判据',
          textbookModule: '选择性必修一 · 波的干涉',
          coreIdea: '两列波均到达后，若波程差 $\\Delta x = (2n+1)\\frac{\\lambda}{2}$，则该点为振动减弱点；两波振幅相等时，减弱点合位移与速度恒为 $0$。',
          knowledgeId: 'vibration-2-2',
          animId: 'anim-wave-interference',
          animParams: { viewMode: 0, phaseMode: 0, lambda: 4 },
          animLabel: '打开波的干涉动画',
        },
      ],
      stitchingPoints: [
        '时间轴被分成三段：$t < 0.3\\text{ s}$ 均未到达；$0.3\\text{ s} \\le t < 0.5\\text{ s}$ 只有 $A$ 波独舞；$t \\ge 0.5\\text{ s}$ 两波叠加相消。',
      ],
      disguises: [
        'B、C 项故意选在 $t = 0.4\\text{ s}$ 这个 $B$ 波还没传到 $C$ 点的时刻，诱导粗心学生直接套用“减弱点速度总为零”！',
      ],
    },
    conditionTable: [
      {
        signal: '频率 $2.5\\text{ Hz}$，波速 $10\\text{ m/s}$',
        triggeredModel: '波长与周期公式',
        hiddenTrap: '计算简单但要同时算出 $T = 0.4\\text{ s}$ 与 $\\lambda = 4\\text{ m}$',
        firstAction: '写出 $\\lambda = v/f = 4\\text{ m}$，$T = 1/f = 0.4\\text{ s}$',
      },
      {
        signal: '$A(0,0), B(4,0), C(0,3)$',
        triggeredModel: '勾股距离与波程差',
        hiddenTrap: '时刻 $t = 0.4\\text{ s}$ 时 $B$ 波尚未到达 $C$ 点',
        firstAction: '先算 $AC = 3\\text{ m}$（$t_1 = 0.3\\text{ s}$）、$BC = 5\\text{ m}$（$t_2 = 0.5\\text{ s}$），标出到达时间轴',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '计算波长、周期与两波到达 C 点的时刻',
        scorePoint: '2 分',
        derivation:
          '由题意知两列波频率与波速相同：\n' +
          '$$\\lambda = \\frac{v}{f} = \\frac{10}{2.5}\\,\\text{m} = 4\\,\\text{m}, \\quad T = \\frac{1}{f} = 0.4\\,\\text{s}$$\n' +
          '故 A 正确。\n' +
          '由坐标距离知 $AC = 3\\text{ m}$，$BC = \\sqrt{3^2 + 4^2}\\text{ m} = 5\\text{ m}$。\n' +
          '两波传到 $C$ 点所需时间分别为：\n' +
          '$$t_1 = \\frac{3}{10}\\,\\text{s} = 0.3\\,\\text{s}, \\quad t_2 = \\frac{5}{10}\\,\\text{s} = 0.5\\,\\text{s}$$',
      },
      {
        id: 'step-2',
        title: '胜负手：分时段判别 t = 0.4 s 与 t = 0.6 s 的 C 点状态',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '做波叠加题一定要先问“两列波都到了吗？”。$t = 0.4\\text{ s}$ 时 $B$ 波还在路上，$C$ 点只随 $A$ 波振动了 $T/4$，正处于波峰或波谷！',
        derivation:
          '- 当 $t = 0.4\\text{ s}$ 时，只有 $A$ 波传到 $C$ 点，且 $C$ 点已振动 $\\Delta t = 0.4 - 0.3 = 0.1\\text{ s} = \\frac{1}{4}T$。从平衡位置起振经 $\\frac{1}{4}T$ 刚好到达正向或负向最大位移处，此时**加速度最大（不为 $0$）、速度为 $0$**，故 B、C 均错误。\n' +
          '- 当 $t = 0.6\\text{ s}$ 时，两列波均已传到 $C$ 点。两波源起振方向相同，波程差 $\\Delta x = BC - AC = 5 - 3 = 2\\text{ m} = \\frac{\\lambda}{2}$，故 $C$ 点为振动减弱点。因两波振幅相等，此后 $C$ 点合位移恒为 $0$，速度恒为 $0$，故 D 正确。\n' +
          '故选 AD。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '基本波参数',
        prompt: '先算出波长 $\\lambda = v/f$ 和周期 $T = 1/f$，再算 $A$ 波和 $B$ 波分别需要多久才能传到 $C(0,3)$？',
      },
      {
        level: 2,
        stage: '检查到达时刻',
        prompt: '在 $t = 0.4\\text{ s}$ 时，$B$ 波到 $C$ 点了吗？$A$ 波让 $C$ 点振动了几个周期？',
      },
      {
        level: 3,
        stage: '判断叠加结果',
        prompt: '在 $t = 0.6\\text{ s}$ 时两波都到了，波程差 $BC - AC$ 是半波长的几倍？等振幅相消点的速度是多少？',
      },
    ],
    microVariant: {
      title: '微变式：若两波源起振方向相反',
      statement: '其他条件不变，若 $A$、$B$ 两波源起振方向相反，则 $t = 0.6\\text{ s}$ 时 $C$ 点是振动加强点还是减弱点？',
      oralRequirement: '口述判据与结论。',
      referenceApproach:
        '起振方向相反时，波程差 $\\Delta x = 2\\text{ m} = \\frac{\\lambda}{2}$ 的点变为振动加强点，因为反相与半波长程差共同抵消使两波同相叠加。',
    },
  },
  coachScript: {
    openingMessage:
      '多选题第 7 题是个经典的“到达时间差陷阱”。我们先把波长、周期和两波到达 $C$ 点的时刻算清！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '算波长、周期与到达时间',
        prompt: '已知 $f = 2.5\\text{ Hz}, v = 10\\text{ m/s}$，$AC = 3\\text{ m}, BC = 5\\text{ m}$。求 $\\lambda$、$T$ 以及两波到达 $C$ 的时刻 $t_1, t_2$。',
        expectedKeywords: ['4', '0.4', '0.3', '0.5'],
        successFeedback: '全对！$\\lambda = 4\\text{ m}$、$T = 0.4\\text{ s}$、$t_1 = 0.3\\text{ s}$、$t_2 = 0.5\\text{ s}$。',
        diagnostics: {
          missed_condition: '用勾股定理算出斜边 $BC = \\sqrt{3^2+4^2} = 5\\text{ m}$。',
          wrong_model: '波长 $\\lambda = v/f$，传播时间 $t = x/v$。',
          tool_conversion_stuck: '分别算 $3/10$ 和 $5/10$。',
          calculation_slip: '$10 / 2.5 = 4$，$1 / 2.5 = 0.4$。',
        },
      },
      {
        id: 'cp-2',
        title: '判断 t = 0.4 s 与 t = 0.6 s 状态',
        prompt: '$t = 0.4\\text{ s}$ 时 $B$ 波到了吗？$C$ 点加速度和速度谁为零？$t = 0.6\\text{ s}$ 呢？最终选哪两项？',
        expectedKeywords: ['速度', 'AD'],
        successFeedback: '通关！$0.4\\text{ s}$ 时仅 $A$ 波振动 $T/4$ 到最大位移（速度 0、加速度最大）；$0.6\\text{ s}$ 相消静止，选 AD。',
        diagnostics: {
          missed_condition: '$0.4\\text{ s} < 0.5\\text{ s}$，此时 $B$ 波还没到达 $C$ 点。',
          wrong_model: '从平衡位置起振经 $T/4$ 到最大位移，加速度最大而速度为零。',
          tool_conversion_stuck: '$t = 0.6\\text{ s}$ 时波程差 $2\\text{ m} = \\lambda/2$，等振幅相消。',
          calculation_slip: '核对选项字母为 AD。',
        },
      },
    ],
    closingSummary: [
      '第一，涉及具体时刻的波干涉题，第一步必须算清各列波是否已经到达目标点。',
      '第二，单列波起振经 $\\frac{1}{4}T$ 处于最大位移处，此时速度为零、加速度最大。',
      '第三，两列等振幅同相波叠加，波程差为半波长奇数倍处永久静止（位移与速度恒为零）。',
    ],
    variantQuestion:
      '如果题目改为求 $t = 0.5\\text{ s}$ 这一瞬间 $C$ 处质点的位移大小，它还是零吗？',
  },
}
