import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2025_06: GaokaoProblem = {
  id: 'prob-2025-jiangsu-06',
  subject: 'physics',
  year: 2025,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 6,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '烧瓶跳塞出现白雾的热力学第一定律分析',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-3-1', 'thermodynamics-2-2'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2025年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P3–P4',
  diagramId: 'prob-2025-jiangsu-06',
  stem:
    '如图所示，取装有少量水的烧瓶，用装有导管的橡胶塞塞紧瓶口，并向瓶内打气。当橡胶塞跳出时，瓶内出现白雾。橡胶塞跳出后，瓶内气体（　　）\n\n' +
    'A. 内能迅速增大\n' +
    'B. 温度迅速升高\n' +
    'C. 压强迅速增大\n' +
    'D. 体积迅速膨胀',
  officialAnswer: 'D. 体积迅速膨胀',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 江苏卷教师版 .pdf（P3–P4）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-first-law',
    presetParams: { mode: 0, adiabatic: 1, T: 300 },
    presetDescription: '载入热力学第一定律绝热膨胀模式，观察内能与温度变化',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '热力学第一定律（绝热膨胀）',
          textbookModule: '选择性必修三 · 热力学定律',
          coreIdea: '气体迅速膨胀对外做功（$W < 0$），时间极短来不及吸热（$Q \\approx 0$），由 $\\Delta U = W + Q$ 知内能减小、温度降低。',
          knowledgeId: 'thermodynamics-3-1',
          animId: 'anim-first-law',
          animParams: { mode: 0, adiabatic: 1, T: 300 },
          animLabel: '打开热力学第一定律动画',
        },
      ],
      stitchingPoints: ['“白雾”是水蒸气液化的证据，印证了气体温度迅速降低。'],
      disguises: ['选项 A、B、C 全部说反（均写成增大/升高），只有 D 陈述正确的物理事实。'],
    },
    conditionTable: [
      {
        signal: '橡胶塞跳出，瓶内出现白雾',
        triggeredModel: '绝热膨胀 $\\Delta U = W + Q$',
        hiddenTrap: '把打气阶段（压缩升温）和跳塞阶段（膨胀降温）混淆',
        firstAction: '判断膨胀对外做功 $W < 0$、$Q \\approx 0 \\implies \\Delta U < 0$、$T$ 降、$p$ 降',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '用热力学第一定律判断膨胀过程各参量变化',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation: '抓住“跳塞瞬间”这个短过程，视为绝热膨胀。',
        derivation:
          '橡胶塞跳出时，瓶内气体推动塞子对外做功，气体体积迅速膨胀（D 正确）。由于过程极短，气体来不及从外界吸热（$Q \\approx 0$），由热力学第一定律 $\\Delta U = W + Q$ 且 $W < 0$ 可知，气体内能迅速减小（A 错），温度迅速降低（B 错，瓶内水蒸气遇冷液化形成白雾）。\n' +
          '又体积增大、温度降低，由理想气体状态方程 $\\frac{pV}{T} = C$ 知压强迅速减小（C 错）。选 D。',
      },
    ],
    hintCards: [
      { level: 1, stage: '判断做功', prompt: '塞子被推飞出去，是气体对外做功还是外界对气体做功？' },
      { level: 2, stage: '能量变化', prompt: '时间很短近似绝热，对外做功后气体的内能和温度怎么变？' },
      { level: 3, stage: '对应选项', prompt: '体积、内能、温度、压强四个量中，只有哪一个在迅速增大？' },
    ],
    microVariant: {
      title: '微变式：若看塞子跳出前的“打气阶段”',
      statement: '在向瓶内快速打气、塞子尚未跳出之前，瓶内气体的内能和压强如何变化？',
      oralRequirement: '口述两者的变化。',
      referenceApproach: '外界对气体做功且气体质量增加，内能增大、温度升高、压强增大。',
    },
  },
  coachScript: {
    openingMessage: '经典的“白雾”实验！分清是打气还是跳塞阶段，再用 $\\Delta U = W + Q$ 一次判断四个选项。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判断跳塞瞬间各物理量变化',
        prompt: '橡胶塞跳出时，瓶内气体体积、内能、温度、压强中，哪一个在迅速增大？选哪项？',
        expectedKeywords: ['体积', '膨胀', 'D'],
        successFeedback: '通关！绝热膨胀中体积迅速膨胀，其余三项均减小，选 D！',
        diagnostics: {
          missed_condition: '“白雾”说明温度降低，并非升高。',
          wrong_model: '气体推动塞子对外做功 $W < 0$，近似绝热则 $\\Delta U < 0$。',
          tool_conversion_stuck: '逐一核对 A、B、C、D。',
          calculation_slip: '核对选项字母为 D。',
        },
      },
    ],
    closingSummary: [
      '第一，橡胶塞跳出瞬间可视为绝热膨胀，气体体积迅速增大并对外做功。',
      '第二，由 $\\Delta U = W + Q$ 得内能减小、温度降低，水蒸气液化出现白雾。',
      '第三，体积增大且温度降低，压强必迅速减小，故选 D。',
    ],
    variantQuestion: '为什么冬天对着手哈气感到暖和，吹气却感到凉快？',
  },
}
