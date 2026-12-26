import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2025_14: GaokaoProblem = {
  id: 'prob-2025-hubei-14',
  subject: 'physics',
  year: 2025,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 14,
  totalScore: 16,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '平行边界双磁场 B 与 2B 中带电粒子周期性运动',
  topic: 'magnetism-fields',
  topicLabel: '磁场与组合场',
  knowledgeIds: ['electricity-3-3', 'electricity-3-3-geom', 'electricity-3-4'],
  masterModelId: 'model-combined-fields',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2025/2025_物理_湖北_试题+答案.pdf',
  sourcePages: 'P5–P6',
  diagramId: 'prob-2025-hubei-14',
  stem:
    '如图，两平行虚线 $MN$、$PQ$ 之间无磁场；$MN$ 左侧存在垂直纸面向外的匀强磁场，磁感应强度大小为 $B$；$PQ$ 右侧存在垂直纸面向外的匀强磁场，磁感应强度大小为 $2B$。$O$ 点位于 $MN$ 左侧，到 $MN$ 的距离 $d = \\frac{3mv_0}{2qB}$。一质量为 $m$、电荷量为 $q$ 的带正电粒子从 $O$ 点以速度 $v_0$ 竖直向上射出，粒子能回到 $O$ 点，并在纸面内做周期性运动。不计粒子重力，求：\n' +
    '（1）粒子在左侧磁场中运动的轨道半径 $R$；\n' +
    '（2）粒子第一、二次经过边界 $PQ$ 两点间的距离 $x$；\n' +
    '（3）粒子做周期性运动的周期 $T$。',
  officialAnswer:
    '（1）$R = \\frac{mv_0}{qB}$；\n' +
    '（2）$x = \\frac{\\sqrt{3}mv_0}{2qB}$；\n' +
    '（3）$T = \\frac{5\\pi m}{3qB} + \\frac{\\sqrt{3}m}{qB}$。',
  answerAnchorStatus: 'official_with_pdf_typo_fixed',
  answerAnchorNote:
    '经多来源公开原卷文字交叉核对与独立物理验算；本地网络整理版 PDF 遗漏了“粒子能回到 O 点并做周期性运动”的关键闭环条件并将发射点误印为 A，已按真实原卷恢复为 O 点且不直接给出无磁场区宽度。',
  targetAnimation: {
    animId: 'anim-combined-fields',
    presetParams: { mode: 0, electricE: 300, magneticB1: 0.5, magneticB2: 1.0, vParticle: 1500 },
    presetDescription: '仅作磁场比例 B₁:B₂ = 1:2 的偏转半径对比演示（非两磁场夹无场区原几何）',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '洛伦兹力提供向心力',
          textbookModule: '选择性必修二 · 磁场',
          coreIdea: '由 $qv_0B = m\\frac{v_0^2}{R}$ 得半径 $R = \\frac{mv_0}{qB}$，磁场加倍则右侧半径减半 $R_2 = \\frac{R}{2}$。',
          knowledgeId: 'electricity-3-3',
          animId: 'anim-combined-fields',
          animParams: { mode: 0, electricE: 300, magneticB1: 0.5, magneticB2: 1.0, vParticle: 1500 },
          animLabel: '打开磁场比例演示',
        },
        {
          name: '磁场边界弦长与圆心角几何',
          textbookModule: '选择性必修二 · 带电粒子在匀强磁场中的运动',
          coreIdea: '先用水平位移 $d = R + R\\cos\\alpha$ 定出射角 $\\alpha = 60^\\circ$（圆心角 $120^\\circ$），再利用对称性求右侧弦长 $x = 2R_2\\sin 60^\\circ$。',
          knowledgeId: 'electricity-3-3-geom',
        },
        {
          name: '封闭轨迹纵向位移闭环方程',
          textbookModule: '必修一 + 选择性必修二',
          coreIdea: '粒子“能回到 $O$ 点”等价于一个周期内 5 段轨迹沿边界方向（竖直方向）的位移代数和为零，由此反解未知的无磁场区宽度 $l$。',
          knowledgeId: 'electricity-3-4',
        },
      ],
      stitchingPoints: [
        '用边界 $MN \\parallel PQ$ 将左侧出射角与右侧入射角直接锁定为同一倾角 $60^\\circ$。',
        '用“能回到 $O$ 点并做周期性运动”把原本缺失的无磁场区宽度 $l$ 锁死在闭环纵向位移方程 $\\Delta y_{\\text{总}} = 0$ 中。',
      ],
      disguises: [
        '故意不给无磁场区宽度 $l$，而是藏在“粒子能回到 $O$ 点，并在纸面内做周期性运动”这句定性描述里，迫使学生主动设未知量 $l$ 列竖直闭环方程。',
        '把 $O$ 到 $MN$ 的距离写成具体分式 $\\frac{3mv_0}{2qB}$ 而不是 $\\frac{3}{2}R$，刻意隐藏特殊角 $120^\\circ$（$\\cos 60^\\circ = \\frac{1}{2}$）。',
      ],
    },
    conditionTable: [
      {
        signal: '磁感应强度左侧 $B$、右侧 $2B$，方向均向外',
        triggeredModel: '半径与周期反比于 $B$',
        hiddenTrap: '右侧磁场中半径变为 $R/2$，周期也变为 $T_1/2$，别误用同一个半径 $R$ 和周期 $T_1$',
        firstAction: '写 $R_1 = \\frac{mv_0}{qB}$、$R_2 = \\frac{R_1}{2}$、$T_1 = \\frac{2\\pi m}{qB}$、$T_2 = \\frac{\\pi m}{qB}$',
      },
      {
        signal: '从 $O$ 点竖直向上射出，$O$ 距 $MN$ 为 $\\frac{3mv_0}{2qB}$',
        triggeredModel: '圆心定位 + 弦切角几何',
        hiddenTrap: '圆心在过 $O$ 水平向右距离 $R$ 处，故 $d - R = \\frac{1}{2}R$ 对应圆心角 $120^\\circ$ 而非 $60^\\circ$',
        firstAction: '画出圆心 $O_1$，标出 $R\\cos\\alpha = \\frac{1}{2}R \\Rightarrow \\alpha = 60^\\circ$，偏转角 $\\theta = 120^\\circ$',
      },
      {
        signal: '平行虚线 $MN \\parallel PQ$，中间无磁场且未给宽度',
        triggeredModel: '直线平移保持速度方向角不变',
        hiddenTrap: '粒子在无磁场区匀速斜穿，进入 $PQ$ 时速度与边界夹角仍为 $60^\\circ$；宽度 $l$ 须设出后由闭环条件求解',
        firstAction: '设无磁场区宽度为 $l$，由圆弧对称性写 $x = 2R_2\\sin 60^\\circ$',
      },
      {
        signal: '粒子能回到 $O$ 点，并在纸面内做周期性运动',
        triggeredModel: '周期性轨迹纵向位移闭环 $\\Delta y_{\\text{总}} = 0$',
        hiddenTrap: '极易忽略这一隐含条件导致以为“少条件算不出周期”；闭环是 5 段轨迹竖直位移之和为零',
        firstAction: '累加左场出射、右穿无场、右场弦长、左穿无场、左场回 $O$ 五段竖直位移并令其为 $0$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：左侧磁场轨道半径',
        scorePoint: '4 分',
        derivation:
          '粒子在左侧匀强磁场中仅受洛伦兹力，洛伦兹力提供向心力：\n' +
          '$$qv_0B = m\\frac{v_0^2}{R} \\implies R = \\frac{mv_0}{qB}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手 1：把 d=3mv₀/(2qB) 翻译成圆心角 120°',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '题干没有直接给角度，死盯字母 $\\frac{3mv_0}{2qB}$ 很难看出几何关系。立刻用第（1）问的 $R$ 替换它，会发现 $d = \\frac{3}{2}R = R + \\frac{1}{2}R$，直角边与斜边之比刚好是 $1:2$，特殊角立刻现形。',
        derivation:
          '粒子在 $O$ 点竖直向上、磁场向外，由左手定则洛伦兹力向右，圆心 $O_1$ 在 $O$ 点右侧距离 $R$ 处。\n' +
          '到达 $MN$ 时水平位移为 $d = \\frac{3}{2}R = R + R\\cos\\alpha$，解得 $\\cos\\alpha = \\frac{1}{2}$，即 $\\alpha = 60^\\circ$。\n' +
          '故粒子离开 $MN$ 时速度方向与 $MN$ 的夹角为 $60^\\circ$（偏向右下方，左侧圆心角为 $90^\\circ + 30^\\circ = 120^\\circ$）。\n' +
          '进入右侧 $2B$ 磁场后，轨道半径 $R_2 = \\frac{R}{2}$，速度方向仍与 $PQ$ 成 $60^\\circ$，第一、二次经过 $PQ$ 两点间弦长为：\n' +
          '$$x = 2R_2\\sin 60^\\circ = 2\\cdot\\frac{R}{2}\\cdot\\frac{\\sqrt{3}}{2} = \\frac{\\sqrt{3}mv_0}{2qB}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手 2：由“能回到 O 点”反解无磁场区宽度 l',
        scorePoint: '7 分',
        isDecisiveMove: true,
        motivation:
          '算到无场区时间时会立刻卡死——题目根本没给 $MN$ 和 $PQ$ 的间距！这时必须回头抓题干里那句没用过的条件：“粒子能回到 $O$ 点”。一个周期内粒子沿竖直方向（平行边界方向）的总位移必须等于零，把 5 段轨迹的竖直位移（向上为正）加起来，未知宽度 $l$ 立刻就能解出来！',
        derivation:
          '设无磁场区宽度为 $l$。粒子斜穿无场区时速度与边界夹角为 $60^\\circ$（与水平方向夹角为 $30^\\circ$），故单程竖直位移为 $-l\\tan 30^\\circ = -\\frac{l}{\\sqrt{3}}$。\n' +
          '一个周期内 5 段轨迹的竖直位移闭环方程为：\n' +
          '$$+R\\sin 60^\\circ - \\frac{l}{\\sqrt{3}} - x - \\frac{l}{\\sqrt{3}} + R\\sin 60^\\circ = 0$$\n' +
          '代入 $R\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}R$ 与 $x = \\frac{\\sqrt{3}}{2}R$：\n' +
          '$$\\frac{\\sqrt{3}}{2}R - \\frac{2l}{\\sqrt{3}} = 0 \\implies l = \\frac{3}{4}R = \\frac{3mv_0}{4qB}$$\n' +
          '无场区单程路程 $s = \\frac{l}{\\cos 30^\\circ} = \\frac{\\sqrt{3}}{2}R$，往返总时间 $t_0 = \\frac{2s}{v_0} = \\frac{\\sqrt{3}m}{qB}$。\n' +
          '结合左侧两段磁场时间 $t_1 = 2\\times\\frac{120^\\circ}{360^\\circ}T_1 = \\frac{4\\pi m}{3qB}$ 与右侧磁场时间 $t_2 = \\frac{120^\\circ}{360^\\circ}T_2 = \\frac{\\pi m}{3qB}$，周期为：\n' +
          '$$T = t_1 + t_2 + t_0 = \\frac{5\\pi m}{3qB} + \\frac{\\sqrt{3}m}{qB}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '用第（1）问求出的 $R$ 去表示距离 $d = \\frac{3mv_0}{2qB}$，看看圆心 $O_1$ 到 $MN$ 的水平距离占半径 $R$ 的几分之几？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '粒子在右侧磁场 $2B$ 中的半径 $R_2$ 是 $R$ 的多少？进入 $PQ$ 时速度方向与 $PQ$ 成多少度角？由此写出弦长 $x$。',
      },
      {
        level: 3,
        stage: '隐含条件破局',
        prompt: '题干没给无磁场区宽度 $l$，但说了“能回到 $O$ 点”！把一个周期 5 段轨迹沿竖直方向的位移（向上为正）加起来，令总和为 $0$ 就能反推出 $l$。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '检查量纲：$R$、$l$、$x$ 的单位都是米，$T$ 中两项 $\\frac{m}{qB}$ 的单位都是秒（由 $qvB = mv/T$ 验证），两项量纲必须一致。',
      },
    ],
    microVariant: {
      title: '微变式：右侧磁场方向改为垂直纸面向里',
      statement: '保持磁感应强度大小仍为 $2B$、边界不变，只把右侧磁场方向改为垂直纸面向里。',
      oralRequirement: '只口述：第（2）问弦长 $x$ 变不变？第（3）问在右侧磁场的时间 $t_2$ 会怎么变？',
      referenceApproach:
        '磁场反向后，洛伦兹力方向翻转，粒子在右侧磁场中改走**优弧**（圆心角从 $120^\\circ$ 变为 $240^\\circ$）。由于同一弦对劣弧与优弧的弦长相同，第（2）问距离 $x$ **不变**；但右侧磁场运动时间变为原来的 2 倍，即 $\\frac{2\\pi m}{3qB}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道双磁场几何题的核心是“先画圆心定角，再用闭环反推未知宽度”。第一步：写出左侧半径 $R$，并用 $R$ 表示 $d = \\frac{3mv_0}{2qB}$。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '半径化与圆心角判断',
        prompt: '已知 $d = \\frac{3}{2}R$，圆心 $O_1$ 在 $O$ 点右侧距离 $R$ 处，那么粒子打到边界 $MN$ 时圆心转过的角度是多少？',
        expectedKeywords: ['120', '2pi/3', '60', '2π/3'],
        successFeedback: '几何敏感度很好！$d - R = R/2$ 立刻锁定特殊角。',
        diagnostics: {
          missed_condition: '粒子在 $O$ 点竖直向上射入、磁场垂直纸面向外，用左手定则确定圆心在 $O$ 的右侧而非左侧。',
          wrong_model: '不要把 $d$ 直接当成弦长；$d$ 是起点到边界 $MN$ 的水平距离，包含从 $O$ 到圆心的那一段半径 $R$。',
          tool_conversion_stuck: '在 $O_1$ 与出射点之间连半径 $R$，作水平线到 $MN$，直角边 $\\frac{1}{2}R$ 除以斜边 $R$ 得余弦 $\\frac{1}{2}$。',
          calculation_slip: '核对角的位置：$90^\\circ + 30^\\circ = 120^\\circ$，它与边界 $MN$ 的速度夹角才是 $60^\\circ$。',
        },
      },
      {
        id: 'cp-2',
        title: '右侧磁场弦长计算',
        prompt: '右侧磁场变为 $2B$，半径 $R_2 = \\frac{R}{2}$，速度与 $PQ$ 夹角仍为 $60^\\circ$，第一、二次经过 $PQ$ 的弦长 $x$ 是多少？',
        expectedKeywords: ['sqrt(3)', '√3', '2R2sin60'],
        successFeedback: '完全正确！$x = \\frac{\\sqrt{3}mv_0}{2qB}$。',
        diagnostics: {
          missed_condition: '两边界 $MN \\parallel PQ$ 且中间无场，粒子直线穿过角度保持不变。',
          wrong_model: '磁场加倍半径减半，不能再代原来的 $R$。',
          tool_conversion_stuck: '弦长公式 $x = 2R_2\\sin\\alpha$，其中 $\\alpha$ 是速度与边界的夹角 $60^\\circ$。',
          calculation_slip: '检查 $2 \\times \\frac{R}{2} \\times \\frac{\\sqrt{3}}{2}$ 约分后只剩 $\\frac{\\sqrt{3}}{2}R$。',
        },
      },
      {
        id: 'cp-3',
        title: '闭环条件反解无磁场区宽度',
        prompt: '题干没给无磁场区宽度 $l$，但说“能回到 $O$ 点”。一个周期 5 段轨迹的竖直位移代数和为零，反解出 $l$ 是多少？',
        expectedKeywords: ['3/4', '3R/4', '3mv0/(4qB)', '0.75'],
        successFeedback: '满分破局！由此算出无场区往返时间 $\\frac{\\sqrt{3}m}{qB}$ 再叠加磁场时间即可得周期 $T$。',
        diagnostics: {
          missed_condition: '回头读题干：“粒子能回到 $O$ 点，并在纸面内做周期性运动”，这就是补齐未知宽度 $l$ 的方程来源。',
          wrong_model: '不是单程位移为零，而是左场出射、右穿无场、右场弦长、左穿无场、左场回 $O$ 五段竖直位移之和为零。',
          tool_conversion_stuck: '向上位移为两段 $\\frac{\\sqrt{3}}{2}R$，向下位移为右场弦长 $x = \\frac{\\sqrt{3}}{2}R$ 加上两段 $l\\tan 30^\\circ = \\frac{l}{\\sqrt{3}}$。',
          calculation_slip: '解 $\\frac{\\sqrt{3}}{2}R - \\frac{2l}{\\sqrt{3}} = 0$，两边同乘 $\\sqrt{3}$ 得 $\\frac{3}{2}R = 2l$。',
        },
      },
    ],
    closingSummary: [
      '带电粒子磁场边界题，第一步先用 $R$ 重写已知长度，隐藏的特殊角（$30^\\circ/45^\\circ/60^\\circ$）立刻现形。',
      '题干没给无磁场区宽度却强调“回到 $O$ 点做周期性运动”，必须设宽度 $l$ 用竖直位移闭环方程 $\\Delta y = 0$ 反解。',
      '算周期只需分别叠加两段磁场圆弧时间（圆心角占比 × 对应周期）与两段无场区匀速直线时间。',
    ],
    variantQuestion: '若把右侧磁场方向反向（大小仍为 $2B$），第一、二次经过 $PQ$ 的距离 $x$ 和右侧磁场运动时间 $t_2$ 分别怎么变？',
  },
}
