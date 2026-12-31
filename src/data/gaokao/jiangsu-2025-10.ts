import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2025_10: GaokaoProblem = {
  id: 'prob-2025-jiangsu-10',
  subject: 'physics',
  year: 2025,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 10,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '弹簧木箱内摩擦滑块的共速前受力与最终状态',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与动力学',
  knowledgeIds: ['mechanics-4-8', 'mechanics-3-3', 'vibration-1-1'],
  masterModelId: 'model-block-board',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2025年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P6',
  diagramId: 'prob-2025-jiangsu-10',
  stem:
    '如图所示，弹簧一端固定，另一端与光滑水平面上的木箱相连，箱内放置一小物块，物块与木箱之间有摩擦。压缩弹簧并由静止释放，释放后物块在木箱上有滑动，滑动过程中不与木箱前后壁发生碰撞，不计空气阻力，则（　　）\n\n' +
    'A. 释放瞬间，物块加速度为零\n' +
    'B. 物块和木箱最终仍有相对运动\n' +
    'C. 木箱第一次到达最右端时，物块速度为零\n' +
    'D. 物块和木箱的速度第一次相同前，物块受到的摩擦力不变',
  officialAnswer: 'D. 物块和木箱的速度第一次相同前，物块受到的摩擦力不变',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 江苏卷教师版 .pdf（P6）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-block-board',
    presetParams: { m: 1, M: 3, mu1: 0.3, mu2: 0, v0: 5, L: 2.5 },
    presetDescription: '载入板块模型（地面光滑）动画，观察共速前滑动摩擦力恒定规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '板块相对滑动与滑动摩擦力恒定性',
          textbookModule: '必修第一册 · 牛顿运动定律与摩擦力',
          coreIdea: '只要两者存在同向相对滑动，物块所受滑动摩擦力大小恒为 $\\mu mg$、方向不变。',
          knowledgeId: 'mechanics-4-8',
          animId: 'anim-block-board',
          animParams: { m: 1, M: 3, mu1: 0.3, mu2: 0, v0: 5, L: 2.5 },
          animLabel: '打开板块相对滑动动画',
        },
        {
          name: '阻尼耗散与整体简谐运动终态',
          textbookModule: '选择性必修第一册 · 简谐运动',
          coreIdea: '机械能因摩擦不断减少，直到最大弹簧弹力满足 $F_{\\max} \\le (M+m)\\frac{f_{\\max}}{m}$ 后，二者保持相对静止一起做简谐运动。',
          knowledgeId: 'vibration-1-1',
        },
      ],
      stitchingPoints: ['将“弹簧驱动的箱子”与“箱内粗糙滑块”拼接，考查共速前单调相对滑动阶段与最终无摩擦损耗的简谐运动态。'],
      disguises: ['选项 C 易令人直觉以为“木箱到达最右端停下时物块也刚好停下”，忽略了摩擦过程不同步。'],
    },
    conditionTable: [
      {
        signal: '释放后物块在木箱上有滑动',
        triggeredModel: '滑动摩擦力 $f = \\mu mg$',
        hiddenTrap: '误认为释放瞬间物块初速度为零就没有摩擦力/加速度',
        firstAction: '释放瞬间木箱向右加速，物块受向右滑动摩擦力，$a = \\mu g \\ne 0$（A 错）',
      },
      {
        signal: '物块和木箱的速度第一次相同前',
        triggeredModel: '相对滑动方向不变',
        hiddenTrap: '以为弹簧弹力变化会导致滑动摩擦力变化',
        firstAction: '确认第一次共速前始终向左相对滑，摩擦力恒为向右的 $\\mu mg$（D 对）',
      },
      {
        signal: '摩擦生热耗散能量，直至不再相对滑动',
        triggeredModel: '整体做简谐运动临界',
        hiddenTrap: '误以为最终会静止在平衡位置',
        firstAction: '当 $F_{\\max} \\le (M+m)\\frac{f_{\\max}}{m}$ 时静摩擦足够提供加速度，一起做简谐运动（B 错）',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '判别释放瞬间与第一次共速前的摩擦力',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation: '滑动摩擦力只与动摩擦因数和正压力有关，与弹簧弹力大小无关。',
        derivation:
          '释放瞬间，木箱在弹簧弹力作用下向右加速，与物块发生相对滑动。物块受到向右的滑动摩擦力 $f = \\mu mg$，加速度 $a = \\mu g \\ne 0$（A 错误）。\n' +
          '在物块和木箱速度第一次相同之前，物块速度始终小于木箱速度（相对木箱向左滑动），故物块所受滑动摩擦力大小恒为 $\\mu mg$、方向始终向右，保持不变（D 正确）。',
      },
      {
        id: 'step-2',
        title: '分析终态（排除 B）与最右端速度（排除 C）',
        scorePoint: '2 分',
        motivation: '抓住“只要还有相对滑动就在耗能，不滑动了就靠静摩擦一起做简谐运动”。',
        derivation:
          '只要存在相对滑动，系统机械能就不断转化为内能而减少，最大振幅随之减小；当最大弹簧弹力降至满足 $F_{\\max} \\le (M+m)\\frac{f_{\\max}}{m}$（即物块所需最大静摩擦力不超过 $f_{\\max}$）时，二者不再相对滑动，一起做简谐运动（B 错误）。\n' +
          '此外，木箱第一次到达最右端时速度为零，但此前滑块一直在滑动并可能仍具有速度（或正在减速/加速），不一定同时为零（C 错误）。故选 D。',
      },
    ],
    hintCards: [
      { level: 1, stage: '释放瞬间', prompt: '释放后物块在木箱上发生了滑动，此时物块有没有受到摩擦力？加速度为零吗？' },
      { level: 2, stage: '滑动摩擦力特点', prompt: '速度第一次相同之前，物块相对木箱的滑动方向有没有改变？正压力变了吗？' },
      { level: 3, stage: '能量耗散终态', prompt: '滑动一直在耗散机械能，弹簧振幅减小到一定程度后，静摩擦力够不够拉着它们一起振动？' },
    ],
    microVariant: {
      title: '微变式：若木箱最终与物块一起做简谐运动',
      statement: '当木箱（质量 $M$）与物块（质量 $m$，最大静摩擦力 $f$）不再相对滑动一起做简谐运动时，振幅最大不能超过多少？（设弹簧劲度系数为 $k$）',
      oralRequirement: '口述最大振幅表达式。',
      referenceApproach: '整体 $kA_{\\max} = (M+m)a_{\\max}$，隔离物块 $f = ma_{\\max}$，得 $A_{\\max} = \\frac{(M+m)f}{mk}$。',
    },
  },
  coachScript: {
    openingMessage: '弹簧 + 粗糙板块压轴选择！别被变化的弹簧弹力带偏，盯紧物块自己受的是什么力。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别第一次共速前的摩擦力',
        prompt: '物块和木箱速度第一次相同前，物块相对木箱一直往哪边滑？它受的摩擦力变不变？选哪项？',
        expectedKeywords: ['左', '不变', 'D'],
        successFeedback: '通关！共速前相对滑动方向不变，滑动摩擦力恒定，选 D！',
        diagnostics: {
          missed_condition: '题干明确“释放后物块在木箱上有滑动”。',
          wrong_model: '滑动摩擦力大小 $f = \\mu mg$，与弹簧弹力大小无关。',
          tool_conversion_stuck: '第一次共速前木箱速度始终大于物块，故物块相对向左滑。',
          calculation_slip: '核对选项字母为 D。',
        },
      },
    ],
    closingSummary: [
      '第一，释放后物块立即受到滑动摩擦力作用，加速度不为零。',
      '第二，第一次共速前相对滑动方向不变且正压力不变，滑动摩擦力恒定不变。',
      '第三，能量耗散使振幅减小，最终最大弹力够小后二者一起做简谐运动，选 D。',
    ],
    variantQuestion: '若物块与木箱最终一起做简谐运动，运动过程中物块受的摩擦力还是恒定的吗？',
  },
}
