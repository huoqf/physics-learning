import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2024_01: GaokaoProblem = {
  id: 'prob-2024-hubei-01',
  subject: 'physics',
  year: 2024,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 1,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '《梦溪笔谈》雷击与涡流热效应',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-9'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北自主命题·物理/2024年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P1–P2',
  stem:
    '《梦溪笔谈》中记录了一次罕见的雷击事件：房屋被雷击后，屋内的银饰、宝刀等金属熔化了，但是漆器、刀鞘等非金属却完好（原文为：“有一木格，其中杂贮诸器，其漆器银扣者，银悉熔流在地，漆器曾不焦灼。有一宝刀，极坚钢，就刀室中熔为汁，而室亦俨然”）。导致金属熔化而非金属完好的原因可能为（ ）\n\nA. 摩擦\nB. 声波\nC. 涡流\nD. 光照',
  officialAnswer: 'C. 涡流',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '2024 年湖北高考物理第 1 题，经文档页面渲染逐页核阅本地 2024 湖北卷解析卷 .docx（P1–P2）与公开原卷交叉核对确认。',
  targetAnimation: {
    animId: 'anim-self-induction-eddy',
    presetParams: { mode: 2 },
    presetDescription: '载入涡流与电磁阻尼演示：观察块状金属在交变磁场中产生的感应涡流',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '涡流与电磁感应热效应',
          textbookModule: '选择性必修二 · 电磁感应',
          coreIdea: '急剧变化的磁场在块状金属导体内激发闭合感应电流（涡流），产生大量焦耳热 $Q = I^2Rt$。',
          knowledgeId: 'electricity-4-9',
          animId: 'anim-self-induction-eddy',
          animParams: { mode: 2 },
          animLabel: '打开涡流演示动画',
        },
        {
          name: '导体与绝缘体电学差异',
          textbookModule: '必修三 · 静电场与电路',
          coreIdea: '金属自由电子多、电阻小，涡流极强；漆器与刀鞘为绝缘体，无法形成感应电流。',
          knowledgeId: 'electricity-2-1',
        },
      ],
      stitchingPoints: [
        '将古籍中的“选择性熔化（银扣与宝刀熔化、漆器与刀鞘完好）”现象，连接到“导体能产生涡流而绝缘体不能”的本质区别。',
      ],
      disguises: [
        '以《梦溪笔谈》文言文作为情境外壳，干扰学生把注意力分散到古文理解或常见光学/声学现象上。',
      ],
    },
    conditionTable: [
      {
        signal: '房屋被雷击（瞬态强电流）',
        triggeredModel: '变化磁场激发电磁感应',
        hiddenTrap: '闪电不只发光发声，瞬间数万安培电流还会产生剧烈变化的强脉冲磁场',
        firstAction: '把“雷击”翻译成“急剧变化的强磁场”',
      },
      {
        signal: '金属熔化，漆器、刀鞘完好',
        triggeredModel: '选择性加热（导体 vs 绝缘体）',
        hiddenTrap: '热传导/光照/声波都会同时烤焦漆器和刀鞘，只有电磁感应涡流只加热内部良导体',
        firstAction: '排除对导体和非导体无差别作用的 A、B、D',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：把“选择性熔化”对应到电磁感应涡流',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '只看到“熔化”容易联想到高温或光照，但无法解释“刀鞘完好而里面宝刀融成汁”。只有抓住“导体与非导体的本质区别”，才能锁定靠自由电子导电产生焦耳热的涡流机制。',
        derivation:
          '雷击瞬时电流极大，在周围激发急剧变化的脉冲磁场。银扣、钢刀等块状金属导体内激发强大涡流，由焦耳定律 $Q = I^2Rt$ 在极短时间内释放巨量热量而熔化；漆器、木格、刀鞘为绝缘体，几乎不产生感应电流，故完好无损。选 C。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '把古文里的核心对比圈出来：到底哪类物品熔化了，哪类物品完好无损？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '如果是光辐射或声波加热，包在刀外面的刀鞘会不会先被烧焦？什么样的能量传递能“跳过”绝缘外壳直接加热内部金属？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '雷电的本质是瞬间剧烈变化的强电流，它会在周围空间激发出什么？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '生活中的“电磁炉加热铁锅而不直接加热塑料锅底”和本题是不是同一个物理原理？',
      },
    ],
    microVariant: {
      title: '微变式：把铁芯换成叠合硅钢片',
      statement: '为什么变压器铁芯要做成彼此绝缘的硅钢片叠合，而不用整块实心铁块？',
      oralRequirement: '口述：本题的“宝刀熔化”现象和硅钢片防发热之间是什么关系？',
      referenceApproach:
        '两者都是涡流热效应。变压器不希望能量白白变成焦耳热，用彼此绝缘的硅钢片把大块金属切割开，增大了涡流路径电阻，从而大大减弱涡流损耗。',
    },
  },
  coachScript: {
    openingMessage:
      '这道古籍物理题非常有意思。读完题干先抓一个核心反差：为什么包在外面的刀鞘完好无损，里面的钢刀却熔成了汁？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '区分导体与绝缘体加热机制',
        prompt: '如果雷击只是靠高温光照、声波或摩擦，刀鞘应该会怎样？哪种电学现象能“绕开”绝缘体只加热金属？',
        expectedKeywords: ['涡流', '电磁感应', '感应电流', 'C'],
        successFeedback: '一下子就看穿了本质！答案正是 C（涡流）。',
        diagnostics: {
          missed_condition: '回看原文：“就刀室中熔为汁，而室亦俨然”，说明热量是在金属内部自己产生的。',
          wrong_model: '光照、声波和摩擦都不会“挑食”地只熔化金属而完全不伤及包裹它的刀鞘。',
          tool_conversion_stuck: '联想到家里电磁炉：炉盘本身不烫，金属锅却很快烧热，它利用的就是变化磁场在金属中产生的感应电流。',
          calculation_slip: '本题无需计算，只需比对导体与绝缘体在变化磁场中的响应差异。',
        },
      },
    ],
    closingSummary: [
      '读古籍情境题先抽离“谁变了、谁没变”的核心对比，屏蔽文言干扰。',
      '“选择性加热金属而绝缘体完好”是电磁感应涡流热效应的典型指纹。',
      '生活同构模型是电磁炉加热，工程防损对应变压器叠合硅钢片。',
    ],
    variantQuestion: '变压器铁芯为什么要用相互绝缘的硅钢片叠合，而不用整块实心铁块？',
  },
}
