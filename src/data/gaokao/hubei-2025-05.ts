import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2025_05: GaokaoProblem = {
  id: 'prob-2025-hubei-05',
  subject: 'physics',
  year: 2025,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 5,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '磁场线性消失过程中双棒导轨回路的总电荷量',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-3', 'electricity-4-6'],
  masterModelId: 'model-induction-dual-rods',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2025年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P3–P4',
  diagramId: 'prob-2025-hubei-05',
  stem:
    '如图（a）所示，相距 $L$ 的两足够长平行金属导轨放在同一水平面内，两长度均为 $L$、电阻均为 $R$ 的金属棒 $ab$、$cd$ 垂直跨放在两导轨上，金属棒与导轨接触良好。导轨电阻忽略不计。导轨间存在与导轨平面垂直的匀强磁场，其磁感应强度大小 $B$ 随时间变化的图像如图（b）所示，$t = T$ 时刻，$B = 0$。$t = 0$ 时刻，两棒相距 $x_0$，$ab$ 棒速度为零，$cd$ 棒速度方向水平向右，并与棒垂直，则 $0 \\sim T$ 时间内流过回路的电荷量为（　　）\n\n' +
    'A. $\\frac{B_0 L x_0}{4R}$\n' +
    'B. $\\frac{B_0 L x_0}{2R}$\n' +
    'C. $\\frac{B_0 L x_0}{R}$\n' +
    'D. $\\frac{2B_0 L x_0}{R}$',
  officialAnswer: 'B',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025年高考物理试卷（湖北）（解析卷）.docx（P3–P4）+ 公开原卷交叉核对 + 法拉第电磁感应定律与电荷量公式独立验算确认。',
  targetAnimation: {
    animId: 'anim-faraday-law',
    presetParams: { mode: 0, N: 50, B: 1.2, dBdt: 0.5 },
    presetDescription:
      '载入法拉第电磁感应定律演示，体会感应电动势与磁通量变化率的关系及电荷量只取决于初末磁通量差',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '法拉第电磁感应定律与电荷量公式',
          textbookModule: '选择性必修二 · 电磁感应',
          coreIdea:
            '无论回路面积和磁场各自如何变化，流过单匝闭合回路的电荷量 $q = \\bar{I}\\Delta t = \\frac{\\bar{E}}{R_{\\text{总}}}\\Delta t = \\frac{|\\Delta\\Phi|}{R_{\\text{总}}}$，仅取决于初末磁通量差与总电阻。',
          knowledgeId: 'electricity-4-3',
          animId: 'anim-faraday-law',
          animParams: { mode: 0, N: 50, B: 1.2, dBdt: 0.5 },
          animLabel: '打开法拉第定律演示',
        },
        {
          name: '双杆导轨闭合回路总电阻',
          textbookModule: '选择性必修二 · 电磁感应',
          coreIdea:
            '两根电阻均为 $R$ 的金属棒 $ab$、$cd$ 通过无阻导轨**串联**构成闭合回路，总电阻 $R_{\\text{总}} = 2R$。',
          knowledgeId: 'electricity-4-6',
        },
      ],
      stitchingPoints: [
        '关键题眼“$t = T$ 时刻，$B = 0$”让末态磁通量 $\\Phi_T = 0\\cdot S_T = 0$ 直接归零，彻底消除了 $cd$ 棒运动导致未知面积 $S_T$ 的干扰！',
      ],
      disguises: [
        '特意交代“$cd$ 棒速度方向水平向右”，制造“需要同时算动生电动势和感生电动势、还得知道 $cd$ 棒速度和质量”的假象；实际上 $B$ 降到 $0$ 让末磁通量与面积彻底无关。',
      ],
    },
    conditionTable: [
      {
        signal: '$cd$ 棒有向右初速度（未给出速度大小和两棒质量）',
        triggeredModel: '排除复杂动力学，直奔积分型结论 $q = \\frac{|\\Delta\\Phi|}{R_{\\text{总}}}$',
        hiddenTrap: '不要去算动生电动势 $BLv$，题目根本没给 $v$ 和 $m$',
        firstAction: '立刻写出 $q = \\frac{|\\Phi_T - \\Phi_0|}{R_{\\text{总}}}$',
      },
      {
        signal: '$t = T$ 时刻，$B = 0$',
        triggeredModel: '末态磁通量归零',
        hiddenTrap: '不管 $t = T$ 时刻两棒相距多远，只要乘以 $B = 0$，末磁通量都是 $0$',
        firstAction: '写出 $\\Phi_0 = B_0 L x_0$，$\\Phi_T = 0$',
      },
      {
        signal: '两金属棒电阻均为 $R$，导轨电阻不计',
        triggeredModel: '串联回路总电阻',
        hiddenTrap: '极易漏算成单棒电阻 $R$ 而误选 C',
        firstAction: '标出 $R_{\\text{总}} = R + R = 2R$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：抓住 B(T) = 0，用磁通量变化量绕开两棒未知运动',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '题目没有给棒的质量和初速度大小，说明最终答案必然与棒的具体运动过程无关！看到“求电荷量”且“末磁场为零”，立刻用 $q = \\frac{|\\Delta\\Phi|}{R_{\\text{总}}}$ 直接锁死初末状态。',
        derivation:
          '$t = 0$ 时刻，两棒相距 $x_0$，回路磁通量为：\n' +
          '$$\\Phi_0 = B_0 L x_0$$\n' +
          '$t = T$ 时刻，尽管两棒间距变为某未知量 $x_T$，但由于 $B = 0$，末态磁通量必为：\n' +
          '$$\\Phi_T = 0 \\cdot L x_T = 0$$\n' +
          '因此 $0 \\sim T$ 时间内磁通量变化量的大小为 $|\\Delta\\Phi| = B_0 L x_0$。',
      },
      {
        id: 'step-2',
        title: '代入双棒串联总电阻求解电荷量',
        scorePoint: '结果计算',
        derivation:
          '由法拉第电磁感应定律与闭合电路欧姆定律，流过回路的总电荷量为：\n' +
          '$$q = \\bar{I}T = \\frac{\\bar{E}}{R_{\\text{总}}}T = \\frac{|\\Delta\\Phi|}{2R} = \\frac{B_0 L x_0}{2R}$$\n' +
          '故选项 B 正确。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '题目要求“流过回路的电荷量”，而且没给两棒质量和 $cd$ 棒初速度大小——应该用哪个公式绕开中间过程？',
      },
      {
        level: 2,
        stage: '锁定初末态',
        prompt: '$t = 0$ 时刻的磁通量 $\\Phi_0$ 是多少？$t = T$ 时刻虽然面积变了，但 $B = 0$，所以 $\\Phi_T$ 是多少？',
      },
      {
        level: 3,
        stage: '总电阻防坑',
        prompt: '回路里有**两根**电阻均为 $R$ 的金属棒 $ab$ 和 $cd$，它们是串联还是并联？总电阻是多少？',
      },
    ],
    microVariant: {
      title: '微变式：若 T 时刻磁场未归零',
      statement: '若 $t = T$ 时刻磁场降为 $B_0/2$ 而不是 $0$，且已知此时两棒间距恰好增大到 $2x_0$，则总电荷量 $q$ 是多少？',
      oralRequirement: '口述末态磁通量变化量以及为什么此时 $q$ 等于零。',
      referenceApproach:
        '末态磁通量 $\\Phi_T = \\frac{B_0}{2}\\cdot L(2x_0) = B_0 L x_0 = \\Phi_0$，故 $\\Delta\\Phi = 0$，代数净电荷量为 $0$（往返电流抵消）；若中间过程电流换向，实际累计通过的总电量需按换向前后分段统计 $|\\Delta\\Phi_1| + |\\Delta\\Phi_2|$，不为零。',
    },
  },
  coachScript: {
    openingMessage:
      '这道电磁感应选择题很狡猾，给了 $cd$ 棒向右运动却没给速度和质量！遇到求“总电荷量”时，你第一时间想到的万能公式是什么？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '锁定电荷量公式与磁通量差',
        prompt: '请写出用磁通量变化量 $|\\Delta\\Phi|$ 表示的电荷量公式，并算出 $0 \\sim T$ 内的 $|\\Delta\\Phi|$。',
        expectedKeywords: ['ΔΦ', 'B0Lx0'],
        successFeedback: '精准抓到题眼！因为 $t = T$ 时 $B = 0$，所以 $\\Phi_T = 0$，$|\\Delta\\Phi| = B_0 L x_0$。',
        diagnostics: {
          missed_condition: '注意 $t = T$ 时刻 $B = 0$，不管两棒跑多远，末磁通量都是 0！',
          wrong_model: '求电荷量不要用 $BLv$，要用平均电动势推导出的 $q = \\frac{|\\Delta\\Phi|}{R_{\\text{总}}}$。',
          tool_conversion_stuck: '分别算初态 $\\Phi_0 = B_0 L x_0$ 和末态 $\\Phi_T = 0\\cdot L x_T$。',
          calculation_slip: '检查字母：初始间距是 $x_0$，磁感应强度是 $B_0$，导轨间距是 $L$。',
        },
      },
      {
        id: 'cp-2',
        title: '代入回路总电阻',
        prompt: '两根金属棒电阻都是 $R$，导轨电阻不计。回路总电阻是多少？最终电荷量选哪项？',
        expectedKeywords: ['2R', 'B'],
        successFeedback: '稳稳通关！两棒串联总电阻 $2R$，得 $q = \\frac{B_0 L x_0}{2R}$，选 B！',
        diagnostics: {
          missed_condition: '仔细看题干：“两长度均为 $L$、电阻均为 $R$ 的金属棒”。',
          wrong_model: '两条金属棒在闭合回路中首尾相连，是串联关系，总电阻 $R + R = 2R$。',
          tool_conversion_stuck: '把 $|\\Delta\\Phi| = B_0 L x_0$ 除以 $R_{\\text{总}} = 2R$。',
          calculation_slip: '核对分母系数：应为 $2R$，对应选项 B。',
        },
      },
    ],
    closingSummary: [
      '第一，看到“求通过回路的电荷量”且过程复杂时，优先写出 $q = \\frac{|\\Delta\\Phi|}{R_{\\text{总}}}$。',
      '第二，只要末时刻 $B = 0$，不管回路面积怎么变，末态磁通量 $\\Phi_T = 0$ 必然成立。',
      '第三，双棒导轨回路总电阻是 $2R$，交卷前永远检查一遍串联还是并联。',
    ],
    variantQuestion: '若 $t = T$ 时 $B$ 降为 $B_0/2$ 而两棒间距增为 $2x_0$，口述总磁通量变化量 $\\Delta\\Phi$ 是多少？',
  },
}
