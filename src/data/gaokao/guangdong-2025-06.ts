import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2025_06: GaokaoProblem = {
  id: 'prob-2025-guangdong-06',
  subject: 'physics',
  year: 2025,
  province: '广东',
  paper: '广东卷',
  questionNumber: 6,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '同步加速器循环加速与定半径偏转磁场调谐',
  topic: 'magnetism-fields',
  topicLabel: '磁场与带电粒子运动',
  knowledgeIds: ['electricity-3-2', 'electricity-3-3', 'mechanics-7-3'],
  masterModelId: 'model-cyclotron-magnetic',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2025年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P3–P4',
  diagramId: 'prob-2025-guangdong-06',
  stem:
    '某同步加速器简化模型如图所示，其中仅直通道 $PQ$ 内有加速电场，三段圆弧内均有可调的匀强偏转磁场 $B$。带电荷量为 $+q$、质量为 $m$ 的离子以初速度 $v_0$ 从 $P$ 处进入加速电场后，沿顺时针方向在加速器内循环加速。已知加速电压为 $U$，磁场区域中离子的偏转半径均为 $R$。忽略离子重力和相对论效应，下列说法正确的是（　　）\n\n' +
    'A. 偏转磁场的方向垂直纸面向里\n' +
    'B. 第 $1$ 次加速后，离子的动能增加了 $2qU$\n' +
    'C. 第 $k$ 次加速后，离子的速度大小变为 $\\frac{\\sqrt{m^2 v_0^2 + kqUm}}{m}$\n' +
    'D. 第 $k$ 次加速后，偏转磁场的磁感应强度大小应为 $\\frac{\\sqrt{m^2 v_0^2 + 2kqUm}}{qR}$',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 广东卷教师版 .pdf（P3–P4）+ 原扫描参考答案卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-lorentz-force',
    presetParams: { mode: 0, q: 1, m: 1, v0: 4, B: 1.5 },
    presetDescription: '载入洛伦兹力与带电粒子磁偏转动画，验证左手定则与偏转半径公式 R = mv/(qB)',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '左手定则判磁场方向',
          textbookModule: '选择性必修二 · 磁场对运动电荷的作用力',
          coreIdea: '正离子在直通道底部从右向左运动，随后顺时针向右上方拐弯，故圆心在上方、洛伦兹力向上；由左手定则判得磁场方向**垂直纸面向外**。',
          knowledgeId: 'electricity-3-2',
          animId: 'anim-lorentz-force',
          animParams: { mode: 0, q: 1, m: 1, v0: 4, B: 1.5 },
          animLabel: '打开洛伦兹力动画',
        },
        {
          name: '动能定理累计加速与半径锁定 B',
          textbookModule: '必修二 · 动能定理 + 选必二 · 磁偏转半径',
          coreIdea: '每加速一次动能增加 $qU$，加速 $k$ 次后 $\\frac{1}{2}mv^2 - \\frac{1}{2}mv_0^2 = kqU$；再代入 $B = \\frac{mv}{qR}$ 得同步磁感应强度。',
          knowledgeId: 'electricity-3-3',
        },
      ],
      stitchingPoints: [
        '同步加速器与回旋加速器的区别在于：同步加速器偏转半径 $R$ 固定，必须随速度增大同步调大磁感应强度 $B$。',
      ],
      disguises: [
        'C 项在根号内漏掉了系数 $2$（写成 $kqUm$ 而非 $2kqUm$），而 D 项保留了正确的系数 $2$。',
      ],
    },
    conditionTable: [
      {
        signal: '带正电 $+q$ 从 $P$ 进入 $PQ$，沿顺时针方向循环',
        triggeredModel: '左手定则判方向',
        hiddenTrap: '先看底边 $P\\to Q$ 方向向左，随后向上拐弯即洛伦兹力指向上方',
        firstAction: '伸左手：四指指向左（正电荷运动方向），拇指指向上（洛伦兹力方向），掌心朝向纸面内侧，故磁场**垂直纸面向外**',
      },
      {
        signal: '经过 $k$ 次加速后，偏转半径仍保持为 $R$',
        triggeredModel: '动能定理 + $R = mv/(qB)$',
        hiddenTrap: '注意系数 $2$：$kqU = \\frac{1}{2}m(v^2 - v_0^2) \\implies mv = \\sqrt{m^2 v_0^2 + 2kqUm}$',
        firstAction: '先算 $mv$ 再除以 $qR$ 即得 $B$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '左手定则判磁场方向与单次加速动能增量',
        scorePoint: '2 分',
        derivation:
          'A. 正离子沿顺时针方向进入左下圆弧偏转区时，速度斜向左上，洛伦兹力指向圆弧圆心（右上方）。由左手定则（四指沿速度、拇指指向圆心）可知磁感线垂直纸面**向外**，A 错误。\n' +
          'B. 每通过一次加速电场，电场力做功 $qU$，洛伦兹力不做功，故第 $1$ 次加速后动能增加量为 $qU$，B 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：动能定理求动量 mv，直接代入 B = mv/(qR)',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '直接把动能定理两边乘 $2m$，一步到位算出 $m^2 v^2 = m^2 v_0^2 + 2kqUm$，省去先算 $v$ 再乘 $m$ 的重复根号运算！',
        derivation:
          '加速 $k$ 次后，由动能定理：\n' +
          '$$kqU = \\frac{1}{2}mv^2 - \\frac{1}{2}mv_0^2$$\n' +
          '两边同乘 $2m$ 得：\n' +
          '$$(mv)^2 = m^2 v_0^2 + 2kqUm \\implies v = \\frac{\\sqrt{m^2 v_0^2 + 2kqUm}}{m}$$\n' +
          '因此 C 项漏了系数 $2$，错误。\n' +
          '由洛伦兹力提供向心力 $qvB = m\\frac{v^2}{R}$ 得同步调节的磁感应强度：\n' +
          '$$B = \\frac{mv}{qR} = \\frac{\\sqrt{m^2 v_0^2 + 2kqUm}}{qR}$$\n' +
          '故 D 正确。选 D。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '左手定则',
        prompt: '正离子沿顺时针绕圈，用左手定则判断圆弧区磁场是垂直纸面向里还是向外？',
      },
      {
        level: 2,
        stage: '动能定理',
        prompt: '每经过直通道 $PQ$ 一次，离子动能增加多少？加速 $k$ 次后增加多少？',
      },
      {
        level: 3,
        stage: '求 B',
        prompt: '把 $(mv)^2 = m^2 v_0^2 + 2kqUm$ 开方后直接代入 $B = \\frac{mv}{qR}$ 核对 C、D。',
      },
    ],
    microVariant: {
      title: '微变式：第 k 次与第 k+1 次加速之间磁场变化',
      statement: '随着加速次数 $k$ 越来越大，相邻两次加速所需的磁场增量 $\\Delta B_k = B_{k+1} - B_k$ 会越来越大还是越来越小？',
      oralRequirement: '口述依据与结论。',
      referenceApproach:
        '越来越小！因为 $B_k \\propto \\sqrt{c + k}$，根号函数增速逐渐放缓，所以每次只需增加越来越小的磁场就能保持半径 $R$ 不变。',
    },
  },
  coachScript: {
    openingMessage:
      '同步加速器的核心是“定半径调磁场”。先判方向，再用动能定理一次算出 $mv$！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判磁场方向与动能增量',
        prompt: '正离子沿顺时针运动，偏转磁场方向垂直纸面向里还是向外？加速 $k$ 次后动能增加了多少？',
        expectedKeywords: ['向外', 'kqU'],
        successFeedback: '精准！磁场垂直纸面向外（A 错），加速 $k$ 次动能增加 $kqU$（B 错）。',
        diagnostics: {
          missed_condition: '每圈只有直通道 $PQ$ 有加速电场，加速一次增加 $qU$。',
          wrong_model: '顺时针运动时洛伦兹力指向轨道内部，左手掌心应朝向纸内即磁感线向外穿出。',
          tool_conversion_stuck: '四指沿运动方向，拇指指向圆心，掌心迎磁感线。',
          calculation_slip: '核对是 $kqU$ 而非 $2kqU$。',
        },
      },
      {
        id: 'cp-2',
        title: '求速度与磁感应强度并选选项',
        prompt: '由 $kqU = \\frac{1}{2}m(v^2 - v_0^2)$ 和 $B = \\frac{mv}{qR}$，注意系数 $2$，本题选 C 还是 D？',
        expectedKeywords: ['D'],
        successFeedback: '通关！C 项根号里漏了系数 $2$，D 项完全正确！',
        diagnostics: {
          missed_condition: '两边乘以 $2m$ 时别忘了给 $kqU$ 乘上 $2$。',
          wrong_model: '动量 $mv = \\sqrt{m^2 v_0^2 + 2kqUm}$。',
          tool_conversion_stuck: '直接代入 $B = \\frac{mv}{qR}$ 核对选项。',
          calculation_slip: '核对选项字母为 D。',
        },
      },
    ],
    closingSummary: [
      '第一，左手定则判正电荷圆周磁场：顺时针 → 磁场向外，逆时针 → 磁场向里。',
      '第二，同步加速器的核心方程是“动能定理 + 洛伦兹力向心力”，直接算 $(mv)^2$ 最快。',
      '第三，检查根号选项时先看系数 $2$ 和量纲，瞬间识破漏乘 $2$ 的干扰项。',
    ],
    variantQuestion:
      '如果将带 $+q$ 的正离子换成电荷量为 $-q$ 的负离子，仍希望它沿顺时针方向加速，偏转磁场方向和加速电场方向应如何调整？',
  },
}
