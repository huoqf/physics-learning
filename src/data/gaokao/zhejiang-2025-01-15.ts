import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_15: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-15',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 15,
  totalScore: 2,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '探究影响感应电流方向的因素：楞次定律与电流计偏转',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-2'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P11–P12',
  diagramId: 'prob-2025-zhejiang-01-15',
  stem:
    '“探究影响感应电流方向的因素”实验中，当电流从“$-$”接线柱流入灵敏电流表，指针左偏；从“$G_0$”或“$G_1$”接线柱流入，指针右偏。如图所示是某次实验中指针偏转角度最大的瞬间，则\n' +
    '（1）此时磁铁的运动状态是 $\\underline{\\qquad}$（选填“向上拔出”、“静止”或“向下插入”）。\n' +
    '（2）只做以下改变，一定会增大图中电流表指针偏转角度的是 $\\underline{\\qquad}$（多选）\n' +
    'A. 磁铁静止，向上移动线圈\n' +
    'B. 增大（1）中磁铁运动速度\n' +
    'C. 将导线从接线柱 $G_1$ 移接至接线柱 $G_0$\n' +
    'D. 将一个未与电路相接的闭合线圈套在图中线圈外',
  officialAnswer: '（1）向下插入；（2）BC。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P11–P12）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-lenzs-law',
    presetParams: { magnetSpeed: 2, magnetPole: 0, coilN: 6, motionMode: 0, currentStep: 0, showLines: 1, showEquivalentPoles: 1, showHandRule: 1 },
    presetDescription: '载入楞次定律动画，观察 N 极向下插入线圈时感应电流与等效磁极排斥规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '楞次定律与感应电动势大小', textbookModule: '选择性必修二 · 楞次定律', coreIdea: '指针左偏 → 电流从“$-$”流入 → 螺线管俯视逆时针 → 感应磁场向上阻碍向下原磁通量增加 → 磁铁**向下插入**。', knowledgeId: 'electricity-4-2', animId: 'anim-lenzs-law', animParams: { magnetSpeed: 2, magnetPole: 0, coilN: 6, motionMode: 0, currentStep: 0, showLines: 1, showEquivalentPoles: 1, showHandRule: 1 }, animLabel: '打开楞次定律动画' },
      ],
      stitchingPoints: ['将灵敏电流计两量程切换（$G_1 \\to G_0$ 减小量程）与法拉第电磁感应定律（增大速度增大 $E$）结合。'],
      disguises: ['D 项外加未接通的闭合线圈会产生涡流削弱原磁通变化，但题目说“套在图中线圈外”，不改变原线圈内的磁通变化率（若计互感只会略减弱偏转，绝不会增大）。'],
    },
    conditionTable: [
      { signal: '指针左偏，N 极朝下位于线圈上方', triggeredModel: '右手螺旋定则 + 楞次定律', hiddenTrap: '顺着绕线看清电流流向', firstAction: '判“向下插入”' },
      { signal: '增大磁铁速度；改接小量程 $G_0$', triggeredModel: '法拉第定律 + 电表灵敏度', hiddenTrap: '量程越小指针偏角越大', firstAction: '选 BC' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：反推感应磁场方向锁定“向下插入”与 BC', scorePoint: '2 分', isDecisiveMove: true, motivation: '“左偏→负进→俯视逆时针→阻碍向下磁通增加”，一环扣一环！', derivation: '（1）指针左偏说明电流从“$-$”接线柱流入，结合绕线方向得螺线管内感应磁场向上；因磁铁 N 极朝下（原磁场向下），由楞次定律知原磁通量正在增加，故磁铁正在**向下插入**。\n（2）A. 仅向上移动线圈不保证相对速度比原来大，偏转不一定增大，A 错。\nB. 增大插入速度增大磁通量变化率，电流增大，偏转一定增大，B 正确。\nC. $G_0$ 为更小量程，相同电流下指针偏角更大，C 正确。\nD. 外套闭合线圈不增大原电流，D 错。选 BC。' },
    ],
    hintCards: [
      { level: 1, stage: '判方向', prompt: '指针左偏说明电流从哪根接线柱流入？感应磁场向上还是向下？' },
      { level: 2, stage: '增偏角', prompt: '增大磁铁插入速度能增大电流吗？改接小量程 $G_0$ 呢？' },
      { level: 3, stage: '锁定', prompt: '确认两空答案为“向下插入”和 BC。' },
    ],
    microVariant: {
      title: '微变式：若把磁铁 N 极向上拔出',
      statement: '若保持绕线不变，将磁铁 N 极向上拔出，灵敏电流表指针会向哪边偏？',
      oralRequirement: '口述方向。',
      referenceApproach: '向右偏！拔出时向下磁通量减小，感应电流方向与插入相反，改为从 $G_1$ 流入，故向右偏。',
    },
  },
  coachScript: {
    openingMessage: '楞次定律实验题：先顺着电流表偏转方向反推磁铁是插还是拔！',
    checkpoints: [
      { id: 'cp-1', title: '确定磁铁运动状态', prompt: '指针左偏 → 感应磁场向上，与向下的 N 极磁场相反。磁铁正在向下插入还是向上拔出？', expectedKeywords: ['插入', '向下'], successFeedback: '精准！正在向下插入。', diagnostics: { missed_condition: '“增反减同”：相反说明磁通量在增加。', wrong_model: '向下插入使向下磁通量增加。', tool_conversion_stuck: '填“向下插入”。', calculation_slip: '答案是向下插入。' } },
      { id: 'cp-2', title: '选出一定增大偏角的操作', prompt: '（2）题多选选哪两项？', expectedKeywords: ['BC'], successFeedback: '通关！选 BC！', diagnostics: { missed_condition: 'B 增大变化率，C 换用更小量程。', wrong_model: 'A 未必比原速度更快。', tool_conversion_stuck: '对照 B、C。', calculation_slip: '核对字母 BC。' } },
    ],
    closingSummary: ['第一，楞次定律四步：定原场 → 定磁通增减 → 定感场 → 定电流方向。', '第二，增大感应电流靠增大磁通量变化率（如加快速度）。', '第三，同一电流下电表量程越小，指针偏角越大。'],
    variantQuestion: '若把磁铁调头让 S 极朝下并向下插入，指针会向左还是向右偏？',
  },
}
