import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2026_03: GaokaoProblem = {
  id: 'prob-2026-hubei-03',
  subject: 'physics',
  year: 2026,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 3,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '理想气体状态变化与分子速率统计规律微观解释',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-2-2', 'thermodynamics-1-4'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2026/2026年高考湖北卷物理高考真题（网络 收集版）（原卷版）.docx',
  sourcePages: 'P1',
  stem:
    '容器中封闭一定质量的理想气体，缓慢改变气体状态，使其体积变为初态的一半，压强变为初态的 $3$ 倍。与气体的初态相比，末态（　　）\n\n' +
    'A. 气体的温度是初态的 $3$ 倍\n' +
    'B. 气体分子的平均动能更大\n' +
    'C. 每个气体分子的速率都更大\n' +
    'D. 单位时间内与容器壁单位面积碰撞的分子数更少',
  officialAnswer: 'B. 气体分子的平均动能更大',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖北原卷版 .docx（P1）与解析版 .docx（P2–P3）+ 公开原卷交叉核对 + 理想气体状态方程与压强微观模型独立验算确认。',
  targetAnimation: {
    animId: 'anim-clapeyron',
    presetParams: { mode: 0, V: 0.0025, T: 450 },
    presetDescription:
      '载入理想气体状态方程仿真（体积减半 0.0025 m³、温度升至 1.5 倍 450 K，压强恰变为 3 倍）',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '理想气体状态方程',
          textbookModule: '选择性必修三 · 气体、固体和液体',
          coreIdea:
            '一定质量的理想气体满足 $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$，先算出末态热力学温度变化倍数是一切微观判断的前提。',
          knowledgeId: 'thermodynamics-2-2',
          animId: 'anim-clapeyron',
          animParams: { mode: 0, V: 0.0025, T: 450 },
          animLabel: '打开理想气体状态方程动画',
        },
        {
          name: '气体分子动理论与速率统计规律',
          textbookModule: '选择性必修三 · 分子动理论',
          coreIdea:
            '温度是分子平均动能的唯一标志；速率分布是统计规律（“中间多、两头少”）；气体压强由分子数密度与分子平均动能共同决定。',
          knowledgeId: 'thermodynamics-1-4',
          animId: 'anim-maxwell-distribution',
          animParams: { temperature1: 300, temperature2: 450, showCompare: 1 },
          animLabel: '打开分子速率分布动画',
        },
      ],
      stitchingPoints: [
        '宏观状态方程算出 $T_2 = 1.5T_1$ 后，立刻作为“桥梁”接入微观解释：平均动能变大（B）、不是每个分子变快（C）、数密度加倍导致碰撞更频繁（D）。',
      ],
      disguises: [
        '选项 A 给出“温度是初态的 3 倍”，专坑只盯压强 $3$ 倍、忘乘体积 $\\frac{1}{2}$ 的粗心做法。',
      ],
    },
    conditionTable: [
      {
        signal: '体积变为初态一半，压强变为初态 $3$ 倍',
        triggeredModel: '理想气体状态方程 $\\frac{pV}{T} = C$',
        hiddenTrap: '注意求的是热力学温度 $T$ 的倍数，且不要漏算体积缩小为 $\\frac{1}{2}$',
        firstAction: '写 $T_2 = \\frac{p_2 V_2}{p_1 V_1}T_1 = 3 \\times \\frac{1}{2}T_1 = 1.5T_1$',
      },
      {
        signal: '选项出现“每个分子”“碰撞分子数”',
        triggeredModel: '统计规律 + 压强微观成因',
        hiddenTrap: '温度升高只代表速率分布整体向高速区移动，仍存在低速分子',
        firstAction: '用“平均动能看温度、碰撞频率看数密度 $N/V$ 与平均速率”逐项排错',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：先算宏观温度倍数 $T_2 = 1.5T_1$',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '热学选择里只要给了 $p$、$V$ 的变化倍数，先不管选项说什么，动笔写出 $\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$ 求出 $T_2$，后面所有微观结论就全有靠山了。',
        derivation:
          '对一定质量的理想气体，由理想气体状态方程 $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$，代入 $V_2 = \\frac{1}{2}V_1$、$p_2 = 3p_1$：\n' +
          '$$T_2 = \\frac{p_2 V_2}{p_1 V_1}T_1 = \\frac{3p_1 \\cdot \\frac{1}{2}V_1}{p_1 V_1}T_1 = 1.5T_1$$\n' +
          '末态温度是初态的 $1.5$ 倍而非 $3$ 倍，故 A 错误。',
      },
      {
        id: 'step-2',
        title: '微观三连判：排除 C、D，锁定 B',
        scorePoint: '选项核验',
        derivation:
          'B．温度是分子热运动平均动能的唯一宏观标志，$T_2 > T_1$，故末态气体分子的平均动能更大，B 正确。\n' +
          'C．温度升高只表明分子速率分布曲线的峰值向高速区移动，属于统计规律，并不代表每个分子的速率都变大，故 C 错误。\n' +
          'D．气体质量不变、体积减半，分子数密度 $n = \\frac{N}{V}$ 变为初态的 $2$ 倍，同时分子平均速率增大，因此单位时间内与容器壁单位面积碰撞的分子数一定增多，故 D 错误。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '一定质量的理想气体，已知 $V_2 = \\frac{1}{2}V_1$、$p_2 = 3p_1$，末态热力学温度 $T_2$ 是初态的几倍？',
      },
      {
        level: 2,
        stage: '统计规律防坑',
        prompt: '温度升高后，“平均动能更大”和“每个分子的速率都更大”是一回事吗？想想麦克斯韦速率分布图。',
      },
      {
        level: 3,
        stage: '微观碰撞核查',
        prompt: '体积变小了一半、分子又跑得更快，单位时间撞到单位面积器壁的分子数是变多还是变少？',
      },
    ],
    microVariant: {
      title: '微变式：若改为等温压缩至体积一半',
      statement:
        '若缓慢等温压缩一定质量的理想气体，使体积变为初态的一半，压强变为几倍？分子平均动能和单位时间单位面积碰撞分子数怎么变？',
      oralRequirement: '口述压强倍数、平均动能是否变化以及碰撞频率变化。',
      referenceApproach:
        '等温下 $T$ 不变，由玻意耳定律压强变为 $2$ 倍；分子平均动能不变，但分子数密度增为 $2$ 倍，单位时间单位面积碰撞分子数变为 $2$ 倍。',
    },
  },
  coachScript: {
    openingMessage:
      '一定质量的理想气体，体积减半、压强变成 $3$ 倍。你先用理想气体状态方程算一下：末态热力学温度 $T_2$ 是初态 $T_1$ 的几倍？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求末态温度倍数',
        prompt: '由 $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$，代入 $p_2 = 3p_1$、$V_2 = 0.5V_1$，求出 $T_2/T_1$。',
        expectedKeywords: ['1.5'],
        successFeedback: '算得准！$T_2 = 1.5T_1$，直接排除 A。',
        diagnostics: {
          missed_condition: '别只看压强变 3 倍，体积同时缩小了一半。',
          wrong_model: '一定质量的理想气体遵循 $\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$。',
          tool_conversion_stuck: '把式子改写成 $\\frac{T_2}{T_1} = \\frac{p_2}{p_1}\\cdot\\frac{V_2}{V_1}$。',
          calculation_slip: '$3 \\times 0.5 = 1.5$。',
        },
      },
      {
        id: 'cp-2',
        title: '微观判别锁定唯一正确选项',
        prompt: '既然 $T_2 = 1.5T_1$ 且体积减半，在 B、C、D 中哪个正确？为什么排除另外两个？',
        expectedKeywords: ['B', '统计'],
        successFeedback: '通关漂亮！温度升高说明平均动能更大（B），但不代表每个分子都变快；体积减半碰撞数更多。',
        diagnostics: {
          missed_condition: '留意选项 C 里绝对化的字眼“每个”，以及选项 D 里的“更少”。',
          wrong_model: '温度只反映分子热运动的平均动能，不保证单个分子速率。',
          tool_conversion_stuck: '分子数密度 $N/V$ 翻倍且分子平均更快，撞墙频率必定更高。',
          calculation_slip: '核对选项字母：平均动能更大对应 B。',
        },
      },
    ],
    closingSummary: [
      '第一，遇到 $p$、$V$、$T$ 变化倍数，先用 $\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$ 锁死温度倍数。',
      '第二，热力学温度是分子平均动能的唯一标志，但“平均”绝不等于“每个”。',
      '第三，碰撞器壁的分子数同时看分子数密度 $N/V$ 与分子平均速率。',
    ],
    variantQuestion:
      '如果改为等温压缩到一半体积，口述压强、平均动能和碰撞频率分别怎么变？',
  },
}
