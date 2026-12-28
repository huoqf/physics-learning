import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2025_07: GaokaoProblem = {
  id: 'prob-2025-hubei-07',
  subject: 'physics',
  year: 2025,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 7,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '双轨推拉门“先拉后滑”全程最短时间极值分析',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与动力学',
  knowledgeIds: ['mechanics-2-1', 'mechanics-2-4', 'mechanics-4-2'],
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2025年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P5–P6',
  diagramId: 'prob-2025-hubei-07',
  stem:
    '一个宽为 $L$ 的双轨推拉门由两扇宽为 $\\frac{L}{2}$ 的门板组成。门处于关闭状态，其俯视图如图（a）所示。某同学用与门板平行的水平恒定拉力作用在一门板上，一段时间后撤去拉力，该门板完全运动到另一边，且恰好不与门框发生碰撞，其俯视图如图（b）所示。门板在运动过程中受到的阻力与其重力大小之比为 $\\mu$，重力加速度大小为 $g$。若要门板的整个运动过程用时尽量短，则所用时间趋近于（　　）\n\n' +
    'A. $\\sqrt{\\frac{L}{2\\mu g}}$\n' +
    'B. $\\sqrt{\\frac{L}{\\mu g}}$\n' +
    'C. $\\sqrt{\\frac{2L}{\\mu g}}$\n' +
    'D. $2\\sqrt{\\frac{L}{\\mu g}}$',
  officialAnswer: 'B',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025年高考物理试卷（湖北）（解析卷）.docx（P5–P6）+ 公开原卷交叉核对 + v-t 图像面积与匀减速极限法独立验算确认。',
  targetAnimation: {
    animId: 'anim-kinematics-advanced',
    presetParams: { v0: 4.0, a: 2.0, chartMode: 0, showAux: 1 },
    presetDescription:
      '载入运动学图像扩展动画，借助 v-t 图三角形面积理解“总位移固定、减速斜率固定时总时间趋近极限”',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '匀变速直线运动 v-t 图像面积与斜率',
          textbookModule: '必修一 · 匀变速直线运动的研究',
          coreIdea:
            '门板先匀加速后匀减速至零，$v\\text{-}t$ 图为底边 $t$、高 $v_m$ 的三角形，面积等于总位移 $s = \\frac{1}{2}v_m t = \\frac{L}{2}$。',
          knowledgeId: 'mechanics-2-4',
          animId: 'anim-kinematics-advanced',
          animParams: { v0: 4.0, a: 2.0, chartMode: 0, showAux: 1 },
          animLabel: '打开运动学图像扩展',
        },
        {
          name: '牛顿第二定律求减速阶段最大加速度',
          textbookModule: '必修一 · 运动和力的关系',
          coreIdea:
            '撤去拉力后门板仅受阻力 $f = \\mu mg$，减速加速度大小恒为 $a_2 = \\mu g$，即 $v_m = \\mu g t_2$。',
          knowledgeId: 'mechanics-4-2',
        },
        {
          name: '匀变速直线运动时间与位移极值',
          textbookModule: '必修一 · 匀变速直线运动的研究',
          coreIdea:
            '联立得 $t\\cdot t_2 = \\frac{L}{\\mu g}$；因加速时间 $t_1 > 0$，总时间 $t = t_1 + t_2 > t_2$，故 $t > \\sqrt{\\frac{L}{\\mu g}}$，拉力越大 $t_1 \\to 0$，$t$ 趋近于 $\\sqrt{\\frac{L}{\\mu g}}$。',
          knowledgeId: 'mechanics-2-1',
        },
      ],
      stitchingPoints: [
        '关键物理约束是“门板完全运动到另一边”，总位移是 $\\frac{L}{2}$ 而不是 $L$；同时减速斜率 $-\\mu g$ 锁死了 $v_m = \\mu g t_2$，从而把总时间极值直接转化为三角形面积不等式。',
      ],
      disguises: [
        '刻意不给拉力 $F$ 的具体数值，很多同学试图用动量定理列出长长一串方程。其实画一个 $v\\text{-}t$ 三角形，两行就能看出“瞬时冲到最大速度再全程匀减速”就是用时最短极限！',
      ],
    },
    conditionTable: [
      {
        signal: '门宽 $L$，两扇门板宽 $\\frac{L}{2}$，从一边完全移到另一边',
        triggeredModel: '几何位移识别',
        hiddenTrap: '极易把门板位移误写成 $L$ 而错选 C（$\\sqrt{\\frac{2L}{\\mu g}}$）！',
        firstAction: '画出图（a）→图（b）前后位置，标出门板总位移 $s = \\frac{L}{2}$',
      },
      {
        signal: '撤去拉力后恰好不撞门框（末速度为 $0$），阻力比为 $\\mu$',
        triggeredModel: '牛顿第二定律 + $v\\text{-}t$ 图三角形',
        hiddenTrap: '加速时间 $t_1$ 可以无限缩短（拉力趋于无穷大），但减速加速度大小被死死锁在 $a_2 = \\mu g$',
        firstAction: '写出 $\\frac{1}{2}v_m t = \\frac{L}{2}$ 与 $v_m = \\mu g t_2$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '确定门板总位移与两段运动关系',
        scorePoint: '位移与受力',
        derivation:
          '由图（a）（b）可知，移动的门板宽度为 $\\frac{L}{2}$，完全运动到另一边时，其总位移为：\n' +
          '$$s = \\frac{L}{2}$$\n' +
          '设加速时间为 $t_1$、减速时间为 $t_2$，总时间 $t = t_1 + t_2$，最大速度为 $v_m$。\n' +
          '撤去拉力后，门板仅受阻力 $f = \\mu mg$，由牛顿第二定律得减速加速度大小 $a_2 = \\mu g$，故：\n' +
          '$$v_m = \\mu g t_2$$',
      },
      {
        id: 'step-2',
        title: '胜负手：用 v-t 三角形面积直接写出总时间不等式',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '拉力没有上限，加速段可以“猛推一下瞬间提速”（$t_1 \\to 0$），真正卡住总时间的是撤力后只能靠摩擦力刹车的减速段！用 $v\\text{-}t$ 面积把 $v_m$ 消掉，不等式瞬间成型。',
        derivation:
          '由 $v\\text{-}t$ 图像三角形面积等于总位移得：\n' +
          '$$\\frac{1}{2}v_m t = \\frac{L}{2} \\implies v_m t = L$$\n' +
          '将 $v_m = \\mu g t_2$ 代入上式得：\n' +
          '$$\\mu g t_2 t = L \\implies t\\cdot t_2 = \\frac{L}{\\mu g}$$\n' +
          '由于加速时间 $t_1 > 0$，必有 $t_2 < t$，因此：\n' +
          '$$t^2 > t\\cdot t_2 = \\frac{L}{\\mu g} \\implies t > \\sqrt{\\frac{L}{\\mu g}}$$\n' +
          '当拉力 $F$ 趋于无穷大时，加速时间 $t_1 \\to 0$，$t_2 \\to t$，门板近似以初速度 $v_m$ 全程做匀减速直线运动，总时间趋近于 $\\sqrt{\\frac{L}{\\mu g}}$，故选项 B 正确。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先对照图（a）和图（b）：移动的那扇门板本身宽 $\\frac{L}{2}$，它完全移到另一边走过的位移是 $L$ 还是 $\\frac{L}{2}$？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '画出门板“先匀加速、后匀减速至零”的 $v\\text{-}t$ 图像，它围成的三角形面积等于总位移。写出面积公式和减速段 $v_m$ 与 $t_2$ 的关系。',
      },
      {
        level: 3,
        stage: '极限思维',
        prompt: '要让总时间尽量短，加速段应该越短越好还是越长越好？当 $t_1 \\to 0$ 时，$t_2$ 趋近于 $t$，直接解出 $t$！',
      },
    ],
    microVariant: {
      title: '微变式：若改为三扇门板组成宽 L 的推拉门',
      statement: '若宽为 $L$ 的推拉门由三扇宽为 $\\frac{L}{3}$ 的门板组成，把最左侧门板移到最右侧恰好停下，最短时间趋近于多少？',
      oralRequirement: '口述此时门板的总位移以及对应的最短时间表达式。',
      referenceApproach:
        '门板位移为 $s = \\frac{2L}{3}$。极限情况下全程匀减速 $\\frac{2L}{3} = \\frac{1}{2}\\mu g t^2$，得 $t \\to \\sqrt{\\frac{4L}{3\\mu g}} = 2\\sqrt{\\frac{L}{3\\mu g}}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道推拉门单选题是 2025 湖北单选压轴，超级考验物理直觉！第一步最容易踩坑：门板从左边完全移动到右边，它走过的总位移是多少？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '确认总位移与减速加速度',
        prompt: '门宽 $L$，每扇门板宽 $\\frac{L}{2}$。门板移动的总位移 $s$ 是多少？撤去拉力后减速加速度大小 $a_2$ 是多少？',
        expectedKeywords: ['L/2', 'μg'],
        successFeedback: '稳！避开了最大陷阱！位移是 $\\frac{L}{2}$，减速加速度大小是 $\\mu g$。',
        diagnostics: {
          missed_condition: '看图（a）到图（b）：门板左端从 $0$ 移动到 $\\frac{L}{2}$，右端从 $\\frac{L}{2}$ 移动到 $L$。',
          wrong_model: '撤去拉力后水平方向只受阻力 $f = \\mu mg$，由 $f = ma_2$ 得 $a_2 = \\mu g$。',
          tool_conversion_stuck: '位移 = 末位置 − 初位置 = $L - \\frac{L}{2} = \\frac{L}{2}$。',
          calculation_slip: '核对位移表达式：是 $\\frac{L}{2}$ 不是 $L$。',
        },
      },
      {
        id: 'cp-2',
        title: '用极限法求最短时间',
        prompt: '当拉力极大时，加速时间 $t_1 \\to 0$，全程近似匀减速。由 $\\frac{L}{2} = \\frac{1}{2}\\mu g t^2$ 算出 $t$ 趋近于多少？选哪项？',
        expectedKeywords: ['L/(μg)', 'B'],
        successFeedback: '完美通关！$t$ 趋近于 $\\sqrt{\\frac{L}{\\mu g}}$，选 B！',
        diagnostics: {
          missed_condition: '等式两边同时消去 $\\frac{1}{2}$ 后，得到 $L = \\mu g t^2$。',
          wrong_model: '用 $v\\text{-}t$ 三角形验证：$\\frac{1}{2}v_m t = \\frac{L}{2}$ 且 $v_m = \\mu g t_2$，因 $t_2 < t$ 得 $t^2 > \\frac{L}{\\mu g}$。',
          tool_conversion_stuck: '由 $t^2 = \\frac{L}{\\mu g}$ 两边开平方即可。',
          calculation_slip: '核对选项字母：$\\sqrt{\\frac{L}{\\mu g}}$ 对应 B。',
        },
      },
    ],
    closingSummary: [
      '第一，处理物体有长度的位移问题，务必盯住同一个参考点（如门板左端）的初末位置。',
      '第二，无上限恒力加速 + 有限阻力减速求最短时间，极限状态就是“瞬间加速、全程匀减速”。',
      '第三，用 $v\\text{-}t$ 三角形面积公式能两行验证不等式 $t\\cdot t_2 = \\frac{L}{\\mu g} < t^2$。',
    ],
    variantQuestion: '如果换成三扇宽 $\\frac{L}{3}$ 的门板，把最左门板移到最右停下，口述位移和最短时间表达式。',
  },
}
