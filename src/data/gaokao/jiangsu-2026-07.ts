import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2026_07: GaokaoProblem = {
  id: 'prob-2026-jiangsu-07',
  subject: 'physics',
  year: 2026,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 7,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '地月空间远距离逆行轨道 M、N 两点地球与月球引力比较',
  topic: 'circular-gravitation',
  topicLabel: '圆周与万有引力',
  knowledgeIds: ['mechanics-6-2'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2026年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P3–P4',
  diagramId: 'prob-2026-jiangsu-07',
  stem:
    '我国发射卫星在地月空间远距离逆行轨道上运行，实现了多个航天技术突破。若卫星分别进入如图所示的两个轨道，只在地球和月球的引力作用下，运行至地月连线上的 $M$、$N$ 点。设该卫星在这两点受到的地球和月球引力分别为 $F_{M\\text{地}}$、$F_{M\\text{月}}$ 和 $F_{N\\text{地}}$、$F_{N\\text{月}}$。则（　　）\n\n' +
    'A. $F_{N\\text{地}} = F_{N\\text{月}}$\n' +
    'B. $F_{N\\text{地}} > F_{N\\text{月}}$\n' +
    'C. $F_{M\\text{地}} < F_{M\\text{月}}$\n' +
    'D. $F_{M\\text{地}} > F_{M\\text{月}}$',
  officialAnswer: 'D. $F_{M\\text{地}} > F_{M\\text{月}}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 江苏卷教师版 .pdf（P3–P4）+ 公开原卷交叉核对 + 独立万有引力与曲线运动受力方向验算确认。',
  targetAnimation: {
    animId: 'anim-gravity',
    presetParams: { m1: 1000, m2: 10, r: 5, mode: 0, preset: 0, showChart: 1 },
    presetDescription: '载入万有引力仿真，直观理解引力大小随质量正比、随距离平方反比变化的规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '万有引力定律定量比较',
          textbookModule: '必修二 · 万有引力定律',
          coreIdea: '由 $F = G\\frac{Mm}{r^2}$，$M$ 点离地球更近、离月球更远，且地球质量远大于月球质量，因此 $F_{M\\text{地}} > F_{M\\text{月}}$。',
          knowledgeId: 'mechanics-6-2',
          animId: 'anim-gravity',
          animParams: { m1: 1000, m2: 10, r: 5, mode: 0, preset: 0, showChart: 1 },
          animLabel: '打开万有引力动画',
        },
        {
          name: '曲线运动合力指向凹侧',
          textbookModule: '必修二 · 曲线运动',
          coreIdea: '卫星在 $N$ 点处的轨道向月球一侧弯曲，故合力必指向右侧（月球方向），即 $F_{N\\text{月}} > F_{N\\text{地}}$。',
        },
      ],
      stitchingPoints: [
        '将“引力大小 $G\\frac{Mm}{r^2}$”与“曲线轨道弯曲方向指向合力一侧”两条规律结合，分别判别 $M$ 点和 $N$ 点。',
      ],
      disguises: [
        '远距离逆行轨道外形奇特，看似要算复杂的双体引力平衡点，其实只考“近地必地球引力大”和“$N$ 处轨道弯向月球”。',
      ],
    },
    conditionTable: [
      {
        signal: '$M$ 点靠近地球、远离月球',
        triggeredModel: '万有引力 $F = G\\frac{Mm}{r^2}$',
        hiddenTrap: '忽略地球质量远大于月球质量',
        firstAction: '比较质量与距离均偏向地球 $\\implies F_{M\\text{地}} > F_{M\\text{月}}$',
      },
      {
        signal: '$N$ 点处于绕月闭合轨道的左侧（向月球一侧弯曲）',
        triggeredModel: '曲线运动合力指向轨迹凹侧',
        hiddenTrap: '误以为地月连线上引力平衡点就在 $N$ 点',
        firstAction: '凹侧指向月球 $\\implies F_{N\\text{月}} > F_{N\\text{地}}$，排除 A、B',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：M 点靠引力比值，N 点靠曲线凹侧方向',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '不用算地球质量是月球的 $81$ 倍！看位置就够了：$M$ 贴着地球、离月球老远，地球引力压倒性大于月球引力；$N$ 点轨道向右（月球）弯曲，合力一定指向月球！',
        derivation:
          '对 **$M$ 点**：$M$ 位于地月连线上且靠近地球、远离月球，又地球质量远大于月球质量。由万有引力公式 $F = G\\frac{Mm}{r^2}$，分子更大且分母更小，故 $F_{M\\text{地}} > F_{M\\text{月}}$（C 错、D 对）。\n' +
          '对 **$N$ 点**：卫星只受地球和月球引力作用，在 $N$ 点处轨道向右（月球一侧）弯曲。由曲线运动规律，合力指向轨迹凹侧（指向月球），故 $F_{N\\text{月}} > F_{N\\text{地}}$（A、B 均错）。\n' +
          '故选 D。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '看 M 点',
        prompt: '$M$ 点离地球近还是离月球近？地球质量比月球大还是小？据此比较 $F_{M\\text{地}}$ 和 $F_{M\\text{月}}$。',
      },
      {
        level: 2,
        stage: '看 N 点弯曲',
        prompt: '卫星在 $N$ 点处的轨道向哪边弯曲？曲线运动的合力一定指向哪一侧？',
      },
      {
        level: 3,
        stage: '锁定选项',
        prompt: '综合两点判断，选出唯一正确的不等式。',
      },
    ],
    microVariant: {
      title: '微变式：地月引力的平衡点在 M、N 之间吗',
      statement: '根据本题结论 $F_{M\\text{地}} > F_{M\\text{月}}$ 且 $F_{N\\text{地}} < F_{N\\text{月}}$，地月连线上两引力相等的点位于何处？',
      oralRequirement: '口述引力相等点在 $M$、$N$ 的相对位置。',
      referenceApproach:
        '从 $M$ 向 $N$ 移动时地球引力减小、月球引力增大，故引力大小相等的点必位于 $M$、$N$ 两点之间。',
    },
  },
  coachScript: {
    openingMessage:
      '这道深空探测题非常清爽，记住两句话：$M$ 点靠万有引力公式秒比，$N$ 点看轨道往哪边弯！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判断 M、N 两点引力大小',
        prompt: '$M$ 点靠近地球，而 $N$ 点所在轨道向月球一侧弯曲。比较这两点的地月引力，选哪个选项？',
        expectedKeywords: ['D', 'FM地>FM月', '>'],
        successFeedback: '通关！$F_{M\\text{地}} > F_{M\\text{月}}$（D 对），$F_{N\\text{月}} > F_{N\\text{地}}$（A、B 错）。',
        diagnostics: {
          missed_condition: '曲线运动的合力指向轨迹凹侧（向右指向月球）。',
          wrong_model: '万有引力 $F = G\\frac{Mm}{r^2}$，$M$ 点离地球近且地球质量大。',
          tool_conversion_stuck: '在 $M$ 点分子大、分母小，必有 $F_{M\\text{地}} > F_{M\\text{月}}$。',
          calculation_slip: '对应选项 D。',
        },
      },
    ],
    closingSummary: [
      '第一，在两星连线上比引力大小，同时看质量 $M$ 与距离平方 $r^2$。',
      '第二，做曲线运动的物体所受合力必指向轨迹的凹侧，无需知道具体质量比也能判合力方向。',
      '第三，地月引力平衡点一定夹在“地球引力占优”与“月球引力占优”两点之间。',
    ],
    variantQuestion:
      '根据本题两点结论，口述地月连线上引力相等的点位于 $M$、$N$ 哪一侧或之间？',
  },
}
