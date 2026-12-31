import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2025_08: GaokaoProblem = {
  id: 'prob-2025-jiangsu-08',
  subject: 'physics',
  year: 2025,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 8,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '等容理想气体分子速率分布曲线判读',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-1-4', 'thermodynamics-2-2'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2025年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P4–P5',
  diagramId: 'prob-2025-jiangsu-08',
  stem:
    '一定质量的理想气体，体积保持不变。在甲、乙两个状态下，该气体分子速率分布图像如图所示。与状态甲相比，该气体在状态乙时（　　）\n\n' +
    'A. 分子的数密度较大\n' +
    'B. 分子间平均距离较小\n' +
    'C. 分子的平均动能较大\n' +
    'D. 单位时间内分子碰撞单位面积器壁的次数较少',
  officialAnswer: 'C. 分子的平均动能较大',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 江苏卷教师版 .pdf（P4–P5）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-maxwell-distribution',
    presetParams: { temperature1: 300, temperature2: 600, showCompare: 1 },
    presetDescription: '载入麦克斯韦速率分布对比动画，观察升温后峰值降低右移',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '分子速率分布的统计规律',
          textbookModule: '选择性必修三 · 分子动理论',
          coreIdea: '温度越高，速率分布曲线峰值越矮且向高速度方向移动，分子平均动能越大。',
          knowledgeId: 'thermodynamics-1-4',
          animId: 'anim-maxwell-distribution',
          animParams: { temperature1: 300, temperature2: 600, showCompare: 1 },
          animLabel: '打开分子速率分布动画',
        },
      ],
      stitchingPoints: ['“一定质量 + 体积不变”直接锁定分子数密度和分子平均距离都不变。'],
      disguises: ['用百分比折线图替代平滑的麦克斯韦曲线，本质读法完全相同。'],
    },
    conditionTable: [
      {
        signal: '一定质量的理想气体，体积保持不变',
        triggeredModel: '数密度 $n = N/V$ 不变',
        hiddenTrap: '忽略“体积不变”条件',
        firstAction: '直接排除 A、B',
      },
      {
        signal: '乙曲线峰值更低且向右移动',
        triggeredModel: '$T_{\\text{乙}} > T_{\\text{甲}}$',
        hiddenTrap: '忽视“数密度不变 + 平均速率增大”导致撞壁频率增大',
        firstAction: '判出平均动能增大（C 对），单位时间撞壁次数增多（D 错）',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由等容排 A、B，由曲线右移锁定 C',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation: '抓住曲线“矮胖右移 = 高温”与“等容 = 数密度不变”两个特征。',
        derivation:
          '一定质量的理想气体分子总数 $N$ 不变，体积 $V$ 不变，故分子数密度 $n = N/V$ 与分子间平均距离均不变（A、B 错误）。\n' +
          '对比图像可知，乙状态速率较大的分子占比更大，峰值更低且向右移，说明乙状态温度更高（$T_{\\text{乙}} > T_{\\text{甲}}$），因此分子的平均动能较大（C 正确）。\n' +
          '由于数密度相同且乙状态分子平均速率更大，单位时间内分子碰撞单位面积器壁的次数增多（D 错误）。选 C。',
      },
    ],
    hintCards: [
      { level: 1, stage: '等容约束', prompt: '质量不变且体积不变，分子的数密度和平均距离会不会变化？' },
      { level: 2, stage: '读曲线峰值', prompt: '甲、乙两条曲线中，哪一条的大速率分子占比更高？这说明哪一个温度更高？' },
      { level: 3, stage: '判撞壁次数', prompt: '分子数密度不变但跑得更快了，撞击器壁的频率是变多还是变少？' },
    ],
    microVariant: {
      title: '微变式：若改为等压升温',
      statement: '若该理想气体温度从甲升到乙时保持压强不变，分子数密度会怎么变？',
      oralRequirement: '口述原因。',
      referenceApproach: '等压升温体积膨胀，故分子数密度减小。',
    },
  },
  coachScript: {
    openingMessage: '热学统计规律高频题！先用“等容”排除两项，再看曲线“谁更矮胖右移”判温度高低。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别温度高低与正确选项',
        prompt: '乙曲线峰值更低且向右移，乙的温度比甲高还是低？本题选哪项？',
        expectedKeywords: ['高', 'C'],
        successFeedback: '通关！$T_{\\text{乙}} > T_{\\text{甲}}$，分子平均动能较大，选 C！',
        diagnostics: {
          missed_condition: '质量与体积均不变，数密度和平均距离不变。',
          wrong_model: '速率大的分子占比越多，温度越高、平均动能越大。',
          tool_conversion_stuck: '逐一比对 C 和 D。',
          calculation_slip: '核对选项字母为 C。',
        },
      },
    ],
    closingSummary: [
      '第一，质量与体积不变直接决定分子数密度和平均距离不变。',
      '第二，速率分布曲线峰值降低并向右移，代表温度升高、分子平均动能增大。',
      '第三，数密度不变而平均速率增大时，撞壁频率必然增大，故本题选 C。',
    ],
    variantQuestion: '若曲线与横轴围成的总面积比较，甲和乙哪个更大？',
  },
}
