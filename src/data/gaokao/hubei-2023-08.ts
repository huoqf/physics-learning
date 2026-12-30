import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2023_08: GaokaoProblem = {
  id: 'prob-2023-hubei-08',
  subject: 'physics',
  year: 2023,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 8,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '正弦加速度 a-t 图像中的速度与位移分析',
  topic: 'kinematics-dynamics',
  topicLabel: '运动学图像',
  knowledgeIds: ['mechanics-2-4', 'mechanics-1-4'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2023年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P8',
  diagramId: 'prob-2023-hubei-08',
  stem:
    '$t = 0$ 时刻，质点 $P$ 从原点由静止开始做直线运动，其加速度 $a$ 随时间 $t$ 按图示的正弦曲线变化，周期为 $2t_0$。在 $0\\sim 3t_0$ 时间内，下列说法正确的是（ ）\n\nA. $t = 2t_0$ 时，$P$ 回到原点\nB. $t = 2t_0$ 时，$P$ 的运动速度最小\nC. $t = t_0$ 时，$P$ 到原点的距离最远\nD. $t = \\frac{3}{2}t_0$ 时，$P$ 的运动速度与 $t = \\frac{1}{2}t_0$ 时相同',
  officialAnswer: 'BD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '2023 年湖北高考物理第 8 题，经文档页面渲染逐页核阅本地 2023 湖北卷解析卷 .docx（P8）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-kinematics-advanced',
    presetParams: { v0: 0, a: 2.0, chartMode: 0, showAux: 1, showVectors: 1 },
    presetDescription:
      '载入运动学图像扩展仿真，结合面积表示变化量的思想理解 $a\\text{-}t$ 图像与速度变化量 $\\Delta v$ 的对应关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '$a\\text{-}t$ 图像与时间轴围成面积表示 $\\Delta v$',
          textbookModule: '必修一 · 运动的描述',
          coreIdea:
            '在 $a\\text{-}t$ 图像中，时间轴上方的面积对应速度增加量（正 $\\Delta v$），下方对应速度减小量（负 $\\Delta v$），结合对称性可直接比较任意两时刻的速度。',
          knowledgeId: 'mechanics-2-4',
          animId: 'anim-kinematics-advanced',
          animParams: { v0: 0, a: 2.0, chartMode: 0, showAux: 1, showVectors: 1 },
          animLabel: '打开运动学图像动画',
        },
      ],
      stitchingPoints: [
        '用“正弦半波对称面积相等”快速定位 $t = t_0$ 速度最大、$t = 2t_0$ 速度归零，从而判断全程速度始终非负、质点单向向前运动。',
      ],
      disguises: [
        '故意画出类似简谐运动的“正弦波”$a\\text{-}t$ 图，诱导学生错看成 $x\\text{-}t$ 图或 $v\\text{-}t$ 图，误以为 $t = 2t_0$ 时会回到原点或反向运动。',
      ],
    },
    conditionTable: [
      {
        signal: '$t = 0$ 从静止开始，正弦 $a\\text{-}t$ 图像周期为 $2t_0$',
        triggeredModel: '$a\\text{-}t$ 面积 $= \\Delta v$ 与正弦半波对称性',
        hiddenTrap: '加速度变负只意味着开始“减速”，只要速度还没降到 $0$，质点依然在朝正方向前进！',
        firstAction: '画出定性 $v\\text{-}t$ 趋势：$0\\to t_0$ 升到最大，$t_0\\to 2t_0$ 降回 $0$，$2t_0\\to 3t_0$ 再升',
      },
      {
        signal: '比较 $t = \\frac{1}{2}t_0$ 与 $t = \\frac{3}{2}t_0$ 的速度',
        triggeredModel: '区间面积抵消',
        hiddenTrap: '两时刻之间跨过零点 $t_0$，前一半为正面积、后一半为负面积，大小恰好相等',
        firstAction: '判定 $\\Delta v_{\\frac{1}{2}t_0 \\to \\frac{3}{2}t_0} = 0$，即两时刻速度相同',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：用 a-t 图像面积与对称性还原全程单向非负速度趋势',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '见到正弦 $a\\text{-}t$ 图千万别直接猜它“来回振动”。抓住“面积就是速度变化量”这一条高中基本工具，立刻看出 $0\\sim 2t_0$ 正负半波面积抵消、速度刚好归零，全程从没反向。',
        derivation:
          '由 $a\\text{-}t$ 图像与时间轴围成的面积表示速度变化量 $\\Delta v$，且质点初速度 $v_0 = 0$：\n- $0\\sim t_0$ 内，$a \\ge 0$，质点从静止沿正方向先做加速度增大的加速运动，再做加速度减小的加速运动，在 $t = t_0$ 时刻速度达到最大；\n- $t_0\\sim 2t_0$ 内，$a \\le 0$，因正弦曲线正、负半波面积大小相等，该段内速度从最大值减至 $v(2t_0) = 0$。整个 $0\\sim 2t_0$ 过程中速度始终非负，质点一直沿正方向前进；\n- $2t_0\\sim 3t_0$ 内，重复 $0\\sim t_0$ 的加速过程，质点继续沿正方向运动。\n\n据此逐项判断：\n- A、C 项：因质点始终沿正方向运动，不会回到原点，$3t_0$ 时离原点比 $t_0$ 时远得多，A、C 错误；\n- B 项：全程速度 $v \\ge 0$，且在 $t = 2t_0$ 时 $v = 0$，故此时速度最小，B 正确；\n- D 项：在 $\\frac{1}{2}t_0 \\sim \\frac{3}{2}t_0$ 时间内，时间轴上方的正面积与下方的负面积关于 $(t_0, 0)$ 中心对称、代数和为零，故 $\\Delta v = 0$，两时刻速度相同，D 正确。故选 BD。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先看清纵轴是加速度 $a$ 而不是速度 $v$！$a\\text{-}t$ 图线与时间轴围成的面积代表什么物理量？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '正弦波在 $0\\sim t_0$ 的正面积和 $t_0\\sim 2t_0$ 的负面积大小相等吗？那 $t = 2t_0$ 时速度是多少？',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '整个 $0\\sim 3t_0$ 过程中速度有没有变成负数？质点会不会往回走？再对比 $\\frac{1}{2}t_0$ 到 $\\frac{3}{2}t_0$ 的面积代数和。',
      },
    ],
    microVariant: {
      title: '微变式：改为余弦曲线 $a\\text{-}t$ 图像',
      statement: '若质点仍从静止开始，加速度改按余弦曲线变化（$t=0$ 时加速度最大为正，$t=\\frac{1}{2}t_0$ 时为零，$t=t_0$ 时为负最大），那 $t = 2t_0$ 时质点还会始终单向向前吗？',
      oralRequirement: '口述：$v\\text{-}t$ 图像会出现在时间轴下方吗？',
      referenceApproach:
        '会的！因为 $0\\sim \\frac{1}{2}t_0$ 积攒的正面积等于 $\\frac{1}{2}t_0\\sim t_0$ 的负面积，所以在 $t = t_0$ 时速度就归零了；接着 $t_0\\sim \\frac{3}{2}t_0$ 加速度仍为负，质点会反向加速向原点退回，变成往复运动。',
    },
  },
  coachScript: {
    openingMessage:
      '这道多选题最爱迷惑人的地方就是画了一条“正弦曲线”作为 $a\\text{-}t$ 图。记住：$a\\text{-}t$ 图像的面积代表速度变化量 $\\Delta v$。我们一步步还原速度变化！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '用面积确定关键时刻速度',
        prompt: '初速度为 $0$，结合正弦曲线对称性，$t = t_0$ 和 $t = 2t_0$ 时速度分别有什么特点？质点会回到原点吗？',
        expectedKeywords: ['最大', '0', '不会', '零'],
        successFeedback: '太对了！$t = t_0$ 时速度最大，$t = 2t_0$ 时正负面积抵消、速度减为 $0$；全程速度非负，质点一直向前走，绝不会回到原点！',
        diagnostics: {
          missed_condition: '注意质点从“静止”开始，且纵轴是加速度 $a$ 而不是位置 $x$。',
          wrong_model: '加速度变成负值只是说明开始减速，只要速度还没减到 $0$，它依然沿正方向前进。',
          tool_conversion_stuck: '把 $0\\sim t_0$ 的面积看作 $+S$，$t_0\\sim 2t_0$ 的面积看作 $-S$，相加得 $v(2t_0) = 0$。',
          calculation_slip: '核对一下：直到 $t = 2t_0$ 速度才刚好减到 $0$，没有任何时刻速度小于 $0$。',
        },
      },
      {
        id: 'cp-2',
        title: '锁定正确选项 BD',
        prompt: '看 $\\frac{1}{2}t_0 \\sim \\frac{3}{2}t_0$ 这一段的正负面积关系，两时刻速度相等吗？本题多选选哪两项？',
        expectedKeywords: ['BD', '相等', '相同'],
        successFeedback: '满分拿下！这段时间内正负面积对称抵消，$\\Delta v = 0$，两时刻速度相等。综合前面结论，正确选项是 BD！',
        diagnostics: {
          missed_condition: '这道题是多选题，别漏掉 B 项（$t=2t_0$ 时速度为 $0$ 即最小）。',
          wrong_model: '关于 $t = t_0$ 对称的两段（$\\frac{1}{2}t_0\\sim t_0$ 和 $t_0\\sim \\frac{3}{2}t_0$）面积大小相等、符号相反。',
          tool_conversion_stuck: '比较速度差直接算区间内的净面积：正四分之一波 + 负四分之一波 $= 0$。',
          calculation_slip: '再次检查 C 项：$t=t_0$ 是速度最大，不是距离最远（全程都在前进）。',
        },
      },
    ],
    closingSummary: [
      '看清纵轴再下笔：$a\\text{-}t$ 图像与时间轴围成的面积表示速度变化量 $\\Delta v$。',
      '加速度为负不等于反向运动，本题正负半波面积抵消，质点在 $0\\sim 3t_0$ 全程单向向前。',
      '判断两时刻速度是否相等，直接看它们之间的 $a\\text{-}t$ 图像净面积是否为零。',
    ],
    variantQuestion: '在 $0\\sim 3t_0$ 这段时间内，质点 $P$ 运动速度最大的时刻是哪几个？',
  },
}
