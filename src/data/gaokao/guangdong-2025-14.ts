import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2025_14: GaokaoProblem = {
  id: 'prob-2025-guangdong-14',
  subject: 'physics',
  year: 2025,
  province: '广东',
  paper: '广东卷',
  questionNumber: 14,
  totalScore: 13,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '开瓶器匀加速拔软木塞：齿轮角速度、变摩擦力做功与瞬时功率',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-5-4', 'mechanics-7-1', 'mechanics-7-2', 'mechanics-7-3'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2025年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P12–P14',
  diagramId: 'prob-2025-guangdong-14',
  stem:
    '如图所示，用开瓶器取出紧塞在瓶口的软木塞时，先将拔塞钻旋入木塞内，随后下压把手，使齿轮绕固定支架上的转轴转动，通过齿轮啮合，带动与木塞相固定的拔塞钻向上运动。从 $0$ 时刻开始，顶部与瓶口齐平的木塞从静止开始向上做匀加速直线运动，木塞所受摩擦力 $f$ 随位移大小 $x$ 的变化关系为 $f = f_0\\left(1 - \\frac{x}{h}\\right)$，其中 $f_0$ 为常量，$h$ 为圆柱形木塞的高，木塞质量为 $m$，底面积为 $S$，加速度为 $a$，齿轮半径为 $r$，重力加速度为 $g$，瓶外气压减瓶内气压为 $\\Delta p$ 且近似不变，瓶子始终静止在桌面上。（提示：可用 $f\\text{-}x$ 图线下的“面积”表示 $f$ 所做的功）求：\n' +
    '（1）木塞离开瓶口的瞬间，齿轮的角速度 $\\omega$；\n' +
    '（2）拔塞的全过程，拔塞钻对木塞做的功 $W$；\n' +
    '（3）拔塞过程中，拔塞钻对木塞作用力的瞬时功率 $P$ 随时间 $t$ 变化的表达式。',
  officialAnswer:
    '（1）$\\omega = \\frac{\\sqrt{2ah}}{r}$；（2）$W = mah + mgh + \\frac{1}{2}f_0 h + \\Delta p S h$；（3）$P = magt + ma^2 t + \\Delta p S a t + f_0 a t - \\frac{f_0 a^2 t^3}{2h}$（$0 \\le t \\le \\sqrt{\\frac{2h}{a}}$）。',
  answerAnchorStatus: 'official_with_pdf_typo_fixed',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 广东卷教师版 .pdf（P12–P14）+ 原扫描参考答案卷（P10, P12）交叉核对 + 量纲与独立物理验算确认：教师版 P13–P14 答案及末行将第（3）问末项误印为 -f₀a³t³/(2h)（量纲错为 N·m²/s³）；正确应为 -f₀a²t³/(2h)（量纲 N·m/s = W），与原扫描卷一致，已勘误。',
  targetAnimation: {
    animId: 'anim-work',
    presetParams: { F: 20, angleDeg: 0, s: 5, m: 2, mu: 0.3, mode: 1 },
    presetDescription: '载入恒力/多力做功与 F-x 面积动画，直观对照 f-x 图像面积表示摩擦力做功的方法',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '齿轮啮合传动与匀加速末速度',
          textbookModule: '必修二 · 圆周运动 + 必修一 · 匀变速直线运动',
          coreIdea: '木塞位移为 $h$ 时末速度 $v = \\sqrt{2ah}$；齿轮啮合处线速度与木塞向上速度相等，故 $\\omega = \\frac{v}{r} = \\frac{\\sqrt{2ah}}{r}$。',
          knowledgeId: 'mechanics-5-4',
        },
        {
          name: 'f-x 图像面积求变摩擦力功 + 动能定理',
          textbookModule: '必修二 · 功与动能定理',
          coreIdea: '$f = f_0(1 - x/h)$ 在 $[0, h]$ 上是直角三角形，面积为 $\\frac{1}{2}f_0 h$，即 $W_f = -\\frac{1}{2}f_0 h$；再叠加重力功和内外气压差压力功。',
          knowledgeId: 'mechanics-7-1',
          animId: 'anim-work',
          animParams: { F: 20, angleDeg: 0, s: 5, m: 2, mu: 0.3, mode: 1 },
          animLabel: '打开做功与能量动画',
        },
        {
          name: '牛顿第二定律求变力与瞬时功率 P = Fv',
          textbookModule: '必修二 · 功率',
          coreIdea: '向上合力 $F - mg - \\Delta p S - f(t) = ma$，代入 $x = \\frac{1}{2}at^2$ 和 $v = at$ 即得 $P(t)$。',
          knowledgeId: 'mechanics-7-2',
        },
      ],
      stitchingPoints: [
        '一个生活化的开瓶器情景同时覆盖“转动线速度耦合 + 变力功面积 + 气压差受力 + 瞬时功率函数 + 量纲自检”。',
      ],
      disguises: [
        '题目给出的“瓶外气压减瓶内气压为 $\\Delta p$”很容易看反方向：瓶外气压大于瓶内气压，因此气压差对木塞的净压力**竖直向下**（阻碍拔塞），值为 $\\Delta p S$！',
      ],
    },
    conditionTable: [
      {
        signal: '顶部与瓶口齐平，木塞高 $h$，匀加速 $a$ 离开瓶口',
        triggeredModel: '位移-速度关系 + 齿轮线速度相等',
        hiddenTrap: '木塞刚好完全离开瓶口的位移等于木塞高 $h$',
        firstAction: '由 $v^2 = 2ah$ 和 $v = \\omega r$ 得 $\\omega = \\frac{\\sqrt{2ah}}{r}$',
      },
      {
        signal: '$f = f_0(1 - x/h)$，瓶外减瓶内气压为 $\\Delta p$',
        triggeredModel: 'f-x 面积求功 + 动能定理',
        hiddenTrap: '瓶外压更大，气压差压力 $\\Delta p S$ 方向**竖直向下**做负功',
        firstAction: '列 $W - mgh - \\Delta p S h - \\frac{1}{2}f_0 h = \\frac{1}{2}mv^2 = mah$',
      },
      {
        signal: '求拔塞钻作用力的瞬时功率 $P(t)$',
        triggeredModel: '牛顿第二定律 + $P = Fv$',
        hiddenTrap: '必须把 $f(x)$ 中的 $x$ 换成 $\\frac{1}{2}at^2$，且乘 $v = at$ 时仔细核对 $a$ 的幂次（应为 $a^2 t^3$）',
        firstAction: '$F(t) = ma + mg + \\Delta p S + f_0 - \\frac{f_0 a t^2}{2h}$，再乘 $v = at$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：木塞脱离瓶口瞬间的齿轮角速度',
        scorePoint: '3 分',
        derivation:
          '木塞从静止开始向上做匀加速直线运动，离开瓶口时位移为 $h$，末速度满足：\n' +
          '$$v^2 = 2ah \\implies v = \\sqrt{2ah}$$\n' +
          '齿轮与齿条啮合处的线速度大小等于木塞运动速度 $v$，由 $v = \\omega r$ 得：\n' +
          '$$\\omega = \\frac{\\sqrt{2ah}}{r}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问：利用 f-x 图像面积与动能定理求拔塞钻做功 W',
        scorePoint: '5 分',
        derivation:
          '摩擦力随位移 $x$ 从 $f_0$ 线性减小到 $0$，其 $f\\text{-}x$ 图线与横轴围成直角三角形，面积为 $\\frac{1}{2}f_0 h$，故全过程摩擦力做功：\n' +
          '$$W_f = -\\frac{1}{2}f_0 h$$\n' +
          '瓶外气压大于瓶内气压，气压差产生的净压力 $\\Delta p S$ 竖直向下，做负功 $-\\Delta p S h$。\n' +
          '对木塞全过程应用动能定理：\n' +
          '$$W + W_f - mgh - \\Delta p S h = \\frac{1}{2}mv^2 - 0 = mah$$\n' +
          '解得：\n' +
          '$$W = mah + mgh + \\frac{1}{2}f_0 h + \\Delta p S h$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：列瞬时牛顿第二定律并用量纲检验 P(t)',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '拔塞钻作用力随时间变化，直接套用 $P = F(t)v(t)$；最后务必做一次量纲检查：$f_0 a t$ 乘以无量纲量 $\\frac{x}{h} = \\frac{at^2}{2h}$，末项一定是 $a^2 t^3$ 而不是 $a^3 t^3$！',
        derivation:
          '设时刻 $t$ 拔塞钻对木塞向上的作用力为 $F$，由匀加速运动规律：\n' +
          '$$v = at, \\quad x = \\frac{1}{2}at^2$$\n' +
          '此时摩擦力为 $f = f_0\\left(1 - \\frac{x}{h}\\right) = f_0 - \\frac{f_0 a t^2}{2h}$。\n' +
          '对木塞应用牛顿第二定律：\n' +
          '$$F - mg - \\Delta p S - f = ma \\implies F = mg + ma + \\Delta p S + f_0 - \\frac{f_0 a t^2}{2h}$$\n' +
          '故拔塞钻对木塞作用力的瞬时功率为：\n' +
          '$$P = Fv = \\left(mg + ma + \\Delta p S + f_0 - \\frac{f_0 a t^2}{2h}\\right)at = magt + ma^2 t + \\Delta p S a t + f_0 a t - \\frac{f_0 a^2 t^3}{2h}$$\n' +
          '（有效时间范围 $0 \\le t \\le \\sqrt{\\frac{2h}{a}}$。）',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '气压差方向',
        prompt: '题干说“瓶外气压减瓶内气压为 $\\Delta p$”，说明外面压强大还是里面压强大？气压差对木塞的合力向上还是向下？',
      },
      {
        level: 2,
        stage: '变力功面积',
        prompt: '$f = f_0(1 - x/h)$ 在 $x \\in [0, h]$ 上是一条斜向下的直线，它与坐标轴围成什么图形？面积是多少？',
      },
      {
        level: 3,
        stage: '量纲自检',
        prompt: '求 $P(t) = F(t) \\cdot at$ 时，无量纲比值 $\\frac{x}{h} = \\frac{at^2}{2h}$ 乘在 $f_0 a t$ 上，得到的 $a$ 是几次方？',
      },
    ],
    microVariant: {
      title: '微变式：检查第（2）（3）问的物理自洽',
      statement: '在（3）的功率 $P(t)$ 中，如果用 $P\\text{-}t$ 图像下的面积求总功，与第（2）问的 $W$ 是否严格相等？请口述常数项部分的面积验证。',
      oralRequirement: '口述前三项线性部分的三角形面积。',
      referenceApproach:
        '前三项合起来是 $(mg + ma + \\Delta p S)at$，在 $t \\in [0, t_0]$（其中 $t_0 = \\sqrt{2h/a}$）下的三角形面积为 $\\frac{1}{2}(mg + ma + \\Delta p S)a t_0^2 = (mg + ma + \\Delta p S)h$，与第（2）问完全一致！',
    },
  },
  coachScript: {
    openingMessage:
      '这道开瓶器计算题把圆周传动、变力功面积和瞬时功率结合得特别接地气。先定准气压差方向，再一步步推！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求角速度 ω 与总功 W',
        prompt: '木塞位移 $h$ 后末速度 $v = \\sqrt{2ah}$，齿轮角速度 $\\omega$ 是多少？全过程摩擦力做功和总功 $W$ 各是多少？',
        expectedKeywords: ['mah', 'mgh', 'f_0h', 'Δp'],
        successFeedback: '精准！$\\omega = \\frac{\\sqrt{2ah}}{r}$，$W = mah + mgh + \\frac{1}{2}f_0 h + \\Delta p S h$。',
        diagnostics: {
          missed_condition: '注意是“瓶外减瓶内为 $\\Delta p$”，故气压差阻力竖直向下做负功 $-\\Delta p S h$。',
          wrong_model: '摩擦力做功用 $f\\text{-}x$ 三角形面积 $-\\frac{1}{2}f_0 h$。',
          tool_conversion_stuck: '动能增量 $\\frac{1}{2}mv^2 = \\frac{1}{2}m(2ah) = mah$。',
          calculation_slip: '核对四项全部为正号相加。',
        },
      },
      {
        id: 'cp-2',
        title: '推导瞬时功率 P(t) 并验量纲',
        prompt: '把 $x = \\frac{1}{2}at^2$ 代入 $f = f_0(1 - x/h)$，再由 $P = F\\cdot at$ 写出 $P(t)$。最后一项中 $a$ 是几次方？',
        expectedKeywords: ['2', 'a^2'],
        successFeedback: '满分通关！$P = magt + ma^2 t + \\Delta p S a t + f_0 a t - \\frac{f_0 a^2 t^3}{2h}$，末项是 $a^2$（量纲为功率 W）！',
        diagnostics: {
          missed_condition: '记住 $\\frac{x}{h} = \\frac{at^2}{2h}$ 是无量纲数。',
          wrong_model: '无量纲数乘以功率项 $f_0 a t$，得到 $-\\frac{f_0 a^2 t^3}{2h}$。',
          tool_conversion_stuck: '展开 $F(t) = mg + ma + \\Delta p S + f_0 - \\frac{f_0 a t^2}{2h}$ 后再乘 $at$。',
          calculation_slip: '$a \\cdot a = a^2$，$t \\cdot t^2 = t^3$。',
        },
      },
    ],
    closingSummary: [
      '第一，审气压差题先念清“谁减谁”，瓶外大于瓶内时气压差阻力竖直向下阻碍拔出。',
      '第二，线性变力做功直接用图像面积（三角形或梯形），简洁且零超纲。',
      '第三，写完长表达式后务必顺手检查每一项的量纲是否一致（如 $\\frac{x}{h}$ 必无量纲）。',
    ],
    variantQuestion:
      '如果第（3）问在木塞拔到一半（$t = \\sqrt{h/a}$）时，此时摩擦力还剩多少？',
  },
}
