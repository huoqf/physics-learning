import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2025_03: GaokaoProblem = {
  id: 'prob-2025-jiangsu-03',
  subject: 'physics',
  year: 2025,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 3,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '冰箱贴磁性材料磁感线疏密与场强比较',
  topic: 'magnetism-fields',
  topicLabel: '磁场与粒子运动',
  knowledgeIds: ['electricity-3-0'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2025年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P1–P2',
  diagramId: 'prob-2025-jiangsu-03',
  stem:
    '某“冰箱贴”背面的磁性材料磁感线如图所示，下列判断正确的是（　　）\n\n' +
    'A. $a$ 点的磁感应强度大于 $b$ 点\n' +
    'B. $b$ 点的磁感应强度大于 $c$ 点\n' +
    'C. $c$ 点的磁感应强度大于 $a$ 点\n' +
    'D. $a$、$b$、$c$ 点的磁感应强度一样大',
  officialAnswer: 'B. $b$ 点的磁感应强度大于 $c$ 点',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 江苏卷教师版 .pdf（P1–P2）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-magnetic-field-flux',
    presetParams: { mode: 0, B: 1.0 },
    presetDescription: '回顾磁感应强度与磁通量概念',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '磁感线的疏密表示磁感应强度大小',
          textbookModule: '必修第三册 · 磁现象和磁场',
          coreIdea: '磁感线越密集，磁感应强度越大；磁感线越稀疏，磁感应强度越小。',
          knowledgeId: 'electricity-3-0',
        },
      ],
      stitchingPoints: ['直接在图中比较 $a, b, c$ 三点附近磁感线疏密即可得出排序。'],
      disguises: ['用“冰箱贴”非对称磁感线（海尔贝克阵列）包装常规磁感线读图题。'],
    },
    conditionTable: [
      {
        signal: '$b$ 点位于材料上方磁感线最密区域，$a$ 在上方稍远处，$c$ 在下方极稀疏处',
        triggeredModel: '磁感线疏密判据',
        hiddenTrap: '凭对称直觉误以为材料上下磁场强弱相等',
        firstAction: '排序 $B_b > B_a > B_c$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由磁感线疏密排序三点磁感应强度',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation: '磁感线疏密程度直观反映了磁感应强度大小，无需任何定量计算。',
        derivation:
          '观察图示磁感线分布可知，磁性材料上方磁感线密集，且 $b$ 点处最密，$a$ 点次之；下方磁感线非常稀疏，故 $c$ 点最弱。\n' +
          '因此 $B_b > B_a > B_c$，只有 B 选项正确。',
      },
    ],
    hintCards: [
      { level: 1, stage: '读图规则', prompt: '在磁场示意图中，磁感应强度的大小由磁感线的什么特征表示？' },
      { level: 2, stage: '排序', prompt: '对比 $a, b, c$ 三点周围的磁感线疏密，从大到小排出顺序。' },
      { level: 3, stage: '匹配选项', prompt: '根据 $B_b > B_a > B_c$，逐项核对哪一个选项的表述正确？' },
    ],
    microVariant: {
      title: '微变式：冰箱贴哪一面能吸住冰箱门',
      statement: '根据图示磁场分布，该磁性材料应将哪一面贴近冰箱门才能吸得最牢？',
      oralRequirement: '口述原因。',
      referenceApproach: '上方（磁感线密集的一侧），因为磁场更强、对铁磁性门板吸引作用更显著。',
    },
  },
  coachScript: {
    openingMessage: '看图判场强！冰箱贴背面是特殊的单面强磁设计，盯紧磁感线的疏密即可。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '排序三点磁感应强度',
        prompt: '比较图中 $a, b, c$ 三点的磁感线疏密，哪一点最强、哪一点最弱？本题选哪项？',
        expectedKeywords: ['b', 'c', 'B'],
        successFeedback: '通关！$B_b > B_a > B_c$，选 B！',
        diagnostics: {
          missed_condition: '下方磁感线非常稀疏，并非与上方对称。',
          wrong_model: '磁感线越密处磁感应强度越大。',
          tool_conversion_stuck: '按最密→次密→最疏排列。',
          calculation_slip: '核对选项字母为 B。',
        },
      },
    ],
    closingSummary: [
      '第一，磁感线越密集的地方磁感应强度越大。',
      '第二，不能凭经验假设所有磁体上下磁场都对称。',
      '第三，图中 $B_b > B_a > B_c$，故正确选项为 B。',
    ],
    variantQuestion: '若把冰箱贴反过来贴在冰箱门上，为什么吸力明显变弱？',
  },
}
