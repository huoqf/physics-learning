import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2025_02: GaokaoProblem = {
  id: 'prob-2025-hunan-02',
  subject: 'physics',
  year: 2025,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 2,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '光滑斜面上滑过程水平/竖直分速度随分位移图像判别',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-2-4', 'mechanics-4-6'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2025年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P1–P2',
  diagramId: 'prob-2025-hunan-02',
  stem:
    '如图，物块以某一初速度滑上足够长的固定光滑斜面，物块的水平位移、竖直位移、水平速度、竖直速度分别用 $x$、$y$、$v_x$、$v_y$ 表示。物块向上运动过程中，下列图像可能正确的是（　　）\n\n' +
    'A. $v_x\\text{-}x$ 图像为向下倾斜的直线\n' +
    'B. $v_x\\text{-}x$ 图像为过原点向上倾斜的直线\n' +
    'C. $v_y\\text{-}y$ 图像为向下凹（开口向左/下凸向外侧）减小的曲线\n' +
    'D. $v_y\\text{-}y$ 图像为向下倾斜的直线',
  officialAnswer: 'C',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖南卷教师版 .pdf（P1–P2）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-inclined-plane',
    presetParams: { theta: 30, mu: 0, m: 2, showDecomposition: 1, mode: 0 },
    presetDescription: '载入光滑斜面受力分解动画，观察加速度沿斜面向下及在水平/竖直方向的恒定分量',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '光滑斜面匀减速运动与正交分解',
          textbookModule: '必修一 · 牛顿第二定律与运动的合成分解',
          coreIdea: '物块沿光滑斜面向上做加速度大小为 $a = g\\sin\\theta$ 的匀减速直线运动，其在水平和竖直方向的分运动均为匀减速直线运动。',
          knowledgeId: 'mechanics-4-6',
          animId: 'anim-inclined-plane',
          animParams: { theta: 30, mu: 0, m: 2, showDecomposition: 1, mode: 0 },
          animLabel: '打开斜面模型动画',
        },
        {
          name: '速度-位移公式与图像形态',
          textbookModule: '必修一 · 匀变速直线运动的速度与位移关系',
          coreIdea: '由 $v^2 - v_0^2 = -2ax$ 可得 $v = \\sqrt{v_0^2 - 2ax}$，因此 $v\\text{-}x$ 图线不是直线而是抛物线的一支（开口向左、上凸递减）。',
          knowledgeId: 'mechanics-2-4',
        },
      ],
      stitchingPoints: [
        '把斜面匀减速直线运动投影到 $x$、$y$ 轴，得到两个分方向各自的 $v^2\\text{-}x$ 线性关系，再开方判别 $v\\text{-}x$ 和 $v\\text{-}y$ 曲线的凹凸性。',
      ],
      disguises: [
        'A、D 项故意画出看似整齐的“直线”，诱导学生把 $v\\text{-}t$ 图像误套用到 $v\\text{-}x$、$v\\text{-}y$ 图像上。',
      ],
    },
    conditionTable: [
      {
        signal: '滑上足够长的固定光滑斜面，向上运动',
        triggeredModel: '恒加速度匀减速运动',
        hiddenTrap: '水平与竖直方向都不是匀速，而是都有恒定的负加速度分量',
        firstAction: '写出 $a_x = a\\cos\\theta$、$a_y = a\\sin\\theta$',
      },
      {
        signal: '图像纵轴为 $v_x$ 或 $v_y$，横轴为 $x$ 或 $y$',
        triggeredModel: '速度-位移公式 $v^2 - v_0^2 = 2ax$',
        hiddenTrap: '混淆 $v\\text{-}t$ 线性图像与 $v\\text{-}x$ 平方根曲线',
        firstAction: '先写 $v_x^2 = v_{0x}^2 - 2a_x x$ 和 $v_y^2 = v_{0y}^2 - 2a_y y$，再判断单调性与凹凸性',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '建立水平与竖直分方向的速度-位移关系',
        scorePoint: '2 分',
        derivation:
          '设斜面倾角为 $\\theta$、初速度为 $v_0$，物块沿斜面向上做匀减速直线运动，加速度大小为 $a = g\\sin\\theta$。\n' +
          '水平分方向：初速度 $v_{0x} = v_0\\cos\\theta$，加速度大小 $a_x = a\\cos\\theta$，故：\n' +
          '$$v_x^2 - v_{0x}^2 = -2a_x x \\implies v_x = \\sqrt{(v_0\\cos\\theta)^2 - 2a\\cos\\theta \\cdot x}$$\n' +
          '竖直分方向：初速度 $v_{0y} = v_0\\sin\\theta$，加速度大小 $a_y = a\\sin\\theta$，故：\n' +
          '$$v_y^2 - v_{0y}^2 = -2a_y y \\implies v_y = \\sqrt{(v_0\\sin\\theta)^2 - 2a\\sin\\theta \\cdot y}$$',
      },
      {
        id: 'step-2',
        title: '胜负手：由平方关系判断曲线形状并排除直线选项',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '不要靠直觉看哪条线顺眼！看到纵轴是 $v$、横轴是位移，立刻检查是不是 $v^2$ 与位移成一次函数，从而判断 $v$ 随位移是越来越陡地下降的抛物线。',
        derivation:
          '由上式可知，$v_x$ 随 $x$ 增大而减小，且不是线性关系，图像为开口向左的抛物线在第一象限的部分，排除 A、B；\n' +
          '同理，$v_y$ 随 $y$ 增大而减小，为开口向左的抛物线（上凸递减，越接近最高点下降越陡），故 C 正确、D 错误。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '运动分解',
        prompt: '物块沿光滑斜面向上做匀减速直线运动，它的水平分运动和竖直分运动各是什么运动？',
      },
      {
        level: 2,
        stage: '列关系式',
        prompt: '已知分方向的初速度和恒定加速度，写出 $v_y$ 与 $y$ 之间的函数关系式。',
      },
      {
        level: 3,
        stage: '图像辨形',
        prompt: '在 $v_y = \\sqrt{v_{0y}^2 - 2a_y y}$ 中，图像是直线还是抛物线的一部分？随 $y$ 增大是变缓还是变陡？',
      },
    ],
    microVariant: {
      title: '微变式：改画 v_y²-y 图像',
      statement: '若将题中纵轴改为 $v_y^2$，横轴仍为 $y$，物块上滑过程的 $v_y^2\\text{-}y$ 图像是什么形状？斜率表示什么？',
      oralRequirement: '口述图线形状与斜率的物理意义。',
      referenceApproach:
        '由 $v_y^2 = v_{0y}^2 - 2a_y y$ 可知，$v_y^2\\text{-}y$ 图像是一条向下倾斜的直线，斜率为 $-2a_y = -2g\\sin^2\\theta$。',
    },
  },
  coachScript: {
    openingMessage:
      '注意横轴不是时间 $t$，而是位移 $x$、$y$！我们先把斜面运动分解到水平和竖直方向，再写函数关系。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '写出分速度与分位移的关系式',
        prompt: '物块沿光滑斜面上滑时，竖直方向是匀减速运动。请写出 $v_y^2$ 与竖直位移 $y$ 的关系式。',
        expectedKeywords: ['v_0y', '2a_y', 'y', 'vy^2'],
        successFeedback: '对！$v_y^2 = v_{0y}^2 - 2a_y y$，开方后就不是直线了。',
        diagnostics: {
          missed_condition: '横轴是位移 $y$ 不是时间 $t$，不能套用 $v = v_0 - at$。',
          wrong_model: '斜面有恒定加速度，竖直方向加速度 $a_y = g\\sin^2\\theta$ 不为零。',
          tool_conversion_stuck: '套用匀变速运动无时间公式 $v^2 - v_0^2 = -2ay$。',
          calculation_slip: '向上减速，位移项前面应为负号。',
        },
      },
      {
        id: 'cp-2',
        title: '选出正确图像',
        prompt: '由 $v_y = \\sqrt{v_{0y}^2 - 2a_y y}$ 判断，随着 $y$ 增大，图线是直线还是向外凸的下降曲线？选哪项？',
        expectedKeywords: ['曲线', 'C'],
        successFeedback: '通关！随 $y$ 增大 $v_y$ 按抛物线下降且斜率越来越陡，故选 C。',
        diagnostics: {
          missed_condition: '选项 A、D 都是直线，只有 C 是递减的抛物线一支。',
          wrong_model: '开口向左的抛物线在接近 $y$ 轴截距时变陡，不是变缓。',
          tool_conversion_stuck: '在 $v^2 = c - ky$ 中，当 $v \\to 0$ 时 $\\frac{dv}{dy} = -\\frac{k}{2v} \\to -\\infty$，说明越靠右越陡。',
          calculation_slip: '核对选项字母为 C。',
        },
      },
    ],
    closingSummary: [
      '第一，审图像题第一步永远先看横纵坐标：横轴是位移 $x/y$ 时，匀变速对应的是 $v^2\\text{-}x$ 直线而不是 $v\\text{-}x$ 直线。',
      '第二，斜面上匀变速运动分解到水平和竖直方向，依然是各自的匀变速直线运动。',
      '第三，$v = \\sqrt{v_0^2 - 2ax}$ 的图像在第一象限是一条向下越来越陡（上凸递减）的抛物线弧。',
    ],
    variantQuestion:
      '如果把纵轴改成 $v_y^2$，此时 $v_y^2\\text{-}y$ 图像的斜率等于什么？',
  },
}
