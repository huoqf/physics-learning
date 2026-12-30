import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_04: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-04',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 4,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '高能电子铝箔衍射图样：波动性、概率波与德布罗意波长',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['modern-1-5'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P2',
  diagramId: 'prob-2025-zhejiang-06-04',
  stem:
    '一束高能电子穿过铝箔，在铝箔后方的屏幕上观测到如图所示的电子衍射图样，则（　　）\n\n' +
    'A. 该实验表明电子具有粒子性\n' +
    'B. 图中亮纹为电子运动的轨迹\n' +
    'C. 图中亮纹处电子出现的概率大\n' +
    'D. 电子速度越大，中心亮斑半径越大',
  officialAnswer: 'C',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P2）+ 原扫描参考答案交叉核对确认。',
  deconstruction: {
    onion: {
      baseModels: [{ name: '物质波与概率波', textbookModule: '选择性必修三 · 粒子的波动性', coreIdea: '电子衍射证明电子具有**波动性**，亮纹表示电子到达概率大的区域而非运动轨迹；速度越大波长 $\\lambda = \\frac{h}{mv}$ 越短，衍射环越收缩。', knowledgeId: 'modern-1-5' }],
      stitchingPoints: ['直接回扣教材“概率波”核心结论。'],
      disguises: ['B 项“轨迹”是经典粒子观念误导；D 项速度越大波长变短，中心亮斑应变小。'],
    },
    conditionTable: [{ signal: '电子穿过铝箔形成衍射同心圆环', triggeredModel: '德布罗意物质波 + 概率波', hiddenTrap: '亮纹是概率密度大，不是电子轨迹', firstAction: '选 C' }],
    logicSteps: [{ id: 'step-1', title: '胜负手：紧扣概率波定义选 C', scorePoint: '3 分', isDecisiveMove: true, motivation: '衍射是波动性铁证，亮纹 = 概率大！', derivation: 'A. 衍射表明电子具有波动性，A 错。\nB/C. 物质波是概率波，亮纹处电子出现的概率大，并非电子运动轨迹，B 错 C 正确。\nD. 由 $\\lambda = \\frac{h}{mv}$ 知速度越大波长越短，衍射越不明显，中心亮斑半径越小，D 错。故选 C。' }],
    hintCards: [
      { level: 1, stage: '性质', prompt: '衍射现象是波动性还是粒子性的特征？' },
      { level: 2, stage: '概率波', prompt: '屏幕上出现亮纹的地方，是电子轨迹还是电子出现概率大的地方？' },
      { level: 3, stage: '波长', prompt: '速度越大，物质波波长变短，中心亮斑变大还是变小？' },
    ],
    microVariant: { title: '微变式：改为单个电子逐个入射', statement: '若将电子束调弱到每次只发射一个电子，长期积累后屏幕上是否仍会出现同样的衍射环？', oralRequirement: '口述原因。', referenceApproach: '会！因为物质波是单个粒子自身遵循的概率波，大量电子积累后统计分布呈现衍射环。' },
  },
  coachScript: {
    openingMessage: '电子衍射是德布罗意物质波最经典的实验证据！',
    checkpoints: [
      { id: 'cp-1', title: '辨析概率波', prompt: '衍射图样中的亮纹表示电子的运动轨迹，还是电子出现概率大的位置？本题选哪项？', expectedKeywords: ['C'], successFeedback: '通关！亮纹处电子出现概率大，选 C！', diagnostics: { missed_condition: '衍射证明波动性。', wrong_model: '概率波亮纹不是轨迹。', tool_conversion_stuck: '对照 C 项。', calculation_slip: '核对字母 C。' } },
      { id: 'cp-2', title: '速度影响', prompt: '电子速度越大，德布罗意波长变长还是变短？', expectedKeywords: ['短'], successFeedback: '精准！$\\lambda = h/(mv)$ 变短，亮斑半径变小。', diagnostics: { missed_condition: '动量在分母上。', wrong_model: '速度越大波长越短。', tool_conversion_stuck: '答“变短”。', calculation_slip: '答案是变短。' } },
    ],
    closingSummary: ['第一，电子衍射直接证明了实物粒子的波动性。', '第二，物质波是概率波，亮纹代表粒子到达概率大。', '第三，速度越大 $\\lambda = h/(mv)$ 越短，衍射图样越收敛。'],
    variantQuestion: '相同速度的电子和质子穿过同一铝箔，哪一种的衍射环更宽（衍射更明显）？',
  },
}
