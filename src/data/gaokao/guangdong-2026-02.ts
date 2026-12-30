import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2026_02: GaokaoProblem = {
  id: 'prob-2026-guangdong-02',
  subject: 'physics',
  year: 2026,
  province: '广东',
  paper: '广东卷',
  questionNumber: 2,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '双极型静电卡盘吸附晶片的电场力做功、电势能与场强方向',
  topic: 'electrostatics-circuits',
  topicLabel: '电场与恒定电流',
  knowledgeIds: ['electricity-1-6', 'electricity-1-2', 'electricity-1-8'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2026年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P1–P2',
  diagramId: 'prob-2026-guangdong-02',
  stem:
    '静电卡盘是芯片制造中的重要设备，如图为双极型静电卡盘吸附原理简图，双电极接高压电源后，晶片靠近卡盘的一侧带上与电极极性相反的电荷，在电场力作用下向卡盘运动并被吸附。在晶片运动过程中，下列说法正确的是（　　）\n\n' +
    'A. 电场力对晶片做负功\n' +
    'B. 晶片在电场中的电势能逐渐减少\n' +
    'C. 晶片与卡盘电极之间表现为斥力\n' +
    'D. 晶片与卡盘电极之间电场强度处处相同',
  officialAnswer: 'B. 晶片在电场中的电势能逐渐减少',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 广东卷教师版 .pdf（P1–P2）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-electric-potential',
    presetParams: { baseEField: 150, qProbe: 1.0, zeroRef: 0, drawMode: 0, hoverX: 0.5 },
    presetDescription: '载入电场力做功与电势能变化仿真，直观体会电场力做正功时电势能减少',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '电场力做功与电势能变化',
          textbookModule: '必修三 · 电势能和电势',
          coreIdea: '电场力做正功，电势能减少；电场力做负功，电势能增加（$W_{AB} = -\\Delta E_p$）。',
          knowledgeId: 'electricity-1-6',
          animId: 'anim-electric-potential',
          animParams: { baseEField: 150, qProbe: 1.0, zeroRef: 0, drawMode: 0, hoverX: 0.5 },
          animLabel: '打开电势与电势能动画',
        },
        {
          name: '电场强度的矢量性',
          textbookModule: '必修三 · 电场 电场强度',
          coreIdea: '电场强度是矢量，“处处相同”要求大小和方向都相同；双极型电极左右两侧场强方向相反。',
          knowledgeId: 'electricity-1-2',
        },
        {
          name: '静电感应与静电吸附',
          textbookModule: '必修三 · 静电的防止与利用',
          coreIdea: '异种电荷相互吸引，使晶片向卡盘运动。',
          knowledgeId: 'electricity-1-8',
        },
      ],
      stitchingPoints: [
        '以芯片制造“双极型静电卡盘”为新外壳，直接考查异种电荷吸引、功能关系和场强矢量性。',
      ],
      disguises: [
        'D 选项用“处处相同”偷换了大小相等（左右两侧电极极性相反，场强方向一上一下）。',
      ],
    },
    conditionTable: [
      {
        signal: '晶片靠近卡盘一侧带与电极相反电荷，并向卡盘运动',
        triggeredModel: '静电引力 + 功与电势能关系',
        hiddenTrap: '把力做正功与电势能减少记反',
        firstAction: '异种电荷为引力 $\\Rightarrow$ 力与位移同向做正功 $\\Rightarrow$ 电势能减少',
      },
      {
        signal: '双极型电极（左负右正），问场强是否处处相同',
        triggeredModel: '场强的矢量性',
        hiddenTrap: '只看场强大小而漏掉方向相反',
        firstAction: '标出左侧场强向上、右侧场强向下，排除 D',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：由异种电荷相吸判定正功与电势能减少',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '晶片是在电场力作用下“从无到有”被吸向卡盘的，力和位移方向必然一致，电场力做正功、电势能一定减少，同时 D 项忽略了左右电极极性相反导致场强反向。',
        derivation:
          'A、C．晶片靠近卡盘的一侧带与电极相反的电荷，异种电荷相互吸引，故表现为引力（C 错）。晶片在引力作用下向卡盘运动，电场力与位移方向相同，电场力做正功（A 错）。\n' +
          'B．电场力做正功，电势能逐渐减少，故 B 正确。\n' +
          'D．双电极左负右正，左侧空间电场方向指向负极板（向上），右侧空间电场方向从正极板出发（向下），左右两侧场强方向相反；且电场强度是矢量，故不是处处相同，D 错误。\n' +
          '故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '受力性质',
        prompt: '异种电荷之间表现为引力还是斥力？该力与晶片向卡盘的位移方向相同还是相反？',
      },
      {
        level: 2,
        stage: '电势能变化',
        prompt: '电场力做正功时，电势能是增加还是减少？',
      },
      {
        level: 3,
        stage: '矢量检查',
        prompt: '左边电极带负电、右边电极带正电，左右两侧的电场强度方向相同吗？',
      },
    ],
    microVariant: {
      title: '微变式：若两电极间的距离突然增大（保持电荷不变）',
      statement: '在静电卡盘保持电量不变的情况下，若晶片向下略微远离卡盘，晶片动能与电势能如何转化？',
      oralRequirement: '口述外力做功与电势能增减的关系。',
      referenceApproach:
        '晶片远离卡盘时，静电引力做负功（需克服电场力做功），故电势能增加。',
    },
  },
  coachScript: {
    openingMessage:
      '这道半导体情境题考的都是静电场最基本的概念。先顺着“引力→做功→电势能”走一遍！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判断作用力、做功与电势能',
        prompt: '异种电荷间是引力还是斥力？晶片被吸向卡盘时，电场力做正功还是负功？电势能怎么变？',
        expectedKeywords: ['引力', '正功', '减少'],
        successFeedback: '非常准确！引力做正功，电势能减少，A、C 错而 B 对。',
        diagnostics: {
          missed_condition: '晶片带的是与电极极性“相反”的电荷。',
          wrong_model: '异种电荷相吸，电场力做正功时电势能减少。',
          tool_conversion_stuck: '位移指向卡盘，引力也指向卡盘，夹角为 $0^\\circ$ 做正功。',
          calculation_slip: '电势能逐渐减少，对应 B。',
        },
      },
      {
        id: 'cp-2',
        title: '排除 D 选项并确认答案',
        prompt: '为什么双极型卡盘左右两侧的电场强度不能说“处处相同”？最终选哪一项？',
        expectedKeywords: ['方向', 'B'],
        successFeedback: '通关！电场强度是矢量，左右两侧方向相反，故选 B。',
        diagnostics: {
          missed_condition: '双极型电极左侧为负、右侧为正。',
          wrong_model: '电场强度是矢量，“相同”必须大小和方向都相同。',
          tool_conversion_stuck: '左侧场强向上，右侧场强向下，方向相反。',
          calculation_slip: '唯一正确的选项是 B。',
        },
      },
    ],
    closingSummary: [
      '第一，异种电荷相吸，引力与运动方向同向做正功，电势能减少。',
      '第二，电场力做正功电势能减、做负功电势能增，这与重力做功规律完全类比。',
      '第三，物理选择题中“相同”专指矢量大小与方向均相同，看见“处处相同”先查方向。',
    ],
    variantQuestion:
      '如果把已吸附的晶片用力往下拉开，口述电场力做什么功、电势能怎么变？',
  },
}
