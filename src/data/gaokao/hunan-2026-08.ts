import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2026_08: GaokaoProblem = {
  id: 'prob-2026-hunan-08',
  subject: 'physics',
  year: 2026,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 8,
  totalScore: 5,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '高功率芯片均热板汽化冷凝循环与热力学定律辨析',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-1-4', 'thermodynamics-3-1', 'thermodynamics-3-2'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2026年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P5',
  diagramId: 'prob-2026-hunan-08',
  stem:
    '如图，一块高功率芯片上方紧贴着一个均热板散热器。均热板是一个完全密封的扁平纯铜空腔，空腔内部注有微量的水。在正常工作过程中，水从高温芯片处吸收热量汽化，水蒸气在低温冷凝端放出热量变回液态水，并回流到底部。下列说法正确的是（　　）\n\n' +
    'A. 空腔内高温处所有水分子的运动速率都比低温处水分子的运动速率大\n' +
    'B. 一定量的水吸收热量变成相同温度的水蒸气，内能变大\n' +
    'C. 该均热板可以从高温物体吸热，向低温物体放热，不对外界做功\n' +
    'D. 该均热板可以从低温物体吸热，向高温物体放热，而不产生其他影响',
  officialAnswer: 'BC',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖南卷教师版 .pdf（P5）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-second-law',
    presetParams: { scene: 0, partitionOpened: 0, workInput: 0 },
    presetDescription: '载入热力学第二定律仿真，直观理解热量自发传递方向与克劳修斯表述',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '温度的微观统计意义',
          textbookModule: '选择性必修三 · 分子动能与分子势能',
          coreIdea: '温度只是分子平均动能的标志，不能用来断言某一个具体分子的速率大小。',
          knowledgeId: 'thermodynamics-1-4',
        },
        {
          name: '物态变化与内能',
          textbookModule: '选择性必修三 · 热力学第一定律',
          coreIdea: '一定量的水等温汽化时，分子总动能不变，但分子间距骤增导致分子势能显著增加，因此总内能增大。',
          knowledgeId: 'thermodynamics-3-1',
        },
        {
          name: '热力学第二定律（克劳修斯表述）',
          textbookModule: '选择性必修三 · 热力学第二定律',
          coreIdea: '热量能自发地从高温物体传向低温物体而不对外做功；但不可能从低温物体传向高温物体而不产生其他影响。',
          knowledgeId: 'thermodynamics-3-2',
          animId: 'anim-second-law',
          animParams: { scene: 0, partitionOpened: 0, workInput: 0 },
          animLabel: '打开热力学第二定律动画',
        },
      ],
      stitchingPoints: [
        '以电脑/手机中真实的“VC 均热板”散热为情境，串联分子运动统计规律、汽化内能变化和热力学第二定律三条核心概念。',
      ],
      disguises: [
        '选项 A 用“所有水分子”偷换了统计概念“平均动能”；选项 C 和 D 形成镜像对比，直接考热力学第二定律的方向性。',
      ],
    },
    conditionTable: [
      {
        signal: '高温处“所有”水分子速率都比低温处大',
        triggeredModel: '温度的统计意义',
        hiddenTrap: '把宏观统计量“平均动能”等同于每个微观分子的速率',
        firstAction: '看到“所有/每一个”立即判定错误',
      },
      {
        signal: '一定量的水吸热变成同温度水蒸气',
        triggeredModel: '内能 = 分子总动能 + 分子总势能',
        hiddenTrap: '误以为温度不变则内能一定不变',
        firstAction: '拆分分子动能（不变）与分子势能（显著增大），判内能变大',
      },
      {
        signal: '高温吸热低温放热 vs 低温吸热高温放热',
        triggeredModel: '热力学第二定律克劳修斯表述',
        hiddenTrap: '忽视热传导的自发方向性',
        firstAction: 'C 符合自发传热正确，D 违背热力学第二定律错误',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '判别 A、B：统计规律与等温汽化内能变化',
        scorePoint: '概念辨析',
        derivation:
          'A．温度是分子平均动能的统计标志，高温处仍有速率较小的分子，低温处也有速率较大的分子，并非“所有”水分子速率都更大，故 A 错误。\n' +
          'B．一定量的水变成同温度的水蒸气，温度不变则分子总动能不变；但汽化后分子间距大幅增大，分子势能增加，故总内能变大，B 正确。',
      },
      {
        id: 'step-2',
        title: '胜负手：由热力学第二定律判定 C、D',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '均热板不需要通电做功就能给芯片散热，正是利用热量自发从高温芯片流向低温冷凝端；而反向传热必须额外做功或引起其他变化，绝不可能自发实现。',
        derivation:
          'C．均热板内水在高温芯片吸热汽化、低温冷凝端放热液化回流，整个循环不对外界做功，符合热力学规律，C 正确。\n' +
          'D．根据热力学第二定律，热量不可能自发地从低温物体传到高温物体而不产生其他影响，D 错误。\n' +
          '故选 BC。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '统计特征',
        prompt: 'A 选项中的“所有”二字合理吗？温度衡量的是单个分子的速率还是大量分子的平均动能？',
      },
      {
        level: 2,
        stage: '物态变化',
        prompt: '水等温汽化时分子动能没变，但从液态变成气态，分子间的距离和分子势能怎么变？',
      },
      {
        level: 3,
        stage: '热二定律',
        prompt: '对比 C 和 D：不产生其他影响时，热量能自发从哪边传到哪边？',
      },
    ],
    microVariant: {
      title: '微变式：空调制冷与均热板的区别',
      statement: '家用空调能把室内低温处的热量排到室外高温处，这是否违背热力学第二定律？',
      oralRequirement: '口述空调与均热板在“是否产生其他影响”上的本质区别。',
      referenceApproach:
        '不违背。空调压缩机消耗了电能对外界/系统做功，引起了其他影响，因此可以把热量从低温处搬运到高温处。',
    },
  },
  coachScript: {
    openingMessage:
      '这道多选题把均热板散热原理和热学三大概念绑在一起。先扫一眼 A 和 B，哪句表述绝对化了？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '辨析 A 与 B',
        prompt: 'A 说“所有水分子速率都更大”，B 说“同温水汽化内能变大”。请判断 A、B 的对错并说明理由。',
        expectedKeywords: ['A错', 'B对', '势能'],
        successFeedback: '精准！温度是统计平均量故 A 错；等温汽化分子势能增加故内能变大，B 对。',
        diagnostics: {
          missed_condition: '注意 B 是“水变成同温度的水蒸气”，不只是理想气体。',
          wrong_model: '实际物体内能 = 分子总动能 + 分子总势能。',
          tool_conversion_stuck: '温度决定分子平均动能，物态变化主要改变分子势能。',
          calculation_slip: 'A 错误，B 正确。',
        },
      },
      {
        id: 'cp-2',
        title: '辨析 C 与 D',
        prompt: '根据热力学第二定律，C 和 D 哪个正确？最终多选答案是什么？',
        expectedKeywords: ['C', 'BC'],
        successFeedback: '通关！热量能自发从高温传向低温而不做功，答案是 BC。',
        diagnostics: {
          missed_condition: '注意 D 说的是“从低温吸热向高温放热，而不产生其他影响”。',
          wrong_model: '热力学第二定律禁止热量自发从低温传向高温。',
          tool_conversion_stuck: '均热板从芯片吸热、冷凝端放热，正是自发传热过程。',
          calculation_slip: '多选题完整答案是 BC。',
        },
      },
    ],
    closingSummary: [
      '第一，温度只反映分子平均动能，凡是出现“所有分子速率都……”的选项一律判错。',
      '第二，等温物态变化（如汽化、熔化）中温度不变但分子势能增加，内能一定增大。',
      '第三，克劳修斯表述：热可自发由高到低传，但不能无代价地由低到高传。',
    ],
    variantQuestion:
      '为什么家用空调能把室内低温热量排到室外高温空气中，却不违背热力学第二定律？',
  },
}
