import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_05: GaokaoProblem = {
  id: 'prob-2025-shandong-05',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 5,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '光伏电动车匀速行驶的能量转化链与太阳能输入功率',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-7-2'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P2–P3',
  stem:
    '一辆电动小车上的光伏电池，将太阳能转换成的电能全部给电动机供电，刚好维持小车以速度 $v$ 匀速运动，此时电动机的效率为 $50\\%$。已知小车的质量为 $m$，运动过程中受到的阻力 $f = kv$（$k$ 为常量），该光伏电池的光电转换效率为 $\\eta$，则光伏电池单位时间内获得的太阳能为（　　）\n\n' +
    'A. $\\frac{2kv^2}{\\eta}$\n' +
    'B. $\\frac{kv^2}{2\\eta}$\n' +
    'C. $\\frac{kv^2 + mv^2}{2\\eta}$\n' +
    'D. $\\frac{2kv^2 + mv^2}{\\eta}$',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P2–P3）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-power',
    presetParams: { P: 60000, m: 2000, f: 2000, a: 1.5, mode: 0 },
    presetDescription: '载入功率仿真动画，理解匀速运动时牵引力功率等于阻力功率 P = fv',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '匀速功率与两级效率反推',
          textbookModule: '必修二 · 功率',
          coreIdea: '小车匀速时机械输出功率 $P_{\\text{机}} = fv = kv^2$；依次除以电动机效率 $50\\%$ 与光电效率 $\\eta$ 即得输入太阳能功率。',
          knowledgeId: 'mechanics-7-2',
          animId: 'anim-power',
          animParams: { P: 60000, m: 2000, f: 2000, a: 1.5, mode: 0 },
          animLabel: '打开功率动画',
        },
      ],
      stitchingPoints: ['能量流动链：太阳能 $P_{\\text{光}} \\xrightarrow{\\times\\eta}$ 电能 $P_{\\text{电}} \\xrightarrow{\\times 50\\%}$ 机械能 $P_{\\text{机}} = kv^2$。'],
      disguises: ['题干故意给出多余量“质量 $m$”，C、D 项故意混入 $mv^2$ 干扰（匀速运动动能不变，无需质量 $m$）。'],
    },
    conditionTable: [
      {
        signal: '刚好维持匀速运动，阻力 $f = kv$',
        triggeredModel: '牵引功率 $P_{\\text{机}} = fv$',
        hiddenTrap: '质量 $m$ 是干扰条件，匀速运动动能不变',
        firstAction: '写出 $P_{\\text{机}} = kv^2$',
      },
      {
        signal: '电动机效率 $50\\%$，光电转换效率 $\\eta$',
        triggeredModel: '逆向除以效率',
        hiddenTrap: '总效率是乘积 $0.5\\eta$，反推输入功率必须除以总效率',
        firstAction: '$P_{\\text{光}} = \\frac{kv^2}{0.5\\eta} = \\frac{2kv^2}{\\eta}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：从末端机械功率逆向除以两级效率',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation: '多级能量转换题画一条箭头链，正向乘效率、逆向除效率，一眼秒掉 $m$ 的干扰！',
        derivation:
          '小车匀速运动时牵引力 $F = f = kv$，机械输出功率为 $P_{\\text{机}} = Fv = kv^2$。\n' +
          '因电动机效率为 $50\\%$，所需输入电功率 $P_{\\text{电}} = \\frac{P_{\\text{机}}}{0.5} = 2kv^2$。\n' +
          '因光电转换效率为 $\\eta$，光伏电池单位时间获得的太阳能为：\n' +
          '$$P_{\\text{光}} = \\frac{P_{\\text{电}}}{\\eta} = \\frac{2kv^2}{\\eta}$$\n' +
          '故选 A。',
      },
    ],
    hintCards: [
      { level: 1, stage: '机械功率', prompt: '匀速行驶时牵引力等于阻力 $f = kv$，机械功率是多少？' },
      { level: 2, stage: '两级效率', prompt: '总效率是 $50\\% \\times \\eta$，求输入功率应该乘以总效率还是除以总效率？' },
      { level: 3, stage: '排除干扰', prompt: '小车匀速运动需要用到质量 $m$ 吗？锁定选项。' },
    ],
    microVariant: {
      title: '微变式：检查量纲',
      statement: '请判断 $mv^2$ 的单位是什么？为什么不能和 $kv^2$（功率）相加？',
      oralRequirement: '口述量纲区别。',
      referenceApproach: '$mv^2$ 是能量单位（J），而 $kv^2 = fv$ 是功率单位（W = J/s），量纲不同绝不能相加，直接秒排 C、D。',
    },
  },
  coachScript: {
    openingMessage: '能量转换链题只需逆向除以总效率，顺手用“匀速不需要 $m$”排除干扰项！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求机械功率与电功率',
        prompt: '小车匀速时机械功率 $P_{\\text{机}}$ 是多少？电动机效率 $50\\%$，所需电功率是多少？',
        expectedKeywords: ['kv^2', '2kv^2'],
        successFeedback: '精准！$P_{\\text{机}} = kv^2$，$P_{\\text{电}} = 2kv^2$。',
        diagnostics: {
          missed_condition: '阻力 $f = kv$，故 $P_{\\text{机}} = fv = kv^2$。',
          wrong_model: '反推输入功率要除以效率 $0.5$，而不是乘 $0.5$。',
          tool_conversion_stuck: '$kv^2 / 0.5 = 2kv^2$。',
          calculation_slip: '核对系数为 2。',
        },
      },
      {
        id: 'cp-2',
        title: '求输入太阳能功率',
        prompt: '再除以光伏效率 $\\eta$，本题选哪个字母？',
        expectedKeywords: ['A'],
        successFeedback: '通关！$P_{\\text{光}} = \\frac{2kv^2}{\\eta}$，选 A。',
        diagnostics: {
          missed_condition: '注意是除以 $\\eta$。',
          wrong_model: '总效率为 $0.5\\eta$。',
          tool_conversion_stuck: '对照 A 项。',
          calculation_slip: '核对选项字母为 A。',
        },
      },
    ],
    closingSummary: [
      '第一，多级效率问题正向乘效率、逆向除效率。',
      '第二，匀速运动维持功率 $P = fv$ 与物体质量 $m$ 无关。',
      '第三，用量纲（J 与 W 不能相加）可瞬间排除 C、D。',
    ],
    variantQuestion: '如果小车需要保持最大速率为原来的 $2$ 倍，单位时间所需太阳能变为原来的几倍？',
  },
}
