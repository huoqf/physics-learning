import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2025_11: GaokaoProblem = {
  id: 'prob-2025-hunan-11',
  subject: 'physics',
  year: 2025,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 11,
  totalScore: 7,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '小球在黏性液体中的运动：螺旋测微器、频闪与黏滞阻力探究',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动、波与近代物理',
  knowledgeIds: ['experiment-1-1', 'mechanics-3-5'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2025年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P10–P11',
  diagramId: 'prob-2025-hunan-11',
  stem:
    '某同学通过观察小球在黏性液体中的运动，探究其动力学规律，步骤如下：\n' +
    '（1）用螺旋测微器测量小球直径 $D$ 如图 1 所示，$D = \\underline{\\qquad}\\text{ mm}$。\n' +
    '（2）在液面处由静止释放小球，同时使用频闪摄影仪记录小球下落过程中不同时刻的位置，频闪仪每隔 $0.5\\text{ s}$ 闪光一次。装置及所拍照片示意图如图 2 所示（图中的数字是小球到液面的测量距离，单位是 $\\text{cm}$）。\n' +
    '（3）根据照片分析，小球在 $A$、$E$ 两点间近似做匀速运动，速度大小 $v = \\underline{\\qquad}\\text{ m/s}$（保留 $2$ 位有效数字）。\n' +
    '（4）小球在液体中运动时受到液体的黏滞阻力 $f = kDv$（$k$ 为与液体有关的常量），已知小球密度为 $\\rho$，液体密度为 $\\rho_0$，重力加速度大小为 $g$，则 $k$ 的表达式为 $k = \\underline{\\qquad}$（用题中给出的物理量表示）。\n' +
    '（5）为了进一步探究动力学规律，换成直径更小的同种材质小球，进行上述实验，匀速运动时的速度将 $\\underline{\\qquad}$（填“增大”“减小”或“不变”）。',
  officialAnswer:
    '（1）$2.207$（$2.205\\sim 2.207$ 均正确）；（3）$0.010$；（4）$\\frac{(\\rho - \\rho_0)g\\pi D^2}{6v}$；（5）减小。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖南卷教师版 .pdf（P10–P11）+ 公开原卷交叉核对 + 独立物理验算确认；已修正早期 .docx 版解析将 2.02×10⁻² m 漏写为 2.02 m 的笔误。',
  targetAnimation: {
    animId: 'anim-free-fall',
    presetParams: { v0: 0, g: 9.8, advancedMode: 0 },
    presetDescription: '载入下落运动动画，对比无阻力加速与存在黏滞阻力时的收尾匀速下落',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '螺旋测微器读数与频闪摄影',
          textbookModule: '必修一 · 力学实验基础',
          coreIdea: '螺旋测微器读数 = 固定刻度（含半毫米）+ 可动刻度 × 0.01 mm（需估读一位）；频闪 $n$ 个点有 $(n-1)$ 个时间间隔。',
          knowledgeId: 'experiment-1-1',
          animId: 'anim-free-fall',
          animParams: { v0: 0, g: 9.8, advancedMode: 0 },
          animLabel: '打开自由落体动画',
        },
        {
          name: '重力、浮力与黏滞阻力三力平衡',
          textbookModule: '必修一 · 共点力的平衡',
          coreIdea: '匀速下落时 $\\rho g V = \\rho_0 g V + kDv$，代入球体积 $V = \\frac{1}{6}\\pi D^3$ 即可解出 $k$ 与终态速度 $v \\propto D^2$。',
          knowledgeId: 'mechanics-3-5',
        },
      ],
      stitchingPoints: [
        '将测直径 $D$、频闪测收尾速度 $v$ 与球体浮力平衡结合起来，最终导出著名的斯托克斯收尾速度定标关系 $v \\propto D^2$。',
      ],
      disguises: [
        '第（3）问极易错两处：① 单位 cm 忘记换算成 m；② “保留 2 位有效数字”必须写成 `0.010` 而非 `0.01`。',
      ],
    },
    conditionTable: [
      {
        signal: '图 1 螺旋测微器主尺露出 2 mm、副尺对齐 20.7 格',
        triggeredModel: '螺旋测微器读数规则',
        hiddenTrap: '必须估读到千分位（0.001 mm），不可漏掉半毫米刻线检查',
        firstAction: '写 $D = 2\\text{ mm} + 20.7 \\times 0.01\\text{ mm} = 2.207\\text{ mm}$',
      },
      {
        signal: '图 2 记录 $A, B, C, D, E$ 五点（间隔 0.5 s），单位 cm',
        triggeredModel: '匀速直线运动测速',
        hiddenTrap: '5 个点只有 4 个时间间隔（$2\\text{ s}$），且 $2.02\\text{ cm} = 0.0202\\text{ m}$',
        firstAction: '$v = \\frac{(7.02 - 5.00) \\times 10^{-2}}{4 \\times 0.5}\\text{ m/s} = 0.0101\\text{ m/s} \\approx 0.010\\text{ m/s}$',
      },
      {
        signal: '黏滞阻力 $f = kDv$，球密度 $\\rho$，液密度 $\\rho_0$',
        triggeredModel: '三力平衡 + 球体积公式',
        hiddenTrap: '球体积用直径 $D$ 表示是 $\\frac{4}{3}\\pi(D/2)^3 = \\frac{\\pi D^3}{6}$，不是 $\\frac{4}{3}\\pi D^3$',
        firstAction: '列 $(\\rho - \\rho_0)g\\frac{\\pi D^3}{6} = kDv$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '（1）（3）测量读数与单位、有效数字处理',
        scorePoint: '3 分',
        derivation:
          '（1）图 1 固定刻度读数为 $2.0\\text{ mm}$（$2.5\\text{ mm}$ 半刻度线未露出），可动刻度读数为 $20.7 \\times 0.01\\text{ mm} = 0.207\\text{ mm}$，故小球直径：\n' +
          '$$D = 2.207\\,\\text{mm}$$\n' +
          '（3）由图 2 知 $A$、$E$ 两点间距 $x = (7.02 - 5.00)\\text{ cm} = 2.02 \\times 10^{-2}\\text{ m}$，中间共 $4$ 个闪光间隔，时间 $t = 4 \\times 0.5\\text{ s} = 2\\text{ s}$，故：\n' +
          '$$v = \\frac{x}{t} = \\frac{2.02 \\times 10^{-2}}{2}\\,\\text{m/s} = 0.0101\\,\\text{m/s} \\approx 0.010\\,\\text{m/s}$$',
      },
      {
        id: 'step-2',
        title: '（4）（5）胜负手：平衡方程导出 k 与 v ∝ D²',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '不要漏掉向上的浮力！把球体积写成直径形式 $V = \\frac{\\pi D^3}{6}$ 后，两边约去一个 $D$，立刻同时得到 $k$ 和 $v \\propto D^2$。',
        derivation:
          '（4）小球匀速下落时受竖直向下的重力 $mg = \\rho g V$、竖直向上的浮力 $F_{\\text{浮}} = \\rho_0 g V$ 和黏滞阻力 $f = kDv$ 平衡：\n' +
          '$$\\rho g V = \\rho_0 g V + kDv$$\n' +
          '代入球体积 $V = \\frac{4}{3}\\pi\\left(\\frac{D}{2}\\right)^3 = \\frac{\\pi D^3}{6}$ 得：\n' +
          '$$k = \\frac{(\\rho - \\rho_0)g\\pi D^2}{6v}$$\n' +
          '（5）由上式解出收尾速度 $v = \\frac{(\\rho - \\rho_0)g\\pi D^2}{6k} \\propto D^2$。同种材质、同种液体时 $k, \\rho, \\rho_0$ 不变，换成直径 $D$ 更小的小球，匀速运动时的速度将**减小**。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '间隔与单位',
        prompt: '从 $A$ 到 $E$ 一共有几个 $0.5\\text{ s}$ 的时间间隔？保留 $2$ 位有效数字时 `0.0101 m/s` 该怎么写？',
      },
      {
        level: 2,
        stage: '浮力别漏',
        prompt: '小球在液体中匀速下落时，除了重力和黏滞阻力 $f = kDv$，还受什么力？',
      },
      {
        level: 3,
        stage: '直径代半径',
        prompt: '球体体积用半径是 $\\frac{4}{3}\\pi R^3$，换成直径 $D = 2R$ 后的系数是多少？',
      },
    ],
    microVariant: {
      title: '微变式：若小球直径变为原来的 2 倍',
      statement: '若换用同种材质、直径为原来 $2$ 倍的小球在同一液体中由静止释放，其匀速下落速度变为原来的几倍？',
      oralRequirement: '口述比例关系与物理直觉。',
      referenceApproach:
        '因为 $v \\propto D^2$，直径变为 $2$ 倍时匀速下落速度变为原来的 $4$ 倍（净重力按 $D^3$ 增长，而阻力系数仅按 $D$ 增长）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道力学实验题把测量读数与液体受力平衡结合得非常紧密。注意单位换算、有效数字和球体积直径公式！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '频闪测速与有效数字',
        prompt: '$A$ 到 $E$ 距离为 $7.02 - 5.00 = 2.02\\text{ cm}$，时间间隔为 $4 \\times 0.5\\text{ s} = 2\\text{ s}$。求速度 $v$（保留 2 位有效数字，单位 $\\text{m/s}$）。',
        expectedKeywords: ['0.010'],
        successFeedback: '精准！$v = 0.010\\text{ m/s}$，末尾的 $0$ 决定两位有效数字，不能省！',
        diagnostics: {
          missed_condition: '注意保留 2 位有效数字：从左边第一个非零数字起算，必须写成 `0.010`。',
          wrong_model: '$A, B, C, D, E$ 有 $5$ 个点，中间是 $4$ 个间隔而非 $5$ 个。',
          tool_conversion_stuck: '先化为米：$2.02\\text{ cm} = 0.0202\\text{ m}$，再除以 $2\\text{ s}$。',
          calculation_slip: '$0.0202 / 2 = 0.0101 \\approx 0.010$。',
        },
      },
      {
        id: 'cp-2',
        title: '推导 k 的表达式与判断速度变化',
        prompt: '匀速时 $(\\rho - \\rho_0)g\\frac{\\pi D^3}{6} = kDv$，解出 $k$。若换用直径更小的同材质小球，匀速速度增大还是减小？',
        expectedKeywords: ['6v', '减小'],
        successFeedback: '通关！$k = \\frac{(\\rho - \\rho_0)g\\pi D^2}{6v}$，由 $v \\propto D^2$ 可知直径变小时速度减小！',
        diagnostics: {
          missed_condition: '别漏掉液体向上的浮力 $\\rho_0 g V$。',
          wrong_model: '球体积用直径表示是 $\\frac{\\pi D^3}{6}$。',
          tool_conversion_stuck: '两边同除以 $Dv$ 即可解出 $k$。',
          calculation_slip: '检查指数：$D^3 / D = D^2$。',
        },
      },
    ],
    closingSummary: [
      '第一，频闪读数题永远记住三件套：数准间隔数 $(n-1)$、厘米换算成米、末尾零保住有效数字。',
      '第二，流体中的小球匀速下落一定要列全三力平衡：重力 = 浮力 + 黏滞阻力。',
      '第三，用直径表示球体积 $V = \\frac{\\pi D^3}{6}$ 能直接导出 $v \\propto D^2$，小颗粒沉得慢正是这个原因。',
    ],
    variantQuestion:
      '如果将同一小球换到密度更大的液体中（仍能下沉且 $k$ 不变），它匀速下落的速度会怎么变化？',
  },
}
