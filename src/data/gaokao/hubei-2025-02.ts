import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2025_02: GaokaoProblem = {
  id: 'prob-2025-hubei-02',
  subject: 'physics',
  year: 2025,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 2,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '双行星绕恒星圆周运动的轨道半径与四量比较',
  topic: 'circular-gravitation',
  topicLabel: '圆周与天体',
  knowledgeIds: ['mechanics-6-3'],
  masterModelId: 'model-gravitational-orbit',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2025年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P2',
  stem:
    '甲、乙两行星绕某恒星做圆周运动，甲的轨道半径比乙的小。忽略两行星之间的万有引力作用，下列说法正确的是（　　）\n\n' +
    'A. 甲运动的周期比乙的小\n' +
    'B. 甲运动的线速度比乙的小\n' +
    'C. 甲运动的角速度比乙的小\n' +
    'D. 甲运动的向心加速度比乙的小',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025年高考物理试卷（湖北）（解析卷）.docx（P2）+ 公开原卷交叉核对 + 万有引力充当向心力独立验算确认（已清理原卷 A 项多余句点）。',
  targetAnimation: {
    animId: 'anim-satellite',
    presetParams: { r: 7.0, mode: 0, showChart: 1, showCompare: 1 },
    presetDescription:
      '载入人造卫星与行星轨道仿真，直观对比不同轨道半径处的线速度、角速度、周期与向心加速度关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '万有引力提供向心力（中心天体模型）',
          textbookModule: '必修二 · 万有引力与宇宙航行',
          coreIdea:
            '忽略行星间引力时，两行星均只受中心恒星引力，由 $G\\frac{Mm}{r^2} = m\\frac{v^2}{r} = m\\omega^2 r = m\\frac{4\\pi^2}{T^2}r = ma$ 统一解出 $v,\\omega,T,a$ 与 $r$ 的单调关系。',
          knowledgeId: 'mechanics-6-3',
          animId: 'anim-satellite',
          animParams: { r: 7.0, mode: 0, showChart: 1, showCompare: 1 },
          animLabel: '打开天体轨道仿真',
        },
      ],
      stitchingPoints: [
        '“忽略两行星之间的万有引力”直接将三体问题简化为两个独立的中心天体圆周运动模型，中心恒星质量 $M$ 相同。',
      ],
      disguises: [
        '四个选项整齐排列成“周期/线速度/角速度/向心加速度都比乙小”，只要口诀“高轨低速大周期”稍记反就会整题误选。',
      ],
    },
    conditionTable: [
      {
        signal: '甲、乙两行星绕同一恒星做圆周运动，忽略相互引力',
        triggeredModel: '中心天体模型：$G\\frac{Mm}{r^2} = F_n$',
        hiddenTrap: '与同轴转动的圆盘模型不同，行星角速度 $\\omega$ 不相等，不能误用 $v = \\omega r$ 判断 $v$ 增大',
        firstAction: '写下统一等式 $G\\frac{Mm}{r^2} = m\\frac{v^2}{r} = m\\omega^2 r = m\\frac{4\\pi^2}{T^2}r = ma$',
      },
      {
        signal: '甲的轨道半径比乙的小（$r_{\\text{甲}} < r_{\\text{乙}}$）',
        triggeredModel: '“高轨低速大周期”定量判据',
        hiddenTrap: '周期 $T \\propto r^{3/2}$ 随半径增大而增大，而 $v,\\omega,a$ 均随半径增大而减小',
        firstAction: '分别写出 $T = 2\\pi\\sqrt{\\frac{r^3}{GM}}$、$v = \\sqrt{\\frac{GM}{r}}$、$\\omega = \\sqrt{\\frac{GM}{r^3}}$、$a = \\frac{GM}{r^2}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：统一写出四物理量与轨道半径 r 的关系式',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '解决天体比较题不要靠死记口诀碰运气，把万有引力等于向心力的四个变形并排写出来，哪一个分子带 $r$、哪一个分母带 $r$ 一目了然，十秒零失误。',
        derivation:
          '由万有引力提供向心力：\n' +
          '$$G\\frac{Mm}{r^2} = m\\frac{4\\pi^2}{T^2}r = m\\frac{v^2}{r} = m\\omega^2 r = ma$$\n' +
          '解得周期、线速度、角速度与向心加速度分别为：\n' +
          '$$T = 2\\pi\\sqrt{\\frac{r^3}{GM}},\\quad v = \\sqrt{\\frac{GM}{r}},\\quad \\omega = \\sqrt{\\frac{GM}{r^3}},\\quad a = \\frac{GM}{r^2}$$',
      },
      {
        id: 'step-2',
        title: '代入 $r_{\\text{甲}} < r_{\\text{乙}}$ 逐项比较',
        scorePoint: '选项核验',
        derivation:
          '因中心恒星质量 $M$ 相同且 $r_{\\text{甲}} < r_{\\text{乙}}$，可得：\n' +
          '$T_{\\text{甲}} < T_{\\text{乙}}$（A 正确）；$v_{\\text{甲}} > v_{\\text{乙}}$（B 错误）；$\\omega_{\\text{甲}} > \\omega_{\\text{乙}}$（C 错误）；$a_{\\text{甲}} > a_{\\text{乙}}$（D 错误）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '什么力提供甲、乙两行星绕恒星做圆周运动的向心力？它们共享哪个相同的物理量？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '由 $G\\frac{Mm}{r^2} = m\\frac{v^2}{r} = m\\omega^2 r = m\\frac{4\\pi^2}{T^2}r = ma$ 分别解出 $T, v, \\omega, a$ 与 $r$ 的关系。',
      },
      {
        level: 3,
        stage: '单调性判断',
        prompt: '看清哪个量随 $r$ 增大而增大（在分子上），哪个量随 $r$ 增大而减小（在分母上），再代入 $r_{\\text{甲}} < r_{\\text{乙}}$。',
      },
    ],
    microVariant: {
      title: '微变式：若知道两行星周期之比',
      statement: '若已知 $T_{\\text{甲}} : T_{\\text{乙}} = 1 : 8$，求甲、乙两行星的轨道半径之比 $r_{\\text{甲}} : r_{\\text{乙}}$。',
      oralRequirement: '口述使用的开普勒第三定律关系及比值结果。',
      referenceApproach:
        '由 $\\frac{r^3}{T^2} = \\text{常量}$ 得 $\\frac{r_{\\text{甲}}}{r_{\\text{乙}}} = \\left(\\frac{T_{\\text{甲}}}{T_{\\text{乙}}}\\right)^{2/3} = \\left(\\frac{1}{8}\\right)^{2/3} = \\frac{1}{4}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道天体基础题只考中心天体模型里四个运动量如何随轨道半径 $r$ 变化。你先由万有引力提供向心力，说出 $T, v, \\omega, a$ 中哪一个是随 $r$ 增大而**增大**的？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '锁定随半径增大的量',
        prompt: '根据 $G\\frac{Mm}{r^2} = m\\frac{4\\pi^2}{T^2}r = m\\frac{v^2}{r} = m\\omega^2 r = ma$，当 $r$ 越小时，周期、线速度、角速度、向心加速度中哪个变小？',
        expectedKeywords: ['周期', 'T', 'A'],
        successFeedback: '答得干净利落！只有周期 $T \\propto r^{3/2}$ 随 $r$ 减小而减小，所以选 A。',
        diagnostics: {
          missed_condition: '注意甲的轨道半径比乙的**小**，不是大。',
          wrong_model: '两行星绕同一恒星公转，不是共轴转动，不能用角速度相同比较。',
          tool_conversion_stuck: '把 $T = 2\\pi\\sqrt{\\frac{r^3}{GM}}$ 和 $v = \\sqrt{\\frac{GM}{r}}$ 写出来看 $r$ 在分子还是分母。',
          calculation_slip: '核对选项字母：周期比乙小对应选项 A。',
        },
      },
    ],
    closingSummary: [
      '第一，绕同一中心天体的圆周运动，统一用万有引力提供向心力推导，切忌套用共轴转盘模型。',
      '第二，口诀“高轨低速大周期”对应定量结论：$r$ 越小，$T$ 越小，$v、\\omega、a$ 越大。',
      '第三，涉及多行星周期与轨道半径比值时，直接调用开普勒第三定律 $\\frac{r^3}{T^2} = \\text{常量}$。',
    ],
    variantQuestion: '若 $T_{\\text{甲}} : T_{\\text{乙}} = 1 : 8$，口述它们的轨道半径之比 $r_{\\text{甲}} : r_{\\text{乙}}$ 是多少？',
  },
}
