import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_07: GaokaoProblem = {
  id: 'prob-2025-shandong-07',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 7,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '传送带等距导体棒先后通过双磁场区求电动势有效值',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-4', 'electricity-5-2'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P4',
  diagramId: 'prob-2025-shandong-07',
  stem:
    '如图为一种交流发电装置的示意图，长度为 $2L$、间距为 $L$ 的两平行金属电极固定在同一水平面内，两电极之间的区域Ⅰ和区域Ⅱ有竖直方向的磁场，磁感应强度大小均为 $B$、方向相反，区域Ⅰ边界是边长为 $L$ 的正方形，区域Ⅱ边界是长为 $L$、宽为 $0.5L$ 的矩形。传送带从两电极之间以速度 $v$ 匀速通过，传送带上每隔 $2L$ 固定一根垂直运动方向、长度为 $L$ 的导体棒，导体棒通过磁场区域过程中与电极接触良好。该装置产生电动势的有效值为（　　）\n\n' +
    'A. $BLv$\n' +
    'B. $\\frac{\\sqrt{2}}{2}BLv$\n' +
    'C. $\\frac{3}{2}BLv$\n' +
    'D. $\\frac{\\sqrt{10}}{4}BLv$',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P4）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-ac-values',
    presetParams: { mode: 1, waveform: 1, Im: 10, R: 10, Idc: 5, duty: 50, showTheoretical: 1 },
    presetDescription: '载入有效值与峰值关系动画，用相同时间热效应等效法计算分段矩形交流电动势有效值',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '导体切割磁感线电动势',
          textbookModule: '选择性必修二 · 感应电动势',
          coreIdea: '导体棒在区域Ⅰ有效切割长度为 $L$，故 $E_1 = BLv$；在区域Ⅱ有效切割长度为 $0.5L$，故 $E_2 = 0.5BLv$。',
          knowledgeId: 'electricity-4-4',
        },
        {
          name: '分段矩形波有效值（热效应等效）',
          textbookModule: '选择性必修二 · 交变电流的描述',
          coreIdea: '周期 $T = \\frac{2L}{v}$，通过区域Ⅰ和Ⅱ各占半周期 $t_1 = t_2 = \\frac{L}{v}$，由 $\\frac{E_1^2}{R}t_1 + \\frac{E_2^2}{R}t_2 = \\frac{E_{\\text{有}}^2}{R}T$ 求解。',
          knowledgeId: 'electricity-5-2',
          animId: 'anim-ac-values',
          animParams: { mode: 1, waveform: 1, Im: 10, R: 10, Idc: 5, duty: 50, showTheoretical: 1 },
          animLabel: '打开有效值与峰值动画',
        },
      ],
      stitchingPoints: ['区域Ⅰ宽 $L$、区域Ⅱ宽 $L$（长度均为沿运动方向 $L$，区域Ⅱ垂直运动方向宽度为 $0.5L$），因此两段持续时间各占半周期！'],
      disguises: ['区域Ⅱ的描述“长为 $L$、宽为 $0.5L$”容易混淆哪条边沿运动方向：看图明确沿运动方向两段长度均为 $L$，有效切割长度分别为 $L$ 与 $0.5L$。'],
    },
    conditionTable: [
      {
        signal: '电极长 $2L$，每隔 $2L$ 一根棒；区域Ⅰ正方 $L\\times L$，区域Ⅱ $L\\times 0.5L$',
        triggeredModel: '有效值定义式',
        hiddenTrap: '沿运动方向都是 $L$，故 $t_1 = t_2 = T/2$；而有效切割长度是 $L$ 和 $0.5L$',
        firstAction: '写 $\\frac{(BLv)^2}{R}\\frac{T}{2} + \\frac{(0.5BLv)^2}{R}\\frac{T}{2} = \\frac{E^2}{R}T$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：确认半周期分配与各自有效切割长度',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation: '有效值的定义永远是“平方的时间平均再开方”！只要看清时间各占一半、电压分别为 $1$ 和 $0.5$，瞬间算出 $\\sqrt{(1 + 0.25)/2} = \\frac{\\sqrt{10}}{4}$。',
        derivation:
          '周期 $T = \\frac{2L}{v}$。导体棒通过区域Ⅰ和区域Ⅱ的时间均为 $t_1 = t_2 = \\frac{L}{v} = \\frac{T}{2}$。\n' +
          '对应感应电动势大小分别为 $E_1 = BLv$ 和 $E_2 = 0.5BLv$。\n' +
          '由有效值定义：\n' +
          '$$\\frac{E_1^2}{R}t_1 + \\frac{E_2^2}{R}t_2 = \\frac{E_{\\text{有}}^2}{R}T$$\n' +
          '代入得：\n' +
          '$$E_{\\text{有}} = \\sqrt{\\frac{1^2 + 0.5^2}{2}}BLv = \\sqrt{\\frac{5}{8}}BLv = \\frac{\\sqrt{10}}{4}BLv$$\n' +
          '故选 D。',
      },
    ],
    hintCards: [
      { level: 1, stage: '有效切割长度', prompt: '导体棒经过区域Ⅰ和区域Ⅱ时，垂直运动方向的有效切割长度分别是多少？' },
      { level: 2, stage: '时间占比', prompt: '一个周期 $T = \\frac{2L}{v}$ 内，导体棒在两个区域各待多长时间？' },
      { level: 3, stage: '热效应求根', prompt: '计算 $\\sqrt{\\frac{1^2 + 0.5^2}{2}}$ 并化简分母。' },
    ],
    microVariant: {
      title: '微变式：若两区域磁场方向相同',
      statement: '如果把区域Ⅱ的磁场方向改为与区域Ⅰ相同（大小仍为 $B$），电动势的有效值会改变吗？',
      oralRequirement: '口述原因与结果。',
      referenceApproach: '完全不变！因为热效应只与电动势的平方 $E^2$ 有关，与电流正负方向无关，有效值仍为 $\\frac{\\sqrt{10}}{4}BLv$。',
    },
  },
  coachScript: {
    openingMessage: '分段直流拼成的交变电动势求有效值，牢记“平方求平均再开方”！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '确定两段电动势大小',
        prompt: '导体棒在区域Ⅰ和区域Ⅱ的感应电动势大小分别是多少个 $BLv$？',
        expectedKeywords: ['1', '0.5'],
        successFeedback: '精准！$E_1 = BLv$，$E_2 = 0.5BLv$，各持续半周期。',
        diagnostics: {
          missed_condition: '区域Ⅱ垂直导轨的宽度只有 $0.5L$。',
          wrong_model: '按 $E = BL_{\\text{有效}}v$ 计算。',
          tool_conversion_stuck: '两段沿运动方向长度都是 $L$，时间各占 $T/2$。',
          calculation_slip: '两段系数分别为 $1$ 和 $0.5$。',
        },
      },
      {
        id: 'cp-2',
        title: '计算有效值并选选项',
        prompt: '计算 $\\sqrt{\\frac{1^2 + 0.5^2}{2}}BLv$ 并选出选项。',
        expectedKeywords: ['√10/4', 'D'],
        successFeedback: '通关！$\\sqrt{5/8} = \\frac{\\sqrt{10}}{4}$，选 D！',
        diagnostics: {
          missed_condition: '别忘了开方并分母有理化。',
          wrong_model: '有效值不是算术平均 $\\frac{1+0.5}{2}$。',
          tool_conversion_stuck: '$1 + 0.25 = 1.25 = \\frac{5}{4}$，再除以 $2$ 得 $\\frac{5}{8}$。',
          calculation_slip: '$\\sqrt{\\frac{5}{8}} = \\sqrt{\\frac{10}{16}} = \\frac{\\sqrt{10}}{4}$。',
        },
      },
    ],
    closingSummary: [
      '第一，非正弦交变电流有效值一律用热效应等效定义式求解，严禁套用 $E_m/\\sqrt{2}$。',
      '第二，切割电动势只看垂直速度方向的有效长度，且两段各占半个周期。',
      '第三，方向相反只改变正负号，不改变热效应平方项大小。',
    ],
    variantQuestion: '若把导体棒间距增大到 $3L$（两磁场区域尺寸不变），电动势有效值会变为原来的多少？',
  },
}
