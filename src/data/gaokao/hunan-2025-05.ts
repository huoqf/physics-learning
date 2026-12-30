import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2025_05: GaokaoProblem = {
  id: 'prob-2025-hunan-05',
  subject: 'physics',
  year: 2025,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 5,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '轻绳与库仑力三力平衡及剪断轻绳瞬时加速度突变',
  topic: 'electrostatics-circuits',
  topicLabel: '静电场与电路',
  knowledgeIds: ['electricity-1-1', 'mechanics-3-5', 'mechanics-4-9'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2025年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P4–P5',
  diagramId: 'prob-2025-hunan-05',
  stem:
    '如图，两带电小球的质量均为 $m$，小球 $A$ 用一端固定在墙上的绝缘轻绳连接，小球 $B$ 用固定的绝缘轻杆连接。$A$ 球静止时，轻绳与竖直方向的夹角为 $60^\\circ$，两球连线与轻绳的夹角为 $30^\\circ$，整个系统在同一竖直平面内，重力加速度大小为 $g$。下列说法正确的是（　　）\n\n' +
    'A. $A$ 球静止时，轻绳上拉力为 $2mg$\n' +
    'B. $A$ 球静止时，$A$ 球与 $B$ 球间的库仑力为 $2mg$\n' +
    'C. 若将轻绳剪断，则剪断瞬间 $A$ 球加速度大小为 $g$\n' +
    'D. 若将轻绳剪断，则剪断瞬间轻杆对 $B$ 球的作用力变小',
  officialAnswer: 'C',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖南卷教师版 .pdf（P4–P5）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-coulomb-law',
    presetParams: { q1: 3, q2: 3, r: 0.3, mode: 0 },
    presetDescription: '载入库仑定律仿真，观察两带电小球连线方向上的等大反向静电力',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '三力平衡矢量三角形（等腰三角形）',
          textbookModule: '必修一 · 共点力的平衡',
          coreIdea: '静止时三个力（重力 $mg$、绳拉力 $T$、库仑力 $F_{\\text{库}}$）首尾相连构成顶角为 $120^\\circ$、两底角为 $30^\\circ$ 的等腰三角形。',
          knowledgeId: 'mechanics-3-5',
        },
        {
          name: '库仑力瞬时性（不变）与轻绳突变',
          textbookModule: '必修一 · 轻质物体突变 + 必修三 · 库仑定律',
          coreIdea: '剪断轻绳瞬间，拉力 $T$ 突变为 $0$，而两球距离来不及变化，故库仑力与重力不变；剩余两力的合力必与原拉力 $T$ 等大反向。',
          knowledgeId: 'mechanics-4-9',
          animId: 'anim-coulomb-law',
          animParams: { q1: 3, q2: 3, r: 0.3, mode: 0 },
          animLabel: '打开库仑定律动画',
        },
      ],
      stitchingPoints: [
        '把几何角 $60^\\circ$ 与 $30^\\circ$ 转化为力三角形中的等腰对称关系，再用“剪断瞬间仅绳力消失”直接反推瞬时合力与加速度。',
      ],
      disguises: [
        'D 项诱导学生以为剪断 $A$ 的绳子会影响 $B$，实际上 $B$ 只受重力、库仑力和杆力，剪断瞬间位置未变，库仑力完全不变。',
      ],
    },
    conditionTable: [
      {
        signal: '轻绳与竖直方向成 $60^\\circ$，两球连线与轻绳成 $30^\\circ$',
        triggeredModel: '三力平衡矢量三角形',
        hiddenTrap: '判断库仑力是引力还是斥力：为使 $A$ 平衡，库仑力必沿 $A\\to B$ 方向（引力）',
        firstAction: '画出重力 $mg$、斜向左下拉力 $T$ 与斜向右上库仑力 $F$ 的夹角关系',
      },
      {
        signal: '若将轻绳剪断，求剪断瞬间 $A$ 球加速度与 $B$ 球杆力',
        triggeredModel: '轻绳瞬时突变 + 库仑力不变',
        hiddenTrap: '剪断瞬间位置尚未改变，故 $A$、$B$ 间库仑力大小和方向均保持不变',
        firstAction: '$F_{\\text{合},A} = T = mg \\implies a_A = g$；对 $B$ 受力不变故杆力不变',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由三力平衡对称性求拉力 T 与库仑力 F',
        scorePoint: '2 分',
        derivation:
          '对静止的小球 $A$ 受力分析：受竖直向下的重力 $mg$、沿绳向左下方的拉力 $T$ 和沿 $AB$ 连线指向 $B$ 的库仑引力 $F$。\n' +
          '由几何关系，拉力 $T$ 与竖直向下方向夹角为 $60^\\circ$，库仑力 $F$ 的反向延长线与竖直向下方向夹角为 $60^\\circ - 30^\\circ = 30^\\circ$，与拉力 $T$ 的夹角也为 $30^\\circ$。\n' +
          '因此 $mg$ 与 $T$ 构成等腰三角形的两腰，由平衡条件：\n' +
          '$$T = mg, \\quad F = 2mg\\cos 30^\\circ = \\sqrt{3}mg$$\n' +
          '故 A、B 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：剪断瞬间仅绳力消失，库仑力不变',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '剪断瞬间小球还没来得及移动，库仑力 $F = k\\frac{q_1 q_2}{r^2}$ 完全不变！所以 $A$ 的瞬时合力就是原绳拉力的反向量，$B$ 的受力一个都没变。',
        derivation:
          '剪断轻绳瞬间，轻绳拉力 $T$ 突变为 $0$，而 $A$、$B$ 两球距离来不及变化，库仑力 $F$ 与重力 $mg$ 均保持不变。\n' +
          '由三力平衡可知，$F$ 与 $mg$ 的合力与原拉力 $T$ 等大反向，大小为 $mg$，故 $A$ 球加速度大小 $a = \\frac{mg}{m} = g$，C 正确。\n' +
          '对 $B$ 球，其重力与所受库仑力均不变，仍静止，轻杆对 $B$ 球的作用力保持不变，D 错误。\n' +
          '故选 C。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '方向判定',
        prompt: '轻绳拉着 $A$ 球向左下，重力竖直向下，库仑力必须是沿 $AB$ 指向 $B$ 的引力才能平衡吗？',
      },
      {
        level: 2,
        stage: '角度几何',
        prompt: '$T$ 与 $mg$ 夹角为 $60^\\circ$，而 $F$ 的反向延长线正好平分 $T$ 与 $mg$ 的夹角（各 $30^\\circ$），那么 $T$ 和 $mg$ 什么关系？',
      },
      {
        level: 3,
        stage: '突变瞬间',
        prompt: '剪断轻绳那一瞬间，两球距离改变了吗？库仑力变不变？$A$ 的合力等于谁？',
      },
    ],
    microVariant: {
      title: '微变式：求剪断前轻杆对 B 球的作用力方向',
      statement: '若题中轻杆换成水平轻杆且已知 $A$ 球静止，剪断轻绳瞬间轻杆对 $B$ 球的作用力方向是否沿杆水平？',
      oralRequirement: '口述判断理由。',
      referenceApproach:
        '不沿杆水平！因为 $B$ 球除水平方向的库仑分力外，还受竖直向下的重力与库仑力的竖直分力，杆力必须斜向右上方以平衡合力。',
    },
  },
  coachScript: {
    openingMessage:
      '这道静电场+力学平衡题藏着一个超漂亮的对称角：$60^\\circ$ 和 $30^\\circ$ 正好构成角平分线！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求轻绳拉力与库仑力',
        prompt: '$T$ 与竖直方向成 $60^\\circ$，库仑力反向延长线与 $T$、$mg$ 各成 $30^\\circ$。算出 $T$ 和库仑力 $F$ 的大小。',
        expectedKeywords: ['mg', '√3', '3'],
        successFeedback: '精准！等腰对称给出 $T = mg$、$F = \\sqrt{3}mg$，A 和 B 都错。',
        diagnostics: {
          missed_condition: '把 $AB$ 虚线向 $A$ 左下方延长，就能看到它正好平分 $60^\\circ$ 角。',
          wrong_model: '三力平衡时任意两力的合力与第三个力等大反向。',
          tool_conversion_stuck: '在菱形（等腰对角线）中 $T = mg$，$F = 2mg\\cos 30^\\circ$。',
          calculation_slip: '$\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$，乘 $2$ 得 $\\sqrt{3}mg$。',
        },
      },
      {
        id: 'cp-2',
        title: '剪断轻绳瞬时分析',
        prompt: '剪断轻绳瞬间，库仑力变不变？$A$ 球的加速度大小和 $B$ 球所受杆力怎么变化？选哪项？',
        expectedKeywords: ['不变', 'g', 'C'],
        successFeedback: '通关！剪断瞬间位置未变库仑力不变，$a_A = g$、杆力不变，选 C。',
        diagnostics: {
          missed_condition: '剪断瞬间位移为零，故 $r$ 不变、库仑力不变。',
          wrong_model: '撤去一个力后，其余不变的力的合力与被撤去的力等大反向。',
          tool_conversion_stuck: '$a_A = \\frac{T}{m} = \\frac{mg}{m} = g$。',
          calculation_slip: '核对选项字母为 C。',
        },
      },
    ],
    closingSummary: [
      '第一，遇到三力平衡夹角出现 $60^\\circ$ 与 $30^\\circ$ 时，先画角平分线或矢量三角形，往往直接得等腰关系。',
      '第二，剪断轻绳瞬间，绳弹力突变为零，而重力与库仑力因位置未变均保持不变。',
      '第三，原来静止的物体突然撤去一个力，其瞬时合力大小就等于被撤去的那个力的大小。',
    ],
    variantQuestion:
      '如果将 $A$ 球下方的轻绳换成一根原长未变的绝缘轻弹簧，剪断轻弹簧瞬间 $A$ 球的加速度还是 $g$ 吗？',
  },
}
