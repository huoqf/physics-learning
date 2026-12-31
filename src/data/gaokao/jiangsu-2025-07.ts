import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2025_07: GaokaoProblem = {
  id: 'prob-2025-jiangsu-07',
  subject: 'physics',
  year: 2025,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 7,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '激光射入肥皂泡形成亮环的全反射现象',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['optics-1-3', 'wave-optics-1-4'],
  masterModelId: 'model-optics-refraction',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2025年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P4',
  diagramId: 'prob-2025-jiangsu-07',
  stem:
    '如图所示，一束激光射入肥皂泡后（入射激光束未在图中标出），肥皂膜内出现一亮环。肥皂膜内的激光（　　）\n\n' +
    'A. 波长等于亮环的周长\n' +
    'B. 频率比在真空中的大\n' +
    'C. 在肥皂膜与空气的界面上发生衍射\n' +
    'D. 在肥皂膜与空气的界面上发生全反射',
  officialAnswer: 'D. 在肥皂膜与空气的界面上发生全反射',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 江苏卷教师版 .pdf（P4）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-total-reflection',
    presetParams: { mode: 0, theta1: 50, n: 1.33 },
    presetDescription: '载入全反射仿真，观察光从光密介质射向空气时的全反射现象',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '全反射条件与光的频率不变性',
          textbookModule: '选择性必修第一册 · 光的全反射',
          coreIdea: '光从光密介质（肥皂膜）射向光疏介质（空气），入射角达到临界角时发生全反射；光在不同介质中传播时频率由光源决定，保持不变。',
          knowledgeId: 'optics-1-3',
          animId: 'anim-total-reflection',
          animParams: { mode: 0, theta1: 50, n: 1.33 },
          animLabel: '打开全反射动画',
        },
      ],
      stitchingPoints: ['肥皂膜相当于弯曲的“光导纤维”薄层，激光在膜内两表面反复全反射形成亮环。'],
      disguises: ['肥皂泡平时常考“薄膜干涉”，本题用激光形成闭合亮环实际考查“全反射”。'],
    },
    conditionTable: [
      {
        signal: '激光在肥皂膜内形成闭合亮环',
        triggeredModel: '全反射（光导纤维类比）',
        hiddenTrap: '见到“肥皂膜”就惯性思维选干涉/衍射',
        firstAction: '确认光由光密（肥皂膜）向光疏（空气）射出满足全反射条件',
      },
      {
        signal: '比较真空与肥皂膜内激光的波长、频率',
        triggeredModel: '$f$ 不变、$\\lambda = \\lambda_0 / n$',
        hiddenTrap: '误以为频率会随介质变化',
        firstAction: '排除 A、B',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '逐项排查频率、波长与界面光学现象',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation: '先用光学基本规律秒排 A、B，再辨析亮环成因是全反射而非衍射。',
        derivation:
          '光的频率由光源决定，在不同介质中传播时频率保持不变（B 错）；绿光波长约几百纳米，远小于宏观亮环周长（A 错）。\n' +
          '肥皂膜折射率大于空气（光密介质），激光从肥皂膜射向空气界面时若入射角大于等于临界角，便发生全反射，光被约束在肥皂膜内沿圆周反复反射形成亮环（类似光纤导光），故 C 错、D 正确。',
      },
    ],
    hintCards: [
      { level: 1, stage: '频率不变', prompt: '光从空气进入肥皂膜，频率会不会改变？' },
      { level: 2, stage: '介质疏密', prompt: '肥皂膜和空气相比，哪个是光密介质？' },
      { level: 3, stage: '类比模型', prompt: '激光被“锁”在膜层里面绕圈走，和光导纤维的什么原理相同？' },
    ],
    microVariant: {
      title: '微变式：膜内激光的波长变化',
      statement: '若肥皂膜折射率约为 $n = 1.33$，膜内激光的波长相比真空中是变长还是变短？',
      oralRequirement: '口述定量关系。',
      referenceApproach: '变短，满足 $\\lambda = \\frac{\\lambda_0}{n}$。',
    },
  },
  coachScript: {
    openingMessage: '看到“肥皂膜”别急着想薄膜干涉！激光被锁在膜内绕出亮环，想想光导纤维的原理。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判断亮环成因与正确选项',
        prompt: '激光在肥皂膜与空气界面上被约束住绕成亮环，这是发生了衍射还是全反射？选哪项？',
        expectedKeywords: ['全反射', 'D'],
        successFeedback: '通关！这是光密到光疏的全反射导光现象，选 D！',
        diagnostics: {
          missed_condition: '光被束缚在肥皂膜内不断反射绕成闭合亮环。',
          wrong_model: '激光波长远小于亮环周长，频率在不同介质中不变。',
          tool_conversion_stuck: '对比 C（衍射）和 D（全反射）。',
          calculation_slip: '核对选项字母为 D。',
        },
      },
    ],
    closingSummary: [
      '第一，光的频率由光源决定，进入肥皂膜后频率不变、波长变短。',
      '第二，肥皂膜相对空气是光密介质，激光在界面上发生全反射。',
      '第三，亮环成因与光导纤维导光相同，本题选 D。',
    ],
    variantQuestion: '如果让肥皂泡的折射率变得与空气完全一样，还能看到这个亮环吗？',
  },
}
