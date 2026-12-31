import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2025_09: GaokaoProblem = {
  id: 'prob-2025-jiangsu-09',
  subject: 'physics',
  year: 2025,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 9,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '恒压平行金属板间距加倍后的电场力做功',
  topic: 'electrostatics-circuits',
  topicLabel: '电场与电路',
  knowledgeIds: ['electricity-1-4', 'electricity-1-6', 'electricity-1-2'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2025年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P5–P6',
  diagramId: 'prob-2025-jiangsu-09',
  stem:
    '如图所示，平行金属板与电源连接。一点电荷由 $a$ 点移动到 $b$ 点的过程中，电场力做功为 $W$。现将上、下两板分别向上、向下移动，使两板间距离增大为原来的 $2$ 倍，再将该电荷由 $a$ 移动到 $b$ 的过程中，电场力做功为（　　）\n\n' +
    'A. $\\frac{W}{2}$\n' +
    'B. $W$\n' +
    'C. $2W$\n' +
    'D. $4W$',
  officialAnswer: 'A. $\\frac{W}{2}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 江苏卷教师版 .pdf（P5–P6）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-capacitor',
    presetParams: { S: 100, d: 10, epsilon_r: 1, U: 12, connected: 1, mode: 0 },
    presetDescription: '载入平行板电容器动态分析（接电源恒压模式），观察 d 增大时 E 减小',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '平行板电容器恒压条件与匀强电场关系',
          textbookModule: '必修第三册 · 电容器与匀强电场',
          coreIdea: '与电源相连时两板电压 $U$ 恒定，场强 $E = \\frac{U}{d}$；空间固定两点 $a, b$ 沿电场线方向的间距 $d_{ab}$ 不变，电场力做功 $W = qEd_{ab}$。',
          knowledgeId: 'electricity-1-4',
          animId: 'anim-capacitor',
          animParams: { S: 100, d: 10, epsilon_r: 1, U: 12, connected: 1, mode: 0 },
          animLabel: '打开电容器动态分析动画',
        },
      ],
      stitchingPoints: ['区分总板间距 $d$（变为 $2d$）与空间固定两点 $a, b$ 沿场强方向的投影间距 $d_{ab}$（保持不变）。'],
      disguises: ['原题不写明“空间位置不变”，隐含 $a, b$ 两点未随极板移动，需紧扣“上、下两板分别向上、向下移动”。'],
    },
    conditionTable: [
      {
        signal: '平行金属板与电源连接',
        triggeredModel: '恒压 $U$ 不变',
        hiddenTrap: '误以为电量 $Q$ 不变（若是断开电源则 $E$ 不变，会误选 B）',
        firstAction: '锁定 $E = \\frac{U}{d}$，随 $d \\to 2d$ 有 $E\' = \\frac{E}{2}$',
      },
      {
        signal: '电荷再次由空间点 $a$ 移动到 $b$',
        triggeredModel: '$W = qEd_{ab}$',
        hiddenTrap: '混淆总板间距 $d$ 与 $a, b$ 沿电场方向间距 $d_{ab}$',
        firstAction: '由 $d_{ab}$ 不变直接得 $W\' = qE\'d_{ab} = \\frac{W}{2}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '恒压下求新场强，再求固定两点间电场力做功',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation: '看清“接电源 = $U$ 不变”这一分水岭，就能直接比较 $a, b$ 两点间的新旧电势差。',
        derivation:
          '平行金属板始终与电源连接，两板间电压 $U$ 保持不变。设原板间距为 $d$，$a, b$ 两点沿电场线方向的投影间距为 $d_{ab}$。\n' +
          '原来板间场强 $E = \\frac{U}{d}$，电场力做功 $W = qEd_{ab}$。\n' +
          '将两板分别向上、向下移动使板间距增大为 $2d$ 后，空间点 $a, b$ 相对位置不变，板间场强变为 $E\' = \\frac{U}{2d} = \\frac{E}{2}$，因此电场力做功：\n' +
          '$$W\' = qE\'d_{ab} = \\frac{1}{2}qEd_{ab} = \\frac{W}{2}$$\n' +
          '选 A。',
      },
    ],
    hintCards: [
      { level: 1, stage: '判断不变量', prompt: '极板始终连接着电源，改变板间距时，电压 $U$ 不变还是电荷量 $Q$ 不变？' },
      { level: 2, stage: '场强变化', prompt: '板间距变为原来的 $2$ 倍，板间匀强电场的场强 $E = \\frac{U}{d}$ 变为原来的几倍？' },
      { level: 3, stage: '计算做功', prompt: '$a, b$ 两点沿电场线的间距 $d_{ab}$ 没变，电场力做功 $W = qEd_{ab}$ 变为多少？' },
    ],
    microVariant: {
      title: '微变式：若先断开电源再拉开极板',
      statement: '若充电后先断开电源，再将上、下两板距离增大为 $2$ 倍，电荷从 $a$ 移到 $b$ 电场力做功是多少？',
      oralRequirement: '口述结论与依据。',
      referenceApproach: '仍为 $W$。断开电源后电荷量 $Q$ 不变，场强 $E = \\frac{4\\pi kQ}{\\varepsilon_r S}$ 与间距 $d$ 无关，故 $W\' = W$。',
    },
  },
  coachScript: {
    openingMessage: '电容器动态分析必考题！先盯住“与电源连接”还是“断开电源”，再算电场力做功。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '确定场强与做功变化倍数',
        prompt: '接电源时 $U$ 不变，板间距变为 $2$ 倍，场强 $E$ 变为原来的多少？再移电荷做功选哪项？',
        expectedKeywords: ['一半', '1/2', 'A'],
        successFeedback: '通关！场强减半且 $d_{ab}$ 不变，做功为 $\\frac{W}{2}$，选 A！',
        diagnostics: {
          missed_condition: '“与电源连接”说明电压 $U$ 恒定，不是电荷量 $Q$ 恒定。',
          wrong_model: '使用 $E = U/d$ 与 $W = qEd_{ab}$。',
          tool_conversion_stuck: '板间距 $d \\to 2d$ 使 $E \\to E/2$。',
          calculation_slip: '核对 $W\' = W/2$，对应选项 A。',
        },
      },
    ],
    closingSummary: [
      '第一，极板始终接电源时电压 $U$ 不变，断开电源时电荷量 $Q$ 不变。',
      '第二，板间距加倍使 $E = U/d$ 减半，而空间固定点 $a, b$ 的 $d_{ab}$ 不变。',
      '第三，故电场力做功 $W\' = qE\'d_{ab} = W/2$，选 A。',
    ],
    variantQuestion: '若断开电源后再把板间距加倍，电场力做功变为多少？',
  },
}
