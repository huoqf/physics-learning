import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2026_09: GaokaoProblem = {
  id: 'prob-2026-jiangsu-09',
  subject: 'physics',
  year: 2026,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 9,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '消除汽车挡风玻璃反射眩光的偏振滤光片应用',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['wave-optics-1-3'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2026年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P4–P5',
  diagramId: 'prob-2026-jiangsu-09',
  stem:
    '甲、乙是同一辆汽车的两张照片，乙中显示汽车玻璃反射光的影响减弱了，玻璃后的景象更清晰，在拍摄乙时，照相机镜头前安装了（　　）\n\n' +
    'A. 增加反射的薄片\n' +
    'B. 增加透射的薄片\n' +
    'C. 偏振滤光片\n' +
    'D. 绿色滤光片',
  officialAnswer: 'C. 偏振滤光片',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 江苏卷教师版 .pdf（P4–P5）+ 公开原卷交叉核对 + 独立光的偏振原理确认。',
  targetAnimation: {
    animId: 'anim-polarization',
    presetParams: { mode: 0, polarizerAngle: 45, analyzerAngle: 135 },
    presetDescription: '载入光的偏振仿真，观察偏振片透振方向垂直时能完全阻挡对应偏振光的现象',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '光的偏振与偏振滤光片应用',
          textbookModule: '选择性必修一 · 光的偏振',
          coreIdea: '自然光在玻璃表面斜射反射后成为**偏振光**；在镜头前加装偏振滤光片并使其透振方向与反射眩光的振动方向垂直，即可大幅减弱反光、看清玻璃后的车内景象。',
          knowledgeId: 'wave-optics-1-3',
          animId: 'anim-polarization',
          animParams: { mode: 0, polarizerAngle: 45, analyzerAngle: 135 },
          animLabel: '打开光的偏振动画',
        },
      ],
      stitchingPoints: [
        '教材经典原图情景复现：用偏振片滤除水面/玻璃表面反光（与偏振太阳镜消除路面反光同源）。',
      ],
      disguises: [
        '选项 B 用“增加透射的薄片”（增透膜）做干扰；增透膜是镀在镜头玻璃表面减少镜头自身反射，无法消掉远处汽车玻璃的反射眩光。',
      ],
    },
    conditionTable: [
      {
        signal: '减弱汽车玻璃反射光的影响，看清玻璃后的景象',
        triggeredModel: '反射光是偏振光 + 偏振片消反光',
        hiddenTrap: '混淆偏振滤光片与增透膜（增加透射的薄片）',
        firstAction: '锁定“偏振滤光片”，排除 A、B、D',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：识别反射眩光为偏振光，选偏振滤光片',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '能精准“只减弱外部玻璃反光、不损失车内自然光”的光学器件，只有偏振滤光片！',
        derivation:
          '汽车挡风玻璃表面反射的强光（眩光）是偏振光，遮蔽了车内景物发出的光线。\n' +
          'A．增加反射的薄片会加重反光，错误；\n' +
          'B．增透膜是减少镜头自身表面反射的薄膜，无法消除被摄汽车玻璃的反射眩光，错误；\n' +
          'C．偏振滤光片可调整透振方向与反射眩光偏振方向垂直，有效滤除玻璃反射光，使车内景物清晰呈现，正确；\n' +
          'D．绿色滤光片只能筛选绿光波段，无法消除白光反射眩光，错误。\n' +
          '故选 C。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '反射光性质',
        prompt: '自然光斜射到玻璃、水面等光滑绝缘表面反射后，反射光具有什么特殊的光学性质？',
      },
      {
        level: 2,
        stage: '对比干扰项',
        prompt: '镜头前加绿片只能变绿，增透膜只能减少镜头自身反射，哪个片能按振动方向拦住反光？',
      },
      {
        level: 3,
        stage: '锁定答案',
        prompt: '对应教材“拍玻璃橱窗/水面鱼”经典实验，选出正确选项。',
      },
    ],
    microVariant: {
      title: '微变式：光的偏振证明了光是什么波',
      statement: '光的偏振现象是下列哪一物理结论的直接实验证据？',
      oralRequirement: '口述光波是横波还是纵波。',
      referenceApproach:
        '只有**横波**才能发生偏振现象，因此光的偏振直接证明光是一种横波。',
    },
  },
  coachScript: {
    openingMessage:
      '这是教材里非常经典的一张对比照片：拍汽车玻璃反光，镜头前该加什么镜片？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '选出滤光片类型',
        prompt: '玻璃表面的反射眩光是偏振光。为了减弱它的影响看清车内，镜头前应该装什么？选哪一项？',
        expectedKeywords: ['偏振', 'C'],
        successFeedback: '通关！偏振滤光片能滤除玻璃反射眩光，选 C！',
        diagnostics: {
          missed_condition: '需要消除的是远处汽车玻璃的反射光，不是过滤某种颜色。',
          wrong_model: '光滑非金属表面斜反射的光属于偏振光。',
          tool_conversion_stuck: '只有偏振片可以按振动方向过滤偏振光。',
          calculation_slip: '对应选项 C。',
        },
      },
    ],
    closingSummary: [
      '第一，非金属光滑表面（玻璃、水面）的斜反射光是偏振光。',
      '第二，消除玻璃/水面眩光一律用**偏振滤光片**（调整透振方向与眩光垂直）。',
      '第三，偏振现象是光为**横波**的直接证据。',
    ],
    variantQuestion:
      '口述光的偏振现象直接证明了光波是横波还是纵波？',
  },
}
