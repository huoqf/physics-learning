import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2025_08: GaokaoProblem = {
  id: 'prob-2025-hunan-08',
  subject: 'physics',
  year: 2025,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 8,
  totalScore: 5,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '匀强电场中由三点电势能反推零势线与电场强度',
  topic: 'electrostatics-circuits',
  topicLabel: '静电场与电路',
  knowledgeIds: ['electricity-1-6', 'electricity-1-5', 'electricity-1-2'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2025年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P7',
  diagramId: 'prob-2025-hunan-08',
  stem:
    '一匀强电场的方向平行于 $xOy$ 平面，平面内 $A$ 点和 $B$ 点的位置如图所示，其中 $A(d, 0)$、$B\\left(d, \\frac{3}{4}d\\right)$。电荷量为 $+q$、$-q$ 和 $+2q$ 的三个试探电荷先后分别置于 $O$ 点、$A$ 点和 $B$ 点时，电势能均为 $E_{\\text{p}}$（$E_{\\text{p}} > 0$）。下列说法正确的是（　　）\n\n' +
    'A. $OA$ 中点的电势为零\n' +
    'B. 电场的方向与 $x$ 轴正方向成 $60^\\circ$ 角\n' +
    'C. 电场强度的大小为 $\\frac{\\sqrt{2}E_{\\text{p}}}{qd}$\n' +
    'D. 电场强度的大小为 $\\frac{2\\sqrt{2}E_{\\text{p}}}{qd}$',
  officialAnswer: 'AD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖南卷教师版 .pdf（P7）+ 公开原卷交叉核对 + 独立物理验算确认；配图已重绘为清晰矢量坐标图。',
  targetAnimation: {
    animId: 'anim-electric-potential',
    presetParams: { baseEField: 100, qProbe: 1, zeroRef: 0 },
    presetDescription: '载入电势与电势差动画，观察匀强电场中沿直线电势均匀变化规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '电势定义式与电势能正负符号',
          textbookModule: '必修三 · 电势能和电势',
          coreIdea: '由 $\\varphi = \\frac{E_{\\text{p}}}{q}$ 求三点电势，必须严格保留试探电荷的符号（$+q, -q, +2q$）。',
          knowledgeId: 'electricity-1-6',
          animId: 'anim-electric-potential',
          animParams: { baseEField: 100, qProbe: 1, zeroRef: 0 },
          animLabel: '打开电势与电势差动画',
        },
        {
          name: '匀强电场等势线定比内分法',
          textbookModule: '必修三 · 电势差与电场强度的关系',
          coreIdea: '匀强电场中任意线段上电势均匀分布，找到两点等势点连成等势线后，电场线必垂直等势线并由高电势指向低电势。',
          knowledgeId: 'electricity-1-5',
        },
      ],
      stitchingPoints: [
        '用等势线几何构造把 $O, A, B$ 三个不共线点的电势值转化为一条过 $M\\left(\\frac{d}{2}, 0\\right)$ 与 $N\\left(d, \\frac{d}{2}\\right)$ 的 $45^\\circ$ 零势线，进而算出场强方向与大小。',
      ],
      disguises: [
        '三点电势能“均为 $E_{\\text{p}}$”看似等势，其实试探电荷量不同且有正有负！必须先各自除以带符号电荷量还原真实电势。',
      ],
    },
    conditionTable: [
      {
        signal: '$+q$ 在 $O$、$-q$ 在 $A$、$+2q$ 在 $B$ 电势能均为 $E_{\\text{p}}$',
        triggeredModel: '带符号求电势 $\\varphi = E_{\\text{p}}/q$',
        hiddenTrap: '把 $A$ 点电势漏写成正号',
        firstAction: '写出 $\\varphi_O = \\frac{E_{\\text{p}}}{q}$、$\\varphi_A = -\\frac{E_{\\text{p}}}{q}$、$\\varphi_B = \\frac{E_{\\text{p}}}{2q}$',
      },
      {
        signal: '已知 $A(d,0)$、$B(d, 3d/4)$ 找零电势点',
        triggeredModel: '匀强电场定比分点找等势线',
        hiddenTrap: '零势点 $N$ 在线段 $AB$ 上距 $A$ 点 $\\frac{2}{3}AB = \\frac{d}{2}$ 处，而不是中点',
        firstAction: '连结零势点 $M(d/2, 0)$ 与 $N(d, d/2)$，得等腰直角 $\\triangle AMN$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '带符号求 O、A、B 三点电势并验证 A 项',
        scorePoint: '2 分',
        derivation:
          '由电势定义式 $\\varphi = \\frac{E_{\\text{p}}}{q}$：\n' +
          '$$\\varphi_O = \\frac{E_{\\text{p}}}{q}, \\quad \\varphi_A = -\\frac{E_{\\text{p}}}{q}, \\quad \\varphi_B = \\frac{E_{\\text{p}}}{2q}$$\n' +
          '在匀强电场中，线段中点电势等于两端点电势的平均值，故 $OA$ 中点 $M\\left(\\frac{d}{2}, 0\\right)$ 的电势为：\n' +
          '$$\\varphi_M = \\frac{\\varphi_O + \\varphi_A}{2} = 0$$\n' +
          '故 A 正确。',
      },
      {
        id: 'step-2',
        title: '胜负手：找 AB 上的零势点 N 连出 45° 等势线',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '要确定匀强电场方向，最稳的动作是在 $AB$ 上再找一个电势为 $0$ 的点！由于 $|\\varphi_A| : |\\varphi_B| = 2 : 1$，零势点 $N$ 恰好把 $AB$ 按 $2:1$ 内分，立刻露出漂亮的等腰直角三角形。',
        derivation:
          '在线段 $AB$ 上取点 $N$，使 $AN : NB = |\\varphi_A| : |\\varphi_B| = 2 : 1$，则 $N$ 点电势为 $0$，且：\n' +
          '$$AN = \\frac{2}{3}AB = \\frac{2}{3} \\times \\frac{3}{4}d = \\frac{d}{2}$$\n' +
          '同时 $AM = d - \\frac{d}{2} = \\frac{d}{2}$，因此 $AM = AN = \\frac{d}{2}$，$\\angle AMN = 45^\\circ$。\n' +
          '直线 $MN$ 为零等势线。电场线垂直于等势线且由高电势指向低电势（从 $O/B$ 指向 $A$，即斜向右下方），与 $x$ 轴正方向成 $45^\\circ$ 角，故 B 错误。\n' +
          '由 $E = \\frac{U_{MA}}{d_{\\perp}}$，其中 $d_{\\perp} = AM\\cos 45^\\circ = \\frac{\\sqrt{2}}{4}d$，$U_{MA} = 0 - \\left(-\\frac{E_{\\text{p}}}{q}\\right) = \\frac{E_{\\text{p}}}{q}$：\n' +
          '$$E = \\frac{E_{\\text{p}}/q}{\\frac{\\sqrt{2}}{4}d} = \\frac{2\\sqrt{2}E_{\\text{p}}}{qd}$$\n' +
          '故 C 错误，D 正确。选 AD。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '还原电势',
        prompt: '把 $+q$、$-q$、$+2q$ 分别代入 $\\varphi = E_{\\text{p}}/q$，算出 $O, A, B$ 三点的电势各是多少？',
      },
      {
        level: 2,
        stage: '找等势线',
        prompt: '$OA$ 中点 $M$ 电势为 $0$。在线段 $AB$ 上，电势为 $0$ 的点 $N$ 把 $AB$ 分成几比几？$AN$ 长度是多少？',
      },
      {
        level: 3,
        stage: '算场强',
        prompt: '已知 $AM = AN = d/2$，等势线 $MN$ 与 $x$ 轴成 $45^\\circ$ 角。点 $A$ 到直线 $MN$ 的垂距是多少？代入 $E = U/d_\\perp$！',
      },
    ],
    microVariant: {
      title: '微变式：坐标法直接求电场分量',
      statement: '能否不画等势线，直接利用 $E_x = \\frac{\\varphi_O - \\varphi_A}{d}$ 和 $E_y = \\frac{\\varphi_A - \\varphi_B}{3d/4}$ 求出场强大小和方向？',
      oralRequirement: '口述计算结果并验证是否一致。',
      referenceApproach:
        '$E_x = \\frac{2E_{\\text{p}}}{qd}$，$E_y = \\frac{-E_{\\text{p}}/q - E_{\\text{p}}/(2q)}{3d/4} = -\\frac{2E_{\\text{p}}}{qd}$。合场强大小 $E = \\sqrt{E_x^2 + E_y^2} = \\frac{2\\sqrt{2}E_{\\text{p}}}{qd}$，方向指向右下方与 $x$ 轴正方向成 $45^\\circ$ 角。',
    },
  },
  coachScript: {
    openingMessage:
      '这道题三点电势能“相等”是个障眼法，因为电荷量不同且有正负！我们先各自除以电荷量算出真实电势。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '还原三点电势并找零势点 N',
        prompt: '算出 $\\varphi_O, \\varphi_A, \\varphi_B$ 后，$OA$ 中点 $M$ 电势为 $0$。在线段 $AB$（长 $3d/4$）上电势为 $0$ 的点 $N$ 距 $A$ 多远？',
        expectedKeywords: ['d/2', '0.5'],
        successFeedback: '精准！$AN : NB = 2 : 1$，所以 $AN = \\frac{2}{3} \\times \\frac{3}{4}d = \\frac{d}{2} = AM$。',
        diagnostics: {
          missed_condition: '记得 $A$ 点放的是 $-q$，所以 $\\varphi_A = -E_{\\text{p}}/q$ 是负值。',
          wrong_model: '匀强电场中电势沿直线均匀变化，零势点距两端距离比等于电势绝对值之比。',
          tool_conversion_stuck: '解 $\\frac{AN}{NB} = \\frac{|-1|}{|1/2|} = 2$，得 $AN = \\frac{2}{3}AB$。',
          calculation_slip: '$\\frac{2}{3} \\times \\frac{3}{4}d = \\frac{d}{2}$。',
        },
      },
      {
        id: 'cp-2',
        title: '计算场强大小与方向',
        prompt: '$MN$ 是与 $x$ 轴成 $45^\\circ$ 的零势线。求出场强大小 $E$，并选出正确选项。',
        expectedKeywords: ['2√2', 'AD'],
        successFeedback: '通关！$E = \\frac{E_{\\text{p}}/q}{(d/2)\\cos 45^\\circ} = \\frac{2\\sqrt{2}E_{\\text{p}}}{qd}$，方向向右下方 $45^\\circ$，选 AD。',
        diagnostics: {
          missed_condition: '记住 $U = Ed$ 中的 $d$ 必须是**沿电场线方向的距离**（即点到等势线的垂距）。',
          wrong_model: '电场线垂直于等势线 $MN$ 且指向低电势 $A$。',
          tool_conversion_stuck: '$d_\\perp = AM\\sin 45^\\circ = \\frac{\\sqrt{2}}{4}d$。',
          calculation_slip: '$\\frac{1}{\\sqrt{2}/4} = 2\\sqrt{2}$，对应选项 AD。',
        },
      },
    ],
    closingSummary: [
      '第一，由电势能求电势 $\\varphi = E_{\\text{p}}/q$ 时，正负号必须严格带入。',
      '第二，找等势线的万能动作是定比分点内插；一旦出现等腰直角三角形，方向瞬间明朗。',
      '第三，也可以直接算正交分量 $E_x$、$E_y$ 再合成，两种方法互为交叉验算。',
    ],
    variantQuestion:
      '如果把 $B$ 点的试探电荷由 $+2q$ 换成 $-2q$，而电势能仍为 $E_{\\text{p}}$，此时 $A$ 项还正确吗？',
  },
}
