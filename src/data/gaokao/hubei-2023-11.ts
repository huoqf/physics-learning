import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2023_11: GaokaoProblem = {
  id: 'prob-2023-hubei-11',
  subject: 'physics',
  year: 2023,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 11,
  totalScore: 7,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '利用家用电子秤测量木块与木板间动摩擦因数实验',
  topic: 'vibration-modern-experiment',
  topicLabel: '力学实验：测动摩擦因数',
  knowledgeIds: ['experiment-1-1', 'mechanics-3-3', 'mechanics-3-5'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2023年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P13–P14',
  diagramId: 'prob-2023-hubei-11',
  stem:
    '某同学利用测质量的小型家用电子秤，设计了测量木块和木板间动摩擦因数 $\\mu$ 的实验。\n如图（a）所示，木板和木块 $A$ 放在水平桌面上，电子秤放在水平地面上，木块 $A$ 和放在电子秤上的重物 $B$ 通过跨过定滑轮的轻绳相连。调节滑轮，使其与木块 $A$ 间的轻绳水平，与重物 $B$ 间的轻绳竖直。在木块 $A$ 上放置 $n$（$n = 0, 1, 2, 3, 4, 5$）个砝码（电子秤称得每个砝码的质量 $m_0$ 为 $20.0\\,\\text{g}$），向左拉动木板的同时，记录电子秤的对应示数 $m$。\n\n（1）实验中，拉动木板时__________（填“必须”或“不必”）保持匀速。\n（2）用 $m_A$ 和 $m_B$ 分别表示木块 $A$ 和重物 $B$ 的质量，则 $m$ 和 $m_A$、$m_B$、$m_0$、$\\mu$、$n$ 所满足的关系式为 $m = $__________。\n（3）根据测量数据在坐标纸上绘制出 $m\\text{-}n$ 图像，如图（b）所示，可得木块 $A$ 和木板间的动摩擦因数 $\\mu = $__________（保留 2 位有效数字）。',
  officialAnswer:
    '（1）不必；（2）$m_B - \\mu(m_A + n m_0)$；（3）0.40',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '2023 年湖北高考物理第 11 题，经文档页面渲染逐页核阅本地 2023 湖北卷解析卷 .docx（P13–P14）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-friction',
    presetParams: { mode: 0, m: 5, mu: 0.4, F_applied: 20 },
    presetDescription:
      '载入摩擦力演示仿真（$\\mu = 0.4$），观察滑动摩擦力与相对运动速度无关、只与正压力和动摩擦因数成正比的规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '滑动摩擦力与二力平衡测量法',
          textbookModule: '必修一 · 相互作用与力',
          coreIdea:
            '向左抽动木板时，木块 $A$ 相对桌面保持静止，绳子拉力 $T$ 自动等于滑动摩擦力 $f = \\mu(m_A + n m_0)g$，完全无需匀速拉动。',
          knowledgeId: 'mechanics-3-3',
          animId: 'anim-friction',
          animParams: { mode: 0, m: 5, mu: 0.4, F_applied: 20 },
          animLabel: '打开摩擦力演示动画',
        },
        {
          name: '线性图像斜率处理实验数据',
          textbookModule: '必修一 · 力学实验基础',
          coreIdea:
            '把示数写成关于 $n$ 的一次函数 $m = (m_B - \\mu m_A) - \\mu m_0 n$，用斜率绝对值 $|k| = \\mu m_0$ 消除 $m_A$ 和 $m_B$ 的未知量。',
          knowledgeId: 'experiment-1-1',
        },
      ],
      stitchingPoints: [
        '通过“电子秤示数减重法”将原本水平方向的绳子拉力 $T$ 转化成竖直方向的示数亏损 $(m_B - m)g$。',
      ],
      disguises: [
        '题目没有测出 $m_A$ 和 $m_B$ 的具体数值，但只要整理出一次函数，它们只影响纵截距，斜率里完全不含 $m_A$ 与 $m_B$！',
      ],
    },
    conditionTable: [
      {
        signal: '向左拉动木板的同时记录电子秤示数 $m$',
        triggeredModel: '抽木板法（相对运动即可）',
        hiddenTrap: '只有“拉木块”才必须匀速；“拉木板”时木块始终静止，与木板快慢无关',
        firstAction: '第（1）问直接填“不必”',
      },
      {
        signal: '重物 $B$ 静止在电子秤上，轻绳竖直向上拉 $B$',
        triggeredModel: '隔离 $A$（含砝码）与 $B$ 分别平衡',
        hiddenTrap: '电子秤示数 $m$ 反映的是支持力 $F_N = mg$，而不是 $B$ 的全部重力 $m_B g$',
        firstAction: '写 $T = \\mu(m_A + n m_0)g$ 与 $T + mg = m_B g$，消去 $T$ 和 $g$',
      },
      {
        signal: '图（b）为 $m\\text{-}n$ 直线，$m_0 = 20.0\\,\\text{g}$',
        triggeredModel: '斜率绝对值 $|k| = \\mu m_0$',
        hiddenTrap: '注意图（b）纵轴从 $10\\,\\text{g}$ 开始而非从 $0$ 开始！读截距和端点时务必看清纵坐标起点',
        firstAction: '取 $(0, 59)$ 和 $(5, 19)$ 算 $|k| = \\frac{59 - 19}{5} = 8.0\\,\\text{g}$，再除 $20.0\\,\\text{g}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '抽木板法操作判定（第 1 问）',
        scorePoint: '2 分',
        derivation:
          '向左拉动木板时，木块 $A$（含砝码）相对于地面保持静止，所受滑动摩擦力 $f = \\mu F_N$ 的大小仅取决于动摩擦因数和正压力，与木板拉动的快慢是否匀速无关。因此**不必**保持匀速。',
      },
      {
        id: 'step-2',
        title: '胜负手：隔离 A 与 B 建立电子秤示数方程（第 2 问）',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '轻绳跨过定滑轮把水平力转成竖直力，电子秤测到的是“重物 $B$ 压秤的力”$mg$。分别对 $A$ 和 $B$ 列平衡方程，就能把未知拉力 $T$ 和重力加速度 $g$ 一起消掉。',
        derivation:
          '对木块 $A$ 及所放 $n$ 个砝码，水平方向由二力平衡得绳拉力：\n$$T = f = \\mu(m_A + n m_0)g$$\n对重物 $B$，竖直方向受重力 $m_B g$、绳拉力 $T$ 和电子秤支持力 $F_N = mg$，由平衡条件得：\n$$T + mg = m_B g$$\n两式联立消去 $T$ 与 $g$，解得：\n$$m = m_B - \\mu(m_A + n m_0)$$',
      },
      {
        id: 'step-3',
        title: '由 m-n 图像斜率求解动摩擦因数 μ（第 3 问）',
        scorePoint: '3 分',
        derivation:
          '将关系式整理为关于 $n$ 的一次函数：\n$$m = (m_B - \\mu m_A) - \\mu m_0 \\cdot n$$\n可见 $m\\text{-}n$ 图像的斜率大小为 $\\mu m_0$。由图（b）读取直线上两点 $(0,\\,59\\,\\text{g})$ 与 $(5,\\,19\\,\\text{g})$，可得：\n$$\\mu m_0 = \\frac{59 - 19}{5 - 0}\\,\\text{g} = 8.0\\,\\text{g}$$\n代入 $m_0 = 20.0\\,\\text{g}$ 得：\n$$\\mu = \\frac{8.0}{20.0} = 0.40$$\n（按题意保留 2 位有效数字，切勿写成 $0.4$！）',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '本实验拉的是底下的木板而不是上面的木块 $A$，木块 $A$ 静止时滑动摩擦力和木板速度有关吗？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '对木块 $A$（带 $n$ 个砝码）和重物 $B$ 分别写平衡方程：绳子拉力 $T$ 等于什么？$B$ 压电子秤的力 $mg$ 又等于什么？',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '从图（b）读数时注意纵轴起点是 $10\\,\\text{g}$ 不是 $0$！算出 $\\mu$ 后检查是否保留了 2 位有效数字。',
      },
    ],
    microVariant: {
      title: '微变式：若实验时绳子末端略微向右上方倾斜',
      statement: '如果调节滑轮偏高，使木块 $A$ 与滑轮间的轻绳不是水平而是略微斜向上拉 $A$，木块 $A$ 对木板的正压力怎么变？',
      oralRequirement: '口述：拉动木板时还能用 $T = \\mu(m_A + n m_0)g$ 吗？',
      referenceApproach:
        '不能直接使用。绳拉力产生向上的竖直分力 $T\\sin\\alpha$，减小了 $A$ 对木板的正压力 $F_N = (m_A + n m_0)g - T\\sin\\alpha$，且水平分力变成 $T\\cos\\alpha$，需要重新联立修正斜率表达式。',
    },
  },
  coachScript: {
    openingMessage:
      '这道力学实验题巧妙地用家用电子秤替代了弹簧测力计，而且免去了匀速拉动的麻烦。我们按（1）（2）（3）三步稳稳拿下！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '完成第（1）（2）问',
        prompt: '拉动木板时是否必须保持匀速？请写出电子秤示数 $m$ 的表达式。',
        expectedKeywords: ['不必', 'm_B', 'μ', 'm_A'],
        successFeedback: '非常棒！滑动摩擦力与相对速度无关，故**不必**匀速；联立平衡方程得 $m = m_B - \\mu(m_A + n m_0)$。',
        diagnostics: {
          missed_condition: '注意是向左拉动木板，木块 $A$ 相对桌面保持静止，受力始终平衡。',
          wrong_model: '电子秤示数 $m$ 对应支持力 $mg = m_B g - T$，不是等于绳子拉力 $T$。',
          tool_conversion_stuck: '先写 $T = \\mu(m_A + n m_0)g$，再代入 $mg + T = m_B g$ 两边约掉 $g$。',
          calculation_slip: '核对符号：增加砝码 $n$ 增大时，拉力变大，压秤力减小，所以表达式是 $m_B$ **减** $\\mu(m_A + n m_0)$。',
        },
      },
      {
        id: 'cp-2',
        title: '从图（b）斜率求 μ',
        prompt: '图（b）直线过 $(0, 59)$ 和 $(5, 19)$，已知 $m_0 = 20.0\\,\\text{g}$，求 $\\mu$（注意保留 2 位有效数字）。',
        expectedKeywords: ['0.40'],
        successFeedback: '满分拿下！斜率大小 $\\mu m_0 = \\frac{59-19}{5} = 8.0\\,\\text{g}$，故 $\\mu = \\frac{8.0}{20.0} = 0.40$，有效数字也保留规范！',
        diagnostics: {
          missed_condition: '题目要求“保留 2 位有效数字”，末尾的 $0$ 不能省略。',
          wrong_model: '将 $m = (m_B - \\mu m_A) - \\mu m_0 n$ 与 $y = b + kx$ 对比，斜率大小是 $\\mu m_0$。',
          tool_conversion_stuck: '先算 $\\frac{59 - 19}{5} = 8.0\\,\\text{g}$，再用 $8.0 \\div 20.0$。',
          calculation_slip: '$8.0 / 20.0 = 0.40$，检查纵轴起点是不是 $10\\,\\text{g}$ 而非 $0$。',
        },
      },
    ],
    closingSummary: [
      '“拉木板法”最大优势在于木块始终静止、滑动摩擦力与速度无关，因此不必匀速拉动。',
      '通过线性拟合把未知量 $m_A, m_B$ 全赶进纵截距，仅用斜率 $|k| = \\mu m_0$ 就能无损求出 $\\mu$。',
      '读图像注意纵轴起始刻度（本题从 $10$ 起），填数值务必严格遵守有效数字要求（$0.40$）。',
    ],
    variantQuestion: '若实验前忘记把电子秤清零（示数始终多出固定的 $2.0\\,\\text{g}$），那么用图像斜率法求出的动摩擦因数 $\\mu$ 会偏大、偏小还是不变？',
  },
}
