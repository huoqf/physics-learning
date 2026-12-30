import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2026_08: GaokaoProblem = {
  id: 'prob-2026-guangdong-08',
  subject: 'physics',
  year: 2026,
  province: '广东',
  paper: '广东卷',
  questionNumber: 8,
  totalScore: 6,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '十字交叉双轻绳四球共轴匀速圆周运动的运动学与拉力分析',
  topic: 'circular-gravitation',
  topicLabel: '圆周与万有引力',
  knowledgeIds: ['mechanics-5-4', 'mechanics-5-5'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2026年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P4–P5',
  diagramId: 'prob-2026-guangdong-08',
  stem:
    '如图所示，在光滑的水平地面上，$P$、$Q$、$M$、$N$ 四个质量相等的小球通过两根不可伸长的轻绳相连，$P$、$Q$ 间的绳长为 $L_1$，$M$、$N$ 间的绳长为 $L_2$，两绳相交于各自的中点 $O$，四球以相同角速度 $\\omega$ 绕固定的 $O$ 点做匀速圆周运动，已知 $L_1 = 2\\text{ m}$，$P$、$Q$ 的向心加速度大小均为 $a_1 = 4\\text{ m/s}^2$，$M$、$N$ 的向心加速度大小均为 $a_2 = 1\\text{ m/s}^2$，四球均可视为质点，忽略空气阻力，下列说法正确的有（　　）\n\n' +
    'A. $\\omega = 2\\text{ rad/s}$\n' +
    'B. $L_2 = 0.5\\text{ m}$\n' +
    'C. $P$ 的线速度大小为 $0.5\\text{ m/s}$\n' +
    'D. 轻绳对四球的拉力大小相等',
  officialAnswer: 'AB',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 广东卷教师版 .pdf（P4–P5）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-centripetal',
    presetParams: { r: 3, v: 3, m: 1, showWaveform: 1, showAcceleration: 1 },
    presetDescription: '载入向心加速度与向心力仿真，体会共角速度下 a_n = ω²r 与 F_n = mω²r 的线性正比关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '匀速圆周运动运动学公式',
          textbookModule: '必修二 · 圆周运动',
          coreIdea: '绕同一中心 $O$ 做匀速圆周运动时角速度相同，满足 $a_n = \\omega^2 r$ 与 $v = \\omega r$。',
          knowledgeId: 'mechanics-5-4',
        },
        {
          name: '向心力公式',
          textbookModule: '必修二 · 向心力',
          coreIdea: '光滑水平面内轻绳拉力提供向心力：$F = ma_n = m\\omega^2 r$。',
          knowledgeId: 'mechanics-5-5',
          animId: 'anim-centripetal',
          animParams: { r: 3, v: 3, m: 1, showWaveform: 1, showAcceleration: 1 },
          animLabel: '打开向心力动画',
        },
      ],
      stitchingPoints: [
        '关键几何细节在于“两绳相交于各自中点 $O$”，故半径分别是绳长的一半 $r_1 = \\frac{L_1}{2}$、$r_2 = \\frac{L_2}{2}$。',
      ],
      disguises: [
        'B 选项求的是绳总长 $L_2$ 而非半径 $r_2 = 0.25\\text{ m}$，若忘记乘 $2$ 会错判 B 错误。',
      ],
    },
    conditionTable: [
      {
        signal: '两绳相交于各自的中点 $O$，$L_1 = 2\\text{ m}$',
        triggeredModel: '半径为绳长一半',
        hiddenTrap: '把绳长 $L_1$ 直接当成圆周运动半径 $r_1$',
        firstAction: '标出 $r_1 = \\frac{L_1}{2} = 1\\text{ m}$，$r_2 = \\frac{L_2}{2}$',
      },
      {
        signal: '四球质量相等，角速度相同，$a_1 = 4\\text{ m/s}^2$，$a_2 = 1\\text{ m/s}^2$',
        triggeredModel: '$a_n = \\omega^2 r$ 与 $F = ma_n$',
        hiddenTrap: '算 $L_2$ 漏乘 $2$；误判四球拉力相等',
        firstAction: '先算 $\\omega = \\sqrt{a_1 / r_1} = 2\\text{ rad/s}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：抓住“中点 O”求出半径 r_1 并反推 ω 与 L_2',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '这题送分但最容易翻车在“半径 = 半根绳长”上！先在草稿纸上写下 $r_1 = L_1/2 = 1\\text{ m}$、$L_2 = 2r_2$，后面所有数字一眼就算对。',
        derivation:
          'A．两绳交于各自中点 $O$，故 $P$、$Q$ 的轨道半径为 $r_1 = \\frac{L_1}{2} = 1\\text{ m}$。\n' +
          '由 $a_1 = \\omega^2 r_1$ 得：\n' +
          '$$\\omega = \\sqrt{\\frac{a_1}{r_1}} = \\sqrt{\\frac{4}{1}}\\,\\text{rad/s} = 2\\,\\text{rad/s}$$\n' +
          '故 A 正确。\n' +
          'B．四球角速度相同，由 $a_2 = \\omega^2 r_2$ 得：\n' +
          '$$r_2 = \\frac{a_2}{\\omega^2} = \\frac{1}{4}\\,\\text{m} = 0.25\\,\\text{m}$$\n' +
          '故绳长 $L_2 = 2r_2 = 0.5\\,\\text{m}$，B 正确。',
      },
      {
        id: 'step-2',
        title: '计算线速度与比较绳拉力：排除 C、D',
        scorePoint: '选项核验',
        derivation:
          'C．$P$ 球的线速度大小为 $v_P = \\omega r_1 = 2 \\times 1\\,\\text{m/s} = 2\\,\\text{m/s}$，故 C 错误。\n' +
          'D．光滑水平面上轻绳拉力提供向心力 $F = ma_n$。四球质量相等但 $a_1 = 4\\text{ m/s}^2 \\ne a_2 = 1\\text{ m/s}^2$，故 $F_{PQ} = 4F_{MN}$，轻绳对四球拉力大小不相等，D 错误。\n' +
          '故选 AB。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '找准半径',
        prompt: '两绳相交于各自中点 $O$，已知 $L_1 = 2\\text{ m}$，则 $P$、$Q$ 做圆周运动的半径 $r_1$ 是多少？',
      },
      {
        level: 2,
        stage: '求 ω 与 L₂',
        prompt: '由 $a_1 = \\omega^2 r_1$ 求出 $\\omega$，再用 $r_2 = a_2/\\omega^2$ 求 $r_2$，别忘了最后乘以 $2$ 得到 $L_2$。',
      },
      {
        level: 3,
        stage: '验线速度与拉力',
        prompt: '算 $v_P = \\omega r_1$ 并对比 $F = ma_n$，判断 C、D 是否正确。',
      },
    ],
    microVariant: {
      title: '微变式：比较 P、Q 与 M、N 的线速度之比',
      statement: '根据题中数据，求小球 $P$ 与小球 $M$ 的线速度大小之比 $v_P : v_M$。',
      oralRequirement: '口述共角速度下线速度之比等于半径之比。',
      referenceApproach:
        '$r_1 = 1\\text{ m}$，$r_2 = 0.25\\text{ m}$，共角速度下 $v_P : v_M = r_1 : r_2 = 4 : 1$。',
    },
  },
  coachScript: {
    openingMessage:
      '这是道非常友好的多选题，只要记住“交于各自中点，半径是绳长的一半”，就能稳拿 6 分！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求角速度 ω 和绳长 L₂',
        prompt: '$r_1 = \\frac{L_1}{2} = 1\\text{ m}$，$a_1 = 4\\text{ m/s}^2$，$a_2 = 1\\text{ m/s}^2$。求 $\\omega$ 和绳长 $L_2$。',
        expectedKeywords: ['2', '0.5'],
        successFeedback: '精准！$\\omega = 2\\text{ rad/s}$，$r_2 = 0.25\\text{ m}$，故 $L_2 = 0.5\\text{ m}$，A、B 都对。',
        diagnostics: {
          missed_condition: '“交于各自中点”表示 $r_1 = L_1/2$、$L_2 = 2r_2$。',
          wrong_model: '使用 $a_n = \\omega^2 r$ 计算。',
          tool_conversion_stuck: '$\\omega = \\sqrt{4/1} = 2\\text{ rad/s}$，$r_2 = 1/2^2 = 0.25\\text{ m}$。',
          calculation_slip: '$L_2 = 2 \\times 0.25 = 0.5\\text{ m}$。',
        },
      },
      {
        id: 'cp-2',
        title: '排除 C、D 并确认答案',
        prompt: '$P$ 球的线速度 $v_P$ 是多少？四球拉力相等吗？最终选哪两项？',
        expectedKeywords: ['2', 'AB'],
        successFeedback: '通关！$v_P = 2\\text{ m/s}$（C 错），$F = ma_n$ 不等（D 错），答案是 AB。',
        diagnostics: {
          missed_condition: '$a_1 = 4\\text{ m/s}^2$ 与 $a_2 = 1\\text{ m/s}^2$ 不相等。',
          wrong_model: '线速度 $v_P = \\omega r_1$，向心力由绳拉力提供 $F = ma_n$。',
          tool_conversion_stuck: '$v_P = 2 \\times 1 = 2\\text{ m/s}$。',
          calculation_slip: '正确多选答案为 AB。',
        },
      },
    ],
    closingSummary: [
      '第一，审清几何中心位置：“交于中点”意味着半径等于绳长的一半。',
      '第二，共角速度圆周运动中，$a_n = \\omega^2 r$、$v = \\omega r$、$F_n = m\\omega^2 r$ 都与半径 $r$ 成正比。',
      '第三，算出 $r_2$ 后一定回头确认题目问的是半径还是总绳长 $L_2$。',
    ],
    variantQuestion:
      '不用重新算 $v_M$，口述小球 $P$ 与小球 $M$ 的线速度之比 $v_P : v_M$ 是多少？',
  },
}
