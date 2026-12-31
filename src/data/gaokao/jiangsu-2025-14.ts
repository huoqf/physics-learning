import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2025_14: GaokaoProblem = {
  id: 'prob-2025-jiangsu-14',
  subject: 'physics',
  year: 2025,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 14,
  totalScore: 13,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '双侧等质量钢球列与玻璃球 2n 次弹性正碰',
  topic: 'energy-momentum',
  topicLabel: '能量与动量',
  knowledgeIds: ['mechanics-8-5', 'mechanics-8-4'],
  masterModelId: 'model-momentum-collision',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2025年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P10',
  diagramId: 'prob-2025-jiangsu-14',
  stem:
    '如图所示，在光滑水平面上，左右两列相同的小钢球沿同一直线放置。每列有 $n$ 个。在两列钢球之间，一质量为 $m$ 的玻璃球以初速度 $v_0$ 向右运动，与钢球发生正碰。所有球之间的碰撞均视为弹性碰撞。\n\n' +
    '（1）若钢球质量为 $m$，求最右侧的钢球最终运动的速度大小；\n\n' +
    '（2）若钢球质量为 $3m$，求玻璃球与右侧钢球发生第一次碰撞后，玻璃球的速度大小 $v_1$；\n\n' +
    '（3）若钢球质量为 $3m$，求玻璃球经历 $2n$ 次碰撞后的动能 $E_k$。',
  officialAnswer: '（1）$v_0$；（2）$\\frac{v_0}{2}$；（3）$\\left(\\frac{1}{2}\\right)^{4n+1}mv_0^2$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 江苏卷教师版 .pdf（P10）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-collision',
    presetParams: { m1: 1, v1: 6, m2: 3, v2: 0, isElastic: 1 },
    presetDescription: '载入弹性碰撞仿真，验证质量比 1:3 时小球以 -v0/2 反弹',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '一维完全弹性正碰规律',
          textbookModule: '选择性必修第一册 · 动量守恒定律',
          coreIdea: '质量 $m_1$ 撞静止 $m_2$：$v_1\' = \\frac{m_1 - m_2}{m_1 + m_2}v_1$，$v_2\' = \\frac{2m_1}{m_1 + m_2}v_1$。等质量交换速度；$1:3$ 碰撞时轻球以半速反弹。',
          knowledgeId: 'mechanics-8-5',
          animId: 'anim-collision',
          animParams: { m1: 1, v1: 6, m2: 3, v2: 0, isElastic: 1 },
          animLabel: '打开弹性碰撞动画',
        },
      ],
      stitchingPoints: ['钢球之间等质量弹性碰撞会把速度逐个向右/向左传递出去，**最内侧钢球重新静止在原位**，从而让玻璃球每次往返都像首次一样撞上静止的 $3m$ 钢球！'],
      disguises: ['每列有 $n$ 个钢球正是为了保证玻璃球往返撞击 $2n$ 次（右 $n$ 次 + 左 $n$ 次）时，两侧最内侧钢球都还“有球可撞”且速度刚好全部传走！'],
    },
    conditionTable: [
      {
        signal: '钢球质量均为 $m$，弹性正碰',
        triggeredModel: '等质量弹性碰撞速度互换',
        hiddenTrap: '担心动量会分散到多个钢球',
        firstAction: '速度从玻璃球依次互换传递至最右侧钢球，最终速度为 $v_0$',
      },
      {
        signal: '钢球质量为 $3m$，求玻璃球经历 $2n$ 次碰撞后的动能',
        triggeredModel: '递推速率等比数列',
        hiddenTrap: '把第(2)问速度比例 $1/2$ 直接用于动能而漏了平方，或把指数写成 $2n$ 而非 $4n+1$',
        firstAction: '验证每次碰撞后钢球速度被传走→内侧钢球静止；玻璃球速率乘 $\\frac{1}{2}$，故 $v = (\\frac{1}{2})^{2n}v_0$，再算 $E_k = \\frac{1}{2}mv^2$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '（1）（2）等质量速度互换与 $1:3$ 弹性正碰',
        scorePoint: '7 分',
        motivation: '弹性正碰同时列动量守恒与机械能守恒，注意(2)问只求“速度大小”。',
        derivation:
          '（1）钢球与玻璃球质量均为 $m$，所有碰撞均为一维弹性正碰，两球每次碰撞交换速度。因此速度逐球向右传递，最右侧钢球最终速度大小为 $v_0$。\n' +
          '（2）若钢球质量为 $3m$，取向右为正方向，玻璃球与右侧第 1 个钢球弹性正碰：\n' +
          '$$mv_0 = mv_1 + 3mv_2$$\n' +
          '$$\\frac{1}{2}mv_0^2 = \\frac{1}{2}mv_1^2 + \\frac{1}{2}\\cdot 3mv_2^2$$\n' +
          '联立解得 $v_1 = \\frac{m - 3m}{m + 3m}v_0 = -\\frac{1}{2}v_0$，$v_2 = \\frac{2m}{m + 3m}v_0 = \\frac{1}{2}v_0$。\n' +
          '负号表示玻璃球反弹向左，故其速度大小为 $\\frac{v_0}{2}$。',
      },
      {
        id: 'step-2',
        title: '（3）胜负手：确认每次被撞钢球均静止，递推 $2n$ 次碰撞后的动能',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation: '为什么玻璃球下次撞击时内侧钢球还是静止的？因为右侧钢球间等质量碰撞传走了速度！同时右侧第 1 球的速度大小等于玻璃球反弹速度，刚好会在碰撞传出后留在原地等待（实际上右侧第 1 球速度向右为 $v_0/2$，立刻把速度传给第 2 球并静止在原处）。',
        derivation:
          '玻璃球与右侧第 1 个钢球碰后，玻璃球以 $\\frac{1}{2}v_0$ 向左反弹；同时右侧第 1 个钢球以 $\\frac{1}{2}v_0$ 向右运动，并依次与右侧第 $2, 3, \\dots, n$ 个钢球发生等质量弹性碰撞交换速度，最终第 $1$ 个钢球静止在原地，速度传递至最右侧钢球。\n' +
          '（检验：玻璃球撞左侧第 1 球反弹回右侧时，速率为 $\\frac{1}{4}v_0$，由于第 1 球已向右移出又很快被静止的后续钢球接力传走，故玻璃球往返共 $2n$ 次碰撞，每次碰撞的钢球均处于静止状态。）\n' +
          '每次与质量为 $3m$ 的静止钢球弹性正碰，玻璃球速率均变为碰前的 $\\frac{1}{2}$。故经历 $2n$ 次碰撞后玻璃球速率为：\n' +
          '$$v_{2n} = \\left(\\frac{1}{2}\\right)^{2n} v_0$$\n' +
          '其动能为：\n' +
          '$$E_k = \\frac{1}{2}mv_{2n}^2 = \\frac{1}{2}m\\left(\\frac{1}{2}\\right)^{4n}v_0^2 = \\left(\\frac{1}{2}\\right)^{4n+1}mv_0^2$$',
      },
    ],
    hintCards: [
      { level: 1, stage: '等质量特征', prompt: '两个质量相等的球发生一维弹性正碰，碰撞后的速度有什么特点？' },
      { level: 2, stage: '质量比 1:3', prompt: '玻璃球（$m$）撞静止钢球（$3m$），反弹后的速率是原来的几分之几？' },
      { level: 3, stage: '指数合成', prompt: '经历 $2n$ 次碰撞后速度是 $\\left(\\frac{1}{2}\\right)^{2n}v_0$，代入 $E_k = \\frac{1}{2}mv^2$ 时别忘了前面还有一个 $\\frac{1}{2}$！' },
    ],
    microVariant: {
      title: '微变式：若钢球质量改为 $2m$',
      statement: '若钢球质量改为 $2m$，其余条件不变，求玻璃球经历 $2n$ 次碰撞后的动能。',
      oralRequirement: '口述速率衰减系数与动能表达式。',
      referenceApproach: '每次反弹速率为碰前的 $\\frac{1}{3}$，故 $E_k = \\frac{1}{2}m\\left(\\frac{1}{3}\\right)^{4n}v_0^2$。',
    },
  },
  coachScript: {
    openingMessage: '2025 江苏经典“牛顿摆”变体碰撞题！看清每碰一次速率减半，再小心别算漏动能前面的 $\\frac{1}{2}$。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '完成(1)(2)问弹性正碰',
        prompt: '质量均为 $m$ 时最右球速度是多少？钢球改为 $3m$ 后，玻璃球第 1 次反弹速率是多少？',
        expectedKeywords: ['v0', 'v0/2'],
        successFeedback: '精准！依次是 $v_0$ 与 $\\frac{v_0}{2}$！',
        diagnostics: {
          missed_condition: '等质量弹性正碰速度完全互换。',
          wrong_model: '弹性正碰 $v_1\' = \\frac{m-3m}{m+3m}v_0$。',
          tool_conversion_stuck: '算得 $-v_0/2$，题目问的是大小。',
          calculation_slip: '核对 $2/4 = 1/2$。',
        },
      },
      {
        id: 'cp-2',
        title: '递推 2n 次碰撞后的动能',
        prompt: '每次碰后速率乘 $\\frac{1}{2}$，经历 $2n$ 次碰撞后，代入 $E_k = \\frac{1}{2}mv^2$，指数是 $4n$ 还是 $4n+1$？',
        expectedKeywords: ['4n+1'],
        successFeedback: '满分通关！$E_k = \\left(\\frac{1}{2}\\right)^{4n+1}mv_0^2$！',
        diagnostics: {
          missed_condition: '动能公式自带一个系数 $\\frac{1}{2}$。',
          wrong_model: '速率衰减 $2n$ 次为 $(1/2)^{2n}v_0$，平方后为 $(1/2)^{4n}v_0^2$。',
          tool_conversion_stuck: '合并同底数幂：$(1/2)^1 \\cdot (1/2)^{4n}$。',
          calculation_slip: '核对最终指数为 $4n+1$。',
        },
      },
    ],
    closingSummary: [
      '第一，等质量弹性正碰会交换速度，把速度无损传递到最外侧钢球。',
      '第二，质量比 $1:3$ 的弹性正碰每次使轻球以原速率的 $\\frac{1}{2}$ 反弹。',
      '第三，算动能时既要把速率因子平方成 $4n$ 次方，也别漏掉公式前的 $\\frac{1}{2}$ 得 $4n+1$。',
    ],
    variantQuestion: '如果只有左侧 $1$ 个、右侧 $1$ 个钢球，且两侧钢球紧贴固定挡板，玻璃球往返还会不断减速吗？',
  },
}
