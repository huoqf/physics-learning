import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_05: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-05',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 5,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '沙尘颗粒稳速沉降收尾速度与下落时间估算',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-3-5'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P3',
  stem:
    '有一离地面高度 $20\\text{ m}$、质量为 $2 \\times 10^{-13}\\text{ kg}$ 稳定竖直降落的沙尘颗粒，在其降落过程中受到的阻力与速率 $v$ 成正比，比例系数 $1 \\times 10^{-9}\\text{ kg/s}$，重力加速度 $g = 10\\text{ m/s}^2$，则它降落到地面的时间约为（　　）\n\n' +
    'A. $0.5\\text{ h}$\n' +
    'B. $3\\text{ h}$\n' +
    'C. $28\\text{ h}$\n' +
    'D. $166\\text{ h}$',
  officialAnswer: 'B',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P3）+ 独立物理验算确认。',
  deconstruction: {
    onion: {
      baseModels: [
        { name: '收尾速度二力平衡', textbookModule: '必修一 · 共点力的平衡', coreIdea: '稳定竖直降落即匀速运动：$mg = kv_m$，再由 $t = \\frac{h}{v_m}$ 换算为小时。', knowledgeId: 'mechanics-3-5' },
      ],
      stitchingPoints: ['先求收尾速度 $v_m = 2\\times 10^{-3}\\text{ m/s}$，再算秒数 $10^4\\text{ s}$ 并除以 $3600$ 化为小时。'],
      disguises: ['科学计数法指数相差较大，注意 $-13 + 1 - (-9) = -3$。'],
    },
    conditionTable: [
      { signal: '$m = 2\\times 10^{-13}\\text{ kg}, k = 1\\times 10^{-9}\\text{ kg/s}, h = 20\\text{ m}$', triggeredModel: '平衡 + 匀速 $t = h/v_m$', hiddenTrap: '别忘了把秒除以 $3600$ 换算成小时（h）', firstAction: '$v_m = \\frac{mg}{k} = 2\\times 10^{-3}\\text{ m/s}$，$t = \\frac{10^4}{3600}\\text{ h} \\approx 2.8\\text{ h}$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：由 mg = kv_m 算出收尾速度并换算小时', scorePoint: '3 分', isDecisiveMove: true, motivation: '题干“稳定竖直降落”就是匀速平衡，两步乘除即出答案！', derivation: '稳定降落时阻力与重力平衡：$mg = kv_m$，解得：\n$$v_m = \\frac{2\\times 10^{-13}\\times 10}{1\\times 10^{-9}}\\,\\text{m/s} = 2\\times 10^{-3}\\,\\text{m/s}$$\n降落时间：\n$$t = \\frac{h}{v_m} = \\frac{20}{2\\times 10^{-3}}\\,\\text{s} = 10^4\\,\\text{s} = \\frac{10^4}{3600}\\,\\text{h} \\approx 2.8\\,\\text{h} \\approx 3\\,\\text{h}$$\n故选 B。' },
    ],
    hintCards: [
      { level: 1, stage: '求速度', prompt: '稳定降落时满足 $mg = kv_m$，代入数据算出 $v_m$。' },
      { level: 2, stage: '求秒数', prompt: '用 $t = 20 / v_m$ 算出总秒数。' },
      { level: 3, stage: '换小时', prompt: '把 $10000\\text{ s}$ 除以 $3600$ 约为几小时？' },
    ],
    microVariant: {
      title: '微变式：检查 k 的单位',
      statement: '为什么阻力系数 $k$ 的单位写成了 $\\text{kg/s}$？',
      oralRequirement: '口述量纲核验。',
      referenceApproach: '$f = kv$，$f$ 单位 $\\text{N} = \\text{kg}\\cdot\\text{m/s}^2$，$v$ 单位 $\\text{m/s}$，故 $k = f/v$ 单位为 $\\text{kg/s}$。',
    },
  },
  coachScript: {
    openingMessage: '沙尘稳定降落即匀速平衡！小心科学计数法指数和秒→小时换算。',
    checkpoints: [
      { id: 'cp-1', title: '算收尾速度与时间', prompt: '由 $mg = kv_m$ 求出 $v_m$，再算出 $20\\text{ m}$ 下落约需几小时？', expectedKeywords: ['3', 'B'], successFeedback: '通关！$v_m = 2\\times 10^{-3}\\text{ m/s}$，$t = 10^4\\text{ s} \\approx 2.8\\text{ h} \\approx 3\\text{ h}$，选 B！', diagnostics: { missed_condition: '记得把秒除以 3600。', wrong_model: '稳定降落满足 $mg = kv_m$。', tool_conversion_stuck: '$2\\times 10^{-12} / 10^{-9} = 2\\times 10^{-3}$。', calculation_slip: '10000/3600 ≈ 2.8。' } },
      { id: 'cp-2', title: '确认选项', prompt: '最接近的选项字母是？', expectedKeywords: ['B'], successFeedback: '精准！选 B。', diagnostics: { missed_condition: '看选项 B。', wrong_model: '2.8 h 最接近 3 h。', tool_conversion_stuck: '选 B。', calculation_slip: '核对 B。' } },
    ],
    closingSummary: ['第一，“稳定竖直降落”等价于收尾匀速平衡 $mg = kv_m$。', '第二，科学计数法运算把系数与 $10$ 的幂分开处理。', '第三，结果选项单位为 `h`，别忘了除以 $3600$。'],
    variantQuestion: '若沙尘质量变为原来的 $2$ 倍而比例系数不变，下落时间会变为多少小时？',
  },
}
