import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2026_10: GaokaoProblem = {
  id: 'prob-2026-jiangsu-10',
  subject: 'physics',
  year: 2026,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 10,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '二代居民身份证 RFID 交变电磁波非接触感应电流判别',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-1', 'electricity-4-3', 'electricity-6-2'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2026年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P5',
  stem:
    '二代居民身份证位于读卡器的感应区上方时，身份证内的线圈接收到读卡器发射的电磁波获取能量，从而完成信息交换。下列说法正确的是（　　）\n\n' +
    'A. 身份证保持不动时，线圈内磁通量不变\n' +
    'B. 身份证保持不动时，线圈内有电流产生\n' +
    'C. 身份证靠近读卡器越慢，线圈内电流越小\n' +
    'D. 身份证远离读卡器越快，线圈内电流越大',
  officialAnswer: 'B',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 江苏卷教师版 .pdf（P5）+ 公开原卷交叉核对 + 独立电磁感应原理确认。',
  targetAnimation: {
    animId: 'anim-electromagnetic-induction',
    presetParams: { mode: 0, showLines: 1, magnetX: 160, magnetSpeed: 0, magnetPole: 1, resistance: 50 },
    presetDescription: '载入电磁感应产生条件仿真，体会磁通量随时间变化即可产生感应电流',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '感生电流产生条件',
          textbookModule: '选择性必修二 · 楞次定律 / 电磁感应现象',
          coreIdea: '只要穿过闭合线圈的磁通量发生变化（无论线圈动不动），就会产生感应电流。读卡器发射交变电磁波，故静止时磁通量也周期性变化！',
          knowledgeId: 'electricity-4-1',
          animId: 'anim-electromagnetic-induction',
          animParams: { mode: 0, showLines: 1, magnetX: 160, magnetSpeed: 0, magnetPole: 1, resistance: 50 },
          animLabel: '打开电磁感应动画',
        },
        {
          name: '法拉第电磁感应定律与交变电磁场',
          textbookModule: '选择性必修二 · 法拉第电磁感应定律 / 电磁波',
          coreIdea: '高频交变磁场本身随时间快速振荡，感应电动势大小由总变化率 $\\left|\\frac{\\Delta\\Phi}{\\Delta t}\\right|$ 决定，而非仅由相对运动快慢决定。',
          knowledgeId: 'electricity-4-3',
        },
      ],
      stitchingPoints: [
        '打破学生“静止就没有感应电流”的静磁场思维定式，把生活常识（刷身份证时明明可以按着不动）与高频交变磁场联系起来。',
      ],
      disguises: [
        'C、D 选项刻意仿写“磁铁插拔越快电流越大”的旧结论，但在高频交变电磁波下，靠近慢或远离快并不能单调决定电流大小。',
      ],
    },
    conditionTable: [
      {
        signal: '身份证保持不动，处于读卡器发射的**电磁波**感应区',
        triggeredModel: '交变磁场 $\\implies \\Phi(t)$ 持续变化 $\\implies$ 有感应电流',
        hiddenTrap: '把读卡器误当成永磁体',
        firstAction: '排除 A，锁定 B',
      },
      {
        signal: '靠近越慢电流越小 / 远离越快电流越大',
        triggeredModel: '高频交变磁场叠加运动',
        hiddenTrap: '套用静磁场切割/插拔经验',
        firstAction: '确认交变场变化率未必单调随移动速度变化，排除 C、D',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：识破读卡器发射的是交变电磁波而非稳恒磁场',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '平时刷身份证、刷校园卡，卡放在感应区完全不用晃动就能“滴”一声响，这就是因为读卡器发射的是交变电磁波，线圈静止不动磁通量也在疯狂变化！',
        derivation:
          'A、B．读卡器发射的是高频电磁波，其磁场随时间周期性变化。因此即使身份证静止不动，穿过内部闭合线圈的磁通量也随时间周期性变化，从而产生感应电流（获取工作能量），故 A 错误、B 正确。\n' +
          'C、D．由于读卡器产生的是交变磁场，感应电动势与总磁通量变化率 $\\left|\\frac{\\Delta\\Phi}{\\Delta t}\\right|$ 成正比。靠近或远离时，总变化率受空间距离与交变场瞬时相位的共同影响，并非运动越快电流一定越大、越慢电流一定越小，故 C、D 均错误。故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '联系生活',
        prompt: '你平时刷身份证或门禁卡时，需要一直在读卡器上来回晃动吗？静止放着能不能通电？',
      },
      {
        level: 2,
        stage: '识别场源',
        prompt: '读卡器发射的“电磁波”对应的是稳恒磁场还是随时间变化的交变磁场？',
      },
      {
        level: 3,
        stage: '排除 C、D',
        prompt: '交变磁场本身就在快速变化，单靠“靠近慢/远离快”能唯一确定磁通量变化率的大小吗？',
      },
    ],
    microVariant: {
      title: '微变式：手机无线充电的物理原理',
      statement: '生活中手机放在无线充电板上静止不动也能充电，它与本题身份证读卡器利用的是同一种电磁原理吗？',
      oralRequirement: '口述两者的共同核心原理。',
      referenceApproach:
        '是。二者均利用发射端高频交变电流产生交变磁场，使静止的接收端线圈内磁通量周期性变化，从而产生感应电流实现非接触能量传输。',
    },
  },
  coachScript: {
    openingMessage:
      '这道生活科技题只要想起平时刷卡“放上去不动就行”，就能瞬间识破 A、C、D 的陷阱！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别身份证静止时有无感应电流',
        prompt: '读卡器发射的是交变电磁波。身份证保持不动时，线圈内磁通量变不变？有没有电流？选哪一项？',
        expectedKeywords: ['变', '有', 'B'],
        successFeedback: '通关！交变电磁波使磁通量持续变化，静止也能产生感应电流，选 B！',
        diagnostics: {
          missed_condition: '题干强调读卡器发射的是“电磁波”，不是恒定磁场。',
          wrong_model: '产生感应电流的条件是磁通量变化，不要求线圈必须运动。',
          tool_conversion_stuck: '静止时交变磁场仍让 $\\Phi(t)$ 变化，故有感应电流。',
          calculation_slip: '对应选项 B。',
        },
      },
    ],
    closingSummary: [
      '第一，感应电流产生的根本条件是**磁通量变化**，而非导体必须运动。',
      '第二，RFID、NFC、无线充电的发射端都是交变磁场，接收端静止不动也能持续供电。',
      '第三，切勿把永磁体插拔的“快大慢小”经验生搬硬套到高频交变电磁场中。',
    ],
    variantQuestion:
      '口述：手机放在无线充电板上静止也能充电，与本题身份证刷卡是不是同一个原理？',
  },
}
