import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2025_03: GaokaoProblem = {
  id: 'prob-2025-guangdong-03',
  subject: 'physics',
  year: 2025,
  province: '广东',
  paper: '广东卷',
  questionNumber: 3,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '光电效应逸出功比较与光电子最大初动能判断',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动、波与近代物理',
  knowledgeIds: ['modern-1-2'],
  masterModelId: 'model-photoelectric',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2025年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P2',
  stem:
    '有甲、乙两种金属，甲的逸出功小于乙的逸出功。使用某频率的光分别照射这两种金属，只有甲发射光电子，其最大初动能为 $E_k$，下列说法正确的是（　　）\n\n' +
    'A. 使用频率更小的光，可能使乙也发射光电子\n' +
    'B. 使用频率更小的光，若仍能使甲发射光电子，则其最大初动能小于 $E_k$\n' +
    'C. 频率不变，减弱光强，可能使乙也发射光电子\n' +
    'D. 频率不变，减弱光强，若仍能使甲发射光电子，则其最大初动能小于 $E_k$',
  officialAnswer: 'B',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 广东卷教师版 .pdf（P2）+ 原扫描参考答案卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-photoelectric',
    presetParams: { frequency: 6.5, intensity: 60, voltage: 0, mode: 0, workFunction: 2.3 },
    presetDescription: '载入光电效应仿真，调节入射光频率与光强观察最大初动能与截止频率变化',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '爱因斯坦光电效应方程',
          textbookModule: '选择性必修三 · 光电效应',
          coreIdea: '光电子最大初动能 $E_k = h\\nu - W_0$，只取决于入射光频率 $\\nu$ 与金属逸出功 $W_0$，与光强无关；发生光电效应要求 $\\nu \\ge \\nu_c = W_0/h$。',
          knowledgeId: 'modern-1-2',
          animId: 'anim-photoelectric',
          animParams: { frequency: 6.5, intensity: 60, voltage: 0, mode: 0, workFunction: 2.3 },
          animLabel: '打开光电效应动画',
        },
      ],
      stitchingPoints: [
        '将两金属的逸出功关系 $W_{\\text{甲}} < W_{\\text{乙}}$ 与单次照射现象（仅甲出电子）结合，推出频率夹在两者截止频率之间：$\\nu_{c\\text{甲}} \\le \\nu < \\nu_{c\\text{乙}}$。',
      ],
      disguises: [
        'C、D 项反复用“光强”干扰，考查学生是否牢记最大初动能和能否发生光电效应均与光强无关。',
      ],
    },
    conditionTable: [
      {
        signal: '只有甲发射光电子',
        triggeredModel: '截止频率不等式',
        hiddenTrap: '说明当前光频率 $\\nu$ 已经低于乙的截止频率 $\\nu_{c\\text{乙}}$',
        firstAction: '写下 $\\nu_{c\\text{甲}} \\le \\nu < \\nu_{c\\text{乙}}$',
      },
      {
        signal: '频率减小或减弱光强',
        triggeredModel: '光电效应方程 $E_k = h\\nu - W_0$',
        hiddenTrap: '光强只影响光电流大小（单位时间逸出电子数），不影响单个光电子最大初动能',
        firstAction: '频率减小 $\\implies E_k$ 减小；频率不变 $\\implies E_k$ 不变',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：由光电效应方程直接锁定频率与最大初动能关系',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '把“能不能发生光电效应”和“最大初动能多大”全部挂钩到频率 $\\nu$ 上，把“光强”彻底踢出判断公式，四项瞬间清晰。',
        derivation:
          '由题意“只有甲发射光电子”可知，入射光频率满足 $\\nu_{c\\text{甲}} \\le \\nu < \\nu_{c\\text{乙}}$。\n' +
          'A. 使用频率更小的光，频率更低于乙的截止频率，乙更不可能发射光电子，A 错误。\n' +
          'B. 由 $E_k = h\\nu - W_{\\text{甲}}$ 可知，使用频率更小的光若仍能使甲发射光电子，则 $E_k$ 一定减小，即小于原来的 $E_k$，B 正确。\n' +
          'C. 频率不变、改变光强不会改变是否发生光电效应，乙仍不会发射光电子，C 错误。\n' +
          'D. 最大初动能与光强无关，频率不变则最大初动能仍等于 $E_k$，D 错误。\n' +
          '故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '比较频率',
        prompt: '某频率的光不能使乙发生光电效应，改用频率更小的光能使乙发射光电子吗？',
      },
      {
        level: 2,
        stage: '光强作用',
        prompt: '入射光频率不变而减弱光强，会影响是否产生光电子或光电子的最大初动能吗？',
      },
      {
        level: 3,
        stage: '核对方程',
        prompt: '由 $E_k = h\\nu - W_0$，频率减小且仍大于截止频率时，$E_k$ 如何变化？',
      },
    ],
    microVariant: {
      title: '微变式：改用更大频率的光同时照射甲、乙',
      statement: '若换用频率足够大的光同时照射甲和乙，使两者都能发射光电子，谁发射的光电子最大初动能更大？',
      oralRequirement: '口述依据与结论。',
      referenceApproach:
        '甲的更大！因为同一束光 $h\\nu$ 相同，而 $W_{\\text{甲}} < W_{\\text{乙}}$，由 $E_k = h\\nu - W_0$ 知 $E_{k\\text{甲}} > E_{k\\text{乙}}$。',
    },
  },
  coachScript: {
    openingMessage:
      '光电效应题只要抓牢一句话：频率管“能不能发生”和“最大初动能”，光强只管“光电流大小”。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别频率与光强的影响',
        prompt: '频率不变、减弱光强时，光电子最大初动能会改变吗？频率更小时（仍能使甲发生光电效应），最大初动能怎么变？',
        expectedKeywords: ['不变', '减小'],
        successFeedback: '精准！光强不影响 $E_k$，频率减小使 $E_k = h\\nu - W_0$ 减小。',
        diagnostics: {
          missed_condition: '单个电子只吸收一个光子，所以最大初动能只与单个光子能量 $h\\nu$ 有关。',
          wrong_model: '光强减弱只减少单位时间的光子数（光电流变小）。',
          tool_conversion_stuck: '对照 $E_k = h\\nu - W_0$。',
          calculation_slip: '$\\nu$ 变小，$h\\nu - W_0$ 变小。',
        },
      },
      {
        id: 'cp-2',
        title: '锁定正确选项',
        prompt: '本题正确选项是哪个？',
        expectedKeywords: ['B'],
        successFeedback: '通关！故选 B。',
        diagnostics: {
          missed_condition: 'A 和 C 都不可能让乙发射光电子。',
          wrong_model: 'D 错在认为减弱光强会降低最大初动能。',
          tool_conversion_stuck: '排除 A、C、D 后选 B。',
          calculation_slip: '核对选项字母为 B。',
        },
      },
    ],
    closingSummary: [
      '第一，只有入射光频率达到或超过金属的截止频率 $\\nu_c$ 才能发生光电效应。',
      '第二，由 $E_k = h\\nu - W_0$，最大初动能随频率线性增大，与光强完全无关。',
      '第三，光强只决定单位时间内发射出的光电子数（饱和光电流大小）。',
    ],
    variantQuestion:
      '如果把甲金属的遏止电压和乙金属的遏止电压相比，在同一频率光照射下（都能产生光电效应）谁的遏止电压更高？',
  },
}
