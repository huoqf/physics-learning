import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_03: GaokaoProblem = {
  id: 'prob-2026-shandong-03',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 3,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '麦克斯韦分子速率分布曲线与热力学第一定律辨析',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-1-4', 'thermodynamics-3-1'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P1–P2',
  diagramId: 'prob-2026-shandong-03',
  stem:
    '一定质量的理想气体由状态Ⅰ变化到状态Ⅱ，两种状态下气体分子的速率分布如图所示，图中 $f(v)$ 是速率 $v$ 附近单位速率区间内分子数占总分子数的百分比。下列说法正确的是（　　）\n\n' +
    'A. 气体一定从外界吸收热量\n' +
    'B. 气体中每个分子的速率都增加\n' +
    'C. 速率 $v_1$ 附近单位速率区间内的分子数增加\n' +
    'D. 气体中速率在 $v_1 \\sim v_2$ 区间的分子数占总分子数的比例减小',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P1–P2）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-maxwell-distribution',
    presetParams: { temperature1: 300, temperature2: 600, showCompare: 1 },
    presetDescription: '载入气体分子速率分布统计规律仿真，直观对比升温后曲线右移变平的特征',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '气体分子速率分布的统计规律',
          textbookModule: '选择性必修三 · 分子运动速率分布规律',
          coreIdea: '温度升高时，麦克斯韦分布曲线的峰值向速率更大的方向移动且峰值降低，曲线与横轴围成的总面积恒为 $1$；某一区间面积即表示该区间分子数占比。',
          knowledgeId: 'thermodynamics-1-4',
          animId: 'anim-maxwell-distribution',
          animParams: { temperature1: 300, temperature2: 600, showCompare: 1 },
          animLabel: '打开速率分布动画',
        },
        {
          name: '热力学第一定律 ΔU = Q + W',
          textbookModule: '选择性必修三 · 热力学第一定律',
          coreIdea: '温度升高仅表明理想气体内能增大（$\\Delta U > 0$），若外界对气体做功（$W > 0$），气体仍可能放热（$Q < 0$）。',
          knowledgeId: 'thermodynamics-3-1',
        },
      ],
      stitchingPoints: [
        '通过 $f(v)\\text{-}v$ 双曲线右移判断温度升高，再分别联动热力学第一定律、统计含义和曲线下面积含义。',
      ],
      disguises: [
        'A 项偷换“$\\Delta U > 0$”为“一定吸热”，忽视了做功项 $W$；D 项需要比较 $v_1 \\sim v_2$ 窄条下的曲线面积。',
      ],
    },
    conditionTable: [
      {
        signal: '曲线Ⅱ相比Ⅰ峰值右移、高度降低',
        triggeredModel: '温度升高 $T_{\\text{Ⅱ}} > T_{\\text{Ⅰ}}$',
        hiddenTrap: '忽略做功项 $W$，误以为 $\\Delta U > 0$ 就一定 $Q > 0$',
        firstAction: '写 $\\Delta U = Q + W > 0$，指出压缩做功时可能放热',
      },
      {
        signal: '选项 B 称“每个分子的速率都增加”',
        triggeredModel: '统计规律辨析',
        hiddenTrap: '把平均速率增大绝对化为每个分子',
        firstAction: '直接排除 B',
      },
      {
        signal: '比较 $v_1$ 处纵坐标与 $v_1 \\sim v_2$ 区间面积',
        triggeredModel: '$f(v)$ 的定义与区间面积含义',
        hiddenTrap: '混淆“某一点的密度”与“一段区间的占比”',
        firstAction: '看到 $v_1 \\sim v_2$ 全段曲线Ⅰ均在曲线Ⅱ上方 $\\Rightarrow$ 面积减小',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '判别温度高低并排除 A、B、C',
        scorePoint: '概念辨析',
        derivation:
          '由麦克斯韦速率分布规律，温度越高，曲线峰值向高速率方向移动且峰值降低。图中状态Ⅱ峰值右移且更平缓，故 $T_{\\text{Ⅱ}} > T_{\\text{Ⅰ}}$。\n' +
          'A．温度升高说明理想气体内能增大（$\\Delta U > 0$），但由 $\\Delta U = Q + W$，若外界对气体做功较多，可能 $Q < 0$（放热），故 A 错误。\n' +
          'B．温度升高是分子平均动能增大，属于统计规律，并非每个分子速率都增加，故 B 错误。\n' +
          'C．在 $v_1$ 处状态Ⅱ的纵坐标 $f(v)$ 明显小于状态Ⅰ，故 $v_1$ 附近单位速率区间内分子数减少，C 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：用区间面积比较 v₁~v₂ 的分子数占比',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '$f(v)$ 是百分比密度，某一速率区间内分子数占总分子数的比例就等于该区间内曲线与横轴围成的面积。直接看 $v_1$ 到 $v_2$ 这段竖条，曲线Ⅰ完全压在曲线Ⅱ上面！',
        derivation:
          '在 $v_1 \\sim v_2$ 区间内，状态Ⅰ曲线始终位于状态Ⅱ曲线上方（仅在最右端 $v_2$ 处相交），因此该区间内状态Ⅱ曲线与横轴围成的面积小于状态Ⅰ，即速率在 $v_1 \\sim v_2$ 区间的分子数占总分子数的比例减小。故 D 正确。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '判断温度',
        prompt: '对比曲线Ⅰ和Ⅱ，哪一条的峰值更靠右、更平缓？它对应的温度更高还是更低？',
      },
      {
        level: 2,
        stage: '排除 A、B',
        prompt: '内能增大一定吸热吗？“每个分子速率都增加”符合统计规律吗？',
      },
      {
        level: 3,
        stage: '看区间面积',
        prompt: '在 $v_1$ 和 $v_2$ 之间，哪条曲线围成的面积更大？从状态Ⅰ变到Ⅱ，这个面积怎么变？',
      },
    ],
    microVariant: {
      title: '微变式：两条曲线围成的总面积比较',
      statement: '状态Ⅰ和状态Ⅱ各自曲线与横轴所围成的总面积 $S_{\\text{Ⅰ}}$ 和 $S_{\\text{Ⅱ}}$ 有什么关系？',
      oralRequirement: '口述总面积代表的物理意义。',
      referenceApproach:
        '总面积代表所有速率区间分子数占总分子数的百分比之和，恒等于 $100\\%$（即 $1$），故 $S_{\\text{Ⅰ}} = S_{\\text{Ⅱ}} = 1$。',
    },
  },
  coachScript: {
    openingMessage:
      '麦克斯韦速率分布图是高考热学常客，记住“高瘦低温、矮胖高温、面积即占比”。先看哪条曲线温度高？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别温度与 A、B、C',
        prompt: '从状态Ⅰ变到状态Ⅱ温度升高了还是降低了？为什么 A、B、C 三个选项都错？',
        expectedKeywords: ['升高', '做功', '平均'],
        successFeedback: '精准！温度升高仅表示 $\\Delta U > 0$（可能压缩做功放热），且是统计平均规律。',
        diagnostics: {
          missed_condition: '“一定从外界吸收热量”忽略了外界对气体做功 $W$。',
          wrong_model: '峰值右移变平代表温度升高，曲线纵坐标 $f(v)$ 在 $v_1$ 处变小。',
          tool_conversion_stuck: '逐一核对 $\\Delta U = Q + W$、统计意义与 $f(v_1)$ 大小。',
          calculation_slip: 'A、B、C 均错误。',
        },
      },
      {
        id: 'cp-2',
        title: '确认 D 选项正确',
        prompt: '在 $v_1 \\sim v_2$ 区间内，曲线与横轴围成的面积变大还是变小？因此选哪一项？',
        expectedKeywords: ['减小', 'D'],
        successFeedback: '通关！曲线Ⅰ在 $v_1 \\sim v_2$ 全段高于Ⅱ，占比面积减小，选 D！',
        diagnostics: {
          missed_condition: '看的是 $v_1$ 到 $v_2$ 两虚线之间的面积。',
          wrong_model: '区间面积等于该速率段分子数占总分子数的比例。',
          tool_conversion_stuck: '比较两曲线在 $v_1 \\sim v_2$ 之间谁在上方。',
          calculation_slip: '面积减小，对应选项 D。',
        },
      },
    ],
    closingSummary: [
      '第一，麦克斯韦分布曲线“高瘦低温、矮胖高温”，总面积恒为 $1$。',
      '第二，看到“每个分子速率都……”直接判错；看到“温度升高一定吸热”别忘了做功项 $W$。',
      '第三，某速率区间的分子占比直接比较两条曲线在该区间下的面积大小。',
    ],
    variantQuestion:
      '状态Ⅰ和状态Ⅱ两条曲线下面各自的总面积相比，谁大谁小？',
  },
}
