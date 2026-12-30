import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_15: GaokaoProblem = {
  id: 'prob-2026-shandong-15',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 15,
  totalScore: 8,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '竖直透明管圆柱物块密封空气的等温压入与降温漏气质量比',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-2-1', 'thermodynamics-2-2'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P13–P14',
  diagramId: 'prob-2026-shandong-15',
  stem:
    '竖直固定的圆柱形透明管深度为 $l$，管内横截面积为 $S$；圆柱形物块长为 $\\frac{1}{9}l$，横截面积为 $S$，密度为 $\\rho$。室温 $T_1 = 300\\text{ K}$ 时，某同学将表面涂润滑油的物块竖直置于管口封住管内气体，并使物块缓慢进入透明管，过程中气体无泄漏。当物块处于静止状态时，其上表面恰好与管口齐平，如图乙所示。已知透明管与物块均具有良好导热性能，不计物块与透明管间的摩擦，重力加速度大小为 $g$，大气压强恒定，空气可视为理想气体。\n' +
    '（1）求当地大气压强 $p_0$；\n' +
    '（2）将装置放置较长时间后，物块下方气柱高度为 $\\frac{7}{10}l$，该同学认为此装置漏气，测得此时室温 $T_2 = 270\\text{ K}$，求管内剩余气体与密封刚完成时气体的质量比。',
  officialAnswer:
    '（1）$p_0 = \\frac{8}{9}\\rho gl$；\n' +
    '（2）$\\frac{7}{8}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P13–P14）+ 公开原卷交叉核对 + 独立玻意耳定律与理想气体质量比验算确认。',
  targetAnimation: {
    animId: 'anim-gas-laws',
    presetParams: { mode: 0, T: 300, V: 0.005 },
    presetDescription: '载入气体实验定律仿真，回顾等温压缩与等压变温时的状态方程应用',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '活塞力平衡与玻意耳定律',
          textbookModule: '选择性必修三 · 气体的等温变化',
          coreIdea: '圆柱物块静止时管内压强 $p_1 = p_0 + \\frac{mg}{S} = p_0 + \\frac{1}{9}\\rho gl$；缓慢进入且导热良好为等温过程，$p_0 lS = p_1\\left(\\frac{8}{9}lS\\right)$。',
          knowledgeId: 'thermodynamics-2-1',
          animId: 'anim-gas-laws',
          animParams: { mode: 0, T: 300, V: 0.005 },
          animLabel: '打开气体实验定律动画',
        },
        {
          name: '变质量理想气体方程',
          textbookModule: '选择性必修三 · 理想气体状态方程',
          coreIdea: '因大气压强与物块重力不变，漏气前后压强恒定（$p_2 = p_1 = \\rho gl$），故质量比 $\\frac{m_2}{m_1} = \\frac{n_2}{n_1} = \\frac{p_2 V_2 / T_2}{p_1 V_1 / T_1} = \\frac{V_2 T_1}{V_1 T_2}$。',
          knowledgeId: 'thermodynamics-2-2',
        },
      ],
      stitchingPoints: [
        '第（1）问用“等温封闭气体”反解出大气压强 $p_0 = \\frac{8}{9}\\rho gl$，从而让 $p_1 = \\rho gl$ 成为干净常数；第（2）问同时变温又漏气，直接比 $\\frac{pV}{T}$。',
      ],
      disguises: [
        '题目同时给出了“装置漏气”和“室温从 $300\\text{ K}$ 降到 $270\\text{ K}$”，容易漏算温度下降带来的体积收缩，误把 $\\frac{m_2}{m_1}$ 当成单纯的体积比 $\\frac{7/10}{8/9}$！',
      ],
    },
    conditionTable: [
      {
        signal: '物块长 $\\frac{1}{9}l$、密度 $\\rho$，上表面恰好与管口齐平',
        triggeredModel: '受力平衡 + 等温压缩',
        hiddenTrap: '把气柱末长度误写成 $l$ 而非 $l - \\frac{1}{9}l = \\frac{8}{9}l$',
        firstAction: '列 $p_1 = p_0 + \\frac{1}{9}\\rho gl$ 与 $p_0 lS = p_1 \\cdot \\frac{8}{9}lS$',
      },
      {
        signal: '漏气且室温从 $300\\text{ K}$ 降至 $270\\text{ K}$，气柱高变为 $\\frac{7}{10}l$',
        triggeredModel: '变质量理想气体比例 $\\frac{m_2}{m_1} = \\frac{V_2 T_1}{V_1 T_2}$',
        hiddenTrap: '忽视降温本身会让气体收缩，忘乘 $\\frac{T_1}{T_2}$',
        firstAction: '确认 $p_2 = p_1$ 后直接代 $\\frac{7/10}{8/9} \\cdot \\frac{300}{270}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：受力平衡 + 玻意耳定律求大气压强 p₀',
        scorePoint: '4 分',
        derivation:
          '密封刚完成时，物块上表面与管口齐平，管内气柱长度为 $l_1 = l - \\frac{1}{9}l = \\frac{8}{9}l$，体积 $V_1 = \\frac{8}{9}lS$。\n' +
          '物块质量 $m = \\rho \\cdot \\frac{1}{9}lS$，由竖直方向受力平衡得：\n' +
          '$$p_1 S = p_0 S + mg \\implies p_1 = p_0 + \\frac{1}{9}\\rho gl$$\n' +
          '过程导热良好且无泄漏，由玻意耳定律 $p_0 lS = p_1 \\cdot \\frac{8}{9}lS$：\n' +
          '$$p_0 = \\frac{8}{9}\\left(p_0 + \\frac{1}{9}\\rho gl\\right) \\implies \\frac{1}{9}p_0 = \\frac{8}{81}\\rho gl \\implies p_0 = \\frac{8}{9}\\rho gl$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：由等压变质量比 m₂/m₁ = (V₂/V₁)(T₁/T₂) 一次求解',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '题目说“该同学认为此装置漏气”，既有降温又有漏气。直接用理想气体状态方程 $m \\propto \\frac{pV}{T}$ 比一下初末状态，大气压强和物块重力不变所以 $p$ 自动约掉，算出的比值 $< 1$ 恰好证实确实漏气！',
        derivation:
          '较长时间后物块仍处于静止平衡状态，管内气体压强保持不变：$p_2 = p_1 = p_0 + \\frac{1}{9}\\rho gl = \\rho gl$。\n' +
          '此时气柱体积 $V_2 = \\frac{7}{10}lS$，温度 $T_2 = 270\\text{ K}$；密封刚完成时 $V_1 = \\frac{8}{9}lS$，温度 $T_1 = 300\\text{ K}$。\n' +
          '由理想气体状态方程 $pV = \\frac{m}{M}RT$，在压强不变条件下剩余气体与原气体质量比为：\n' +
          '$$\\frac{m_2}{m_1} = \\frac{V_2}{V_1} \\cdot \\frac{T_1}{T_2} = \\frac{\\frac{7}{10}lS}{\\frac{8}{9}lS} \\times \\frac{300}{270} = \\frac{63}{80} \\times \\frac{10}{9} = \\frac{7}{8}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '压强平衡',
        prompt: '物块长 $\\frac{1}{9}l$、密度 $\\rho$，静止时管内气压 $p_1$ 比大气压 $p_0$ 大多少？',
      },
      {
        level: 2,
        stage: '等温压缩',
        prompt: '初态体积 $lS$，末态气柱高度是 $l - \\frac{1}{9}l = \\frac{8}{9}l$。列玻意耳定律解出 $p_0$。',
      },
      {
        level: 3,
        stage: '变质量比值',
        prompt: '漏气前后压强 $p$ 仍相同，用 $\\frac{m_2}{m_1} = \\frac{V_2 T_1}{V_1 T_2}$ 代入计算，注意分子是 $T_1 = 300$、分母是 $T_2 = 270$。',
      },
    ],
    microVariant: {
      title: '微变式：若完全不漏气，降温到 270 K 时气柱多高',
      statement: '如果该装置实际上完全没有漏气，室温从 $300\\text{ K}$ 降到 $270\\text{ K}$ 时，物块下方气柱高度应为多少？',
      oralRequirement: '口述盖-吕萨克定律算出的气柱高度。',
      referenceApproach:
        '等压降温不漏气：$h_2 = h_1 \\frac{T_2}{T_1} = \\frac{8}{9}l \\times \\frac{270}{300} = \\frac{4}{5}l = 0.8l > 0.7l$，确实大于题中的 $\\frac{7}{10}l$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道热学大题是典型的“先求大气压、再判漏气质量比”，步骤极度清爽。先求第一问 $p_0$！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求大气压强 p₀',
        prompt: '静止时气柱长 $\\frac{8}{9}l$，压强 $p_1 = p_0 + \\frac{1}{9}\\rho gl$。由玻意耳定律 $p_0 lS = p_1 \\frac{8}{9}lS$ 求 $p_0$。',
        expectedKeywords: ['8/9', '8'],
        successFeedback: '精准！$p_0 = \\frac{8}{9}\\rho gl$，从而 $p_1 = \\rho gl$。',
        diagnostics: {
          missed_condition: '物块上表面与管口齐平，故气柱长度是 $l - \\frac{1}{9}l = \\frac{8}{9}l$。',
          wrong_model: '物块静止受力平衡：$p_1 S = p_0 S + \\rho(\\frac{1}{9}lS)g$。',
          tool_conversion_stuck: '展开 $p_0 = \\frac{8}{9}p_0 + \\frac{8}{81}\\rho gl$ 移项求解。',
          calculation_slip: '$p_0 = \\frac{8}{9}\\rho gl$。',
        },
      },
      {
        id: 'cp-2',
        title: '求剩余气体质量比',
        prompt: '等压条件下 $\\frac{m_2}{m_1} = \\frac{V_2}{V_1}\\cdot\\frac{T_1}{T_2}$。代入 $V_2=\\frac{7}{10}lS, V_1=\\frac{8}{9}lS, T_1=300, T_2=270$，结果是多少？',
        expectedKeywords: ['7/8'],
        successFeedback: '满分通关！$\\frac{63}{80} \\times \\frac{10}{9} = \\frac{7}{8}$！',
        diagnostics: {
          missed_condition: '别忘了室温从 $300\\text{ K}$ 降到了 $270\\text{ K}$。',
          wrong_model: '由 $pV = \\frac{m}{M}RT$ 可得质量与 $\\frac{V}{T}$ 成正比（等压）。',
          tool_conversion_stuck: '注意 $T_1 = 300$ 在分子，$T_2 = 270$ 在分母。',
          calculation_slip: '$\\frac{63}{80} \\times \\frac{10}{9} = \\frac{7}{8}$。',
        },
      },
    ],
    closingSummary: [
      '第一，活塞密封气体题先画受力平衡求 $p$，注意扣除物块自身占据的高度得到气柱长度。',
      '第二，变质量气体统一用 $m \\propto \\frac{pV}{T}$ 做比值，等压时直接约去 $p$。',
      '第三，算出 $\\frac{m_2}{m_1} = \\frac{7}{8} < 1$ 正好印证了题干“装置漏气”的判断。',
    ],
    variantQuestion:
      '如果这装置根本没漏气，口述降温到 $270\\text{ K}$ 时气柱高度应该是 $l$ 的几分之几？',
  },
}
