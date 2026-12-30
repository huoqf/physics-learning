import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2023_04: GaokaoProblem = {
  id: 'prob-2023-hubei-04',
  subject: 'physics',
  year: 2023,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 4,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '双节动车编组后的最大速度求解',
  topic: 'energy-momentum',
  topicLabel: '功与功率',
  knowledgeIds: ['mechanics-7-2'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2023年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P4–P5',
  stem:
    '两节动车的额定功率分别为 $P_1$ 和 $P_2$，在某平直铁轨上能达到的最大速度分别为 $v_1$ 和 $v_2$。现将它们编成动车组，设每节动车运行时受到的阻力在编组前后不变，则该动车组在此铁轨上能达到的最大速度为（ ）\n\nA. $\\frac{P_1 v_1 + P_2 v_2}{P_1 + P_2}$\nB. $\\frac{P_1 v_2 + P_2 v_1}{P_1 + P_2}$\nC. $\\frac{(P_1 + P_2)v_1 v_2}{P_1 v_1 + P_2 v_2}$\nD. $\\frac{(P_1 + P_2)v_1 v_2}{P_1 v_2 + P_2 v_1}$',
  officialAnswer: 'D. $\\frac{(P_1 + P_2)v_1 v_2}{P_1 v_2 + P_2 v_1}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '2023 年湖北高考物理第 4 题，经文档页面渲染逐页核阅本地 2023 湖北卷解析卷 .docx（P4–P5）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-power',
    presetParams: { P: 60000, m: 2000, f: 2000, a: 1.5, mode: 0 },
    presetDescription:
      '载入机车恒定功率启动仿真，观察牵引力等于阻力（$P = f v_m$）时达到最大速度的物理条件',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '机车额定功率与最大速度关系',
          textbookModule: '必修二 · 机械能守恒定律（功率）',
          coreIdea:
            '在平直轨道上达到最大速度时加速度为零，牵引力等于阻力：$P = Fv = fv_m$。',
          knowledgeId: 'mechanics-7-2',
          animId: 'anim-power',
          animParams: { P: 60000, m: 2000, f: 2000, a: 1.5, mode: 0 },
          animLabel: '打开功率与极速动画',
        },
      ],
      stitchingPoints: [
        '将两节单独动车各自的阻力 $f_1, f_2$ 用已知量 $(P_1, v_1)$ 和 $(P_2, v_2)$ 表达出来，再把总功率与总阻力同时相加得到编组极速。',
      ],
      disguises: [
        '选项 C 和 D 长得非常像，分母只差了下标 $1,2$ 的配对位置，专门考验通分耐心与特值检验习惯。',
      ],
    },
    conditionTable: [
      {
        signal: '能达到的最大速度分别为 $v_1$ 和 $v_2$',
        triggeredModel: '牵引力与阻力平衡：$P = fv_m$',
        hiddenTrap: '编组后的最大速度不是两车最大速度的加权平均 $\\frac{P_1 v_1 + P_2 v_2}{P_1 + P_2}$',
        firstAction: '写出 $f_1 = \\frac{P_1}{v_1}$ 和 $f_2 = \\frac{P_2}{v_2}$',
      },
      {
        signal: '每节动车运行时受到的阻力在编组前后不变',
        triggeredModel: '总功率相加、总阻力相加',
        hiddenTrap: '通分 $\\frac{P_1}{v_1} + \\frac{P_2}{v_2}$ 时分子是 $P_1 v_2 + P_2 v_1$，切忌错写成 $P_1 v_1 + P_2 v_2$',
        firstAction: '列出 $P_1 + P_2 = (f_1 + f_2)v$ 并代回消元',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：由最大速度反求每节动车阻力，再按总功率=总阻力×极速联立',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '题目没有直接给阻力 $f_1, f_2$，但强调了“编组前后阻力不变”。利用单独行驶的极速状态把 $f_1, f_2$ 算出来，编组后的方程就只剩一个未知数 $v$。',
        derivation:
          '两节动车单独行驶达到最大速度时，牵引力分别等于各自阻力：\n$$P_1 = f_1 v_1 \\implies f_1 = \\frac{P_1}{v_1},\\qquad P_2 = f_2 v_2 \\implies f_2 = \\frac{P_2}{v_2}$$\n编成动车组后，总额定功率为 $P_1 + P_2$，总阻力为 $f_1 + f_2$。达到最大速度 $v$ 时：\n$$P_1 + P_2 = (f_1 + f_2)v = \\left(\\frac{P_1}{v_1} + \\frac{P_2}{v_2}\\right)v$$\n通分化简得：\n$$v = \\frac{(P_1 + P_2)v_1 v_2}{P_1 v_2 + P_2 v_1}$$\n快速检验：当 $v_1 = v_2 = v_0$ 时，$v = v_0$，A/B/C/D 均满足；再令 $P_1 = 2P_0, v_1 = 2v_0, P_2 = P_0, v_2 = v_0$，则 $f_1 = f_2 = \\frac{P_0}{v_0}$，总功率 $3P_0$、总阻力 $\\frac{2P_0}{v_0}$，得 $v = 1.5v_0$，代入 D 得 $\\frac{3\\cdot 2}{2+2}v_0 = 1.5v_0$，吻合！故选 D。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '单独一节动车达到最大速度时，加速度是多少？牵引力和阻力有什么关系？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '把 $f_1$ 和 $f_2$ 分别用 $P_1, v_1$ 和 $P_2, v_2$ 表示出来，再写编组后的平衡方程。',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '通分 $\\frac{P_1}{v_1} + \\frac{P_2}{v_2}$ 后再取倒数，仔细核对 C 和 D 分母里的下标！',
      },
    ],
    microVariant: {
      title: '微变式：拖挂一节无动力车厢',
      statement: '若把这两节动车再挂上一节阻力为 $f_0$ 的无动力拖车（功率为 $0$），最大速度公式如何改写？',
      oralRequirement: '口述：分子的总功率和分母的总阻力分别怎么变？',
      referenceApproach:
        '分子总功率仍为 $P_1 + P_2$，分母总阻力变为 $\\frac{P_1}{v_1} + \\frac{P_2}{v_2} + f_0$，因此 $v = \\frac{P_1 + P_2}{\\frac{P_1}{v_1} + \\frac{P_2}{v_2} + f_0}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道功率小题很干净，只要抓住“最大速度时牵引力等于阻力”。你能先写出两节动车各自阻力 $f_1$、$f_2$ 的表达式吗？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '消去阻力求解编组极速',
        prompt: '写出 $f_1$、$f_2$ 并联立 $P_1 + P_2 = (f_1 + f_2)v$，化简后应选哪一项？',
        expectedKeywords: ['D', 'P1/v1', 'P2/v2', '通分'],
        successFeedback: '非常稳！$f_1 = \\frac{P_1}{v_1}$、$f_2 = \\frac{P_2}{v_2}$，通分得到 $v = \\frac{(P_1 + P_2)v_1 v_2}{P_1 v_2 + P_2 v_1}$，故选 D。',
        diagnostics: {
          missed_condition: '注意每节动车“编组前后阻力不变”，总阻力是 $f_1 + f_2$，总功率是 $P_1 + P_2$。',
          wrong_model: '最大速度不是直接对 $v_1$、$v_2$ 取平均，必须用 $P = fv_m$ 先把阻力算出来。',
          tool_conversion_stuck: '先写 $v = \\frac{P_1 + P_2}{P_1/v_1 + P_2/v_2}$，再分子分母同乘 $v_1 v_2$。',
          calculation_slip: '核对 $v_1 v_2 \\cdot \\frac{P_1}{v_1} = P_1 v_2$，别错写成 $P_1 v_1$。',
        },
      },
    ],
    closingSummary: [
      '平直轨道达最大速度的充要条件是 $a = 0$，即牵引力等于阻力 $P = fv_m$。',
      '多车编组极速公式：$v_m = \\frac{\\sum P}{\\sum f} = \\frac{\\sum P}{\\sum (P_i / v_i)}$。',
      '遇到下标极其相似的选择题，代一组简单特值（如 $P_1=2, v_1=2, P_2=1, v_2=1$）10 秒就能验出对错。',
    ],
    variantQuestion: '若两节完全相同的动车（功率与阻力都相同）编组行驶，最大速度会变为原来的 2 倍吗？',
  },
}
