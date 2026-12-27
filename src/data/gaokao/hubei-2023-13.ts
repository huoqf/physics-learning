import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2023_13: GaokaoProblem = {
  id: 'prob-2023-hubei-13',
  subject: 'physics',
  year: 2023,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 13,
  totalScore: 10,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '底部连通双汽缸轻质活塞与弹簧等温压缩',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-2-1', 'mechanics-3-2', 'mechanics-3-5'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2023年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P17–P18',
  diagramId: 'prob-2023-hubei-13',
  stem:
    '如图所示，竖直放置在水平桌面上的左右两汽缸粗细均匀，内壁光滑，横截面积分别为 $S$、$2S$，由体积可忽略的细管在底部连通。两汽缸中各有一轻质活塞将一定质量的理想气体封闭，左侧汽缸底部与活塞用轻质细弹簧相连。初始时，两汽缸内封闭气柱的高度均为 $H$，弹簧长度恰好为原长。现往右侧活塞上表面缓慢添加一定质量的沙子，直至右侧活塞下降 $\\frac{1}{3}H$，左侧活塞上升 $\\frac{1}{2}H$。已知大气压强为 $p_0$，重力加速度大小为 $g$，汽缸足够长，汽缸内气体温度始终不变，弹簧始终在弹性限度内。求：\n' +
    '（1）最终汽缸内气体的压强；\n' +
    '（2）弹簧的劲度系数和添加的沙子质量。',
  officialAnswer:
    '（1）$\\frac{18}{17}p_0$；\n' +
    '（2）$k = \\frac{2p_0S}{17H}$，$m = \\frac{2p_0S}{17g}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2023 湖北卷解析卷 .docx（P17–P18）+ 公开原卷交叉核对 + 独立气体与静力学验算确认。',
  targetAnimation: {
    animId: 'anim-gas-laws',
    presetParams: { mode: 0, T: 300, V: 0.005 },
    presetDescription:
      '载入气体实验定律仿真并置于等温变化（玻意耳定律）模式，直观观察温度不变时气体被压缩后压强的反比上升规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '玻意耳定律（连通一体等温变化）',
          textbookModule: '选择性必修三 · 气体的等温变化',
          coreIdea:
            '底部细管连通的两汽缸内气体处处压强相等、总体积为左右两柱之和，温度不变时满足 $p_1 V_1 = p_2 V_2$。',
          knowledgeId: 'thermodynamics-2-1',
          animId: 'anim-gas-laws',
          animParams: { mode: 0, T: 300, V: 0.005 },
          animLabel: '打开玻意耳定律动画',
        },
        {
          name: '胡克定律与轻质活塞共点力平衡',
          textbookModule: '必修一 · 相互作用与平衡',
          coreIdea:
            '分别隔离左右两个轻质活塞，利用“向上气体压力 = 向下大气压力 + 弹簧拉力（左）或沙子重力（右）”求解 $k$ 与 $m$。',
          knowledgeId: 'mechanics-3-5',
        },
      ],
      stitchingPoints: [
        '用“细管连通”将左右气体合并为一个统一研究对象（共享压强 $p_2$），避免误拆成两段独立气体。',
        '用第（1）问解出的气体压强增量 $\\Delta p = p_2 - p_0 = \\frac{1}{17}p_0$ 同时喂给左活塞（定 $k$）与右活塞（定 $m$）。',
      ],
      disguises: [
        '左右汽缸横截面积不同（$S$ 与 $2S$），容易诱导学生误以为“右侧下降 $\\frac{1}{3}H$ 就等于左侧上升 $\\frac{2}{3}H$”，忽略气体是可压缩的，总体积其实变小了。',
      ],
    },
    conditionTable: [
      {
        signal: '两活塞均为轻质、初始弹簧为原长、细管连通',
        triggeredModel: '初态压强与总体积',
        hiddenTrap: '轻质活塞不计重力且弹簧原长无弹力，所以初态压强恰好等于 $p_0$，无需设活塞质量',
        firstAction: '写出 $p_1 = p_0$ 与 $V_1 = SH + 2SH = 3SH$',
      },
      {
        signal: '右侧下降 $\\frac{1}{3}H$，左侧上升 $\\frac{1}{2}H$，温度不变',
        triggeredModel: '玻意耳定律',
        hiddenTrap: '右侧气柱末高 $\\frac{2}{3}H$、左侧末高 $\\frac{3}{2}H$，必须各自乘以对应截面积 $2S$ 与 $S$ 再相加',
        firstAction: '计算 $V_2 = S\\cdot\\frac{3}{2}H + 2S\\cdot\\frac{2}{3}H = \\frac{17}{6}SH$',
      },
      {
        signal: '左侧活塞上升 $\\frac{1}{2}H$，求劲度系数 $k$ 与沙子质量 $m$',
        triggeredModel: '隔离活塞受力平衡',
        hiddenTrap: '弹簧被拉长，对左侧活塞的弹力方向**向下**（与大气压同向）；右侧沙子压在截面积 $2S$ 上，压强差要乘 $2S$',
        firstAction: '分别写 $p_0S + k\\cdot\\frac{H}{2} = p_2S$ 与 $p_0(2S) + mg = p_2(2S)$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：把连通气体当整体列玻意耳定律',
        scorePoint: '4 分',
        derivation:
          '初始时两活塞均为轻质且弹簧处于原长，气体压强为 $p_1 = p_0$，总体积为：\n' +
          '$$V_1 = SH + 2SH = 3SH$$\n' +
          '添加沙子达到新平衡后，左侧气柱高 $H + \\frac{1}{2}H = \\frac{3}{2}H$，右侧气柱高 $H - \\frac{1}{3}H = \\frac{2}{3}H$，总体积为：\n' +
          '$$V_2 = S\\cdot\\frac{3}{2}H + 2S\\cdot\\frac{2}{3}H = \\frac{17}{6}SH$$\n' +
          '因气体温度始终不变，由玻意耳定律 $p_1 V_1 = p_2 V_2$ 得：\n' +
          '$$p_0 \\cdot 3SH = p_2 \\cdot \\frac{17}{6}SH \\implies p_2 = \\frac{18}{17}p_0$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：隔离两活塞看准压强差与弹簧方向',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '两活塞受力平衡其实都只需用到气压差 $\\Delta p = p_2 - p_0 = \\frac{1}{17}p_0$：左活塞上升导致弹簧被**拉长**，把活塞往下拽；右活塞承受沙子重力，面积是 $2S$。',
        derivation:
          '末态气体相对外界大气压的压强增量为 $\\Delta p = p_2 - p_0 = \\frac{1}{17}p_0$。\n' +
          '对左侧活塞，弹簧伸长量为 $\\Delta x = \\frac{1}{2}H$，拉力方向竖直向下，由平衡条件：\n' +
          '$$p_0S + k\\cdot\\frac{1}{2}H = p_2S \\implies k\\cdot\\frac{1}{2}H = \\frac{1}{17}p_0S \\implies k = \\frac{2p_0S}{17H}$$\n' +
          '对右侧活塞，截面积为 $2S$，由平衡条件：\n' +
          '$$p_0(2S) + mg = p_2(2S) \\implies mg = \\frac{2}{17}p_0S \\implies m = \\frac{2p_0S}{17g}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '初态判定',
        prompt: '左右两汽缸用细管连通，应该把气体合起来算还是分开算？初态弹簧为原长、活塞轻质，初态压强是多少？',
      },
      {
        level: 2,
        stage: '体积核算',
        prompt: '小心截面积分别是 $S$ 和 $2S$！末态左侧高 $\\frac{3}{2}H$、右侧高 $\\frac{2}{3}H$，合起来总体积 $V_2$ 是多少？',
      },
      {
        level: 3,
        stage: '活塞平衡',
        prompt: '算出 $p_2$ 后先求出压强差 $p_2 - p_0$，再分别对左右两个轻质活塞列受力平衡方程（注意弹簧是拉长还是压缩！）。',
      },
    ],
    microVariant: {
      title: '把两汽缸横截面积改为相等（均为 S）',
      statement:
        '其他条件不变，将右侧汽缸截面积也改为 $S$，缓慢加沙后右侧下降 $\\frac{1}{2}H$，左侧上升 $\\frac{1}{3}H$。',
      oralRequirement:
        '请口述：此时总体积变化怎么计算？弹簧弹力和沙子重力之间的数值关系是什么？',
      referenceApproach:
        '总体积由 $2SH$ 变为 $(\\frac{1}{2} + \\frac{4}{3})SH = \\frac{11}{6}SH$，气压变为 $\\frac{12}{11}p_0$；因为两侧截面积相同，由平衡条件直接得到 $k\\cdot\\frac{H}{3} = mg = \\frac{1}{11}p_0S$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2023 湖北热学题把玻意耳定律和弹簧平衡结合在一起。记住一个口诀：气体连通当整体，求力隔离看活塞！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '用玻意耳定律求末态压强',
        prompt: '左缸面积 $S$、右缸 $2S$，初高均为 $H$；末态左升 $\\frac{H}{2}$、右降 $\\frac{H}{3}$。总体积从 $3SH$ 变为多少？末态压强 $p_2$ 是多少？',
        expectedKeywords: ['17/6', '18/17'],
        successFeedback: '太稳了！$V_2 = \\frac{17}{6}SH$，由玻意耳定律直接得出 $p_2 = \\frac{18}{17}p_0$。',
        diagnostics: {
          missed_condition: '左右汽缸截面积不同（$S$ 与 $2S$），计算体积时不能漏掉系数 2。',
          wrong_model: '气体温度不变且底部连通，合为一个整体使用 $p_1V_1 = p_2V_2$。',
          tool_conversion_stuck: '左末高 $H + \\frac{H}{2} = \\frac{3}{2}H$，右末高 $H - \\frac{H}{3} = \\frac{2}{3}H$，分别乘 $S$ 和 $2S$ 再相加。',
          calculation_slip: '$\\frac{3}{2} + \\frac{4}{3} = \\frac{9+8}{6} = \\frac{17}{6}$，所以 $p_2 = \\frac{3}{17/6}p_0 = \\frac{18}{17}p_0$。',
        },
      },
      {
        id: 'cp-2',
        title: '隔离活塞求 k 与 m',
        prompt: '末态气压差 $\\Delta p = \\frac{1}{17}p_0$。分别隔离左右活塞（注意弹簧被拉长），求劲度系数 $k$ 和沙子质量 $m$。',
        expectedKeywords: ['2p0S/17H', '2p_0S/17H', '2p0S/17g', '2p_0S/17g', '2/17'],
        successFeedback: '满分通关！$k = \\frac{2p_0S}{17H}$，$m = \\frac{2p_0S}{17g}$，双活塞受力分析滴水不漏。',
        diagnostics: {
          missed_condition: '右侧活塞面积是 $2S$，别按 $S$ 计算气压差产生的力。',
          wrong_model: '左侧活塞上升，弹簧处于拉伸状态，弹力方向竖直向下。',
          tool_conversion_stuck: '左：$k\\cdot\\frac{H}{2} = \\Delta p \\cdot S$；右：$mg = \\Delta p \\cdot 2S$。',
          calculation_slip: '核对系数：左边除以 $\\frac{H}{2}$ 相当于乘 2，得到 $\\frac{2p_0S}{17H}$。',
        },
      },
    ],
    closingSummary: [
      '底部连通的多汽缸热学题，先用“压强相等”把所有封闭气体合并成一个系统求总体积变化。',
      '遇到面积不同的双活塞，千万别凭液体不可压缩的直觉猜升降高度比，严格按体积公式相加。',
      '隔离活塞列平衡时，用气压差 $\\Delta p = p_2 - p_0$ 写方程更干净，并第一时间核对弹簧是伸长还是压缩。',
    ],
    variantQuestion:
      '如果之后缓慢加热使左侧活塞回到初始高度 $H$（弹簧恢复原长），此时右侧活塞会高于还是低于初始高度 $H$？请口述原因。',
  },
}
