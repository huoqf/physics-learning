import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2025_06: GaokaoProblem = {
  id: 'prob-2025-hubei-06',
  subject: 'physics',
  year: 2025,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 6,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '等速率等倾角正反斜抛网球刚好掠网求倾角正切',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与动力学',
  knowledgeIds: ['mechanics-5-3', 'mechanics-5-2'],
  masterModelId: 'model-projectile-motion',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2025年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P4–P5',
  stem:
    '某网球运动员两次击球时，击球点离网的水平距离均为 $L$，离地高度分别为 $\\frac{L}{2}$、$L$，网球离开球拍瞬间的速度大小相等，方向分别斜向上、斜向下，且与水平方向夹角均为 $\\theta$。击球后网球均刚好直接掠过球网，运动轨迹平面与球网垂直，忽略空气阻力，$\\tan\\theta$ 的值为（　　）\n\n' +
    'A. $\\frac{1}{2}$\n' +
    'B. $\\frac{1}{3}$\n' +
    'C. $\\frac{1}{4}$\n' +
    'D. $\\frac{1}{6}$',
  officialAnswer: 'C',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025年高考物理试卷（湖北）（解析卷）.docx（P4–P5）+ 公开原卷交叉核对 + 斜抛运动分解两式相减独立验算确认。',
  targetAnimation: {
    animId: 'anim-oblique-throw',
    presetParams: { v0: 20, angle: 15, g: 9.8, advancedMode: 0 },
    presetDescription:
      '载入斜抛运动仿真（取约 14° 近 tanθ=1/4 倾角），对比水平匀速与竖直匀变速正交分解',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '斜抛运动正交分解（水平匀速 + 竖直匀变速）',
          textbookModule: '必修二 · 抛体运动',
          coreIdea:
            '水平方向 $x = (v_0\\cos\\theta)t$；竖直方向以向下为正时，位移方程统一写作 $\\Delta y = v_{y0}t + \\frac{1}{2}gt^2$（斜向下 $v_{y0}=+v_0\\sin\\theta$，斜向上 $v_{y0}=-v_0\\sin\\theta$）。',
          knowledgeId: 'mechanics-5-3',
          animId: 'anim-oblique-throw',
          animParams: { v0: 20, angle: 15, g: 9.8, advancedMode: 0 },
          animLabel: '打开斜抛运动仿真',
        },
        {
          name: '抛体运动的等时性与对称消元',
          textbookModule: '必修二 · 抛体运动',
          coreIdea:
            '两次击球的水平位移 $L$ 和水平分速度 $v_0\\cos\\theta$ 均相同，因此到达球网的飞行时间 $t$ 完全相等，两式直接相减即可同时消去未知网高 $h$ 和自由落体项 $\\frac{1}{2}gt^2$！',
          knowledgeId: 'mechanics-5-2',
        },
      ],
      stitchingPoints: [
        '虽然题干未给出球网高度 $h$、初速度大小 $v_0$ 和重力加速度 $g$，但两球过网时间 $t$ 相同，两式竖直位移一减直接把 $h$ 与 $\\frac{1}{2}gt^2$ 全部消光！',
      ],
      disguises: [
        '很容易把“斜向上从 $\\frac{L}{2}$ 处击出”和“斜向下从 $L$ 处击出”的竖直位移正负号写反，导致多出一个负号或分母少乘 $2$（误选 A：$\\frac{1}{2}$）。',
      ],
    },
    conditionTable: [
      {
        signal: '水平距离均为 $L$，初速率相等且倾角均为 $\\theta$',
        triggeredModel: '水平匀速直线运动',
        hiddenTrap: '无论斜向上还是斜向下，水平分速度都是 $v_x = v_0\\cos\\theta$',
        firstAction: '立刻写出共同飞行时间 $t = \\frac{L}{v_0\\cos\\theta}$',
      },
      {
        signal: '分别从高 $\\frac{L}{2}$（斜向上）与高 $L$（斜向下）掠过高度 $h$ 的网',
        triggeredModel: '竖直方向匀加速（以向下为正）',
        hiddenTrap: '斜向上击球时初速度竖直分量为 $-v_0\\sin\\theta$，斜向下时为 $+v_0\\sin\\theta$',
        firstAction: '设网高 $h$，分别列 $L - h = v_0\\sin\\theta\\cdot t + \\frac{1}{2}gt^2$ 与 $\\frac{L}{2} - h = -v_0\\sin\\theta\\cdot t + \\frac{1}{2}gt^2$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '锁定两球到达球网的时间 t 完全相同',
        scorePoint: '等时性条件',
        derivation:
          '两次击球水平位移均为 $L$，水平方向分速度均为 $v_x = v_0\\cos\\theta$，故两次击球后到达球网的时间相同：\n' +
          '$$t = \\frac{L}{v_0\\cos\\theta}$$',
      },
      {
        id: 'step-2',
        title: '胜负手：两式竖直位移方程直接相减消去 h 与 g',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '题目同时藏了网高 $h$、初速度 $v_0$ 和重力加速度 $g$ 三个未知量，别慌着分别求解！以向下为正列出两个竖直位移方程，直接相减就能一次把 $h$ 和 $\\frac{1}{2}gt^2$ 消干净。',
        derivation:
          '设球网高度为 $h$，取竖直向下为正方向。\n' +
          '斜向下（从高度 $L$ 处）击出的球：\n' +
          '$$L - h = v_0\\sin\\theta\\cdot t + \\frac{1}{2}gt^2$$\n' +
          '斜向上（从高度 $\\frac{L}{2}$ 处）击出的球：\n' +
          '$$\\frac{L}{2} - h = -v_0\\sin\\theta\\cdot t + \\frac{1}{2}gt^2$$\n' +
          '两式相减得：\n' +
          '$$\\frac{L}{2} = 2v_0\\sin\\theta\\cdot t$$\n' +
          '将 $t = \\frac{L}{v_0\\cos\\theta}$ 代入，得：\n' +
          '$$\\frac{L}{2} = 2L\\tan\\theta \\implies \\tan\\theta = \\frac{1}{4}$$\n' +
          '故选项 C 正确。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '两次击球后到达球网的水平位移都是 $L$，水平分速度都是 $v_0\\cos\\theta$，它们的飞行时间 $t$ 有什么关系？',
      },
      {
        level: 2,
        stage: '统一正方向',
        prompt: '设球网高度为 $h$，统一取竖直向下为正，写出两球到达球网时的竖直位移方程（注意一球是 $+v_0\\sin\\theta$，另一球是 $-v_0\\sin\\theta$）。',
      },
      {
        level: 3,
        stage: '做差消元',
        prompt: '将两个方程相减，再把 $v_0 t = \\frac{L}{\\cos\\theta}$ 代入，别漏掉系数 $2$！',
      },
    ],
    microVariant: {
      title: '微变式：若两击球点高度差为 L',
      statement: '保持其他条件不变，若两次击球高度分别改为 $\\frac{L}{2}$ 与 $\\frac{3L}{2}$，则 $\\tan\\theta$ 为多少？',
      oralRequirement: '口述两式相减后的高度差与 $\\tan\\theta$ 的关系。',
      referenceApproach:
        '两式相减得高度差 $L = 2L\\tan\\theta$，故 $\\tan\\theta = \\frac{1}{2}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道斜抛网球题没有给 $v_0$、没有给网高 $h$，甚至没给 $g$，但解起来超级爽！先问你：两次击球从离拍到过网，飞行时间 $t$ 相等吗？等于什么？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '确认水平等时性',
        prompt: '两次击球水平距离都是 $L$，速率相同且与水平夹角都是 $\\theta$，过网时间 $t$ 相等吗？怎么表示？',
        expectedKeywords: ['L', 'cos'],
        successFeedback: '非常稳！$t = \\frac{L}{v_0\\cos\\theta}$，两球同时刻过网。',
        diagnostics: {
          missed_condition: '无论是斜向上还是斜向下，水平分速度都是 $v_0\\cos\\theta$。',
          wrong_model: '抛体运动水平方向不受力，做匀速直线运动。',
          tool_conversion_stuck: '用“水平距离 ÷ 水平分速度”写出 $t$。',
          calculation_slip: '核对三角函数：水平分量用 $\\cos\\theta$。',
        },
      },
      {
        id: 'cp-2',
        title: '两式相减求 tanθ',
        prompt: '两式相减消去 $h$ 和 $\\frac{1}{2}gt^2$ 后得到 $\\frac{L}{2} = 2v_0\\sin\\theta\\cdot t$。代入 $t$ 算出 $\\tan\\theta$ 是多少？选哪项？',
        expectedKeywords: ['1/4', 'C'],
        successFeedback: '漂亮通关！$\\frac{L}{2} = 2L\\tan\\theta \\implies \\tan\\theta = \\frac{1}{4}$，选 C！',
        diagnostics: {
          missed_condition: '注意是 $+v_0\\sin\\theta\\cdot t$ 减去 $-v_0\\sin\\theta\\cdot t$，结果有系数 $2$！',
          wrong_model: '两球高度差 $\\frac{L}{2} = 2v_0\\sin\\theta\\cdot t$，而 $v_0 t = \\frac{L}{\\cos\\theta}$。',
          tool_conversion_stuck: '把 $v_0\\sin\\theta\\cdot\\frac{L}{v_0\\cos\\theta}$ 化简成 $L\\tan\\theta$。',
          calculation_slip: '核对系数：$\\frac{1}{2} \\div 2 = \\frac{1}{4}$，不是 $\\frac{1}{2}$。',
        },
      },
    ],
    closingSummary: [
      '第一，抛体运动只要水平距离与水平分速度相同，运动时间 $t$ 就相同。',
      '第二，斜向上与斜向下对称击球时，统一竖直正方向后两式相减，能同时消去网高 $h$ 和重力项 $\\frac{1}{2}gt^2$。',
      '第三，最后务必看清做差后的系数 $2$，别把 $1/4$ 误写成 $1/2$。',
    ],
    variantQuestion: '若两击球点高度改为 $\\frac{L}{2}$ 和 $\\frac{3L}{2}$，口述 $\\tan\\theta$ 的值是多少？',
  },
}
