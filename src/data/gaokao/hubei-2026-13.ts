import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2026_13: GaokaoProblem = {
  id: 'prob-2026-hubei-13',
  subject: 'physics',
  year: 2026,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 13,
  totalScore: 9,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '简谐横波波形平移与质点二次到达平衡位置时间',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动、光学、近代与实验',
  knowledgeIds: ['vibration-1-1', 'vibration-2-1'],
  masterModelId: 'model-harmonic-wave',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2026/2026年高考湖北卷物理高考真题（网络 收集版）（原卷版）.docx',
  sourcePages: 'P7',
  diagramId: 'prob-2026-hubei-13',
  stem:
    '一列简谐横波沿 $x$ 轴传播，波速为 $v = 2\\text{ m/s}$。$t = 0$ 时刻的波形图如图所示，此时 $x = 3\\text{ m}$ 处的质点 $P$ 的振动方向沿 $y$ 轴负方向，$x = 5\\text{ m}$ 和 $x = 11\\text{ m}$ 处的质点均处于平衡位置。\n' +
    '（1）求波的传播方向、波长 $\\lambda$ 和周期 $T$；\n' +
    '（2）从 $t = 0$ 时刻开始，经多长时间质点 $P$ 第二次到达平衡位置？',
  officialAnswer:
    '（1）波沿 $x$ 轴负方向传播，$\\lambda = 12\\text{ m}$，$T = 6\\text{ s}$；\n' +
    '（2）$t = 4\\text{ s}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖北原卷版 .docx（P7）与解析版 .docx + 公开原卷交叉核对 + 波动方程独立验算确认。',
  targetAnimation: {
    animId: 'anim-mechanical-wave',
    presetParams: { A: 1, f: 0.2, v: 2, mode: 0, showLambda: 1 },
    presetDescription:
      '载入机械波传播仿真（波速 v=2 m/s、振幅 A=1 cm，频率取滑块下限 0.2 Hz 近似原题 1/6 Hz，直观观察波形平移与质点振动方向的关系）',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '机械波波形平移与同侧法',
          textbookModule: '选择性必修一 · 机械波的形成与传播',
          coreIdea:
            '沿波传播方向“上坡下、下坡上”，已知质点 $P$ 振动方向即可反推波的传播方向；后续时刻波形沿传播方向匀速平移 $\\Delta x = vt$。',
          knowledgeId: 'vibration-2-1',
          animId: 'anim-mechanical-wave',
          animParams: { A: 1, f: 0.2, v: 2, mode: 0, showLambda: 1 },
          animLabel: '打开机械波传播动画',
        },
        {
          name: '波速、波长与周期关系',
          textbookModule: '选择性必修一 · 机械波的描述',
          coreIdea: '相邻两个平衡位置（或相邻波峰/波谷）间距为 $\\frac{\\lambda}{2}$，再结合 $v = \\frac{\\lambda}{T}$ 求周期。',
          knowledgeId: 'vibration-1-1',
        },
      ],
      stitchingPoints: [
        '把“质点 $P$ 再次到达平衡位置的时间”转化为“右侧平衡位置沿 $-x$ 方向平移到 $x = 3\\text{ m}$ 所需的时间”，避免繁琐的三角函数反解。',
      ],
      disguises: [
        '把质点 $P$ 放在既不是波峰也不是平衡位置的 $x = 3\\text{ m}$ 处（距离波峰 $1\\text{ m}$、距离右侧平衡位置 $2\\text{ m}$），诱导学生误套 $t = \\frac{T}{4}$ 或 $\\frac{3T}{4}$。',
      ],
    },
    conditionTable: [
      {
        signal: '$x=3\\text{ m}$ 处的质点 $P$ 振动方向沿 $y$ 轴负方向',
        triggeredModel: '波形平移法 / 同侧法',
        hiddenTrap: '先看波峰在 $x=2\\text{ m}$ 左侧、平衡位置在 $x=5\\text{ m}$ 右侧，不要凭感觉乱猜传播方向',
        firstAction: '将波形向左微移一小段，检查 $x=3\\text{ m}$ 处位移是否变小（向下）',
      },
      {
        signal: '$x=5\\text{ m}$ 和 $x=11\\text{ m}$ 处的质点均处于平衡位置',
        triggeredModel: '波长几何读取 + $v=\\lambda/T$',
        hiddenTrap: '相邻两个平衡位置间距是半个波长 $\\frac{\\lambda}{2}$，不是一个波长 $\\lambda$',
        firstAction: '写 $\\frac{\\lambda}{2} = 11 - 5 = 6\\text{ m} \\implies \\lambda = 12\\text{ m}$',
      },
      {
        signal: '经多长时间质点 $P$ 第二次到达平衡位置',
        triggeredModel: '波形平移追及距离',
        hiddenTrap: '波向左传播，要找 $P$ **右侧**第 1、第 2 个平衡位置（$x=5\\text{ m}$ 与 $x=11\\text{ m}$），切勿看左侧！',
        firstAction: '算平移距离 $\\Delta x_2 = 11 - 3 = 8\\text{ m}$，直接求 $t = \\frac{\\Delta x_2}{v}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：判断传播方向并读取波长与周期',
        scorePoint: '5 分',
        derivation:
          '将 $t=0$ 时刻波形沿 $x$ 轴负方向微小平移，$x=3\\text{ m}$ 处质点 $P$ 位于下一时刻波形上方，即正沿 $y$ 轴负方向运动（与“同侧法”一致），故波沿 $x$ 轴负方向传播。\n' +
          '相邻两个平衡位置间的距离为半个波长：\n' +
          '$$\\frac{\\lambda}{2} = 11\\text{ m} - 5\\text{ m} = 6\\text{ m} \\implies \\lambda = 12\\text{ m}$$\n' +
          '由波速公式得周期：\n' +
          '$$T = \\frac{\\lambda}{v} = \\frac{12}{2}\\text{ s} = 6\\text{ s}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：用波形平移把“第二次过平衡位置”变成一句减法',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '质点 $P$ 既不在波峰也不在平衡位置，硬写振动方程容易把初相位算错。改用波形平移视角：只要问自己“$P$ 右边哪一个平衡位置第二个向左搬到 $x=3\\text{ m}$？”，瞬间就是小学减法！',
        derivation:
          '因波沿 $x$ 轴负方向传播，质点 $P$（$x_P = 3\\text{ m}$）的后续运动等价于其右侧波形向左匀速平移。\n' +
          '右侧第 1 个平衡位置在 $x_1 = 5\\text{ m}$，平移距离 $\\Delta x_1 = 5 - 3 = 2\\text{ m}$，对应第一次到达平衡位置时间 $t_1 = \\frac{2}{2} = 1\\text{ s}$。\n' +
          '右侧第 2 个平衡位置在 $x_2 = 11\\text{ m}$，平移距离 $\\Delta x_2 = 11 - 3 = 8\\text{ m}$，对应第二次到达平衡位置时间：\n' +
          '$$t_2 = \\frac{\\Delta x_2}{v} = \\frac{8\\text{ m}}{2\\text{ m/s}} = 4\\text{ s}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '把整条波形向左挪一点点，看看 $x=3\\text{ m}$ 处的质点 $P$ 会变高还是变低？向右挪呢？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '$x=5\\text{ m}$ 到 $x=11\\text{ m}$ 之间隔了半个波长，那完整波长 $\\lambda$ 和周期 $T$ 各是多少？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '波向左走，谁会依次“搬运”到 $x=3\\text{ m}$ 的位置？第二个平衡位置原本在哪个坐标上？',
      },
    ],
    microVariant: {
      title: '微变式：若 $P$ 改为沿 $y$ 轴正方向振动',
      statement:
        '保持波形图与波速 $v = 2\\text{ m/s}$ 不变，若 $t = 0$ 时刻 $x = 3\\text{ m}$ 处质点 $P$ 改为沿 $y$ 轴正方向振动，求它第二次到达平衡位置的时间。',
      oralRequirement: '只需口述波向哪边传、以及要找 $x=3\\text{ m}$ 左侧哪个平衡位置平移过去。',
      referenceApproach:
        '波改为沿 $x$ 轴正方向传播。左侧最近的平衡位置在 $x = -1\\text{ m}$（$5 - 6 = -1$），第二个在 $x = -7\\text{ m}$，平移距离 $\\Delta x = 3 - (-7) = 10\\text{ m}$，故 $t = 5\\text{ s}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道波动题非常友好，关键是不被“非特殊点 $P(x=3\\text{ m})$”吓住。我们先定方向：把波形微移，你判断波是沿 $x$ 轴正方向还是负方向传播？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判断波向与波长周期',
        prompt: '$x=3\\text{ m}$ 处质点向下振动，$x=5\\text{ m}$ 与 $x=11\\text{ m}$ 是相邻平衡位置。请说出传播方向、波长 $\\lambda$ 和周期 $T$。',
        expectedKeywords: ['负', '12', '6'],
        successFeedback: '完全正确！沿 $x$ 轴负方向传播，$\\lambda = 12\\text{ m}$，$T = 6\\text{ s}$。',
        diagnostics: {
          missed_condition: '注意 $x=3\\text{ m}$ 处于波峰 $x=2\\text{ m}$ 与平衡位置 $x=5\\text{ m}$ 之间的下坡段。',
          wrong_model: '用波形微移法：把波形向左微移，原来 $x=3$ 右边更低的点挪到 $x=3$，说明质点向下动。',
          tool_conversion_stuck: '相邻两个平衡位置间是 $\\frac{\\lambda}{2} = 11 - 5 = 6\\text{ m}$，先乘 2 得 $\\lambda$ 再除以 $v$ 得 $T$。',
          calculation_slip: '核对一下：$\\lambda = 2 \\times 6 = 12\\text{ m}$，$T = 12 / 2 = 6\\text{ s}$。',
        },
      },
      {
        id: 'cp-2',
        title: '波形平移求第二次过平衡位置',
        prompt: '波向左传播时，$P(3\\text{ m})$ 第二次到平衡位置等价于右侧第 2 个平衡位置挪过来。平移距离是多少米？用时几秒？',
        expectedKeywords: ['8', '4'],
        successFeedback: '干脆利落！从 $11\\text{ m}$ 移到 $3\\text{ m}$ 走了 $8\\text{ m}$，除以 $2\\text{ m/s}$ 正好 $t = 4\\text{ s}$！',
        diagnostics: {
          missed_condition: '问的是“第二次”到达平衡位置，不是第一次（$x=5\\text{ m}$ 那次只用了 $1\\text{ s}$）。',
          wrong_model: '不需要写三角函数！把波向左平移，右边第 2 个平衡位置是 $x=11\\text{ m}$。',
          tool_conversion_stuck: '用 $t = \\frac{\\Delta x}{v} = \\frac{11 - 3}{2}$ 一步就能算出。',
          calculation_slip: '核对减法：$11 - 3 = 8\\text{ m}$，再除以波速 $2\\text{ m/s}$。',
        },
      },
    ],
    closingSummary: [
      '第一，波形图判断传播方向用“微移法”最不容易错，看下一瞬间的位移高低即可。',
      '第二，求任意非特殊质点再次到达平衡位置/波峰的时间，直接算对应特征点平移过来的距离除以波速最快。',
      '第三，时刻牢记相邻两个平衡位置的间距是半个波长 $\\frac{\\lambda}{2}$，别少乘 2。',
    ],
    variantQuestion:
      '如果 $P$ 改为向上振动，波向哪边传？口述这次该用哪个坐标来减？',
  },
}
