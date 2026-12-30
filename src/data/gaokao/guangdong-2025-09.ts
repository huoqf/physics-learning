import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2025_09: GaokaoProblem = {
  id: 'prob-2025-guangdong-09',
  subject: 'physics',
  year: 2025,
  province: '广东',
  paper: '广东卷',
  questionNumber: 9,
  totalScore: 6,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '基布尔秤两步法精密测质量：安培力与动生电动势消去 BL',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应与交变电流',
  knowledgeIds: ['electricity-3-1', 'electricity-4-4'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2025年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P6–P7',
  diagramId: 'prob-2025-guangdong-09',
  stem:
    '如图是一种精确测量质量（基布尔秤）的装置原理示意图，竖直平面内，质量恒为 $M$ 的称重框架由托盘和矩形线圈组成。线圈的一边始终处于垂直线圈平面的匀强磁场中，磁感应强度不变。测量分两个步骤，步骤①：托盘内放置待测物块，其质量用 $m$ 表示，线圈中通大小为 $I$ 的电流，使称重框架受力平衡；步骤②：线圈处于断开状态，取下物块，保持线圈不动，磁场以速率 $v$ 匀速向下运动，测得线圈中感应电动势为 $E$。利用上述测量结果可得出 $m$ 的值，重力加速度为 $g$。下列说法正确的有（　　）\n\n' +
    'A. 线圈电阻为 $\\frac{E}{I}$\n' +
    'B. $I$ 越大，表明 $m$ 越大\n' +
    'C. $v$ 越大，则 $E$ 越小\n' +
    'D. $m = \\frac{EI}{vg} - M$',
  officialAnswer: 'BD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 广东卷教师版 .pdf（P6–P7）+ 原扫描参考答案卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-cutting-emf',
    presetParams: { mode: 0, B: 1, L: 1, v: 4, R: 2 },
    presetDescription: '载入导体切割磁感线动画，直观对照动生电动势 E = BLv 与安培力 F = BIL 的耦合关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '通电导线安培力平衡（称重模式）',
          textbookModule: '选择性必修二 · 安培力',
          coreIdea: '步骤①中线圈边受竖直向上的安培力平衡总重力：$(M + m)g = BIL$。',
          knowledgeId: 'electricity-3-1',
        },
        {
          name: '导体相对切割磁感线（速度模式）',
          textbookModule: '选择性必修二 · 感应电动势',
          coreIdea: '步骤②中磁场向下以 $v$ 运动等价于线圈向上以 $v$ 切割磁感线，产生断路感应电动势 $E = BLv$；两式相除消去未知的 $BL$！',
          knowledgeId: 'electricity-4-4',
          animId: 'anim-cutting-emf',
          animParams: { mode: 0, B: 1, L: 1, v: 4, R: 2 },
          animLabel: '打开导体切割磁感线动画',
        },
      ],
      stitchingPoints: [
        '通过两步独立测量共用同一个未知量 $BL$，把很难测准的磁感应强度和有效长度彻底消去，实现以电学量精密定义质量（现代千克基准“基布尔秤”的核心思想）。',
      ],
      disguises: [
        'A 项故意把不同步骤里测得的 $E$（断路感应电动势）和 $I$（另加电流）硬除成 $E/I$，诱导学生机械套用欧姆定律。',
      ],
    },
    conditionTable: [
      {
        signal: '步骤①通电流 $I$ 平衡总质量 $M+m$',
        triggeredModel: '安培力平衡方程',
        hiddenTrap: '称重框架自身还有恒定质量 $M$，不要漏写 $M$',
        firstAction: '写出 $(M + m)g = BIL$',
      },
      {
        signal: '步骤②线圈断开，磁场以速率 $v$ 向下运动，测得电动势 $E$',
        triggeredModel: '动生电动势 $E = BLv$',
        hiddenTrap: '$E$ 和 $I$ 不是同一电路状态下的量，$E/I$ 不是线圈电阻',
        firstAction: '写出 $BL = \\frac{E}{v}$，代回步骤①得 $m = \\frac{EI}{vg} - M$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：列两步方程并用 BL = E/v 消元',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '题中既没给磁场 $B$ 也没给线圈边长 $L$，说明它们一定是中间消元桥梁！步骤①用安培力把 $BL$ 和质量挂钩，步骤②用切割电动势测出 $BL = E/v$，两式联立四项秒判。',
        derivation:
          '步骤①：称重框架与物块整体平衡，有：\n' +
          '$$(M + m)g = BIL$$\n' +
          '步骤②：线圈断开，磁场相对线圈以速率 $v$ 运动，由法拉第电磁感应定律得：\n' +
          '$$E = BLv$$\n' +
          '逐项分析：\n' +
          '- A. $E$ 是步骤②断开时的感应电动势，$I$ 是步骤①外通的平衡电流，二者不属于同一电路状态，因此 $\\frac{E}{I}$ 不是线圈电阻，A 错误。\n' +
          '- B. 由 $(M + m)g = BIL$ 知 $B, L, M, g$ 均不变，故 $I$ 越大表明 $m$ 越大，B 正确。\n' +
          '- C. 由 $E = BLv$ 知 $v$ 越大，$E$ 越大，C 错误。\n' +
          '- D. 由 $BL = \\frac{E}{v}$ 代入 $(M + m)g = BIL$ 得 $(M + m)g = \\frac{EI}{v}$，即 $m = \\frac{EI}{vg} - M$，D 正确。\n' +
          '故选 BD。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '找桥梁量',
        prompt: '步骤①和步骤②都包含哪两个未给出的装置参数？（提示：它们的乘积相同）',
      },
      {
        level: 2,
        stage: '列两方程',
        prompt: '写出步骤①的平衡方程和步骤②的切割电动势公式，注意不要漏掉框架质量 $M$。',
      },
      {
        level: 3,
        stage: '辨析 A 项',
        prompt: '$E$ 和 $I$ 是在同一个回路状态测出来的吗？能直接用欧姆定律算电阻吗？',
      },
    ],
    microVariant: {
      title: '微变式：检查量纲一致性',
      statement: '请用量纲检查 D 项表达式 $m = \\frac{EI}{vg} - M$ 中 $\\frac{EI}{vg}$ 的单位是否确实是质量单位 $\\text{kg}$？',
      oralRequirement: '口述单位推导过程。',
      referenceApproach:
        '$EI$ 的单位是功率 $\\text{W} = \\text{J/s} = \\text{N}\\cdot\\text{m/s}$；$v$ 的单位是 $\\text{m/s}$，故 $\\frac{EI}{v}$ 的单位是 $\\text{N}$；再除以 $g$（$\\text{m/s}^2$ 或 $\\text{N/kg}$）恰好得到 $\\text{kg}$！',
    },
  },
  coachScript: {
    openingMessage:
      '这就是诺奖级计量装置“基布尔秤”的高中物理原型！抓住共同的未知量 $BL$，两行方程秒解。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '写出两步方程并辨析 A',
        prompt: '步骤①平衡方程和步骤②电动势公式各是什么？$\\frac{E}{I}$ 是线圈电阻吗？',
        expectedKeywords: ['BIL', 'BLv', '不是'],
        successFeedback: '精准！$(M+m)g = BIL$、$E = BLv$，两者不在同一电路状态，$E/I$ 不是电阻！',
        diagnostics: {
          missed_condition: '步骤①里还要算上框架自身的质量 $M$。',
          wrong_model: '$E$ 是步骤②断开时测的电动势，$I$ 是步骤①外加电流，不能相除得电阻。',
          tool_conversion_stuck: '步骤②磁场向下运动相当于线圈向上切割磁感线，$E = BLv$。',
          calculation_slip: '核对两式都有 $BL$。',
        },
      },
      {
        id: 'cp-2',
        title: '消元求 m 并选选项',
        prompt: '从两式消去 $BL$ 得到 $m$ 的表达式，并选出全部正确选项。',
        expectedKeywords: ['EI/vg', 'BD'],
        successFeedback: '通关！$m = \\frac{EI}{vg} - M$，选 BD！',
        diagnostics: {
          missed_condition: '把 $M$ 移项到右边要变负号。',
          wrong_model: '由 $E = BLv$ 得 $v$ 越大 $E$ 越大，C 错。',
          tool_conversion_stuck: '代入 $BL = E/v$ 到 $(M+m)g = BIL$。',
          calculation_slip: '核对选项字母为 BD。',
        },
      },
    ],
    closingSummary: [
      '第一，基布尔秤两步法的精髓是“安培力方程 + 动生电动势方程”消去难以精准测量的 $BL$。',
      '第二，套用欧姆定律 $R = U/I$ 必须确认 $U$ 和 $I$ 来自同一时刻的同一电路状态。',
      '第三，看到公式选项时可用“功率 $EI = mgv$”顺手秒验量纲。',
    ],
    variantQuestion:
      '如果步骤①改为不放待测物块，测出空框架平衡电流 $I_0$，则物块质量 $m$ 可直接写成 $\\frac{E(I - I_0)}{vg}$ 吗？',
  },
}
