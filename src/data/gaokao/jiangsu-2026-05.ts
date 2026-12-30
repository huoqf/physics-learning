import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2026_05: GaokaoProblem = {
  id: 'prob-2026-jiangsu-05',
  subject: 'physics',
  year: 2026,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 5,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '⁸¹Kr 测定南极冰芯年龄的半衰期指数衰减 m-t 图像',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['nuclear-1-2'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2026年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P2',
  diagramId: 'prob-2026-jiangsu-05',
  stem:
    '利用 ${}^{81}\\text{Kr}$ 测定南极冰芯年龄约为 $13$ 万年。已知 ${}^{81}\\text{Kr}$ 的半衰期为 $23$ 万年，冰芯形成时冰芯中 ${}^{81}\\text{Kr}$ 的质量为 $m_0$，$a$ 点表示现在冰芯中 ${}^{81}\\text{Kr}$ 的质量。下列图像中能反映冰芯中 ${}^{81}\\text{Kr}$ 的质量 $m$ 随时间 $t$ 的变化关系且 $a$ 点标注正确的是（　　）\n\n' +
    'A. 下凸指数衰减曲线，过 $(23, m_0/2)$，$a$ 点标在 $t = 13$ 万年处（$m_a > m_0/2$）\n' +
    'B. 过 $(0, m_0)$ 与 $(23, m_0/2)$ 的倾斜直线，$a$ 点标在 $t = 13$ 万年处\n' +
    'C. 下凸指数衰减曲线，过 $(13, m_0/2)$，$a$ 点标在 $t = 23$ 万年处（$m_a < m_0/2$）\n' +
    'D. 过 $(0, m_0)$ 与 $(13, m_0/2)$ 的倾斜直线，$a$ 点标在 $t = 23$ 万年处',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 江苏卷教师版 .pdf（P2）+ 公开原卷交叉核对 + 独立半衰期指数规律验算确认。',
  targetAnimation: {
    animId: 'anim-nuclear-half-life',
    presetParams: { halfLife: 4.0, initCount: 100 },
    presetDescription: '载入半衰期衰变仿真，直观观察剩余核数随时间的下凸指数衰减曲线',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '半衰期指数衰减规律',
          textbookModule: '选择性必修三 · 放射性元素的衰变',
          coreIdea: '剩余质量随时间满足指数关系 $m = m_0\\left(\\frac{1}{2}\\right)^{t/T}$，图像为单调递减、下凸的曲线，且 $t = T$ 时 $m = \\frac{m_0}{2}$。',
          knowledgeId: 'nuclear-1-2',
          animId: 'anim-nuclear-half-life',
          animParams: { halfLife: 4.0, initCount: 100 },
          animLabel: '打开半衰期动画',
        },
      ],
      stitchingPoints: [
        '用“冰芯年龄 $13$ 万年 $< $ 半衰期 $23$ 万年”结合指数曲线特征，一步排除直线与对调横坐标的两类错误。',
      ],
      disguises: [
        '选项 C 把 $13$ 和 $23$ 两个数字位置互换，须核对谁是半衰期 $T$、谁是当前年龄 $t$。',
      ],
    },
    conditionTable: [
      {
        signal: '质量随时间按半衰期规律衰变',
        triggeredModel: '$m = m_0\\left(\\frac{1}{2}\\right)^{t/T}$ 下凸曲线',
        hiddenTrap: '误把半衰期看成线性匀速递减',
        firstAction: '排除直线 B、D',
      },
      {
        signal: '半衰期 $T = 23$ 万年，年龄 $t = 13$ 万年',
        triggeredModel: '$t = 23 \\to \\frac{m_0}{2}$；$t = 13 < 23 \\to m_a > \\frac{m_0}{2}$',
        hiddenTrap: '把 $13$ 和 $23$ 的位置标反',
        firstAction: '确认过 $(23, m_0/2)$ 且 $a$ 点在 $t=13$ 处，选 A',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：指数曲线排 B/D + 半衰期锚点排 C',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '半衰期衰减是“越往后衰得越慢”的下凸指数曲线（绝不是直线）；并且经过一个半衰期 $23$ 万年才剩一半，现在才过了 $13$ 万年，肯定还剩超过一半！',
        derivation:
          '由半衰期公式：\n' +
          '$$m = m_0\\left(\\frac{1}{2}\\right)^{\\frac{t}{T}}$$\n' +
          '这是单调递减且向下凸出的指数曲线，故倾斜直线 B、D 均错误。\n' +
          '已知半衰期 $T = 23$ 万年，即 $t = 23$ 万年时 $m = \\frac{m_0}{2}$；冰芯年龄约为 $t = 13$ 万年 $< 23$ 万年，故此时剩余质量：\n' +
          '$$m_a = m_0\\left(\\frac{1}{2}\\right)^{\\frac{13}{23}} > \\frac{m_0}{2}$$\n' +
          '图 A 正确标注了 $(23, m_0/2)$ 和 $t=13$ 处的 $a$ 点，故选 A。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '判断线型',
        prompt: '放射性衰变是直线下降还是越往后越平缓的下凸曲线？先排除两个选项。',
      },
      {
        level: 2,
        stage: '找半衰期点',
        prompt: '哪一个时间值对应剩余质量恰好等于 $\\frac{m_0}{2}$？是 $13$ 万年还是 $23$ 万年？',
      },
      {
        level: 3,
        stage: '核对 a 点',
        prompt: '冰芯现在 $13$ 万岁，还没满一个半衰期，$a$ 点的纵坐标应大于还是小于 $\\frac{m_0}{2}$？',
      },
    ],
    microVariant: {
      title: '微变式：经过 46 万年后剩余多少',
      statement: '再经过一段时间，当冰芯总年龄达到 $46$ 万年时，冰芯中剩余 ${}^{81}\\text{Kr}$ 的质量是多少 $m_0$？',
      oralRequirement: '口述经过 $2$ 个半衰期后的剩余比例。',
      referenceApproach:
        '$46 = 2 \\times 23$ 万年，即经过 $2$ 个半衰期，剩余质量为 $m_0\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}m_0$。',
    },
  },
  coachScript: {
    openingMessage:
      '半衰期图像题就看两眼：曲线下凸排除直线，谁对应 $\\frac{m_0}{2}$ 锁定唯一解！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '选出正确的 m-t 图像',
        prompt: '半衰期曲线是下凸曲线还是直线？$m = \\frac{m_0}{2}$ 对应 $13$ 万年还是 $23$ 万年？最终选哪一项？',
        expectedKeywords: ['曲线', '23', 'A'],
        successFeedback: '通关！下凸指数曲线过 $(23, m_0/2)$，$a$ 点在 $t = 13$ 处，选 A！',
        diagnostics: {
          missed_condition: '半衰期 $T = 23$ 万年，当前年龄 $13$ 万年。',
          wrong_model: '指数衰减是下凸曲线，不是直线。',
          tool_conversion_stuck: '$t = 13 < 23$ 时 $m_a > \\frac{m_0}{2}$。',
          calculation_slip: '唯一正确选项是 A。',
        },
      },
    ],
    closingSummary: [
      '第一，半衰期公式 $m = m_0(\\frac{1}{2})^{t/T}$ 对应单调递减、下凸的指数曲线。',
      '第二，纵坐标 $\\frac{m_0}{2}$ 唯一对应横坐标半衰期 $T$（本题 $23$ 万年）。',
      '第三，时间未满一个半衰期时，剩余质量一定大于 $\\frac{m_0}{2}$。',
    ],
    variantQuestion:
      '口述当冰芯年龄达到 $46$ 万年时，还剩多少 $m_0$ 的 ${}^{81}\\text{Kr}$？',
  },
}
