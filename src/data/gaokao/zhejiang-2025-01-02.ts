import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_02: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-02',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 2,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '水下敷缆机器人质点模型判断',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-1-1'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P1',
  diagramId: 'prob-2025-zhejiang-01-02',
  stem:
    '我国水下敷缆机器人如图所示，具有“搜寻—挖沟—敷埋”一体化作业能力。可将机器人看成质点的是（　　）\n\n' +
    'A. 操控机器人进行挖沟作业\n' +
    'B. 监测机器人搜寻时的转弯姿态\n' +
    'C. 定位机器人在敷埋线路上的位置\n' +
    'D. 测试机器人敷埋作业时的机械臂动作',
  officialAnswer: 'C',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P1）+ 独立物理验算确认。',
  deconstruction: {
    onion: {
      baseModels: [
        { name: '质点理想化模型', textbookModule: '必修一 · 质点 参考系', coreIdea: '当物体的大小和形状对所研究的问题影响可忽略时，物体可视为质点。', knowledgeId: 'mechanics-1-1' },
      ],
      stitchingPoints: ['对照“挖沟/姿态/机械臂动作”与“线路位置定位”四个研究目标。'],
      disguises: ['用高新技术水下机器人做情境外壳，判断标准依然是研究问题是否关心形状姿态。'],
    },
    conditionTable: [
      { signal: '定位机器人在敷埋线路上的位置', triggeredModel: '质点判据', hiddenTrap: '宏观线路远大于机器人尺寸，大小形状可忽略', firstAction: '选 C' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：逐项判断大小和形状能否忽略', scorePoint: '3 分', isDecisiveMove: true, motivation: '凡涉及姿态、转动、机械臂局部动作都不能看成质点，只看整体位置即可视作质点！', derivation: '操控挖沟、监测转弯姿态及测试机械臂动作都需要关注机器人自身的形状和局部运动，不能视为质点；仅定位在线路上的整体位置时大小形状可忽略，故选 C。' },
    ],
    hintCards: [
      { level: 1, stage: '定义', prompt: '物体能否看成质点取决于它的实际大小，还是取决于所研究的问题？' },
      { level: 2, stage: '排除', prompt: '研究姿态和机械臂动作时，能把机器人缩成一个点吗？' },
      { level: 3, stage: '锁定', prompt: '定位敷埋线路上的整体位置时，选哪个选项？' },
    ],
    microVariant: {
      title: '微变式：地球能否看成质点？',
      statement: '研究地球公转与地球昼夜交替时，哪一种情况可以把地球看成质点？',
      oralRequirement: '口述原因。',
      referenceApproach: '研究公转时可看成质点；研究自转产生的昼夜交替时不能看成质点。',
    },
  },
  coachScript: {
    openingMessage: '质点判断核心就一句：看所研究的问题是否关心物体的形状、大小或姿态！',
    checkpoints: [
      { id: 'cp-1', title: '选出可看作质点的情境', prompt: '四个选项中，哪一项不需要关心机器人的形状和姿态？', expectedKeywords: ['C'], successFeedback: '通关！定位机器人在敷埋线路上的位置时可看作质点，选 C。', diagnostics: { missed_condition: '姿态、挖沟和机械臂动作都需要研究自身形状。', wrong_model: '质点判据看问题不看体积。', tool_conversion_stuck: '对照 C 项。', calculation_slip: '核对字母 C。' } },
      { id: 'cp-2', title: '巩固判据', prompt: '如果研究该机器人在海底转动调头，能把它看成质点吗？', expectedKeywords: ['不能'], successFeedback: '精准！研究转动时不能忽略形状姿态。', diagnostics: { missed_condition: '转动涉及姿态变化。', wrong_model: '需要关注各部分运动。', tool_conversion_stuck: '答“不能”。', calculation_slip: '答案是不能。' } },
    ],
    closingSummary: ['第一，能否看作质点取决于所研究的问题，而非物体本身大小。', '第二，凡涉及姿态、转动、局部动作均不可看成质点。', '第三，只关心整体路径或位置时通常可视作质点。'],
    variantQuestion: '估算高铁列车完全通过一座短桥的时间，能否将列车看作质点？',
  },
}
