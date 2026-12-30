import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2026_01: GaokaoProblem = {
  id: 'prob-2026-guangdong-01',
  subject: 'physics',
  year: 2026,
  province: '广东',
  paper: '广东卷',
  questionNumber: 1,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '核钟激光激发原子核能级跃迁的频率与波长估算',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['modern-1-4', 'modern-1-1'],
  masterModelId: 'model-bohr-transition',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2026年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P1',
  stem:
    '核钟是基于原子核能级跃迁来建立高精度时间标准的装置，原子核可吸收光子发生类似原子的能级跃迁。现有一种激光能够激发某原子核从基态跃迁至激发态，其能级差约为 $1.3\\times 10^{-18}\\text{ J}$，普朗克常量 $h = 6.6\\times 10^{-34}\\text{ J}\\cdot\\text{s}$，真空中光速 $c = 3.0\\times 10^8\\text{ m/s}$。关于该激光，下列说法正确的是（　　）\n\n' +
    'A. 光强倍增，此能级跃迁不能发生\n' +
    'B. 光强减半，此能级跃迁不能发生\n' +
    'C. 频率约为 $2.0\\times 10^{16}\\text{ Hz}$\n' +
    'D. 波长约为 $1.5\\times 10^{-7}\\text{ m}$',
  officialAnswer: 'D. 波长约为 $1.5\\times 10^{-7}\\text{ m}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 广东卷教师版 .pdf（P1）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-bohr-theory',
    presetParams: { mode: 1, targetLevel: 2, excitationType: 0 },
    presetDescription: '载入玻尔理论跃迁与激发机制仿真，直观体会光子吸收共振条件 ΔE = hν',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '能级跃迁光子共振条件',
          textbookModule: '选择性必修三 · 玻尔的原子模型',
          coreIdea: '吸收光子发生能级跃迁只取决于单个光子能量是否匹配 $\\Delta E = h\\nu$，与光的强弱无关。',
          knowledgeId: 'modern-1-4',
          animId: 'anim-bohr-theory',
          animParams: { mode: 1, targetLevel: 2, excitationType: 0 },
          animLabel: '打开能级跃迁动画',
        },
        {
          name: '光子能量与波长关系',
          textbookModule: '选择性必修三 · 能量量子化',
          coreIdea: '联立 $\\Delta E = h\\nu$ 与 $c = \\lambda\\nu$ 得 $\\lambda = \\frac{hc}{\\Delta E}$。',
          knowledgeId: 'modern-1-1',
        },
      ],
      stitchingPoints: [
        '借用前沿“核钟”科技背景，内核仍是高中最基础的光子能量公式与光强概念辨析。',
      ],
      disguises: [
        'C 选项数值有效数字完全正确，故意把数量级 $10^{15}$ 写成 $10^{16}$ 设陷阱。',
      ],
    },
    conditionTable: [
      {
        signal: '光强倍增 / 光强减半能否发生跃迁',
        triggeredModel: '光强决定光子数密度，频率决定单光子能量',
        hiddenTrap: '误以为光太弱能量不够或光太强能量超标',
        firstAction: '只要光子频率匹配，光强变化不影响能否跃迁，排除 A、B',
      },
      {
        signal: '$\\Delta E \\approx 1.3\\times 10^{-18}\\text{ J}$，$h = 6.6\\times 10^{-34}\\text{ J}\\cdot\\text{s}$',
        triggeredModel: '$\\nu = \\frac{\\Delta E}{h}$ 与 $\\lambda = \\frac{hc}{\\Delta E}$',
        hiddenTrap: '指数运算错一位（$-18 - (-34) = 16$，但 $1.3/6.6 \\approx 0.197$ 退一位成 $10^{15}$）',
        firstAction: '精确核对科学计数法的数量级',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '辨析光强影响：排除 A、B',
        scorePoint: '概念判断',
        derivation:
          '原子核吸收光子发生能级跃迁的条件是单个光子能量等于能级差 $\\Delta E = h\\nu$。光强大小仅影响单位时间内射来的光子个数，不改变单个光子的能量，因此光强倍增或减半均仍可发生此跃迁，故 A、B 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：精准核算科学计数法数量级',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          'C 选项的系数 $2.0$ 很诱人，最容易漏掉 $\\frac{1.3}{6.6} \\approx 0.20$ 会让指数从 $10^{16}$ 降到 $10^{15}$！把 C、D 都算一遍即可一眼避坑。',
        derivation:
          '由 $\\Delta E = h\\nu$ 得激光频率：\n' +
          '$$\\nu = \\frac{\\Delta E}{h} = \\frac{1.3\\times 10^{-18}}{6.6\\times 10^{-34}}\\,\\text{Hz} \\approx 2.0\\times 10^{15}\\,\\text{Hz}$$\n' +
          'C 项写成 $2.0\\times 10^{16}\\text{ Hz}$，故 C 错误。\n' +
          '再由 $\\lambda = \\frac{c}{\\nu} = \\frac{hc}{\\Delta E}$ 得波长：\n' +
          '$$\\lambda = \\frac{6.6\\times 10^{-34} \\times 3.0\\times 10^8}{1.3\\times 10^{-18}}\\,\\text{m} \\approx 1.5\\times 10^{-7}\\,\\text{m}$$\n' +
          '故选 D。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '光强概念',
        prompt: '改变激光的光强，单个光子的能量 $h\\nu$ 会改变吗？',
      },
      {
        level: 2,
        stage: '频率数量级',
        prompt: '计算 $\\frac{1.3}{6.6} \\times 10^{16}$，写成标准科学计数法时指数是多少？',
      },
      {
        level: 3,
        stage: '波长核验',
        prompt: '用 $\\lambda = \\frac{3.0\\times 10^8}{2.0\\times 10^{15}}$ 快速口算波长并对照 D 选项。',
      },
    ],
    microVariant: {
      title: '微变式：该激光属于哪个波段',
      statement: '根据计算出的波长 $\\lambda \\approx 1.5\\times 10^{-7}\\text{ m} = 150\\text{ nm}$，判断该激光属于哪个电磁波段？',
      oralRequirement: '口述它与可见光波长范围（$400\\sim 760\\text{ nm}$）的对比。',
      referenceApproach:
        '$150\\text{ nm}$ 小于紫光波长（约 $400\\text{ nm}$），故该激光处于紫外线（真空紫外）波段。',
    },
  },
  coachScript: {
    openingMessage:
      '这道核钟起手题重点考查光子能量公式与数量级计算。先判断光强改变会不会阻止跃迁？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判断 A、B 与计算频率',
        prompt: '光强变化影响单光子能量吗？再用 $\\nu = \\frac{\\Delta E}{h}$ 算出频率（注意科学计数法指数），C 对吗？',
        expectedKeywords: ['不影响', '15', '错'],
        successFeedback: '精准！光强不影响跃迁（A、B 错）；$\\nu \\approx 2.0\\times 10^{15}\\text{ Hz}$，C 错在写成了 $10^{16}$。',
        diagnostics: {
          missed_condition: '光强只改变光子数，不改变单个光子能量。',
          wrong_model: '跃迁条件是 $\\Delta E = h\\nu$。',
          tool_conversion_stuck: '$1.3 / 6.6 \\approx 0.197$，乘 $10^{16}$ 后得 $2.0\\times 10^{15}\\text{ Hz}$。',
          calculation_slip: '正确数量级是 $10^{15}$，故 C 错误。',
        },
      },
      {
        id: 'cp-2',
        title: '计算波长并选答案',
        prompt: '由 $\\lambda = \\frac{c}{\\nu}$ 算出波长，选出正确选项。',
        expectedKeywords: ['1.5', 'D'],
        successFeedback: '通关！$\\lambda \\approx 1.5\\times 10^{-7}\\text{ m}$，选 D。',
        diagnostics: {
          missed_condition: '光速 $c = 3.0\\times 10^8\\text{ m/s}$。',
          wrong_model: '使用 $c = \\lambda\\nu$ 计算波长。',
          tool_conversion_stuck: '$\\frac{3.0\\times 10^8}{2.0\\times 10^{15}} = 1.5\\times 10^{-7}\\text{ m}$。',
          calculation_slip: '指数 $8 - 15 = -7$，对应 D。',
        },
      },
    ],
    closingSummary: [
      '第一，吸收光子跃迁只看频率是否匹配 $\\Delta E = h\\nu$，与光强无关。',
      '第二，算科学计数法时先算系数再移小数点，防止 $10^{15}$ 与 $10^{16}$ 的数量级陷阱。',
      '第三，求得频率 $\\nu$ 后直接用 $\\lambda = c/\\nu$ 即可快速复核波长。',
    ],
    variantQuestion:
      '算出来的波长 $150\\text{ nm}$ 比可见光短还是长？它属于哪个波段？',
  },
}
