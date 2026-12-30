import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_14: GaokaoProblem = {
  id: 'prob-2025-shandong-14',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 14,
  totalScore: 8,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '远距离高压输电节能模拟实验：读数、功率比与节能差值',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-5-3', 'electricity-5-4'],
  masterModelId: 'model-transformer-transmission',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P11–P12',
  diagramId: 'prob-2025-shandong-14',
  stem:
    '某实验小组为探究远距离高压输电的节能优点，设计了如下实验。所用实验器材为：学生电源；可调变压器 $T_1$、$T_2$；电阻箱 $R$；灯泡 $L$（额定电压为 $6\\text{ V}$）；交流电流表 $A_1$、$A_2$、$A_3$，交流电压表 $V_1$、$V_2$，开关 $S_1$、$S_2$，导线若干。\n' +
    '部分实验步骤如下：\n' +
    '（1）模拟低压输电。按图甲连接电路，选择学生电源交流挡，使输出电压为 $12\\text{ V}$，闭合 $S_1$，调节电阻箱阻值，使 $V_1$ 示数为 $6.00\\text{ V}$，此时 $A_1$（量程为 $0\\sim 250\\text{ mA}$）示数如图乙所示，为 $\\underline{\\qquad}\\text{ mA}$，学生电源的输出功率为 $\\underline{\\qquad}\\text{ W}$。\n' +
    '（2）模拟高压输电。保持学生电源输出电压和电阻箱阻值不变，按图丙连接电路后闭合 $S_2$。调节 $T_1$、$T_2$，使 $V_2$ 示数为 $6.00\\text{ V}$，此时 $A_2$ 示数为 $20\\text{ mA}$，则低压输电时电阻箱消耗的功率为高压输电时的 $\\underline{\\qquad}$ 倍。\n' +
    '（3）$A_3$ 示数为 $125\\text{ mA}$，高压输电时学生电源的输出功率比低压输电时减少了 $\\underline{\\qquad}\\text{ W}$。',
  officialAnswer: '（1）$200$，$2.4$；（2）$100$；（3）$0.9$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P11–P12）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-power-transmission',
    presetParams: { mode: 0, P1: 1000, U2: 10, r: 5 },
    presetDescription: '载入远距离输电动画，直观对比输电电流降为 1/10 时线路损耗降为 1/100 的规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '线路热损耗平方反比律',
          textbookModule: '选择性必修二 · 电能的输送',
          coreIdea: '电阻箱阻值 $R$ 不变，线路电流由 $200\\text{ mA}$ 降为 $20\\text{ mA}$（降为 $\\frac{1}{10}$），故热损耗功率 $P_{\\text{损}} = I^2 R$ 降为原来的 $\\frac{1}{100}$。',
          knowledgeId: 'electricity-5-4',
          animId: 'anim-power-transmission',
          animParams: { mode: 0, P1: 1000, U2: 10, r: 5 },
          animLabel: '打开远距离输电动画',
        },
      ],
      stitchingPoints: ['前后两次实验均保证灯泡正常发光（电压 $6.00\\text{ V}$），对比电源输出功率之差即为高压输电节约的功率。'],
      disguises: ['第（2）问直接用 $(200/20)^2 = 100$ 比算电阻箱阻值 $R = 30\\,\\Omega$ 快得多，而且免去中间小数。'],
    },
    conditionTable: [
      {
        signal: '$A_1$ 量程 $0\\sim 250\\text{ mA}$，指针指在 200 处；$U = 12\\text{ V}$',
        triggeredModel: '电流表读数与电功率 $P = UI$',
        hiddenTrap: '务必把 `200 mA` 化成 `0.2 A` 再乘 `12 V`',
        firstAction: '$P_1 = 12 \\times 0.2 = 2.4\\text{ W}$',
      },
      {
        signal: '$I_1 = 200\\text{ mA}, I_2 = 20\\text{ mA}$',
        triggeredModel: '$P_{\\text{损}} = I^2 R$',
        hiddenTrap: '问的是“低压为高压的多少倍”，答案是 `100` 不是 `0.01`',
        firstAction: '$(200 / 20)^2 = 100$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：统一 mA→A 并利用 I²R 比例秒算全部四空',
        scorePoint: '8 分',
        isDecisiveMove: true,
        motivation: '抓住 $P_{\\text{损}} \\propto I^2$，电流缩小 10 倍损耗就缩小 100 倍，省时又防算错！',
        derivation:
          '（1）电流表分度值为 $5\\text{ mA}$，读数为 **$200\\text{ mA}$**（即 $0.200\\text{ A}$）。电源输出功率 $P_1 = 12 \\times 0.2 = \\mathbf{2.4}\\text{ W}$。\n' +
          '（2）两次电阻箱阻值相同（$R = \\frac{12 - 6}{0.2} = 30\\,\\Omega$），电流之比 $\\frac{I_1}{I_2} = \\frac{200}{20} = 10$，故功率之比 $\\frac{P_{\\text{损}1}}{P_{\\text{损}2}} = \\left(\\frac{I_1}{I_2}\\right)^2 = \\mathbf{100}$ 倍。\n' +
          '（3）高压输电时电源输出功率 $P_4 = 12 \\times 0.125 = 1.5\\text{ W}$，比低压时减少了 $\\Delta P = 2.4 - 1.5 = \\mathbf{0.9}\\text{ W}$。',
      },
    ],
    hintCards: [
      { level: 1, stage: '功率单位', prompt: '把 $200\\text{ mA}$ 换算为安培再乘 $12\\text{ V}$。' },
      { level: 2, stage: '比例倍差', prompt: '电阻不变时电流从 $200\\text{ mA}$ 降到 $20\\text{ mA}$，损耗功率变为几分之一？' },
      { level: 3, stage: '节能差值', prompt: '用 $12 \\times (0.200 - 0.125)$ 直接算出节省功率！' },
    ],
    microVariant: {
      title: '微变式：为什么高压时减少的功率不是 1.188 W？',
      statement: '电阻箱损耗从 $1.2\\text{ W}$ 降到 $0.012\\text{ W}$ 减少了 $1.188\\text{ W}$，但电源总输出功率只减少了 $0.9\\text{ W}$。差额去哪了？',
      oralRequirement: '口述实际实验误差原因。',
      referenceApproach: '实验用的可调变压器 $T_1, T_2$ 不是理想变压器，线圈铜损与铁芯涡流损耗消耗了约 $0.288\\text{ W}$！',
    },
  },
  coachScript: {
    openingMessage: '远距离输电实验题：牢记 $I_1 = 200\\text{ mA}$、$I_2 = 20\\text{ mA}$、$I_3 = 125\\text{ mA}$，一口气算全四空！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '低压输出功率与损耗倍数',
        prompt: '电源电压 $12\\text{ V}$、电流 $200\\text{ mA}$ 时输出功率是多少 W？电流降到 $20\\text{ mA}$ 后，低压损耗是高压损耗的多少倍？',
        expectedKeywords: ['2.4', '100'],
        successFeedback: '精准！$P_1 = 2.4\\text{ W}$，功率比为 $(200/20)^2 = 100$ 倍。',
        diagnostics: {
          missed_condition: '记得 $200\\text{ mA} = 0.2\\text{ A}$。',
          wrong_model: '功率损耗正比于电流平方 $I^2$。',
          tool_conversion_stuck: '$12 \\times 0.2 = 2.4$，$10^2 = 100$。',
          calculation_slip: '核对 2.4 和 100。',
        },
      },
      {
        id: 'cp-2',
        title: '计算减少的输出功率',
        prompt: '$A_3$ 示数为 $125\\text{ mA}$，高压时电源输出功率比低压减少了多少 W？',
        expectedKeywords: ['0.9'],
        successFeedback: '通关！$2.4 - 1.5 = 0.9\\text{ W}$！',
        diagnostics: {
          missed_condition: '$P_4 = 12 \\times 0.125 = 1.5\\text{ W}$。',
          wrong_model: '求差值 $P_1 - P_4$。',
          tool_conversion_stuck: '$2.4 - 1.5 = 0.9$。',
          calculation_slip: '答案是 0.9 W。',
        },
      },
    ],
    closingSummary: [
      '第一，电流表 mA 档计算功率必先除以 $1000$ 化为 A。',
      '第二，电阻不变时电流降为 $1/n$，线路热损耗降为 $1/n^2$。',
      '第三，真实实验变压器存在铁损与铜损，故总节能值略小于线路损耗减少值。',
    ],
    variantQuestion: '若电阻箱阻值调大一倍，高压输电的线路损耗还会是低压输电的 $1/100$ 吗？',
  },
}
