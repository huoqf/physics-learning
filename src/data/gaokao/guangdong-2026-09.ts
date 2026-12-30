import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2026_09: GaokaoProblem = {
  id: 'prob-2026-guangdong-09',
  subject: 'physics',
  year: 2026,
  province: '广东',
  paper: '广东卷',
  questionNumber: 9,
  totalScore: 6,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '顶角 90° 锥形光纤气泡传感器的临界角与全反射光强判别',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['optics-1-3', 'optics-1-2'],
  masterModelId: 'model-optics-refraction',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2026年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P5–P6',
  diagramId: 'prob-2026-guangdong-09',
  stem:
    '图中底端为锥形且顶角为 $90^\\circ$ 的直光纤，可用于检测流动液体中的空气泡，某单色光从光纤顶端左部入射，平行于轴线方向传播，探测器在光纤顶端右部探测锥面反射光的光强，已知锥面外为空气时，该单色光在锥面恰好发生全反射，空气折射率取 $1$，被测液体折射率大于此光纤折射率。下列说法正确的有（　　）\n\n' +
    'A. 此光纤对该单色光的折射率为 $\\sqrt{2}$\n' +
    'B. 该单色光在此光纤中的传播速度是真空中光速的 $\\frac{1}{2}$\n' +
    'C. 锥面浸入液体过程中，探测到的光强相对于浸入液体前变强\n' +
    'D. 锥面完全浸入液体后，若探测到的光强在变强，说明检测到气泡',
  officialAnswer: 'AD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 广东卷教师版 .pdf（P5–P6）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-total-reflection',
    presetParams: { mode: 0, theta1: 45, depth: 2, n: 1.41 },
    presetDescription: '载入全反射与临界角仿真（n=1.41 时临界角约 45°），直观体会光从光密到光疏发生全反射的条件',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '全反射条件与临界角公式',
          textbookModule: '选择性必修一 · 全反射',
          coreIdea: '只有光从光密介质射向光疏介质且入射角大于等于临界角 $C$（$\\sin C = \\frac{1}{n}$）时才发生全反射。',
          knowledgeId: 'optics-1-3',
          animId: 'anim-total-reflection',
          animParams: { mode: 0, theta1: 45, depth: 2, n: 1.41 },
          animLabel: '打开全反射仿真',
        },
        {
          name: '光在介质中的传播速度',
          textbookModule: '选择性必修一 · 光的折射',
          coreIdea: '单色光在折射率为 $n$ 的介质中传播速度为 $v = \\frac{c}{n}$。',
          knowledgeId: 'optics-1-2',
        },
      ],
      stitchingPoints: [
        '将直角等腰锥面（顶角 $90^\\circ$）的几何入射角 $45^\\circ$ 直接绑定临界角 $C$，再用“液→纤为光密、纤→气为光疏”解释光强强弱反转。',
      ],
      disguises: [
        '用工业“流动液体气泡传感器”包装了全反射发生条件，最关键的是读出“被测液体折射率**大于**此光纤折射率”。',
      ],
    },
    conditionTable: [
      {
        signal: '锥形顶角 $90^\\circ$，光线平行轴线射到锥面恰好全反射',
        triggeredModel: '几何求临界角 $C = 45^\\circ$ + $\\sin C = \\frac{1}{n}$',
        hiddenTrap: '忘记把 $v = \\frac{c}{n}$ 算准而误选 B（$\\frac{1}{2}$）',
        firstAction: '算 $n = \\frac{1}{\\sin 45^\\circ} = \\sqrt{2}$，$v = \\frac{\\sqrt{2}}{2}c$',
      },
      {
        signal: '被测液体折射率大于光纤折射率',
        triggeredModel: '全反射介质条件（须光密 → 光疏）',
        hiddenTrap: '误以为浸入液体后反射仍存在或更强',
        firstAction: '浸入液体破坏全反射 $\\Rightarrow$ 光强变弱；遇气泡恢复全反射 $\\Rightarrow$ 光强变强',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由锥面几何求折射率 n 与介质光速 v（判 A、B）',
        scorePoint: '定量计算',
        derivation:
          '光纤底端锥形顶角为 $90^\\circ$，故母线与竖直轴线夹角为 $45^\\circ$。平行于轴线向下传播的单色光射到锥面时，与锥面法线的夹角（入射角）为 $i = 45^\\circ$。\n' +
          '锥面外为空气时恰好发生全反射，故临界角 $C = 45^\\circ$：\n' +
          '$$n = \\frac{1}{\\sin 45^\\circ} = \\sqrt{2}$$\n' +
          '故 A 正确。\n' +
          '该单色光在光纤中的传播速度为 $v = \\frac{c}{n} = \\frac{c}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}c$，故 B 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：由光密/光疏对比判定液体与气泡的光强信号（判 C、D）',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '全反射的门票是“光密射向光疏”！题目特地告诉我们液体折射率比光纤大，说明光线接触液体时直接漏射进液体里，探测器光强骤降；只有气泡经过、接触面短暂变回空气时，全反射瞬间复活、光强变强！',
        derivation:
          'C．被测液体折射率大于光纤折射率，光线从光纤（相对光疏）射向液体（相对光密）时无法发生全反射，大量光能折射进入液体中，因此浸入液体过程中探测到的光强变弱，C 错误。\n' +
          'D．锥面完全浸入液体后，若探测到的光强突然变强，说明锥面局部重新满足全反射条件，即该处外部介质由液体变回了空气（气泡），故 D 正确。\n' +
          '故选 AD。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '临界角几何',
        prompt: '锥形顶角为 $90^\\circ$，竖直向下的光线打在斜面上，它与法线的夹角（临界角 $C$）是多少度？',
      },
      {
        level: 2,
        stage: '算 n 和 v',
        prompt: '由 $\\sin C = \\frac{1}{n}$ 求光纤折射率 $n$，再用 $v = \\frac{c}{n}$ 核对 B 选项。',
      },
      {
        level: 3,
        stage: '光强判别',
        prompt: '已知 $n_{\\text{液}} > n_{\\text{纤}}$，锥面浸入液体后还能发生全反射吗？遇到空气泡时呢？',
      },
    ],
    microVariant: {
      title: '微变式：若液体折射率略小于光纤但大于 1',
      statement: '若换用折射率为 $n_{\\text{液}} = 1.2$（小于 $\\sqrt{2}$）的液体，光线在光纤-液体界面的临界角会比在空气中更大还是更小？还能发生全反射吗？',
      oralRequirement: '口述相对折射率与临界角 $\\sin C\' = \\frac{n_{\\text{液}}}{n_{\\text{纤}}}$ 的判断。',
      referenceApproach:
        '$\\sin C\' = \\frac{1.2}{\\sqrt{2}} \\approx 0.849 > \\sin 45^\\circ \\approx 0.707$，临界角变大（$C\' > 45^\\circ$），入射角仍为 $45^\\circ < C\'$，因此依然不能发生全反射。',
    },
  },
  coachScript: {
    openingMessage:
      '这道光纤气泡传感器题非常巧妙，先把 $90^\\circ$ 锥面的临界角算出来，再用“光密到光疏”判光强！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求折射率 n 和光速 v',
        prompt: '锥面顶角 $90^\\circ$，竖直光线射到锥面的临界角 $C$ 是多少度？求折射率 $n$ 和介质光速 $v$（用 $c$ 表示）。',
        expectedKeywords: ['45', '√2'],
        successFeedback: '精准！$C = 45^\\circ$，$n = \\sqrt{2}$（A 对），$v = \\frac{\\sqrt{2}}{2}c$（B 错）。',
        diagnostics: {
          missed_condition: '“恰好发生全反射”表示入射角等于临界角 $C$。',
          wrong_model: '折射率 $n = \\frac{1}{\\sin C}$，光速 $v = \\frac{c}{n}$。',
          tool_conversion_stuck: '顶角 $90^\\circ$ 半角为 $45^\\circ$，入射角等于 $45^\\circ$。',
          calculation_slip: '$n = \\sqrt{2}$，$v = \\frac{\\sqrt{2}}{2}c \\ne \\frac{1}{2}c$。',
        },
      },
      {
        id: 'cp-2',
        title: '判断 C、D 光强变化',
        prompt: '因为 $n_{\\text{液}} > n_{\\text{纤}}$，锥面浸入液体时反射光强变强还是变弱？完全浸入后光强变强说明什么？选哪两项？',
        expectedKeywords: ['弱', '气泡', 'AD'],
        successFeedback: '满分通关！浸入液体破坏全反射光强变弱（C 错），遇气泡恢复全反射光强变强（D 对），选 AD。',
        diagnostics: {
          missed_condition: '题目已知液体折射率“大于”光纤折射率。',
          wrong_model: '只有光从光密射向光疏介质才可能发生全反射。',
          tool_conversion_stuck: '光线漏进液体光强就变弱；碰到空气泡恢复全反射光强就变强。',
          calculation_slip: '多选题完整答案是 AD。',
        },
      },
    ],
    closingSummary: [
      '第一，全反射必须同时满足两个条件：光密射向光疏，且入射角 $\\ge$ 临界角 $C$。',
      '第二，由 $\\sin C = \\frac{1}{n}$ 算得 $n = \\sqrt{2}$ 后，光速是 $\\frac{c}{n} = \\frac{\\sqrt{2}}{2}c$ 而非 $\\frac{c}{2}$。',
      '第三，气泡检测器的本质就是空气（低折射率）与液体（高折射率）在界面处开关全反射。',
    ],
    variantQuestion:
      '如果把光纤改浸入折射率 $1.2$ 的液体中，口述 $45^\\circ$ 入射光还能发生全反射吗？',
  },
}
