import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2025_13: GaokaoProblem = {
  id: 'prob-2025-guangdong-13',
  subject: 'physics',
  year: 2025,
  province: '广东',
  paper: '广东卷',
  questionNumber: 13,
  totalScore: 9,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '铸造气室注气金属液上升与封闭铸型室等温压缩',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-2-1', 'thermodynamics-2-2'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2025年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P11–P12',
  diagramId: 'prob-2025-guangdong-13',
  stem:
    '如图是某铸造原理示意图，往气室注入空气增加压强，使金属液沿升液管进入已预热的铸型室，待铸型室内金属液冷却凝固后获得铸件。柱状铸型室通过排气孔与大气相通，大气压强 $p_0 = 1.0 \\times 10^5\\text{ Pa}$，铸型室底面积 $S_1 = 0.2\\text{ m}^2$，高度 $h_1 = 0.2\\text{ m}$，底面与注气前气室内金属液面高度差 $H = 0.15\\text{ m}$，柱状气室底面积 $S_2 = 0.8\\text{ m}^2$，注气前气室内气体压强为 $p_0$，金属液的密度 $\\rho = 5.0 \\times 10^3\\text{ kg/m}^3$，重力加速度取 $g = 10\\text{ m/s}^2$，空气可视为理想气体，不计升液管的体积。\n' +
    '（1）求金属液刚好充满铸型室时，气室内金属液面下降的高度 $h_2$ 和气室内气体压强 $p_1$；\n' +
    '（2）若在注气前关闭排气孔使铸型室密封，且注气过程中铸型室内温度不变，求注气后铸型室内的金属液高度为 $h_3 = 0.04\\text{ m}$ 时，气室内气体压强 $p_2$。',
  officialAnswer:
    '（1）$h_2 = 0.05\\text{ m}$，$p_1 = 1.2 \\times 10^5\\text{ Pa}$；（2）$p_2 = 1.35 \\times 10^5\\text{ Pa}$。',
  answerAnchorStatus: 'official_with_pdf_typo_fixed',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 广东卷教师版 .pdf（P11–P12）+ 原扫描参考答案卷交叉核对 + 独立物理验算确认；注：教师版 P11 重绘配图误将上方铸型室高度 h₁ 与下方气室液面下降高度 h₂ 的标签互换，本库 SVG 示意图已按题干原意与原扫描卷修正为上方 h₁、下方 h₂。',
  targetAnimation: {
    animId: 'anim-gas-laws',
    presetParams: { mode: 0, T: 300, V: 2 },
    presetDescription: '载入气体实验三定律动画（等温模式），直观理解铸型室封闭后的玻意耳定律压缩过程',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '不可压缩液体体积守恒与连通器压强',
          textbookModule: '选择性必修三 · 气体压强的计算',
          coreIdea: '金属液进入铸型室的体积等于气室减少的体积 $S_1 h_1 = S_2 h_2$；底部压强等于顶部气压加上总液面高度差产生的 $\\rho g\\Delta h$。',
          knowledgeId: 'thermodynamics-2-1',
        },
        {
          name: '封闭铸型室等温压缩（玻意耳定律）',
          textbookModule: '选择性必修三 · 气体的等温变化',
          coreIdea: '排气孔关闭后，铸型室上方空气被等温压缩：$p_0 S_1 h_1 = p\' S_1 (h_1 - h_3)$，再将 $p\'$ 加到液柱压强上得到气室压强 $p_2$。',
          knowledgeId: 'thermodynamics-2-2',
          animId: 'anim-gas-laws',
          animParams: { mode: 0, T: 300, V: 2 },
          animLabel: '打开气体实验三定律动画',
        },
      ],
      stitchingPoints: [
        '两问的共同关键是“液面高度差 = 铸型室液面高 + 初始高度差 $H$ + 气室液面下降高”，千万不要漏掉任意一段高度！',
      ],
      disguises: [
        '第（2）问里真正的理想气体研究对象是**铸型室上方封闭的空气**，气室本身是持续注气的（气体质量不守恒，不能对气室气体用玻意耳定律）。',
      ],
    },
    conditionTable: [
      {
        signal: '$S_1 = 0.2\\text{ m}^2, h_1 = 0.2\\text{ m}, S_2 = 0.8\\text{ m}^2$',
        triggeredModel: '液体体积守恒',
        hiddenTrap: '不计升液管体积，故 $S_2 h_2 = S_1 h_1$',
        firstAction: '算出 $h_2 = \\frac{0.2}{0.8} \\times 0.2 = 0.05\\text{ m}$',
      },
      {
        signal: '关闭排气孔，铸型室内金属液高度 $h_3 = 0.04\\text{ m}$',
        triggeredModel: '玻意耳定律求上方封闭气压 $p\'$',
        hiddenTrap: '是对铸型室里封闭的气体用玻意耳定律，而不是对气室用',
        firstAction: '先算 $p\' = p_0 \\frac{h_1}{h_1 - h_3} = 1.25 \\times 10^5\\text{ Pa}$ 与 $h_4 = 0.01\\text{ m}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：体积守恒与三段液面高度差求 p₁',
        scorePoint: '4 分',
        derivation:
          '金属液刚好充满铸型室时，由体积守恒 $S_1 h_1 = S_2 h_2$ 得：\n' +
          '$$h_2 = \\frac{S_1}{S_2}h_1 = \\frac{0.2}{0.8} \\times 0.2\\,\\text{m} = 0.05\\,\\text{m}$$\n' +
          '此时铸型室顶部与大气相通（压强 $p_0$），两液面总高度差为 $h_1 + H + h_2 = 0.2 + 0.15 + 0.05 = 0.40\\text{ m}$。\n' +
          '故气室内气体压强为：\n' +
          '$$p_1 = p_0 + \\rho g(h_1 + H + h_2) = 1.0 \\times 10^5 + 5.0 \\times 10^3 \\times 10 \\times 0.40 = 1.2 \\times 10^5\\,\\text{Pa}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：锁定研究对象为铸型室内封闭空气',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '气室正在不断打气，气体质量在变；只有关闭排气孔后的**铸型室上方空气**质量恒定、温度不变，符合玻意耳定律！',
        derivation:
          '关闭排气孔前，铸型室内封闭气体压强 $p_0 = 1.0 \\times 10^5\\text{ Pa}$，体积 $V = S_1 h_1$。\n' +
          '注气后金属液高度为 $h_3 = 0.04\\text{ m}$ 时，封闭气体体积 $V\' = S_1(h_1 - h_3)$。由玻意耳定律 $p_0 V = p\' V\'$：\n' +
          '$$p\' = p_0\\frac{h_1}{h_1 - h_3} = 1.0 \\times 10^5 \\times \\frac{0.2}{0.2 - 0.04} = 1.25 \\times 10^5\\,\\text{Pa}$$\n' +
          '由液体体积守恒 $S_1 h_3 = S_2 h_4$ 得气室液面下降高度：\n' +
          '$$h_4 = \\frac{0.2}{0.8} \\times 0.04\\,\\text{m} = 0.01\\,\\text{m}$$\n' +
          '此时两液面总高度差为 $H + h_3 + h_4 = 0.15 + 0.04 + 0.01 = 0.20\\text{ m}$，故气室内气体压强为：\n' +
          '$$p_2 = p\' + \\rho g(H + h_3 + h_4) = 1.25 \\times 10^5 + 5.0 \\times 10^3 \\times 10 \\times 0.20 = 1.35 \\times 10^5\\,\\text{Pa}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '高度差三段相加',
        prompt: '铸型室充满后，它里面液面升高了 $h_1$，原本有高度差 $H$，下面气室液面又下降了 $h_2$，总高度差是多少？',
      },
      {
        level: 2,
        stage: '选对研究气体',
        prompt: '第（2）问中，应该对“气室里的气体”还是“铸型室上方封闭的空气”使用玻意耳定律？',
      },
      {
        level: 3,
        stage: '别漏 h₄',
        prompt: '算出铸型室气压 $p\' = 1.25 \\times 10^5\\text{ Pa}$ 后，记得气室液面下降了 $h_4 = 0.01\\text{ m}$！',
      },
    ],
    microVariant: {
      title: '微变式：为什么关闭排气孔后反而需要更大的注气压强？',
      statement: '第（1）问充满整个铸型室只需 $1.2 \\times 10^5\\text{ Pa}$，第（2）问才注入了五分之一高度（$0.04\\text{ m}$）却需要 $1.35 \\times 10^5\\text{ Pa}$。请口述主要原因。',
      oralRequirement: '口述两项压强的变化对比。',
      referenceApproach:
        '关闭排气孔后，上方被压缩空气的反压骤升（由 $1.0 \\times 10^5$ 升至 $1.25 \\times 10^5\\text{ Pa}$，增加了 $2.5 \\times 10^4\\text{ Pa}$），远大于液柱高度差减少所省下的压强（$1.0 \\times 10^4\\text{ Pa}$）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道热学计算题非常贴近工业铸造！记住两个核心：体积守恒算液面下降 + 三段高度差算总液柱压强。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求 h₂ 与 p₁',
        prompt: '由 $S_1 h_1 = S_2 h_2$ 算出气室下降高度 $h_2$，再加三段高度差算出充满时的气室压强 $p_1$。',
        expectedKeywords: ['0.05', '1.2'],
        successFeedback: '精准！$h_2 = 0.05\\text{ m}$，总高度差 $0.40\\text{ m}$，$p_1 = 1.2 \\times 10^5\\text{ Pa}$！',
        diagnostics: {
          missed_condition: '总高度差是 $h_1 + H + h_2 = 0.2 + 0.15 + 0.05 = 0.40\\text{ m}$。',
          wrong_model: '液体体积守恒：$0.2 \\times 0.2 = 0.8 \\times h_2$。',
          tool_conversion_stuck: '$\\rho g \\Delta h = 5 \\times 10^3 \\times 10 \\times 0.4 = 2 \\times 10^4\\text{ Pa}$。',
          calculation_slip: '$1.0 \\times 10^5 + 0.2 \\times 10^5 = 1.2 \\times 10^5\\text{ Pa}$。',
        },
      },
      {
        id: 'cp-2',
        title: '求封闭气压 p\' 与最终 p₂',
        prompt: '关闭排气孔后，铸型室金属液高 $h_3 = 0.04\\text{ m}$。先用玻意耳定律算出上方封闭气压 $p\'$，再算气室压强 $p_2$。',
        expectedKeywords: ['1.25', '1.35'],
        successFeedback: '通关！$p\' = 1.25 \\times 10^5\\text{ Pa}$，加上液柱压强 $0.10 \\times 10^5\\text{ Pa}$ 得 $p_2 = 1.35 \\times 10^5\\text{ Pa}$！',
        diagnostics: {
          missed_condition: '别忘了气室液面下降了 $h_4 = \\frac{0.2}{0.8} \\times 0.04 = 0.01\\text{ m}$。',
          wrong_model: '玻意耳定律用于铸型室上方质量恒定的空气。',
          tool_conversion_stuck: '$p\' = 1.0 \\times 10^5 \\times \\frac{0.2}{0.16} = 1.25 \\times 10^5\\text{ Pa}$。',
          calculation_slip: '总高度差 $0.15 + 0.04 + 0.01 = 0.20\\text{ m}$，对应 $0.10 \\times 10^5\\text{ Pa}$。',
        },
      },
    ],
    closingSummary: [
      '第一，连通容器里液体移动，两边液面高度变化之和满足体积守恒 $S_1 h_1 = S_2 h_2$。',
      '第二，求底端气压永远数清“三段高度差”：初始差 $H$ + 上方升高 + 下方下降。',
      '第三，注气气室气体质量在变，应用玻意耳定律的对象是封闭的铸型室上方空气。',
    ],
    variantQuestion:
      '如果第（2）问不忽略铸型室下方细长升液管的体积，实际需要的气室下降高度 $h_4$ 会比 $0.01\\text{ m}$ 更大还是更小？',
  },
}
