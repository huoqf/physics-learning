import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2024_13: GaokaoProblem = {
  id: 'prob-2024-hubei-13',
  subject: 'physics',
  year: 2024,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 13,
  totalScore: 10,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '竖直汽缸等压膨胀与热力学第一定律吸热计算',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-2-1', 'thermodynamics-3-1'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2024年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P14–P16',
  diagramId: 'prob-2024-hubei-13',
  stem:
    '如图所示，在竖直放置、开口向上的圆柱形容器内用质量为 $m$ 的活塞密封一部分理想气体，活塞横截面积为 $S$，能无摩擦地滑动。初始时容器内气体的温度为 $T_0$，气柱的高度为 $h$。当容器内气体从外界吸收一定热量后，活塞缓慢上升 $\\frac{1}{5}h$ 再次平衡。已知容器内气体内能变化量 $\\Delta U$ 与温度变化量 $\\Delta T$ 的关系式为 $\\Delta U = C\\Delta T$，$C$ 为已知常数，大气压强恒为 $p_0$，重力加速度大小为 $g$，所有温度为热力学温度。求：\n' +
    '（1）再次平衡时容器内气体的温度；\n' +
    '（2）此过程中容器内气体吸收的热量。',
  officialAnswer:
    '（1）$\\frac{6}{5}T_0$；\n' +
    '（2）$\\frac{1}{5}h(p_0S + mg) + \\frac{1}{5}CT_0$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2024 湖北卷解析卷 .docx（P14–P16）+ 公开原卷交叉核对 + 独立热力学验算确认。',
  targetAnimation: {
    animId: 'anim-first-law',
    presetParams: { mode: 0, W: -40, Q: 100, adiabatic: 0, T: 360 },
    presetDescription:
      '载入热力学第一定律仿真（气体吸热 Q>0 且对外膨胀做功 W<0，内能增加 ΔU=Q+W），直观体会等压膨胀的能量收支符号约定',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '等压过程与盖-吕萨克定律',
          textbookModule: '选择性必修三 · 气体的等压变化',
          coreIdea:
            '活塞无摩擦且缓慢上升，受力始终平衡，故密封气体压强恒为 $p = p_0 + \\frac{mg}{S}$，满足 $\\frac{V_0}{T_0} = \\frac{V_1}{T_1}$。',
          knowledgeId: 'thermodynamics-2-1',
          animId: 'anim-gas-laws',
          animParams: { mode: 1, T: 360, V: 0.005 },
          animLabel: '打开气体等压变化动画',
        },
        {
          name: '热力学第一定律与等压做功',
          textbookModule: '选择性必修三 · 热力学第一定律',
          coreIdea:
            '气体对外做功 $W_{\\text{外}} = p\\Delta V = \\frac{1}{5}h(p_0S + mg)$，结合 $\\Delta U = Q + W$（$W = -W_{\\text{外}}$）得 $Q = \\Delta U + W_{\\text{外}}$。',
          knowledgeId: 'thermodynamics-3-1',
          animId: 'anim-first-law',
          animParams: { mode: 0, W: -40, Q: 100, adiabatic: 0, T: 360 },
          animLabel: '打开热力学第一定律动画',
        },
      ],
      stitchingPoints: [
        '用“活塞缓慢上升、无摩擦”同时锁定了两件事：压强恒定（满足盖-吕萨克定律）以及气体对外做功可直接写成 $p\\Delta V$。',
        '将第（1）问的温度增量 $\\Delta T = \\frac{1}{5}T_0$ 直接代入题给 $\\Delta U = C\\Delta T$，完成从气体状态方程到能量守恒的衔接。',
      ],
      disguises: [
        '故意不给气体摩尔数与比热容公式，而是直接给出 $\\Delta U = C\\Delta T$ 的形式，降低记忆负担但考查能否正确把 $W$ 与 $Q$ 的正负号写对。',
      ],
    },
    conditionTable: [
      {
        signal: '质量为 $m$ 的活塞，能无摩擦地缓慢上升',
        triggeredModel: '准静态等压平衡',
        hiddenTrap: '活塞有质量 $m$！气体压强是 $p_0 + \\frac{mg}{S}$，不是只有大气压 $p_0$',
        firstAction: '列活塞竖直受力平衡：$pS = p_0S + mg$',
      },
      {
        signal: '初始高度 $h$，活塞缓慢上升 $\\frac{1}{5}h$',
        triggeredModel: '盖-吕萨克定律',
        hiddenTrap: '末态气柱高度是 $h + \\frac{1}{5}h = \\frac{6}{5}h$，别误代成 $\\frac{1}{5}h$',
        firstAction: '写 $\\frac{hS}{T_0} = \\frac{\\frac{6}{5}hS}{T_1}$',
      },
      {
        signal: '$\\Delta U = C\\Delta T$，求气体吸收的热量 $Q$',
        triggeredModel: '热力学第一定律',
        hiddenTrap: '气体膨胀是**对外做功**，代入 $\\Delta U = Q + W$ 时 $W$ 必须取负值，或直接用能量去向 $Q = \\Delta U + W_{\\text{外}}$',
        firstAction: '先算 $\\Delta U = \\frac{1}{5}CT_0$ 和 $W_{\\text{外}} = pS\\Delta h$，再相加求 $Q$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：识别等压过程并求末态温度',
        scorePoint: '4 分',
        derivation:
          '活塞质量为 $m$、无摩擦且缓慢移动，初、末态均处于平衡状态，封闭气体压强恒为：\n' +
          '$$p = p_0 + \\frac{mg}{S}$$\n' +
          '气体经历等压膨胀，由盖-吕萨克定律 $\\frac{V_0}{T_0} = \\frac{V_1}{T_1}$ 得：\n' +
          '$$\\frac{hS}{T_0} = \\frac{\\left(h + \\frac{1}{5}h\\right)S}{T_1} \\implies T_1 = \\frac{6}{5}T_0$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：算准等压膨胀对外做功并严守正负号',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '气体吸热后干了两件事：一是自身升温增加内能，二是顶开外界大气并把质量为 $m$ 的活塞抬高。用“总吸热 = 内能增加 + 对外做功”检查符号，绝不会漏掉 $mg$ 或搞反加减号。',
        derivation:
          '此过程中气体温度升高 $\\Delta T = T_1 - T_0 = \\frac{1}{5}T_0$，故内能增加量为：\n' +
          '$$\\Delta U = C\\Delta T = \\frac{1}{5}CT_0$$\n' +
          '气体等压膨胀对外做功为：\n' +
          '$$W_{\\text{外}} = p\\Delta V = \\left(p_0 + \\frac{mg}{S}\\right)\\cdot \\frac{1}{5}hS = \\frac{1}{5}h(p_0S + mg)$$\n' +
          '即外界对气体做功 $W = -W_{\\text{外}}$。由热力学第一定律 $\\Delta U = Q + W$ 得：\n' +
          '$$Q = \\Delta U + W_{\\text{外}} = \\frac{1}{5}h(p_0S + mg) + \\frac{1}{5}CT_0$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '状态辨识',
        prompt: '活塞缓慢滑动且不受摩擦，前后两个平衡态的气体压强变了吗？分别等于什么？',
      },
      {
        level: 2,
        stage: '气体定律',
        prompt: '既然是等压变化，直接写出盖-吕萨克定律：注意末态气柱高度是 $h + \\frac{1}{5}h$。',
      },
      {
        level: 3,
        stage: '能量收支',
        prompt: '气体吸收的热量 $Q$ 既要提高自身内能 $\\Delta U$，又要推开大气并抬高活塞对外做功 $p\\Delta V$，检查两项之间是加号还是减号！',
      },
    ],
    microVariant: {
      title: '给容器顶部加装卡扣改为等容升温',
      statement:
        '其他条件不变，若在初始位置上方极近处固定卡扣阻止活塞上升，仍加热使温度升高到 $\\frac{6}{5}T_0$。',
      oralRequirement:
        '请口述：此时气体的压强和吸收的热量 $Q\'$ 与原题相比各怎么变？',
      referenceApproach:
        '改为等容变化后 $\\Delta V = 0 \\implies W = 0$，气体压强按查理定律增大为 $\\frac{6}{5}(p_0 + \\frac{mg}{S})$；吸收热量全部用于增加内能，$Q\' = \\Delta U = \\frac{1}{5}CT_0$，比原题少了对外做功项 $\\frac{1}{5}h(p_0S + mg)$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2024 湖北热学题是非常规范的送分大题，只要守住两个细节：压强别漏活塞重力、做功别弄反符号。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判断过程类型与末态温度',
        prompt: '活塞缓慢上升 $\\frac{1}{5}h$ 再次平衡，这是什么变化过程？末态温度 $T_1$ 等于多少？',
        expectedKeywords: ['等压', '6/5', '五分之六'],
        successFeedback: '精准！等压膨胀过程，体积变为原来的 $\\frac{6}{5}$ 倍，热力学温度也变为 $\\frac{6}{5}T_0$。',
        diagnostics: {
          missed_condition: '“缓慢”“无摩擦”意味着活塞始终受力平衡，压强恒定。',
          wrong_model: '气体压强不变时应用盖-吕萨克定律 $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$。',
          tool_conversion_stuck: '初态体积 $hS$，末态体积是 $(h + \\frac{1}{5}h)S = \\frac{6}{5}hS$。',
          calculation_slip: '核对比例：$1 + \\frac{1}{5} = \\frac{6}{5}$，故 $T_1 = \\frac{6}{5}T_0$。',
        },
      },
      {
        id: 'cp-2',
        title: '计算对外做功与总吸热',
        prompt: '气体内能增加 $\\Delta U$ 和对外做功 $W_{\\text{外}}$ 分别是多少？最后吸收的热量 $Q$ 怎么组合它们？',
        expectedKeywords: ['p0S+mg', 'p_0S+mg', 'CT0', 'CT_0', '相加', '加'],
        successFeedback: '满分通关！$Q = \\frac{1}{5}h(p_0S + mg) + \\frac{1}{5}CT_0$，热力学第一定律符号和活塞重力一项没漏。',
        diagnostics: {
          missed_condition: '别忘了活塞有质量 $m$，气体压强 $p = p_0 + \\frac{mg}{S}$。',
          wrong_model: '气体膨胀是对外做功，吸热 $Q$ 要同时供给内能增加和对外做功，所以 $Q = \\Delta U + W_{\\text{外}}$。',
          tool_conversion_stuck: '$W_{\\text{外}} = p\\Delta V = (p_0 + \\frac{mg}{S})\\cdot \\frac{1}{5}hS$，把 $S$ 乘进去化简。',
          calculation_slip: '$\\Delta T = \\frac{6}{5}T_0 - T_0 = \\frac{1}{5}T_0$，别误把 $T_1$ 代进 $\\Delta U$。',
        },
      },
    ],
    closingSummary: [
      '热学大题遇到“无摩擦、缓慢移动的活塞”，第一动作是列活塞平衡定出恒定压强，识别等压过程。',
      '等压做功 $p\\Delta V$ 的物理图景非常直观：一部分克服大气压 $p_0S\\Delta h$，一部分抬高活塞 $mg\\Delta h$。',
      '用热力学第一定律时，用“吸热 = 内能增量 + 对外做功”做二次核对，能彻底消灭正负号失误。',
    ],
    variantQuestion:
      '如果将整个容器改为绝热且不加热，缓慢向上拉起活塞使气柱高度也增加 $\\frac{1}{5}h$，气体温度会升高还是降低？为什么？',
  },
}
