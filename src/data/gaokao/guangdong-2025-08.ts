import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2025_08: GaokaoProblem = {
  id: 'prob-2025-guangdong-08',
  subject: 'physics',
  year: 2025,
  province: '广东',
  paper: '广东卷',
  questionNumber: 8,
  totalScore: 6,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '光滑冰坑内壁水平面圆锥摆式匀速圆周运动',
  topic: 'circular-gravitation',
  topicLabel: '圆周与万有引力',
  knowledgeIds: ['mechanics-5-5', 'mechanics-5-7'],
  masterModelId: 'model-circular-critical',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2025年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P5–P6',
  diagramId: 'prob-2025-guangdong-08',
  stem:
    '将可视为质点的小球沿光滑冰坑内壁推出，使小球在水平面内做匀速圆周运动，如图所示。已知圆周运动半径 $R$ 为 $0.4\\text{ m}$，小球所在位置处的切面与水平面夹角 $\\theta$ 为 $45^\\circ$，小球质量为 $0.1\\text{ kg}$，重力加速度 $g$ 取 $10\\text{ m/s}^2$。关于该小球，下列说法正确的有（　　）\n\n' +
    'A. 角速度为 $5\\text{ rad/s}$\n' +
    'B. 线速度大小为 $4\\text{ m/s}$\n' +
    'C. 向心加速度大小为 $10\\text{ m/s}^2$\n' +
    'D. 所受支持力大小为 $1\\text{ N}$',
  officialAnswer: 'AC',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 广东卷教师版 .pdf（P5–P6）+ 原扫描参考答案卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-circular-models',
    presetParams: { modelMode: 1, omega: 5, L: 0.6, r: 0.4, mu: 0 },
    presetDescription: '载入圆锥摆/圆盘圆周运动模型，观察倾斜支持力与重力合成提供水平向心力的图景',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '光滑曲面水平匀速圆周（等效圆锥摆）',
          textbookModule: '必修二 · 向心力与向心加速度',
          coreIdea: '小球受重力 $mg$ 与垂直于切面的支持力 $N$，合力水平指向圆心：$F_{\\text{向}} = mg\\tan\\theta = m\\omega^2 R = ma_n$。',
          knowledgeId: 'mechanics-5-7',
          animId: 'anim-circular-models',
          animParams: { modelMode: 1, omega: 5, L: 0.6, r: 0.4, mu: 0 },
          animLabel: '打开圆周模型动画',
        },
      ],
      stitchingPoints: [
        '曲面某处的切面倾角 $\\theta = 45^\\circ$ 等价于局部倾斜轨道，直接代入 $\\tan 45^\\circ = 1$ 与 $\\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$ 算出全部四个物理量。',
      ],
      disguises: [
        'D 项写支持力为 $1\\text{ N}$（正好等于重力 $mg$），诱骗学生误将水平面支持力公式套用到倾斜曲面。',
      ],
    },
    conditionTable: [
      {
        signal: '光滑冰坑内壁，水平面内匀速圆周运动',
        triggeredModel: '重力与支持力的合力提供水平向心力',
        hiddenTrap: '圆心在水平面内，合力方向水平而非沿切面',
        firstAction: '竖直平衡 $N\\cos\\theta = mg$，水平向心 $N\\sin\\theta = mg\\tan\\theta = m\\omega^2 R$',
      },
      {
        signal: '$R = 0.4\\text{ m}, \\theta = 45^\\circ, m = 0.1\\text{ kg}, g = 10\\text{ m/s}^2$',
        triggeredModel: '圆周运动公式代入',
        hiddenTrap: '注意算完 $\\omega = 5\\text{ rad/s}$ 后，$v = \\omega R = 2\\text{ m/s}$ 不是 $4\\text{ m/s}$',
        firstAction: '一次算出 $a_n = 10\\text{ m/s}^2$、$\\omega = 5\\text{ rad/s}$、$v = 2\\text{ m/s}$、$N = \\sqrt{2}\\text{ N}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：正交分解支持力，一次算出 a_n、ω、v、N',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '光滑曲面圆周运动的唯一铁律是“竖直平衡、水平提供向心力”，切面倾角 $45^\\circ$ 让 $\\tan 45^\\circ = 1$，计算量瞬间归零！',
        derivation:
          '小球在水平面内做匀速圆周运动，受竖直向下的重力 $mg$ 和垂直切面斜向上的支持力 $N$。\n' +
          '竖直方向平衡：$N\\cos 45^\\circ = mg \\implies N = \\frac{mg}{\\cos 45^\\circ} = \\sqrt{2}mg = \\sqrt{2}\\,\\text{N}$，D 错误。\n' +
          '水平方向提供向心力：$F_{\\text{向}} = mg\\tan 45^\\circ = mg = 1\\,\\text{N}$。\n' +
          '向心加速度：$a_n = \\frac{F_{\\text{向}}}{m} = g\\tan 45^\\circ = 10\\,\\text{m/s}^2$，C 正确。\n' +
          '角速度：由 $a_n = \\omega^2 R$ 得 $\\omega = \\sqrt{\\frac{10}{0.4}}\\,\\text{rad/s} = 5\\,\\text{rad/s}$，A 正确。\n' +
          '线速度：$v = \\omega R = 5 \\times 0.4\\,\\text{m/s} = 2\\,\\text{m/s}$，B 错误。\n' +
          '故选 AC。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '受力分解',
        prompt: '小球在水平面内转圈，圆心在水平方向。支持力 $N$ 的竖直分力与水平分力各等于什么？',
      },
      {
        level: 2,
        stage: '算加速度与角速度',
        prompt: '已知 $\\theta = 45^\\circ$，向心加速度 $a_n = g\\tan\\theta$ 是多少？再用 $a_n = \\omega^2 R$ 求 $\\omega$。',
      },
      {
        level: 3,
        stage: '算线速度与支持力',
        prompt: '用 $v = \\omega R$ 和 $N = mg/\\cos 45^\\circ$ 逐项排除 B、D。',
      },
    ],
    microVariant: {
      title: '微变式：若小球升高到切面倾角更大的位置',
      statement: '若在光滑碗状冰坑中，小球在更高位置（切面倾角 $\\theta$ 更大、半径 $R$ 更大）仍做水平匀速圆周运动，其角速度 $\\omega$ 与支持力 $N$ 如何变化？',
      oralRequirement: '口述判断依据。',
      referenceApproach:
        '支持力 $N = \\frac{mg}{\\cos\\theta}$ 一定增大；对于常见抛物面/圆球面内壁，圆周运动半径增大而等效摆高 $h = R/\\tan\\theta$ 减小，角速度 $\\omega = \\sqrt{g/h}$ 增大。',
    },
  },
  coachScript: {
    openingMessage:
      '这道多选题是标准的“等效圆锥摆”送分题！抓住切面倾角 $\\theta = 45^\\circ$，一次算完四个选项。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '算向心加速度与角速度',
        prompt: '由 $mg\\tan 45^\\circ = ma_n = m\\omega^2 R$（$R=0.4\\text{ m}, g=10\\text{ m/s}^2$），算出 $a_n$ 和 $\\omega$。',
        expectedKeywords: ['10', '5'],
        successFeedback: '精准！$a_n = 10\\text{ m/s}^2$，$\\omega = 5\\text{ rad/s}$。',
        diagnostics: {
          missed_condition: '圆心在水平面内，所以合力沿水平方向为 $mg\\tan\\theta$。',
          wrong_model: '不要把支持力误等于 $mg$，而是 $N\\cos\\theta = mg$。',
          tool_conversion_stuck: '$\\omega = \\sqrt{a_n / R} = \\sqrt{10 / 0.4} = \\sqrt{25} = 5$。',
          calculation_slip: '$10 / 0.4 = 25$，开方得 $5$。',
        },
      },
      {
        id: 'cp-2',
        title: '核验 B、D 并选选项',
        prompt: '算出线速度 $v = \\omega R$ 和支持力 $N = \\frac{mg}{\\cos 45^\\circ}$，最终选哪两项？',
        expectedKeywords: ['AC'],
        successFeedback: '通关！$v = 2\\text{ m/s}$、$N = \\sqrt{2}\\text{ N}$，故选 AC！',
        diagnostics: {
          missed_condition: '质量 $m = 0.1\\text{ kg}$，故重力 $mg = 1\\text{ N}$。',
          wrong_model: '倾斜支持力大于重力：$N = mg/\\cos 45^\\circ = \\sqrt{2}\\text{ N}$。',
          tool_conversion_stuck: '$v = 5 \\times 0.4 = 2\\text{ m/s}$。',
          calculation_slip: '核对选项字母为 AC。',
        },
      },
    ],
    closingSummary: [
      '第一，水平面内光滑曲面圆周运动等效于圆锥摆：合力 $mg\\tan\\theta$ 提供向心力。',
      '第二，支持力 $N = mg/\\cos\\theta$ 永远大于重力 $mg$。',
      '第三，算出 $a_n$ 后顺手核验 $\\omega$ 与 $v = \\omega R$，一步不漏。',
    ],
    variantQuestion:
      '如果小球质量增大为原来的 $2$ 倍，在同一高度沿冰坑内壁做水平匀速圆周运动，其角速度 $\\omega$ 会改变吗？',
  },
}
