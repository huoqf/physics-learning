import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2023_07: GaokaoProblem = {
  id: 'prob-2023-hubei-07',
  subject: 'physics',
  year: 2023,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 7,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '简谐横波中两质点相位差与振动图像判定',
  topic: 'vibration-modern-experiment',
  topicLabel: '机械振动与机械波',
  knowledgeIds: ['vibration-2-1', 'vibration-1-1'],
  masterModelId: 'model-harmonic-wave',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2023年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P7–P8',
  diagramId: 'prob-2023-hubei-07',
  stem:
    '一列简谐横波沿 $x$ 轴正向传播，波长为 $100\\,\\text{cm}$，振幅为 $8\\,\\text{cm}$。介质中有 $a$ 和 $b$ 两个质点，其平衡位置分别位于 $x = -\\frac{40}{3}\\,\\text{cm}$ 和 $x = 120\\,\\text{cm}$ 处。某时刻 $b$ 质点的位移为 $y = 4\\,\\text{cm}$，且向 $y$ 轴正方向运动。从该时刻开始计时，$a$ 质点的振动图像为（ ）',
  officialAnswer:
    'A（$t = 0$ 时刻 $y_a = +4\\,\\text{cm}$，且向 $y$ 轴负方向运动）',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '2023 年湖北高考物理第 7 题，经文档页面渲染逐页核阅本地 2023 湖北卷解析卷 .docx（P7–P8）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-mechanical-wave',
    presetParams: { A: 2, f: 1, v: 2, mode: 0, showLinks: 1, showLambda: 1 },
    presetDescription:
      '载入机械波的形成与传播仿真，观察沿 $+x$ 方向传播时前侧质点相位超前、后侧质点相位滞后的关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '机械波空间相位差与传播方向',
          textbookModule: '选择性必修一 · 机械波',
          coreIdea:
            '沿波传播方向，先振动的质点相位超前。两质点间距 $\\Delta x$ 对应的相位差为 $\\Delta \\varphi = \\frac{\\Delta x}{\\lambda}\\cdot 2\\pi$。',
          knowledgeId: 'vibration-2-1',
          animId: 'anim-mechanical-wave',
          animParams: { A: 2, f: 1, v: 2, mode: 0, showLinks: 1, showLambda: 1 },
          animLabel: '打开机械波传播动画',
        },
        {
          name: '简谐运动初相位与 $y\\text{-}t$ 图像起点',
          textbookModule: '选择性必修一 · 机械振动',
          coreIdea:
            '由 $y = A\\sin(\\omega t + \\varphi)$ 在 $t=0$ 时刻的位移值与速度方向（斜率正负）唯一确定初相位与振动图像起点。',
          knowledgeId: 'vibration-1-1',
        },
      ],
      stitchingPoints: [
        '用“间距化波长倍分 + 去整周期余 $\\frac{1}{3}\\lambda$”把 $a$、$b$ 跨坐标轴的距离转成相位超前量 $\\frac{2\\pi}{3}$，再落回 $a$ 的振动图像起点与切线斜率。',
      ],
      disguises: [
        '四个选项的振动图像振幅都是 $8\\,\\text{cm}$、起点都在 $\\pm 4\\,\\text{cm}$，只靠“正负号”和“上升/下降趋势”区分，专门抓方向判断错误。',
      ],
    },
    conditionTable: [
      {
        signal: '$x_a = -\\frac{40}{3}\\,\\text{cm}$，$x_b = 120\\,\\text{cm}$，$\\lambda = 100\\,\\text{cm}$',
        triggeredModel: '跨原点求间距 $\\Delta x = x_b - x_a$',
        hiddenTrap: '务必做减法 $120 - (-\\frac{40}{3}) = \\frac{400}{3}\\,\\text{cm}$，切勿漏负号写成 $120 - \\frac{40}{3}$',
        firstAction: '化为波长倍数：$\\Delta x = \\frac{4}{3}\\lambda = \\lambda + \\frac{1}{3}\\lambda$',
      },
      {
        signal: '波沿 $+x$ 传播；某时刻 $b$ 点 $y_b = 4\\,\\text{cm}$ 且向上运动',
        triggeredModel: '确定 $b$ 点初相位并加 $\\frac{2\\pi}{3}$ 得 $a$ 点初相位',
        hiddenTrap: '$b$ 在 $a$ 的下游，所以是 $a$ 的相位超前 $b$，即 $\\varphi_a = \\varphi_b + \\frac{2\\pi}{3}$，不能反过来减',
        firstAction: '写 $\\varphi_b = \\frac{\\pi}{6}$，算 $\\varphi_a = \\frac{5\\pi}{6}$，判定 $a$ 在 $y = +4\\,\\text{cm}$ 且向下运动',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '计算 a、b 间距并折算为相位差',
        scorePoint: '2 分',
        derivation:
          '两质点平衡位置间距为：\n$$\\Delta x = x_b - x_a = 120 - \\left(-\\frac{40}{3}\\right) = \\frac{400}{3}\\,\\text{cm} = \\frac{4}{3}\\lambda$$\n因相隔整数个波长 $\\lambda$ 的两质点振动完全同步，去掉 $1$ 个完整波长后，有效间距为 $\\frac{1}{3}\\lambda$，对应相位差：\n$$\\Delta \\varphi = \\frac{\\frac{1}{3}\\lambda}{\\lambda}\\cdot 2\\pi = \\frac{2\\pi}{3}$$',
      },
      {
        id: 'step-2',
        title: '胜负手：由波的传播方向确定谁超前，并用相位圆定 a 点起点与斜率',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '分数坐标 $x = -\\frac{40}{3}\\,\\text{cm}$ 画波形容易画歪，而用相位 $y = A\\sin(\\omega t + \\varphi)$ 计算只需一步加法：上游 $a$ 先振动故相位超前，算出的 $\\varphi_a$ 直接告诉你起点高度和升降方向。',
        derivation:
          '设某时刻 $b$ 质点的振动相位为 $\\varphi_b$，由 $y_b = A\\sin\\varphi_b$ 得 $4 = 8\\sin\\varphi_b$，即 $\\sin\\varphi_b = \\frac{1}{2}$。因 $b$ 向 $y$ 轴正方向运动（斜率为正），故 $\\varphi_b = \\frac{\\pi}{6}$（舍去 $\\frac{5\\pi}{6}$）。\n\n波沿 $x$ 轴正向传播，$a$ 在 $b$ 的上游，故 $a$ 的相位超前 $b$：\n$$\\varphi_a = \\varphi_b + \\frac{2\\pi}{3} = \\frac{\\pi}{6} + \\frac{2\\pi}{3} = \\frac{5\\pi}{6}$$\n因此计时初刻（$t = 0$），$a$ 质点的位移为：\n$$y_a = 8\\sin\\frac{5\\pi}{6} = +4\\,\\text{cm}$$\n且相位在 $(\\frac{\\pi}{2},\\,\\pi)$ 区间内，$\\cos\\varphi_a < 0$，即 $a$ 质点正从 $+4\\,\\text{cm}$ 向 $y$ 轴负方向（平衡位置）运动。对照四个图像，A 项起点为 $+4\\,\\text{cm}$ 且先向下减小，完全符合。故选 A。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先算 $a$ 和 $b$ 的距离 $\\Delta x = x_b - x_a$（注意 $x_a$ 是负数），它是波长 $100\\,\\text{cm}$ 的几倍？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '去掉整数个波长后剩 $\\frac{1}{3}\\lambda$，对应相位差 $\\frac{2\\pi}{3}$。波向右传，$a$ 的相位比 $b$ 超前还是滞后？',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '已知 $\\varphi_b = \\frac{\\pi}{6}$，算出 $\\varphi_a = \\frac{5\\pi}{6}$ 后，对应 $t=0$ 时位移是正还是负？接下来向上还是向下？',
      },
    ],
    microVariant: {
      title: '微变式：把波的传播方向改为沿 $x$ 轴负向',
      statement: '其余条件不变，若简谐横波沿 $x$ 轴负方向传播，$a$ 质点在计时初刻的位移和运动方向如何？',
      oralRequirement: '口述：相位差 $\\frac{2\\pi}{3}$ 应该加还是减？',
      referenceApproach:
        '波沿 $-x$ 传播时 $b$ 在 $a$ 的上游，$a$ 的相位滞后于 $b$，故 $\\varphi_a = \\frac{\\pi}{6} - \\frac{2\\pi}{3} = -\\frac{\\pi}{2}$。此时 $y_a = 8\\sin(-\\frac{\\pi}{2}) = -8\\,\\text{cm}$，即位于波谷（负向最大位移处）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道波动图像题给了带负号的分数坐标，直接画图容易偏。我们改用相位法：先算出 $a$、$b$ 相距多少个波长，再定相位差！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '间距化波长与相位差',
        prompt: '平衡位置 $x_a = -\\frac{40}{3}\\,\\text{cm}$、$x_b = 120\\,\\text{cm}$，间距 $\\Delta x$ 是波长 $100\\,\\text{cm}$ 的几倍？有效相位差是多少？',
        expectedKeywords: ['4/3', '1/3', '2π/3', '120°', '400/3'],
        successFeedback: '算得很准！$\\Delta x = \\frac{400}{3}\\,\\text{cm} = \\frac{4}{3}\\lambda$，去掉整波长余 $\\frac{1}{3}\\lambda$，对应相位差 $\\frac{2\\pi}{3}$（$120^\\circ$）。',
        diagnostics: {
          missed_condition: '留意 $x_a$ 在负半轴，跨原点距离要用 $120 - (-\\frac{40}{3})$。',
          wrong_model: '间距每差一个完整波长 $\\lambda$，对应相位差 $2\\pi$，振动状态完全相同。',
          tool_conversion_stuck: '先算 $120 + \\frac{40}{3} = \\frac{400}{3}\\,\\text{cm}$，再除以 $\\lambda = 100\\,\\text{cm}$。',
          calculation_slip: '$\\frac{1}{3} \\times 2\\pi = \\frac{2\\pi}{3}$，对应角度 $120^\\circ$。',
        },
      },
      {
        id: 'cp-2',
        title: '确定 a 点初相位与对应选项',
        prompt: '波向右传，$b$ 点在 $+4\\,\\text{cm}$ 且向上（$\\varphi_b = \\frac{\\pi}{6}$）。那么 $\\varphi_a$ 是多少？$t=0$ 时 $a$ 在哪、往哪动？选哪项？',
        expectedKeywords: ['A', '5π/6', '负', '向下', '4'],
        successFeedback: '漂亮通关！$a$ 超前 $b$，故 $\\varphi_a = \\frac{5\\pi}{6}$，得 $y_a = +4\\,\\text{cm}$ 且向 $-y$ 方向运动，对应图 A！',
        diagnostics: {
          missed_condition: '波沿 $+x$ 正向传播，左侧的 $a$ 先振动，所以 $\\varphi_a = \\varphi_b + \\frac{2\\pi}{3}$。',
          wrong_model: '正弦曲线过 $\\frac{5\\pi}{6}$（$150^\\circ$）时函数值为 $+\\frac{1}{2}$，但随后向 $\\pi$ 靠近，数值在减小（向下振动）。',
          tool_conversion_stuck: '算 $\\frac{\\pi}{6} + \\frac{2\\pi}{3} = \\frac{5\\pi}{6}$，然后分别看 $\\sin\\frac{5\\pi}{6}$ 和接下来角度变大时 $\\sin$ 值变大还是变小。',
          calculation_slip: '核对 $\\frac{1}{6} + \\frac{4}{6} = \\frac{5}{6}$，$8\\sin 150^\\circ = +4\\,\\text{cm}$。',
        },
      },
    ],
    closingSummary: [
      '处理分数坐标的机械波问题，优先用相位差 $\\Delta\\varphi = \\frac{\\Delta x}{\\lambda}\\cdot 2\\pi$ 替代手绘波形。',
      '波传播的方向决定谁超前：上游质点先振动，相位角更大。',
      '由初相位 $\\varphi$ 一步定图像起点：$\\sin\\varphi$ 定纵坐标正负，$\\cos\\varphi$ 定切线上升或下降。',
    ],
    variantQuestion: '在 $t=0$ 时刻，如果 $b$ 质点的位移同样是 $+4\\,\\text{cm}$ 但改为向 $y$ 轴负方向运动，那么 $a$ 质点的振动图像会变成哪一项？',
  },
}
