import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2023_05: GaokaoProblem = {
  id: 'prob-2023-hubei-05',
  subject: 'physics',
  year: 2023,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 5,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: 'NFC 3 匝渐变正方形线圈感应电动势计算',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-3'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2023年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P5–P6',
  diagramId: 'prob-2023-hubei-05',
  stem:
    '近场通信（NFC）器件应用电磁感应原理进行通讯，其天线类似一个压平的线圈，线圈尺寸从内到外逐渐变大。如图所示，一正方形 NFC 线圈共 3 匝，其边长分别为 $1.0\\,\\text{cm}$、$1.2\\,\\text{cm}$ 和 $1.4\\,\\text{cm}$，图中线圈外线接入内部芯片时与内部线圈绝缘。若匀强磁场垂直通过此线圈，磁感应强度变化率为 $10^3\\,\\text{T/s}$，则线圈产生的感应电动势最接近（ ）\n\nA. $0.30\\,\\text{V}$\nB. $0.44\\,\\text{V}$\nC. $0.59\\,\\text{V}$\nD. $4.3\\,\\text{V}$',
  officialAnswer: 'B. 0.44 V',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '2023 年湖北高考物理第 5 题，经文档页面渲染逐页核阅本地 2023 湖北卷解析卷 .docx（P5–P6）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-faraday-law',
    presetParams: { mode: 0, N: 50, B: 1.2 },
    presetDescription:
      '载入法拉第电磁感应定律仿真，观察磁通量变化率与感应电动势大小的正比关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '法拉第电磁感应定律（非等面积多匝线圈）',
          textbookModule: '选择性必修二 · 电磁感应',
          coreIdea:
            '每匝线圈串联产生的感应电动势相互叠加：$E = \\sum E_i = \\frac{\\Delta B}{\\Delta t}\\sum S_i$，不能简单用 $N S_{\\min}$ 或 $N S_{\\max}$ 替代。',
          knowledgeId: 'electricity-4-3',
          animId: 'anim-faraday-law',
          animParams: { mode: 0, N: 50, B: 1.2 },
          animLabel: '打开法拉第定律动画',
        },
      ],
      stitchingPoints: [
        '将生活里的平面螺旋 NFC 天线抽象为“3 个面积不同的同心正方形匝串联”，每匝各自贡献一份 $\\frac{\\Delta B}{\\Delta t} S_i$。',
      ],
      disguises: [
        '选项 A ($0.30\\,\\text{V}$) 是错用最小边长 $3\\times 1.0^2$ 算出的，选项 C ($0.59\\,\\text{V}$) 是错用最大边长 $3\\times 1.4^2$ 算出的，选项 D ($4.3\\,\\text{V}$) 是单位换算少乘 $10^{-1}$ 或错位导致的干扰项。',
      ],
    },
    conditionTable: [
      {
        signal: '共 3 匝，边长分别为 $1.0\\,\\text{cm}$、$1.2\\,\\text{cm}$ 和 $1.4\\,\\text{cm}$',
        triggeredModel: '逐匝面积求和 $\\sum S_i$',
        hiddenTrap: '务必先将 $\\text{cm}^2$ 换算为 $\\text{m}^2$，系数是 $10^{-4}$ 而不是 $10^{-2}$',
        firstAction: '计算总有效面积 $S_{\\text{总}} = (1.0^2 + 1.2^2 + 1.4^2)\\times 10^{-4}\\,\\text{m}^2$',
      },
      {
        signal: '磁感应强度变化率为 $10^3\\,\\text{T/s}$',
        triggeredModel: '$E = \\frac{\\Delta \\Phi}{\\Delta t} = \\frac{\\Delta B}{\\Delta t} S_{\\text{总}}$',
        hiddenTrap: '各匝绕向一致，故电动势相加而非相减',
        firstAction: '将 $\\frac{\\Delta B}{\\Delta t} = 10^3$ 与 $S_{\\text{总}}$ 相乘',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：逐匝面积求和并注意 $\\text{cm}^2 \\to \\text{m}^2$ 换算',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '平绕的 NFC 线圈每匝面积不一样，直接套 $NBS$ 会把选项 A 或 C 选走；把 3 匝看成 3 个串联的电源，总面积就是三者平方和。',
        derivation:
          '因匀强磁场垂直穿过线圈且 3 匝绕向相同，各匝感应电动势串联相加：\n$$E = \\frac{\\Delta \\Phi}{\\Delta t} = \\frac{\\Delta B}{\\Delta t}(S_1 + S_2 + S_3)$$\n代入数据（注意 $1\\,\\text{cm}^2 = 10^{-4}\\,\\text{m}^2$）：\n$$E = 10^3 \\times (1.0^2 + 1.2^2 + 1.4^2) \\times 10^{-4}\\,\\text{V}$$\n$$= 10^{-1} \\times (1.00 + 1.44 + 1.96)\\,\\text{V} = 0.44\\,\\text{V}$$\n故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '3 匝正方形线圈的边长各不相同，总磁通量能直接写成 $3BS_1$ 或 $3BS_3$ 吗？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '把 3 匝的面积分别算出来再相加，先算 $1.0^2 + 1.2^2 + 1.4^2$ 等于多少？',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '检查面积单位换算：$1\\,\\text{cm}^2$ 等于 $10^{-4}\\,\\text{m}^2$，再乘以 $10^3\\,\\text{T/s}$ 看看小数点在哪？',
      },
    ],
    microVariant: {
      title: '微变式：改为求 3 匝绕向反接时的电动势',
      statement: '如果把最内层一匝反向串联（与外两匝绕向相反），感应电动势变成多大？',
      oralRequirement: '口述：面积求和式中的哪一项要改符号？',
      referenceApproach:
        '最内匝电动势与外两匝反向抵消，总感应电动势为 $10^3 \\times (1.4^2 + 1.2^2 - 1.0^2) \\times 10^{-4}\\,\\text{V} = 0.24\\,\\text{V}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 NFC 线圈题很贴近生活，出题人专门在边长不相等和面积单位上设了两个小卡点。我们怎么计算这 3 匝的总电动势？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '逐匝面积求和与单位换算',
        prompt: '请算出总有效面积（换算成 $\\text{m}^2$）以及最终感应电动势 $E$，选哪一项？',
        expectedKeywords: ['0.44', 'B', '4.4'],
        successFeedback: '非常精准！$(1.00 + 1.44 + 1.96) = 4.40\\,\\text{cm}^2 = 4.40\\times 10^{-4}\\,\\text{m}^2$，乘以 $10^3$ 得 $0.44\\,\\text{V}$，选 B。',
        diagnostics: {
          missed_condition: '三匝边长不一样，必须把三个正方形面积分别算出来相加，不能直接用 $3S_{\\min}$ 或 $3S_{\\max}$。',
          wrong_model: '根据法拉第电磁感应定律，总电动势等于各匝电动势之和，即 $\\frac{\\Delta B}{\\Delta t}(S_1 + S_2 + S_3)$。',
          tool_conversion_stuck: '先算 $1^2 + 1.2^2 + 1.4^2 = 1 + 1.44 + 1.96 = 4.40$，单位是 $\\text{cm}^2$，乘 $10^{-4}$ 变 $\\text{m}^2$。',
          calculation_slip: '$1\\,\\text{cm}^2 = 10^{-4}\\,\\text{m}^2$，与 $10^3$ 相乘后指数是 $10^{-1}$，结果是 $0.44\\,\\text{V}$ 而不是 $4.4\\,\\text{V}$。',
        },
      },
    ],
    closingSummary: [
      '非等面积多匝线圈满足 $E = \\frac{\\Delta B}{\\Delta t}\\sum S_i$，不能套单一的 $NS$。',
      '面积单位换算牢记 $1\\,\\text{cm}^2 = 10^{-4}\\,\\text{m}^2$，最容易错在小十倍或大十倍。',
      '实际做选择时可估算：答案必介于最小面积 $0.30\\,\\text{V}$ 与最大面积 $0.59\\,\\text{V}$ 之间，立刻锁定 B。',
    ],
    variantQuestion: '若把线圈整体再平行于磁场方向平移一段距离，同时 $\\frac{\\Delta B}{\\Delta t}$ 保持不变，感应电动势会变吗？',
  },
}
