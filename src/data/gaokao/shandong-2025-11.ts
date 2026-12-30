import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_11: GaokaoProblem = {
  id: 'prob-2025-shandong-11',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 11,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '光滑半球绝缘碗内两不等量同种电荷平衡与电场电势分布',
  topic: 'electrostatics-circuits',
  topicLabel: '电场与电路',
  knowledgeIds: ['electricity-1-1', 'electricity-1-6', 'mechanics-3-5'],
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P6–P8',
  diagramId: 'prob-2025-shandong-11',
  stem:
    '球心为 $O$，半径为 $R$ 的半球形光滑绝缘碗固定于水平地面上，带电量分别为 $+2q$ 和 $+q$ 的小球甲、乙刚好静止于碗内壁 $A$、$B$ 两点，过 $O$、$A$、$B$ 的截面如图所示，$C$、$D$ 均为圆弧上的点，$OC$ 沿竖直方向，$\\angle AOC = 45^\\circ$，$OD \\perp AB$，$A$、$B$ 两点间距离为 $\\sqrt{3}R$，$E$、$F$ 为 $AB$ 连线的三等分点。下列说法正确的是（　　）\n\n' +
    'A. 甲的质量小于乙的质量\n' +
    'B. $C$ 点电势高于 $D$ 点电势\n' +
    'C. $E$、$F$ 两点电场强度大小相等，方向相同\n' +
    'D. 沿直线从 $O$ 点到 $D$ 点，电势先升高后降低',
  officialAnswer: 'BD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P6–P8）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-coulomb-law',
    presetParams: { q1: 4, q2: 2, r: 0.3, mode: 0 },
    presetDescription: '载入库仑定律动画，观察不等量同种电荷间等大反向的斥力与非对称平衡',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '拉密（正弦）定理判质量大小',
          textbookModule: '必修一 · 共点力的平衡',
          coreIdea: '在等腰 $\\triangle OAB$ 中，弦长 $AB = \\sqrt{3}R$ 得底角 $\\angle OAB = \\angle OBA = 30^\\circ$；甲偏离竖直 $45^\\circ$、乙偏离竖直 $75^\\circ$，库仑力等大，由 $\\frac{mg}{\\sin 30^\\circ} = \\frac{F_{\\text{库}}}{\\sin\\theta}$ 知 $m_\\text{甲} > m_\\text{乙}$。',
          knowledgeId: 'mechanics-3-5',
          animId: 'anim-coulomb-law',
          animParams: { q1: 4, q2: 2, r: 0.3, mode: 0 },
          animLabel: '打开库仑定律动画',
        },
        {
          name: '点电荷电场与电势标量叠加',
          textbookModule: '必修三 · 电势能和电势',
          coreIdea: '甲电荷量 $+2q$ 大于乙 $+q$，将 $A$ 处 $+2q$ 拆成 $(+q) + (+q)$ 叠加，立刻看出 $E, F$ 不对称且 $C$ 点距 $+2q$ 更近但 $C\\to D$ 沿场强方向电势降低！',
          knowledgeId: 'electricity-1-6',
        },
      ],
      stitchingPoints: ['利用 $OD \\perp AB$ 得出 $OD$ 是 $AB$ 的中垂线（$D$ 与 $A, B$ 等距），于是 $O, D$ 两侧距离变化和 $C$ 到 $D$ 的电势差比较都变得超级直观！'],
      disguises: ['故意把 $+2q$ 和 $+q$ 放在不对称的位置（甲更靠下、乙更靠上），综合考查受力正弦定理、场强矢量叠加和电势标量叠加。'],
    },
    conditionTable: [
      {
        signal: '$AB = \\sqrt{3}R$，$\\angle AOC = 45^\\circ$，$OD \\perp AB$',
        triggeredModel: '等腰三角形角度推导',
        hiddenTrap: '由 $2R\\cos 30^\\circ = \\sqrt{3}R$ 得 $\\angle AOB = 120^\\circ$，故 $\\angle BOC = 75^\\circ$',
        firstAction: '算 $m_\\text{甲} = \\frac{F\\sin 30^\\circ}{g\\sin 45^\\circ}$，$m_\\text{乙} = \\frac{F\\sin 30^\\circ}{g\\sin 75^\\circ}$，得 $m_\\text{甲} > m_\\text{乙}$',
      },
      {
        signal: '比较 $C, D$ 电势、$E, F$ 场强与 $O\\to D$ 电势变化',
        triggeredModel: '叠加原理',
        hiddenTrap: '直线上离两个正电荷最近的点在 $OD$ 与 $AB$ 交点（垂足）处，电势最高',
        firstAction: '用垂足距两电荷最近判 D 对；用 $C\\to D$ 沿电场线分方向判 B 对',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '判 A：拉密定理（矢量三角形正弦定理）比较质量',
        scorePoint: '2 分',
        derivation:
          '由 $OA = OB = R$ 及 $AB = \\sqrt{3}R$ 可知 $\\angle OAB = \\angle OBA = 30^\\circ$，$\\angle AOB = 120^\\circ$。\n' +
          '又 $\\angle AOC = 45^\\circ$，故 $\\angle BOC = 120^\\circ - 45^\\circ = 75^\\circ$。\n' +
          '设 $OC$ 交 $AB$ 于 $G$，则 $\\angle OGA = 105^\\circ$、$\\angle OGB = 75^\\circ$。由力三角形正弦定理（$F_{\\text{电}}$ 大小相等）：\n' +
          '$$\\frac{m_{\\text{甲}}g}{\\sin 30^\\circ} = \\frac{F_{\\text{电}}}{\\sin 45^\\circ}, \\quad \\frac{m_{\\text{乙}}g}{\\sin 30^\\circ} = \\frac{F_{\\text{电}}}{\\sin 75^\\circ}$$\n' +
          '因为 $\\sin 45^\\circ < \\sin 75^\\circ$，所以 $m_{\\text{甲}} > m_{\\text{乙}}$，A 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：判 B、C、D——拆分电荷叠加与垂足极值法',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation: '判断 $E, F$ 场强时把 $A$ 处 $+2q$ 拆成“等量正电荷 $(+q, +q)$”再加一个“$A$ 处额外 $+q$”，对称性瞬间破题！',
        derivation:
          'B. 圆弧 $CD$ 上各点距 $+2q$（甲）更近，由 $E = k\\frac{Q}{r^2}$ 知合场强均指向右下方（切向分量指向 $D$）。将正试探电荷从 $C$ 移到 $D$ 电场力做正功，电势能减小，故 $\\varphi_C > \\varphi_D$，B 正确。\n' +
          'C. 若 $A, B$ 均为 $+q$，则 $E, F$ 处场强大小相等、方向相反；再叠加上 $A$ 处额外的 $+q$，该额外电场在 $E$ 点更强且方向向右，在 $F$ 点更弱，故 $E, F$ 两点合场强不可能大小相等方向相同，C 错误。\n' +
          'D. 因 $OD \\perp AB$，设垂足为 $H$。沿直线 $O\\to H\\to D$ 移动时，到 $A$ 和 $B$ 的距离同时先减小（至 $H$ 点最小）后增大，由点电荷电势 $\\varphi = k\\frac{2q}{r_A} + k\\frac{q}{r_B}$ 知电势先升高后降低，D 正确。\n' +
          '故选 BD。',
      },
    ],
    hintCards: [
      { level: 1, stage: '角度几何', prompt: '在等腰 $\\triangle OAB$ 中 $AB = \\sqrt{3}R$，顶角 $\\angle AOB$ 和 $\\angle BOC$ 分别是多少度？' },
      { level: 2, stage: '比较质量', prompt: '谁的位置更靠下（偏离竖直更近）？在库仑斥力相同的情况下，谁的质量应该更大？' },
      { level: 3, stage: 'O 到 D 电势', prompt: '沿垂直于 $AB$ 的线段 $OD$ 从 $O$ 走到 $D$，到 $A$、$B$ 的距离怎么变化？电势怎么变化？' },
    ],
    microVariant: {
      title: '微变式：若两球电量相等',
      statement: '若甲、乙两球均带 $+q$，在碗内静止平衡时，两球一定关于竖直轴 $OC$ 对称吗？此时 $C$ 点和 $D$ 点谁电势高？',
      oralRequirement: '口述判断理由。',
      referenceApproach: '仅当两球质量也相等时才关于 $OC$ 对称；若对称则 $OD$ 与 $OC$ 重合（$C=D$），电势相等。',
    },
  },
  coachScript: {
    openingMessage: '光滑半球碗里的不等量双球题：先用几何角比质量，再用叠加法判电场与电势！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判甲乙质量大小',
        prompt: '$\\angle AOB = 120^\\circ$，$\\angle AOC = 45^\\circ$，故 $\\angle BOC = 75^\\circ$。库仑力大小相同，甲更靠近碗底，甲质量大于还是小于乙？',
        expectedKeywords: ['大于'],
        successFeedback: '精准！$\\sin 45^\\circ < \\sin 75^\\circ \\implies m_\\text{甲} > m_\\text{乙}$，A 错。',
        diagnostics: {
          missed_condition: '$\\angle AOC = 45^\\circ < \\angle BOC = 75^\\circ$。',
          wrong_model: '偏离竖直角度越小的球，越重才能抵挡同样的水平斥力。',
          tool_conversion_stuck: '正弦定理：$m_\\text{甲}/m_\\text{乙} = \\sin 75^\\circ / \\sin 45^\\circ > 1$。',
          calculation_slip: '甲质量大于乙质量。',
        },
      },
      {
        id: 'cp-2',
        title: '判断电势并选答案',
        prompt: '沿 $OD \\perp AB$ 从 $O$ 到 $D$，电势先升高后降低吗？本题选哪两项？',
        expectedKeywords: ['BD'],
        successFeedback: '通关！选 BD！',
        diagnostics: {
          missed_condition: '$OD$ 与 $AB$ 交点距两正电荷都最近，电势在该点最大。',
          wrong_model: '在 $C$ 点距 $+2q$ 更近且 $D$ 在 $AB$ 中垂线上，故 $\\varphi_C > \\varphi_D$。',
          tool_conversion_stuck: '对照 B、D。',
          calculation_slip: '核对选项字母为 BD。',
        },
      },
    ],
    closingSummary: [
      '第一，半球碗内两球平衡，库仑力沿弦方向等大，越重的小球越靠近碗底（偏角越小）。',
      '第二，不等量电荷叠加时可拆分成“等量对称 + 额外单电荷”，迅速看穿场强对称性是否被破坏。',
      '第三，沿不过电荷的直线移动，到两正电荷距离同时取极小值处电势必取极大值。',
    ],
    variantQuestion: '在 $AB$ 连线上（不含 $A, B$）场强为零的点，更靠近甲球还是乙球？',
  },
}
