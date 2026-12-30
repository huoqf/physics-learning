import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_13: GaokaoProblem = {
  id: 'prob-2025-shandong-13',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 13,
  totalScore: 6,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '光电门验证牛顿第二定律：遮光片宽、a-F 截距与斜率单位',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['experiment-2-1'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P10–P11',
  diagramId: 'prob-2025-shandong-13',
  stem:
    '某小组采用如图甲所示的装置验证牛顿第二定律，部分实验步骤如下：\n' +
    '（1）将两光电门安装在长直轨道上，选择宽度为 $d$ 的遮光片固定在小车上，调整轨道倾角，用跨过定滑轮的细线将小车与托盘及砝码相连。选用 $d = \\underline{\\qquad}\\text{ cm}$（填“$5.00$”或“$1.00$”）的遮光片，可以较准确地测量遮光片运动到光电门时小车的瞬时速度。\n' +
    '（2）将小车自轨道右端由静止释放，从数字毫秒计分别读取遮光片经过光电门 $1$、光电门 $2$ 时的速度 $v_1 = 0.40\\text{ m/s}$、$v_2 = 0.81\\text{ m/s}$，以及从遮光片开始遮住光电门 $1$ 到开始遮住光电门 $2$ 的时间 $t = 1.00\\text{ s}$，计算小车的加速度 $a = \\underline{\\qquad}\\text{ m/s}^2$（结果保留 $2$ 位有效数字）。\n' +
    '（3）将托盘及砝码的重力视为小车受到的合力 $F$，改变砝码质量，重复上述步骤，根据数据拟合出 $a\\text{-}F$ 图像，如图乙所示。若要得到一条过原点的直线，实验中应 $\\underline{\\qquad}$（填“增大”或“减小”）轨道的倾角。\n' +
    '（4）图乙中直线斜率的单位为 $\\underline{\\qquad}$（填“$\\text{kg}$”或“$\\text{kg}^{-1}$”）。',
  officialAnswer: '（1）$1.00$；（2）$0.41$；（3）增大；（4）$\\text{kg}^{-1}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P10–P11）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-newton-second',
    presetParams: { F: 2, m: 1, mu: 0.1, advancedMode: 0 },
    presetDescription: '载入牛顿第二定律动画，观察摩擦力未完全平衡时 a-F 直线在横轴上的截距',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '光电门瞬时测速与加速度定义',
          textbookModule: '必修一 · 探究加速度与力、质量的关系',
          coreIdea: '遮光片越窄平均速度越接近瞬时速度；加速度 $a = \\frac{v_2 - v_1}{t}$。',
          knowledgeId: 'experiment-2-1',
          animId: 'anim-newton-second',
          animParams: { F: 2, m: 1, mu: 0.1, advancedMode: 0 },
          animLabel: '打开牛顿第二定律动画',
        },
      ],
      stitchingPoints: ['四问逐层考查：① 误差控制（窄遮光片）；② 加速度计算；③ 横轴截距修正（增大倾角补平衡摩擦）；④ 斜率量纲（$1/m$）。'],
      disguises: ['第（4）问易把 $a\\text{-}F$ 图线斜率单位错写成 `kg`（那是 $F\\text{-}a$ 图像的斜率单位）。'],
    },
    conditionTable: [
      {
        signal: '图乙 $a\\text{-}F$ 直线交横轴于正半轴（$F > 0$ 时 $a = 0$）',
        triggeredModel: '平衡摩擦力不足',
        hiddenTrap: '需要增大轨道倾角让重力下滑分力抵消摩擦力',
        firstAction: '填“增大”',
      },
      {
        signal: '图乙直线斜率 $k = \\Delta a / \\Delta F$',
        triggeredModel: '牛顿第二定律 $a = \\frac{1}{m}F$',
        hiddenTrap: '单位是 $1/\\text{kg} = \\text{kg}^{-1}$',
        firstAction: '填 $\\text{kg}^{-1}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：逐空回扣实验原理与图像截距/斜率含义',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation: '实验基础题把每一空翻译成对应的定义式，零失误拿满 6 分！',
        derivation:
          '（1）遮光片宽度越窄，平均速度代替瞬时速度的误差越小，故选 **$1.00$** cm。\n' +
          '（2）由加速度定义式 $a = \\frac{v_2 - v_1}{t} = \\frac{0.81 - 0.40}{1.00}\\text{ m/s}^2 = \\mathbf{0.41}\\text{ m/s}^2$。\n' +
          '（3）图乙显示有小拉力 $F$ 时小车加速度仍为 $0$，说明阻力未被完全平衡，应**增大**轨道倾角。\n' +
          '（4）由 $a = \\frac{1}{m}F$ 知斜率 $k = \\frac{\\Delta a}{\\Delta F} = \\frac{1}{m}$，单位为 **$\\text{kg}^{-1}$**。',
      },
    ],
    hintCards: [
      { level: 1, stage: '遮光片', prompt: '想用平均速度更准确地近似瞬时速度，遮光片应该选宽的还是窄的？' },
      { level: 2, stage: '横截距', prompt: '图乙显示施加了拉力 $F$ 小车还不加速，说明轨道垫得太低还是太高？' },
      { level: 3, stage: '斜率单位', prompt: '纵轴是 $a$，横轴是 $F$，由 $a = F/m$ 看斜率 $a/F$ 的单位。' },
    ],
    microVariant: {
      title: '微变式：估算小车质量 m',
      statement: '由图乙直线经过点 $(0.05, 0)$ 与 $(0.25, 0.40)$，估算小车的质量 $m$ 约为多少千克？',
      oralRequirement: '口述计算过程。',
      referenceApproach: '斜率 $k = \\frac{0.40 - 0}{0.25 - 0.05} = 2.0\\text{ kg}^{-1}$，故小车质量 $m = \\frac{1}{k} = 0.50\\text{ kg}$。',
    },
  },
  coachScript: {
    openingMessage: '山东实验送分题！四个基础空一口气拿满。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '遮光片与加速度',
        prompt: '遮光片选 `1.00` 还是 `5.00`？$a = \\frac{0.81 - 0.40}{1.00}$ 是多少？',
        expectedKeywords: ['1.00', '0.41'],
        successFeedback: '精准！窄遮光片误差小，$a = 0.41\\text{ m/s}^2$。',
        diagnostics: {
          missed_condition: '宽度越小越接近瞬时速度。',
          wrong_model: '$a = (v_2 - v_1)/t$。',
          tool_conversion_stuck: '$0.81 - 0.40 = 0.41$。',
          calculation_slip: '核对 2 位有效数字。',
        },
      },
      {
        id: 'cp-2',
        title: '倾角调整与斜率单位',
        prompt: '$a\\text{-}F$ 图像有正横截距应增大还是减小倾角？斜率单位是 `kg` 还是 `kg^-1`？',
        expectedKeywords: ['增大', 'kg'],
        successFeedback: '通关！应增大倾角，斜率 $k = 1/m$ 单位为 $\\text{kg}^{-1}$！',
        diagnostics: {
          missed_condition: '平衡阻力不足需增大倾角。',
          wrong_model: '纵轴是 $a$ 不是 $F$，斜率是 $1/m$。',
          tool_conversion_stuck: '$a/F = 1/m \\implies \\text{kg}^{-1}$。',
          calculation_slip: '注意负一次方。',
        },
      },
    ],
    closingSummary: [
      '第一，光电门测瞬时速度时遮光片越窄越准。',
      '第二，$a\\text{-}F$ 图有正横截距代表平衡阻力不足，应增大倾角。',
      '第三，$a\\text{-}F$ 图斜率等于质量的倒数，单位是 $\\text{kg}^{-1}$。',
    ],
    variantQuestion: '如果图乙直线改为与纵轴正半轴相交（$F=0$ 时 $a>0$），原因是什么？',
  },
}
