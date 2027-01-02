import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2024_09: GaokaoProblem = {
  id: 'prob-2024-hubei-09',
  subject: 'physics',
  year: 2024,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 9,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '磁流体发电机极性判定与开路电动势',
  topic: 'magnetism-fields',
  topicLabel: '洛伦兹力与磁流体发电',
  knowledgeIds: ['electricity-3-2', 'electricity-3-4'],
  masterModelId: 'model-combined-fields',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2024年高考物理试卷（湖北）（教师版）.pdf',
  sourcePages: 'P5–P6',
  diagramId: 'prob-2024-hubei-09',
  stem:
    '磁流体发电机的原理如图所示，$MN$ 和 $PQ$ 是两平行金属极板，匀强磁场垂直于纸面向里。等离子体（即高温下电离的气体，含有大量正、负带电粒子）从左侧以某一速度平行于极板喷入磁场，极板间便产生电压。不计重力及粒子间的相互作用，下列说法正确的是（ ）\n\nA. 极板 $MN$ 是发电机的正极\nB. 仅增大两极板间的距离，极板间的电压减小\nC. 仅增大等离子体的喷入速率，极板间的电压增大\nD. 仅增大喷入等离子体的正、负带电粒子数密度，极板间的电压增大',
  officialAnswer: 'AC',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '2024 年湖北高考物理第 9 题，经文档页面渲染逐页核阅本地 2024 湖北卷解析卷 .docx（P8）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-lorentz-force',
    presetParams: { showElectricField: 1 },
    presetDescription: '载入洛伦兹力与速度选择器演示：对比洛伦兹力与电场力平衡关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '洛伦兹力与左手定则',
          textbookModule: '选择性必修二 · 磁场',
          coreIdea: '正、负离子向右进入向里的磁场，分别受向上、向下的洛伦兹力并打到对应极板使之带电。',
          knowledgeId: 'electricity-3-2',
        },
        {
          name: '复合场力平衡求电动势',
          textbookModule: '选择性必修二 · 磁场',
          coreIdea: '极板积累电荷形成竖直向下电场后，稳定时有 $qvB = q\\frac{U}{d}$，得开路电压 $U = Bdv$。',
          knowledgeId: 'electricity-3-4',
          animId: 'anim-lorentz-force',
          animParams: { showElectricField: 1 },
          animLabel: '打开洛伦兹力复合场动画',
        },
      ],
      stitchingPoints: [
        '将发电机的“正负极”对应到左手定则偏转方向，将“开路电压大小”对应到洛伦兹力与电场力动态平衡。',
      ],
      disguises: [
        'D 项用“增大粒子数密度”制造“电荷更多所以电压更高”的直觉干扰（实际上增大数密度会降低发电机内阻、增大短路电流，但不改变开路电动势 $U = Bdv$）。',
      ],
    },
    conditionTable: [
      {
        signal: '等离子体向右喷入垂直纸面向里的磁场',
        triggeredModel: '左手定则判洛伦兹力方向',
        hiddenTrap: '务必先用正离子伸左手：磁感线穿掌心、四指指向右，拇指向上',
        firstAction: '正离子偏向 $MN$ 板，故 $MN$ 带正电为正极（A 正确）',
      },
      {
        signal: '极板间产生稳定电压（无外电路接通）',
        triggeredModel: '力平衡 $qvB = qE = q\\frac{U}{d}$',
        hiddenTrap: '电压取决于 $B$、$d$、$v$，与粒子数密度 $n$ 和电荷量 $q$ 无关',
        firstAction: '写出 $U = Bdv$，逐项检验 B、C、D',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '左手定则判极板正负（A 项）',
        scorePoint: '1 分',
        derivation:
          '用左手定则分析向右进入向里磁场的正离子：磁感线垂直穿入掌心，四指指向正离子运动方向（向右），大拇指竖直向上，故正离子向 $MN$ 板偏转、负离子向 $PQ$ 板偏转，因此 $MN$ 是发电机正极。A 正确。',
      },
      {
        id: 'step-2',
        title: '胜负手：由动态平衡写出开路电压 $U = Bdv$（B、C、D 项）',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '粒子不会永远往极板上堆——极板带电越多，竖直向下的电场力就越强，一旦电场力抵消洛伦兹力，后续粒子就匀速直线穿过、电压封顶！所以“粒子数密度大”只能让电压更快达到平衡、减小内阻，绝不会提高平衡电压。',
        derivation:
          '当极板间电压稳定为 $U$ 时，新进入的离子所受电场力与洛伦兹力平衡：\n$$q\\frac{U}{d} = qvB \\implies U = Bdv$$\n由表达式可知：\n- 仅增大间距 $d$，电压 $U$ 增大，B 错误；\n- 仅增大喷入速率 $v$，电压 $U$ 增大，C 正确；\n- 开路电压 $U$ 与正、负离子数密度无关，D 错误。故选 AC。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '伸出左手：磁场垂直纸面向里（穿掌心），正离子向右飞（四指），拇指指哪个极板？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '随着 $MN$ 正电和 $PQ$ 负电越积越多，后面飞进来的离子还会受到什么力？什么时候不再偏转？',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '平衡式 $qvB = q\\frac{U}{d}$ 推出的 $U = Bdv$ 里，有出现粒子数密度 $n$ 吗？',
      },
    ],
    microVariant: {
      title: '微变式：接上定值电阻形成闭合回路',
      statement: '如果把 $MN$ 和 $PQ$ 用导线接一个定值电阻 $R$，此时增大等离子体的粒子数密度，电阻 $R$ 上的电流会变化吗？',
      oralRequirement: '口述：电动势和发电机内阻分别怎么变？',
      referenceApproach:
        '电动势仍为 $E = Bdv$ 不变，但等离子体电导率随粒子数密度增大而升高、等效内阻 $r$ 减小，由 $I = \\frac{E}{R+r}$ 可知回路电流会增大。',
    },
  },
  coachScript: {
    openingMessage:
      '磁流体发电机是复合场里的经典送分题！我们先判极性：向右飞的正离子进入向里的磁场，会被洛伦兹力推向哪块极板？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判极板正负',
        prompt: '用左手定则判断正离子偏向上板 $MN$ 还是下板 $PQ$？',
        expectedKeywords: ['MN', '上', '正极', 'A'],
        successFeedback: '精准！正离子偏向上板 $MN$，所以 $MN$ 是正极，A 正确。',
        diagnostics: {
          missed_condition: '注意是“垂直纸面向里”的磁场，掌心应朝向纸面外侧（面向自己）。',
          wrong_model: '判断运动电荷在磁场中的受力必须用左手定则，不要用右手定则。',
          tool_conversion_stuck: '四指指向正电荷速度方向（右），磁感线穿掌心，看大拇指指向。',
          calculation_slip: '正离子集中的极板是正极，负离子集中的是负极。',
        },
      },
      {
        id: 'cp-2',
        title: '推导稳定电压并选出全部答案',
        prompt: '平衡时 $qvB = q\\frac{U}{d}$ 得到 $U = Bdv$。看 B、C、D 哪一项正确？最终选哪两项？',
        expectedKeywords: ['AC', 'C', 'Bdv', '无关'],
        successFeedback: '满分！$U = Bdv$ 只跟 $B, d, v$ 有关，与粒子数密度无关，答案是 AC。',
        diagnostics: {
          missed_condition: '粒子数密度不在 $U = Bdv$ 公式里，它只影响内阻不影响开路电动势。',
          wrong_model: 'B 项说增大 $d$ 电压“减小”，和正比关系相反。',
          tool_conversion_stuck: '把 $U = Bdv$ 对照 B、C、D 三个变量逐个看。',
          calculation_slip: '多选题别忘了把第一问的 A 一起带上，选 AC。',
        },
      },
    ],
    closingSummary: [
      '磁流体发电机极性判定口诀：左手定则看正离子去向，正离子打到哪板哪板为正。',
      '开路稳定电动势由 $qvB = q\\frac{U}{d}$ 决定，得 $U = Bdv$。',
      '开路电压与粒子数密度无关；数密度增大只降低发电机内阻。',
    ],
    variantQuestion: '若在 $MN$、$PQ$ 间接入外部定值电阻形成闭合回路，增大离子数密度时，通过电阻的电流会怎么变？',
  },
}
