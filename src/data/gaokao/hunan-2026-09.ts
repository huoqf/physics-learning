import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2026_09: GaokaoProblem = {
  id: 'prob-2026-hunan-09',
  subject: 'physics',
  year: 2026,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 9,
  totalScore: 5,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '双氦气球水平匀速拉行的三维共点力动态平衡',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-3-5', 'mechanics-4-method-1'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2026年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P5–P6',
  diagramId: 'prob-2026-hunan-09',
  stem:
    '如图，某同学将两个相同的球形氦气球用等长的轻绳系在一起，拉着绳使气球随人一起做水平匀速运动。运动过程中，球心始终在绳的延长线上且球心连线水平，两绳所构成的平面与水平面的夹角为 $\\theta$（$\\theta < 90^\\circ$），两球间的弹力为 $F$。气球受到空气阻力的大小与相对空气的速率成正比，空气始终相对于地面静止，忽略气球形状的变化。该同学沿原方向运动速度缓慢增大，下列说法正确的是（　　）\n\n' +
    'A. $\\theta$ 增大\n' +
    'B. $\\theta$ 减小\n' +
    'C. $F$ 增大\n' +
    'D. $F$ 减小',
  officialAnswer: 'BC',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖南卷教师版 .pdf（P5–P6）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-equilibrium',
    presetParams: { m: 2.0, theta1: 45, theta2: 45, mode: 0 },
    presetDescription: '载入共点力平衡仿真，观察倾角变化时绳子拉力与分力的动态关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '整体法分析两球竖直与水平平衡',
          textbookModule: '必修一 · 整体法与隔离法',
          coreIdea: '把两球看成整体，内力 $F$ 相互抵消，直接由浮力、重力、空气阻力和两绳总拉力的竖直/水平分量列出平衡方程。',
          knowledgeId: 'mechanics-4-method-1',
        },
        {
          name: '隔离法分析单球横向弹力平衡',
          textbookModule: '必修一 · 共点力的平衡',
          coreIdea: '两球球心紧贴且连线水平，两绳夹角 $2\\alpha$ 恒定，单球横向平衡满足 $F = T\\sin\\alpha$。',
          knowledgeId: 'mechanics-3-5',
          animId: 'anim-equilibrium',
          animParams: { m: 2.0, theta1: 45, theta2: 45, mode: 0 },
          animLabel: '打开共点力平衡动画',
        },
      ],
      stitchingPoints: [
        '将三维空间的两绳平面倾斜角 $\\theta$ 与两绳内部半张角 $\\alpha$ 解耦：先在两绳平面内把两根绳合成一根等效总绳 $2T\\cos\\alpha$，再在竖直-水平剖面做二维平衡分析。',
      ],
      disguises: [
        '三维立体几何看起来吓人，其实“球心连线水平且等长轻绳”保证了半张角 $\\alpha$ 是几何定值，瞬间降维为熟悉的二维平衡问题。',
      ],
    },
    conditionTable: [
      {
        signal: '两个相同氦气球，等长轻绳，球心始终在绳延长线上',
        triggeredModel: '几何锁定两绳夹角 $2\\alpha$ 恒定',
        hiddenTrap: '误以为速度变化会改变两绳之间的张角 $2\\alpha$',
        firstAction: '画出两绳构成的倾斜平面，标出恒定半张角 $\\alpha$',
      },
      {
        signal: '阻力 $f = kv$，运动速度 $v$ 缓慢增大',
        triggeredModel: '整体法二维正交分解',
        hiddenTrap: '直接对单球列三维方程，未知数过多算不清',
        firstAction: '整体列 $2(F_{\\text{浮}} - mg) = 2T\\cos\\alpha\\sin\\theta$ 和 $2kv = 2T\\cos\\alpha\\cos\\theta$',
      },
      {
        signal: '求两球间的弹力 $F$ 如何变化',
        triggeredModel: '隔离法（沿球心连线方向平衡）',
        hiddenTrap: '忽视竖直净浮力不变而 $\\theta$ 减小导致绳拉力 $T$ 增大',
        firstAction: '单球列 $F = T\\sin\\alpha$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：整体法将两根斜绳合成为等效总绳，判定 θ 与 T',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '两球之间的弹力 $F$ 是内力，直接隔离容易在三维角度里迷失。先把两球合起来，利用恒定半张角 $\\alpha$ 把两绳拉力合成 $2T\\cos\\alpha$（方向就在两绳平面内与水平面成 $\\theta$ 角），三维瞬间变二维！',
        derivation:
          '设每根绳的拉力大小为 $T$，两绳之间的夹角为 $2\\alpha$（由等长轻绳与球半径决定，$\\alpha$ 为定值），每个气球受浮力 $F_{\\text{浮}}$、重力 $mg$、空气阻力 $f = kv$。\n' +
          '对双气球整体列平衡方程：\n' +
          '竖直方向：$2F_{\\text{浮}} - 2mg = 2T\\cos\\alpha\\sin\\theta$\n' +
          '水平方向：$2kv = 2T\\cos\\alpha\\cos\\theta$\n' +
          '两式相除得：\n' +
          '$$\\tan\\theta = \\frac{F_{\\text{浮}} - mg}{kv}$$\n' +
          '当速度 $v$ 缓慢增大时，$\\tan\\theta$ 减小，故 $\\theta$ 减小（A 错、B 对）。\n' +
          '又由竖直方程 $T = \\frac{F_{\\text{浮}} - mg}{\\cos\\alpha\\sin\\theta}$，因 $\\theta$ 减小且 $\\theta < 90^\\circ$，$\\sin\\theta$ 减小，故绳子拉力 $T$ 增大。',
      },
      {
        id: 'step-2',
        title: '隔离法分析单球：判定球间弹力 F',
        scorePoint: '选项核验',
        derivation:
          '对单个气球沿球心连线（水平侧向）方向列平衡方程：\n' +
          '$$F = T\\sin\\alpha$$\n' +
          '由于 $\\alpha$ 不变而 $T$ 增大，故两球间的弹力 $F$ 增大（C 对、D 错）。故选 BC。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '几何降维',
        prompt: '两球紧贴、绳长相等、球心在绳延长线上，这说明两绳之间的夹角 $2\\alpha$ 会随速度变化吗？',
      },
      {
        level: 2,
        stage: '整体法求 θ',
        prompt: '把两球看成整体，竖直方向净浮力与总拉力竖直分量平衡，水平方向总阻力与总拉力水平分量平衡。写出 $\\tan\\theta$ 的表达式。',
      },
      {
        level: 3,
        stage: '隔离法求 F',
        prompt: '从竖直方程先判断拉力 $T$ 变大还是变小，再用单球沿球心连线方向的平衡式 $F = T\\sin\\alpha$ 判断 $F$。',
      },
    ],
    microVariant: {
      title: '微变式：若改用更长的轻绳系住两球',
      statement: '保持运动速度 $v$ 不变，将两根轻绳同时加长（球的大小不变），倾角 $\\theta$ 和球间弹力 $F$ 各怎么变？',
      oralRequirement: '口述 $\\alpha$ 变化如何影响 $\\theta$、$T$ 与 $F$。',
      referenceApproach:
        '整体法 $\\tan\\theta = \\frac{F_{\\text{浮}}-mg}{kv}$ 与绳长无关，故 $\\theta$ 不变；绳变长使 $\\alpha$ 减小，而 $F = T\\sin\\alpha = \\frac{(F_{\\text{浮}}-mg)\\tan\\alpha}{\\sin\\theta}$，故 $F$ 减小。',
    },
  },
  coachScript: {
    openingMessage:
      '这道三维平衡题其实特别巧妙：先用整体法消掉两球间的弹力 $F$，只盯住 $\\theta$ 和绳拉力 $T$。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '整体法判断 θ 变化',
        prompt: '对整体列竖直与水平平衡式，得出 $\\tan\\theta = \\frac{F_{\\text{浮}} - mg}{kv}$。速度 $v$ 增大时，$\\theta$ 和 $T$ 怎么变？',
        expectedKeywords: ['减小', '增大'],
        successFeedback: '非常精准！$v$ 增大使 $\\tan\\theta$ 减小故 $\\theta$ 减小；又竖直净浮力不变，所以 $T$ 增大。',
        diagnostics: {
          missed_condition: '“空气阻力与速率成正比”，即 $f = kv$ 随 $v$ 增大而增大。',
          wrong_model: '整体竖直净浮力恒等于 $2T\\cos\\alpha\\sin\\theta$。',
          tool_conversion_stuck: '两式相除得 $\\tan\\theta$，由 $\\sin\\theta$ 减小反推 $T$ 增大。',
          calculation_slip: '$\\theta$ 减小，$T$ 增大。',
        },
      },
      {
        id: 'cp-2',
        title: '隔离法判断 F 变化',
        prompt: '单球沿球心连线满足 $F = T\\sin\\alpha$，其中 $\\alpha$ 恒定。弹力 $F$ 怎么变？最终选哪两项？',
        expectedKeywords: ['增大', 'BC'],
        successFeedback: '通关！$T$ 增大且 $\\alpha$ 不变，故 $F$ 增大，答案是 BC。',
        diagnostics: {
          missed_condition: '球心始终在绳延长线上，几何三角形不变故 $\\alpha$ 不变。',
          wrong_model: '隔离单个气球，弹力与绳拉力的侧向分力平衡。',
          tool_conversion_stuck: '直接看 $F = T\\sin\\alpha$ 中谁变了。',
          calculation_slip: '正确选项组合为 BC。',
        },
      },
    ],
    closingSummary: [
      '第一，多体三维平衡先用整体法消内力，把对称的两根绳合成一根等效绳降维成二维问题。',
      '第二，生活直觉也很管用：拉着气球跑越快，绳子被风吹得越斜（$\\theta$ 减小），绳子也绷得越紧（$T$ 增大）。',
      '第三，只要两绳夹角 $2\\alpha$ 几何锁定，侧向挤压力 $F = T\\sin\\alpha$ 就和 $T$ 同增同减。',
    ],
    variantQuestion:
      '如果保持跑动速度不变，把两根等长轻绳同时加长，口述 $\\theta$ 和 $F$ 分别怎么变？',
  },
}
