import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2025_15: GaokaoProblem = {
  id: 'prob-2025-hunan-15',
  subject: 'physics',
  year: 2025,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 15,
  totalScore: 16,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '机器人杂技表演：滑杆轻绳圆周、斜抛命中与人船模型极值',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-5-6', 'mechanics-5-3', 'mechanics-7-5', 'mechanics-8-4', 'mechanics-8-6-3'],
  masterModelId: 'model-curved-slot',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2025年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P14–P16',
  diagramId: 'prob-2025-hunan-15',
  stem:
    '某地为发展旅游经济，因地制宜利用山体举办了机器人杂技表演。表演中，需要将质量为 $m$ 的机器人抛至悬崖上的 $A$ 点，图为山体截面与表演装置示意图。$a$、$b$ 为同一水平面上两条光滑平行轨道，轨道中有质量为 $M$ 的滑杆。滑杆用长度为 $L$ 的轻绳与机器人相连。初始时刻，轻绳绷紧且与轨道平行，机器人从 $B$ 点以初速度 $v$ 竖直向下运动，$B$ 点位于轨道平面上，且在 $A$ 点正下方，$AB = 1.2L$。滑杆始终与轨道垂直，机器人可视为质点且始终在同一竖直平面内运动，不计空气阻力，轻绳不可伸长，$\\sin 37^\\circ = 0.6$，重力加速度大小为 $g$。\n' +
    '（1）若滑杆固定，$v = \\sqrt{gL}$，当机器人运动到滑杆正下方时，求轻绳拉力的大小；\n' +
    '（2）若滑杆固定，当机器人运动到滑杆左上方且轻绳与水平方向夹角为 $37^\\circ$ 时，机器人松开轻绳后被抛至 $A$ 点，求 $v$ 的大小；\n' +
    '（3）若滑杆能沿轨道自由滑动，$M = km$，且 $k \\ge 1$，当机器人运动到滑杆左上方且轻绳与水平方向夹角为 $37^\\circ$ 时，机器人松开轻绳后被抛至 $A$ 点，求 $v$ 与 $k$ 的关系式及 $v$ 的最小值。',
  officialAnswer:
    '（1）$F = 4mg$；（2）$v = \\sqrt{\\frac{37}{10}gL}$；（3）$v = \\sqrt{\\frac{9kgL}{10(k + 1)} + \\frac{14}{5}gL}$，$v_{\\min} = \\sqrt{\\frac{13}{4}gL}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖南卷教师版 .pdf（P14–P16）+ 公开原卷交叉核对 + 独立物理验算确认；已替换早期 .docx 中第 15 题的编码乱码文本（“轻绳？？紧”“抛至？？点”）。',
  targetAnimation: {
    animId: 'anim-vertical-circular',
    presetParams: { r: 2, v0: 8, m: 1, trackType: 0, showAcceleration: 1 },
    presetDescription: '载入竖直圆周运动模型动画，观察轻绳摆至最低点与斜上脱绳瞬间的速度关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '竖直圆周最低点拉力与机械能守恒',
          textbookModule: '必修二 · 竖直圆周运动与机械能守恒',
          coreIdea: '下滑至最低点重力做功 $mgL$，结合牛顿第二定律 $F - mg = m\\frac{v_0^2}{L}$ 求出轻绳拉力。',
          knowledgeId: 'mechanics-5-6',
          animId: 'anim-vertical-circular',
          animParams: { r: 2, v0: 8, m: 1, trackType: 0, showAcceleration: 1 },
          animLabel: '打开竖直圆模型动画',
        },
        {
          name: '水平动量守恒与人船模型位移关系',
          textbookModule: '选择性必修一 · 动量守恒与人船模型',
          coreIdea: '滑杆自由滑动时水平方向不受外力，$mv_x = kmv_2$ 且水平位移满足 $mx_1 = kmx_2$，同时满足 $x_1 + x_2 = L + L\\cos 37^\\circ = 1.8L$。',
          knowledgeId: 'mechanics-8-6-3',
        },
        {
          name: '相对速度约束与斜抛命中',
          textbookModule: '必修二 · 运动的合成与分解及抛体运动',
          coreIdea: '因为轻绳不可伸长，机器人相对滑杆的速度必垂直于轻绳，即 $\\frac{v_x + v_2}{v_y} = \\tan 37^\\circ = \\frac{3}{4}$！',
          knowledgeId: 'mechanics-5-3',
        },
      ],
      stitchingPoints: [
        '第（3）问是教科书级的“三大约束耦合”：人船位移约束算出水平射程 $x = \\frac{k}{k+1}\\cdot 1.8L$，相对速度垂直轻绳约束给出 $\\frac{v_x}{v_y} = \\frac{3k}{4(k+1)}$，斜抛方程一举解出 $v_y$ 与 $v^2(k)$。',
      ],
      disguises: [
        '最容易忽略的隐藏约束是：滑杆滑动后，机器人的绝对速度**不再**垂直于轻绳，而是“机器人相对滑杆的速度”垂直于轻绳（即沿绳方向速度分量相等）。',
      ],
    },
    conditionTable: [
      {
        signal: '滑杆固定，初始在滑杆右侧 $L$ 处竖直向下运动',
        triggeredModel: '竖直圆周机械能守恒',
        hiddenTrap: '最低点在滑杆正下方，下落高度 $L$，故 $v_{\\text{底}}^2 = v^2 + 2gL$',
        firstAction: '联立 $\\frac{1}{2}mv_{\\text{底}}^2 - \\frac{1}{2}mv^2 = mgL$ 和 $F - mg = m\\frac{v_{\\text{底}}^2}{L}$',
      },
      {
        signal: '滑杆左上方、轻绳与水平成 $37^\\circ$ 时松手抛至 $A$ 点',
        triggeredModel: '几何坐标 + 斜抛方程',
        hiddenTrap: '水平射程 $x = L\\cos 37^\\circ + L = 1.8L$，竖直向上位移 $y = 1.2L - L\\sin 37^\\circ = 0.6L$',
        firstAction: '写出速度与水平方向关系，列出 $x = v_x t$、$y = v_y t - \\frac{1}{2}gt^2$',
      },
      {
        signal: '滑杆可沿光滑轨道自由滑动，$M = km$（$k \\ge 1$）',
        triggeredModel: '人船模型 + 相对速度垂直轻绳',
        hiddenTrap: '松手时刻机器人水平向右速度 $v_x$、滑杆向左速度 $v_2$，相对水平速度是 $v_x + v_2$',
        firstAction: '同时写 $mv_x = kmv_2$、$x_1 + x_2 = 1.8L$ 与 $\\frac{v_x + v_2}{v_y} = \\tan 37^\\circ$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：滑杆固定时最低点轻绳拉力',
        scorePoint: '3 分',
        derivation:
          '从 $B$ 点到滑杆正下方最低点，重力做功 $mgL$，由动能定理：\n' +
          '$$\\frac{1}{2}mv_0^2 - \\frac{1}{2}mv^2 = mgL$$\n' +
          '代入 $v = \\sqrt{gL}$ 得 $v_0^2 = 3gL$。在最低点由牛顿第二定律：\n' +
          '$$F - mg = m\\frac{v_0^2}{L} = 3mg \\implies F = 4mg$$',
      },
      {
        id: 'step-2',
        title: '第（2）问：滑杆固定时 37° 脱绳斜抛命中 A 点',
        scorePoint: '5 分',
        derivation:
          '设松开轻绳瞬间机器人速率为 $v_C$，方向垂直轻绳斜向右上方（与竖直方向夹角 $37^\\circ$，即 $v_x = v_C\\sin 37^\\circ = 0.6v_C$、$v_y = v_C\\cos 37^\\circ = 0.8v_C$）。\n' +
          '由机械能守恒：\n' +
          '$$\\frac{1}{2}mv^2 = mgL\\sin 37^\\circ + \\frac{1}{2}mv_C^2$$\n' +
          '松手后做斜抛运动至 $A$ 点，水平位移 $x = L\\cos 37^\\circ + L = 1.8L$，竖直位移 $y = 1.2L - L\\sin 37^\\circ = 0.6L$：\n' +
          '$$1.8L = 0.6v_C t \\implies v_C t = 3L$$\n' +
          '$$0.6L = 0.8v_C t - \\frac{1}{2}gt^2 = 2.4L - \\frac{1}{2}gt^2 \\implies \\frac{1}{2}gt^2 = 1.8L \\implies t^2 = \\frac{3.6L}{g}$$\n' +
          '于是 $v_C^2 = \\frac{9L^2}{t^2} = \\frac{9}{3.6}gL = 2.5gL$。回代机械能守恒得：\n' +
          '$$v^2 = 2gL(0.6) + 2.5gL = 3.7gL = \\frac{37}{10}gL \\implies v = \\sqrt{\\frac{37}{10}gL}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：人船位移与相对速度约束消去 k 的奇迹',
        scorePoint: '8 分',
        isDecisiveMove: true,
        motivation:
          '滑杆自由滑动后，机器人松手瞬间的水平位移 $x$ 和水平速度 $v_x$ 同时缩小了 $\\frac{k}{k+1}$ 倍！两者一相除，飞行时间 $t = \\frac{x}{v_x}$ 竟然完全与 $k$ 无关！',
        derivation:
          '设松手瞬间机器人的水平（向右）和竖直（向上）分速度为 $v_x$、$v_y$，滑杆向左速度为 $v_2$。\n' +
          '系统水平方向不受外力，动量守恒：$mv_x = kmv_2 \\implies v_2 = \\frac{v_x}{k}$。\n' +
          '由相对速度垂直轻绳（沿绳方向速度相等）：\n' +
          '$$\\frac{v_x + v_2}{v_y} = \\tan 37^\\circ = \\frac{3}{4} \\implies \\frac{v_x}{v_y} = \\frac{3k}{4(k+1)}$$\n' +
          '由人船模型水平位移守恒：$mx_1 = kmx_2$，且 $x_1 + x_2 = L + L\\cos 37^\\circ = 1.8L$，得滑杆向右移动距离 $x_2 = \\frac{1.8L}{k+1}$，因此松手点到 $A$ 点的水平距离为：\n' +
          '$$x = 1.8L - x_2 = \\frac{1.8kL}{k+1}$$\n' +
          '斜抛阶段水平方向 $x = v_x t$，故：\n' +
          '$$\\frac{v_y t}{1} = \\frac{4(k+1)}{3k} \\cdot \\frac{1.8kL}{k+1} = 2.4L$$\n' +
          '代入竖直位移方程 $0.6L = v_y t - \\frac{1}{2}gt^2 = 2.4L - \\frac{1}{2}gt^2$，得飞行时间恒为：\n' +
          '$$t^2 = \\frac{3.6L}{g} \\implies v_y^2 = \\frac{(2.4L)^2}{t^2} = \\frac{5.76}{3.6}gL = 1.6gL$$\n' +
          '由全过程能量守恒 $\\frac{1}{2}mv^2 = mgL\\sin 37^\\circ + \\frac{1}{2}m(v_x^2 + v_y^2) + \\frac{1}{2}kmv_2^2$，代入 $v_x = \\frac{3k}{4(k+1)}v_y$ 与 $v_2 = \\frac{v_x}{k} = \\frac{3}{4(k+1)}v_y$：\n' +
          '$$v_x^2 + kv_2^2 = \\frac{9k(k+1)}{16(k+1)^2}v_y^2 = \\frac{9k}{16(k+1)}v_y^2 = \\frac{9k}{10(k+1)}gL$$\n' +
          '所以：\n' +
          '$$v^2 = 1.2gL + 1.6gL + \\frac{9kgL}{10(k+1)} = \\frac{9kgL}{10(k+1)} + \\frac{14}{5}gL$$\n' +
          '即 $v = \\sqrt{\\frac{9kgL}{10(k+1)} + \\frac{14}{5}gL}$。\n' +
          '因为 $\\frac{k}{k+1} = 1 - \\frac{1}{k+1}$ 随 $k$ 增大单调递增，在 $k \\ge 1$ 范围内当 $k = 1$ 时 $v$ 取得最小值：\n' +
          '$$v_{\\min} = \\sqrt{\\frac{9}{20}gL + \\frac{14}{5}gL} = \\sqrt{\\frac{65}{20}gL} = \\sqrt{\\frac{13}{4}gL}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '滑杆固定',
        prompt: '松手点相对滑杆在左上方 $37^\\circ$ 处，算出它到 $A$ 点的水平距离 $x$ 和竖直高度差 $y$ 各是多少？',
      },
      {
        level: 2,
        stage: '相对速度约束',
        prompt: '滑杆滑动时，机器人速度不再垂直轻绳，而是谁的速度垂直于轻绳？由此写出 $v_x, v_2, v_y$ 的关系式。',
      },
      {
        level: 3,
        stage: '人船消参',
        prompt: '用人船模型算出机器人到 $A$ 点的水平距离 $x = \\frac{1.8kL}{k+1}$，结合 $v_x = \\frac{3k}{4(k+1)}v_y$，看看 $v_y t$ 里还有没有 $k$？',
      },
      {
        level: 4,
        stage: '单调性求极值',
        prompt: '把 $v_x^2 + kv_2^2$ 全用 $v_y^2 = 1.6gL$ 表示出来，再判断 $f(k) = \\frac{k}{k+1}$ 在 $k \\ge 1$ 上的单调性！',
      },
    ],
    microVariant: {
      title: '微变式：检查 k → ∞ 的极限一致性',
      statement: '在（3）的结论 $v = \\sqrt{\\frac{9kgL}{10(k+1)} + \\frac{14}{5}gL}$ 中，令 $k \\to \\infty$（即滑杆质量无穷大、相当于固定），检查是否精准还原第（2）问结果！',
      oralRequirement: '口述极限验证过程。',
      referenceApproach:
        '$k \\to \\infty$ 时 $\\frac{k}{k+1} \\to 1$，故 $v \\to \\sqrt{\\frac{9}{10}gL + \\frac{28}{10}gL} = \\sqrt{\\frac{37}{10}gL}$，与第（2）问结果严格一致！',
    },
  },
  coachScript: {
    openingMessage:
      '2025 湖南压轴第 15 题堪称“滑杆+人船+相对速度+斜抛”的教科书范本！抓住 $\\frac{k}{k+1}$ 消参你就赢了！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '滑杆固定最低点拉力与抛射初速',
        prompt: '第（1）问最低点拉力 $F$ 是多少？第（2）问中水平位移 $1.8L$、竖直位移 $0.6L$，求 $v$。',
        expectedKeywords: ['4mg', '37/10'],
        successFeedback: '精准！$F = 4mg$，$v = \\sqrt{\\frac{37}{10}gL}$。',
        diagnostics: {
          missed_condition: '最低点下落高度是 $L$，所以 $v_0^2 = v^2 + 2gL = 3gL$。',
          wrong_model: '第（2）问 $v_C t = 3L$，代入竖直位移方程直接算出 $t^2 = 3.6L/g$。',
          tool_conversion_stuck: '能量守恒：$v^2 = 2gL\\sin 37^\\circ + v_C^2 = 1.2gL + 2.5gL$。',
          calculation_slip: '$1.2 + 2.5 = 3.7 = \\frac{37}{10}$。',
        },
      },
      {
        id: 'cp-2',
        title: '人船模型与相对速度约束',
        prompt: '滑杆自由滑动时，水平动量守恒 $mv_x = kmv_2$，相对速度垂直轻绳 $\\frac{v_x+v_2}{v_y} = \\frac{3}{4}$。算出 $v_y t$ 与 $v_y^2$（注意 $k$ 会消掉！）。',
        expectedKeywords: ['2.4', '1.6'],
        successFeedback: '漂亮！$v_y t = 2.4L$、$v_y^2 = 1.6gL$，完全与 $k$ 无关！',
        diagnostics: {
          missed_condition: '松手点到 $A$ 的水平距离因滑杆向右移动而缩短为 $x = \\frac{1.8kL}{k+1}$。',
          wrong_model: '机器人相对滑杆的水平速度是 $v_x + v_2$（同向远离），不是 $v_x - v_2$。',
          tool_conversion_stuck: '由 $\\frac{v_x}{v_y} = \\frac{3k}{4(k+1)}$ 得 $v_y t = \\frac{4(k+1)}{3k} \\cdot \\frac{1.8kL}{k+1}$。',
          calculation_slip: '约分后得 $v_y t = 2.4L$，$t^2 = 3.6L/g$，$v_y^2 = 1.6gL$。',
        },
      },
      {
        id: 'cp-3',
        title: '求 v(k) 与最小值',
        prompt: '由能量守恒写出 $v$ 关于 $k$ 的关系式，并求出 $k \\ge 1$ 时的 $v_{\\min}$。',
        expectedKeywords: ['9kgL', '13/4'],
        successFeedback: '满分通关！$v = \\sqrt{\\frac{9kgL}{10(k+1)} + \\frac{14}{5}gL}$，在 $k = 1$ 时取最小值 $\\sqrt{\\frac{13}{4}gL}$！',
        diagnostics: {
          missed_condition: '别忘了在能量守恒里加上滑杆的动能 $\\frac{1}{2}kmv_2^2$。',
          wrong_model: '先算 $v_x^2 + kv_2^2 = \\frac{9k}{16(k+1)}v_y^2 = \\frac{9k}{10(k+1)}gL$。',
          tool_conversion_stuck: '$\\frac{k}{k+1} = 1 - \\frac{1}{k+1}$ 单调递增，故 $k=1$ 时最小。',
          calculation_slip: '$\\frac{9}{20} + \\frac{14}{5} = \\frac{65}{20} = \\frac{13}{4}$。',
        },
      },
    ],
    closingSummary: [
      '第一，遇到“轻杆/滑块自由滑动 + 轻绳摆动”，核心补充方程永远是“相对速度垂直于轻绳”。',
      '第二，人船模型位移缩放比例与动量速度缩放比例常常同步出现（同乘 $\\frac{k}{k+1}$），飞行时间 $t$ 会神奇消参！',
      '第三，求完含参数 $k$ 的表达式后，立刻令 $k \\to \\infty$ 核对是否还原为前一小问的“固定滑杆”答案。',
    ],
    variantQuestion:
      '如果第（3）问去掉 $k \\ge 1$ 的限制，允许滑杆非常轻（$k \\to 0^+$），初速度 $v$ 的极限值会趋近于多少？',
  },
}
