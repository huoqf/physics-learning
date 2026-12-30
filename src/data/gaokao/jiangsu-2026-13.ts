import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2026_13: GaokaoProblem = {
  id: 'prob-2026-jiangsu-13',
  subject: 'physics',
  year: 2026,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 13,
  totalScore: 6,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '压缩空气储能等温压缩过程放热与玻意耳定律求压强',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-3-1', 'thermodynamics-2-1'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2026年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P8',
  stem:
    '压缩空气储存能量的某个过程中，一定质量的空气从状态 $\\text{A}$ 压缩至温度相同的状态 $\\text{B}$，此过程中外界对空气做功为 $W$。已知状态 $\\text{A}$ 的压强为 $p_0$、体积为 $V_0$，状态 $\\text{B}$ 的体积为 $V$，空气可视为理想气体。求：\n' +
    '（1）该过程气体放出的热量 $Q$；\n' +
    '（2）状态 $\\text{B}$ 的压强 $p$。',
  officialAnswer:
    '（1）$W$；\n' +
    '（2）$p = \\frac{V_0}{V}p_0$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 江苏卷教师版 .pdf（P8）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-first-law',
    presetParams: { mode: 0, W: 0, Q: 0, adiabatic: 0, T: 300 },
    presetDescription: '载入热力学第一定律仿真，观察等温压缩时外界做功全部转化为放出热量',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '热力学第一定律（等温过程）',
          textbookModule: '选择性必修三 · 热力学第一定律',
          coreIdea: '一定质量理想气体的内能只与温度有关，温度相同则 $\\Delta U = 0$，由 $\\Delta U = W + Q_{\\text{吸}}$ 得 $Q_{\\text{吸}} = -W$，即放出热量 $W$。',
          knowledgeId: 'thermodynamics-3-1',
          animId: 'anim-first-law',
          animParams: { mode: 0, W: 0, Q: 0, adiabatic: 0, T: 300 },
          animLabel: '打开热力学第一定律动画',
        },
        {
          name: '玻意耳定律',
          textbookModule: '选择性必修三 · 气体的等温变化',
          coreIdea: '温度相同满足 $p_0 V_0 = pV$，直接解出 $p = \\frac{V_0}{V}p_0$。',
          knowledgeId: 'thermodynamics-2-1',
        },
      ],
      stitchingPoints: [
        '“温度相同”一个条件同时触发两条热学基本公式：$\\Delta U = 0$ 与 $p_0 V_0 = pV$。',
      ],
      disguises: [
        '问的是“放出的热量”，答案应写成正值 $W$ 而非 $-W$，注意书写清晰以免丢符号分。',
      ],
    },
    conditionTable: [
      {
        signal: '理想气体压缩至**温度相同**，外界对空气做功为 $W$',
        triggeredModel: '$\\Delta U = 0$ 与 $\\Delta U = W + Q_{\\text{吸}}$',
        hiddenTrap: '最后把“放出的热量”误写成 $-W$',
        firstAction: '写 $Q_{\\text{吸}} = -W$，注明“即放出热量 $W$”',
      },
      {
        signal: '初态 $(p_0, V_0)$，末态体积 $V$，温度相同',
        triggeredModel: '玻意耳定律',
        hiddenTrap: '把分子分母写反为 $\\frac{V}{V_0}p_0$',
        firstAction: '列 $p_0 V_0 = pV \\implies p = \\frac{V_0}{V}p_0$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：抓住“等温”同时写出 ΔU = 0 与 p₀V₀ = pV',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '看到“理想气体 + 温度相同”立刻条件反射出两条公式：内能不变（所以放热等于外界做功 $W$）和玻意耳定律（$pV$ 乘积不变）。',
        derivation:
          '（1）理想气体从状态 $\\text{A}$ 等温压缩至状态 $\\text{B}$，温度不变故内能不变：$\\Delta U = 0$。\n' +
          '由热力学第一定律 $\\Delta U = Q_{\\text{吸}} + W$，得 $Q_{\\text{吸}} = -W$。\n' +
          '负号表示气体向外放热，故该过程气体放出的热量为 **$W$**。\n' +
          '（2）由玻意耳定律 $p_0 V_0 = pV$，解得状态 $\\text{B}$ 的压强为：\n' +
          '$$p = \\frac{V_0}{V}p_0$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '内能变化',
        prompt: '一定质量理想气体的内能由什么决定？温度不变时 $\\Delta U$ 等于多少？',
      },
      {
        level: 2,
        stage: '放热符号',
        prompt: '由 $\\Delta U = W + Q_{\\text{吸}} = 0$ 解出 $Q_{\\text{吸}} = -W$，题目问的是“放出的热量”，该填正值还是负值？',
      },
      {
        level: 3,
        stage: '等温求压强',
        prompt: '写出玻意耳定律 $p_0 V_0 = pV$，解出 $p$。',
      },
    ],
    microVariant: {
      title: '微变式：若压缩过程改为绝热压缩',
      statement: '如果该压缩过程在绝热容器中进行（与外界无热交换），外界对气体做功仍为 $W$，气体温度和内能如何变化？',
      oralRequirement: '口述绝热压缩中 $\\Delta U$、$T$ 与末态压强和等温时的对比。',
      referenceApproach:
        '绝热压缩 $Q = 0$，故 $\\Delta U = W > 0$，气体内能增加、温度升高；同一体积 $V$ 下压强大于等温压缩的 $\\frac{V_0}{V}p_0$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道热学计算大题堪称送分典范！牢牢抓住“温度相同”这个关键词就能拿满 6 分。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '完成放热与末态压强求解',
        prompt: '等温压缩时外界对空气做功 $W$，放出的热量 $Q$ 是多少？由玻意耳定律求出末态压强 $p$。',
        expectedKeywords: ['W', 'V0', 'V'],
        successFeedback: '满分通关！放热 $Q = W$，末态压强 $p = \\frac{V_0}{V}p_0$！',
        diagnostics: {
          missed_condition: '温度相同则理想气体 $\\Delta U = 0$。',
          wrong_model: '热力学第一定律给出 $Q_{\\text{吸}} = -W$，放热为正值 $W$。',
          tool_conversion_stuck: '由 $p_0 V_0 = pV$ 直接除 $V$ 得 $p$。',
          calculation_slip: '两问结果为 $W$ 和 $\\frac{V_0}{V}p_0$。',
        },
      },
    ],
    closingSummary: [
      '第一，理想气体等温过程必有 $\\Delta U = 0$，外界做功全部以热量形式放出。',
      '第二，题目问“放出的热量”时写正值 $W$，并在过程里注明 $Q_{\\text{吸}} = -W$ 最规范。',
      '第三，玻意耳定律 $p_0 V_0 = pV$ 求解时注意别把 $\\frac{V_0}{V}$ 写颠倒。',
    ],
    variantQuestion:
      '如果把等温压缩换成绝热压缩，口述气体内能和温度会怎么变化？',
  },
}
