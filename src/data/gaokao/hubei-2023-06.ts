import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2023_06: GaokaoProblem = {
  id: 'prob-2023-hubei-06',
  subject: 'physics',
  year: 2023,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 6,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '楔形玻璃中点光源在斜面的出光长度与全反射',
  topic: 'thermodynamics-optics',
  topicLabel: '几何光学',
  knowledgeIds: ['optics-1-2', 'optics-1-3'],
  masterModelId: 'model-optics-refraction',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2023年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P6–P7',
  diagramId: 'prob-2023-hubei-06',
  stem:
    '如图所示，楔形玻璃的横截面 $POQ$ 的顶角为 $30^\\circ$，$OP$ 边上的点光源 $S$ 到顶点 $O$ 的距离为 $d$，垂直于 $OP$ 边的光线 $SN$ 在 $OQ$ 边的折射角为 $45^\\circ$。不考虑多次反射，$OQ$ 边上有光射出部分的长度为（ ）\n\nA. $\\frac{1}{2}d$\nB. $\\frac{\\sqrt{2}}{2}d$\nC. $d$\nD. $\\sqrt{2}d$',
  officialAnswer: 'C. $d$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '2023 年湖北高考物理第 6 题，经文档页面渲染逐页核阅本地 2023 湖北卷解析卷 .docx（P6–P7）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-total-reflection',
    presetParams: { mode: 0, theta1: 30, n: 1.41 },
    presetDescription:
      '载入全反射与临界角仿真（$n \\approx \\sqrt{2} \\approx 1.41$），观察入射角增大至 $45^\\circ$ 时折射光线消失的临界现象',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '光的折射定律求折射率',
          textbookModule: '选择性必修一 · 光的折射',
          coreIdea:
            '光从玻璃射入空气满足 $n = \\frac{\\sin r}{\\sin i}$（此处 $i$ 为玻璃中入射角，$r$ 为空气中折射角）。',
          knowledgeId: 'optics-1-2',
        },
        {
          name: '全反射临界角与出光几何范围',
          textbookModule: '选择性必修一 · 全反射',
          coreIdea:
            '由 $\\sin C = \\frac{1}{n}$ 求出临界角 $C = 45^\\circ$；过点光源 $S$ 向界面 $OQ$ 作垂线，两侧夹角不超过 $C$ 的扇形光线都能射出。',
          knowledgeId: 'optics-1-3',
          animId: 'anim-total-reflection',
          animParams: { mode: 0, theta1: 30, n: 1.41 },
          animLabel: '打开全反射临界角动画',
        },
      ],
      stitchingPoints: [
        '先由特殊光线 $SN$ 求出折射率 $n = \\sqrt{2}$，再立即转为全反射临界角 $C = 45^\\circ$ 确定对称出光线段 $AB$。',
      ],
      disguises: [
        '还需要顺手核验左侧临界点 $A$ 是否落在顶点 $O$ 的右侧（即没有被楔形尖角截断），否则出光长度就会变短！',
      ],
    },
    conditionTable: [
      {
        signal: '顶角 $30^\\circ$，光线 $SN \\perp OP$，在 $OQ$ 边折射角 $45^\\circ$',
        triggeredModel: '几何求入射角 + 折射定律',
        hiddenTrap: '光从玻璃射向空气，分子是空气中的 $\\sin 45^\\circ$，分母是玻璃中的 $\\sin 30^\\circ$',
        firstAction: '由 $SN \\perp OP$ 得入射角 $i = 30^\\circ$，算出 $n = \\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\sqrt{2}$',
      },
      {
        signal: '$OQ$ 边上有光射出部分的长度',
        triggeredModel: '全反射临界角 $\\sin C = \\frac{1}{n}$',
        hiddenTrap: '必须核验垂足 $M$ 到 $O$ 的距离 $\\frac{\\sqrt{3}}{2}d$ 是否大于半段出光长度 $\\frac{1}{2}d$，确保左边界 $A$ 在线段 $OQ$ 上',
        firstAction: '求 $C = 45^\\circ$，过 $S$ 作 $SM \\perp OQ$，得 $SM = \\frac{d}{2}$，$AB = 2\\cdot SM\\tan 45^\\circ = d$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由特殊光线 SN 求玻璃折射率与临界角',
        scorePoint: '2 分',
        derivation:
          '因为光线 $SN \\perp OP$，且 $\\angle POQ = 30^\\circ$，法线垂直于 $OQ$，由几何关系得光线在 $OQ$ 界面处的入射角 $i = 30^\\circ$。已知折射角 $r = 45^\\circ$，由折射定律得：\n$$n = \\frac{\\sin r}{\\sin i} = \\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\sqrt{2}$$\n光从玻璃射向空气发生全反射的临界角 $C$ 满足：\n$$\\sin C = \\frac{1}{n} = \\frac{\\sqrt{2}}{2} \\implies C = 45^\\circ$$',
      },
      {
        id: 'step-2',
        title: '胜负手：作垂线 SM 确定全反射对称边界 AB，并核验未越过 O 点',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '所有从 $S$ 发出的光线中，垂直打在 $OQ$ 上的那一条入射角为 $0$，从它向左右两侧偏开，入射角对称增大到 $45^\\circ$ 时刚好达到全反射临界。用直角三角形就能立刻算出出光总长。',
        derivation:
          '过点光源 $S$ 作 $SM \\perp OQ$，垂足为 $M$。因 $OS = d$、$\\angle POQ = 30^\\circ$，有：\n$$SM = d\\sin 30^\\circ = \\frac{1}{2}d,\\qquad OM = d\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}d$$\n在 $M$ 点左右两侧各取临界点 $A$、$B$，使得 $\\angle ASM = \\angle BSM = C = 45^\\circ$，则 $AM = MB = SM\\tan 45^\\circ = \\frac{1}{2}d$。\n核验几何边界：因 $OM = \\frac{\\sqrt{3}}{2}d \\approx 0.866d > \\frac{1}{2}d = AM$，左临界点 $A$ 确实落在 $O$ 点右上方，未被顶点截断！\n因此 $OQ$ 边上有光射出部分的长度为：\n$$AB = AM + MB = \\frac{1}{2}d + \\frac{1}{2}d = d$$\n故选 C。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先看竖直光线 $SN$ 打在 $OQ$ 上时，它和法线的夹角（入射角）是多少度？由此算出折射率 $n$。',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '求出 $n = \\sqrt{2}$ 后，全反射临界角 $C$ 是多少度？过点光源 $S$ 向 $OQ$ 作一条垂线试试！',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '两个等腰直角三角形拼出 $AB = 2SM$，别忘了顺手确认左边临界点 $A$ 有没有越过顶点 $O$。',
      },
    ],
    microVariant: {
      title: '微变式：若楔形顶角改为 $60^\\circ$',
      statement: '保持玻璃折射率 $n = \\sqrt{2}$（临界角 $45^\\circ$）和 $OS = d$ 不变，若顶角 $\\angle POQ$ 变为 $60^\\circ$，左边界 $A$ 还在 $OQ$ 上吗？',
      oralRequirement: '口述：此时出光线段长度还是 $2SM$ 吗？',
      referenceApproach:
        '此时 $SM = d\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}d$，$OM = d\\cos 60^\\circ = \\frac{1}{2}d$。因为 $SM > OM$，左侧 $45^\\circ$ 边界会越过 $O$ 点，光线在 $O$ 点处被截断，出光长度变为 $OM + MB = \\frac{1 + \\sqrt{3}}{2}d$！',
    },
  },
  coachScript: {
    openingMessage:
      '这道楔形玻璃光学题分为两步：先利用光线 $SN$ 求出折射率 $n$，再利用全反射临界角圈出出光范围。我们先算第一步！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求折射率与临界角',
        prompt: '光线 $SN$ 在 $OQ$ 边的入射角是多少？由此求出折射率 $n$ 和全反射临界角 $C$ 各是多少？',
        expectedKeywords: ['30', '√2', '45', '1.41'],
        successFeedback: '非常棒！入射角 $30^\\circ$、折射角 $45^\\circ$，得 $n = \\sqrt{2}$，临界角 $C = 45^\\circ$。',
        diagnostics: {
          missed_condition: '光线 $SN$ 垂直于 $OP$，法线垂直于 $OQ$，所以两条垂线的夹角等于顶角 $30^\\circ$。',
          wrong_model: '光从玻璃射向空气时折射定律写成 $n = \\frac{\\sin r}{\\sin i}$（大角正弦在分子）。',
          tool_conversion_stuck: '求出 $n = \\sqrt{2}$ 后，立刻代 $\\sin C = \\frac{1}{n} = \\frac{\\sqrt{2}}{2}$。',
          calculation_slip: '$\\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\frac{\\sqrt{2}/2}{1/2} = \\sqrt{2}$。',
        },
      },
      {
        id: 'cp-2',
        title: '求 OQ 边出光长度',
        prompt: '过 $S$ 作 $SM \\perp OQ$，垂线段 $SM$ 多长？两侧各延伸临界角 $45^\\circ$ 后总长度 $AB$ 是多少？选哪项？',
        expectedKeywords: ['d', 'C', 'd/2', '0.5'],
        successFeedback: '满分拿下！$SM = d\\sin 30^\\circ = \\frac{d}{2}$，且 $OM = \\frac{\\sqrt{3}}{2}d > \\frac{d}{2}$ 未越界，故 $AB = 2SM = d$，选 C。',
        diagnostics: {
          missed_condition: '不仅要算 $AB = 2SM\\tan 45^\\circ$，还要养成习惯检查左边界 $A$ 是否在顶点 $O$ 的右侧。',
          wrong_model: '从 $S$ 出发光线的临界角是相对 $OQ$ 的法线 $SM$ 测量的，形成顶角为 $90^\\circ$ 的等腰直角三角形 $SAB$。',
          tool_conversion_stuck: '在直角三角形 $OSM$ 中，$SM = OS\\sin 30^\\circ = \\frac{1}{2}d$。',
          calculation_slip: '$AB$ 是左右两段 $AM + MB$ 之和，即 $2 \\times \\frac{1}{2}d = d$，别漏乘 $2$。',
        },
      },
    ],
    closingSummary: [
      '几何光学见到“垂直入射”或“给出某条折射角”，第一步一定是先求折射率 $n$ 与临界角 $C$。',
      '求界面出光长度的通法：从点光源向界面作垂线 $SM$，两侧各展角 $C$，总长为 $2SM\\tan C$。',
      '最后必须复核边界是否被棱角（如顶点 $O$）截断——本题 $OM = \\frac{\\sqrt{3}}{2}d > \\frac{1}{2}d$ 恰好完整。',
    ],
    variantQuestion: '如果把点光源 $S$ 移到离 $O$ 点更近处（比如 $d/2$），$OQ$ 边出光长度会怎么变？左边界会被 $O$ 点截断吗？',
  },
}
