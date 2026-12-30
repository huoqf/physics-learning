import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_18: GaokaoProblem = {
  id: 'prob-2026-shandong-18',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 18,
  totalScore: 16,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '速度选择器与三区拼接磁场的双粒子同向周期追及相遇',
  topic: 'magnetism-fields',
  topicLabel: '磁场与粒子运动',
  knowledgeIds: ['electricity-3-4', 'electricity-3-3', 'electricity-3-3-geom'],
  masterModelId: 'model-combined-fields',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P16–P20',
  diagramId: 'prob-2026-shandong-18',
  stem:
    '在 $xOy$ 坐标系中，第二象限有一粒子发生器，其右侧放置速度选择器，速度选择器中电场强度大小为 $E$，方向沿 $y$ 轴负方向，匀强磁场方向垂直 $xOy$ 面向里；$y = -x$（$x \\le 0$）与 $y$ 轴正半轴所围区域Ⅰ（包含边界）中充满垂直 $xOy$ 面向外的匀强磁场；$x$ 轴下方为区域Ⅱ、第一象限为区域Ⅲ，两区域均充满方向垂直 $xOy$ 面向里的匀强磁场，磁感应强度大小分别为 $5B$ 和 $12B$。粒子发生器可发出质量不同、带电荷量均为 $+q$ 的粒子，其中质量为 $m$ 的粒子 $a$ 经速度选择器后以速率 $v$ 从点 $(-h, h)$ 沿 $x$ 轴正方向进入区域Ⅰ，一段时间后恰好从原点 $O$ 沿 $y$ 轴负方向进入区域Ⅱ。不计粒子重力及粒子间相互作用。\n' +
    '（1）求速度选择器中磁感应强度大小 $B_0$ 和区域Ⅰ中磁感应强度大小 $B_1$；\n' +
    '（2）求粒子 $a$ 从 $O$ 点运动到 $P$ 点 $\\left(\\frac{19mv}{30qB},\\, 0\\right)$ 的时间 $t$；\n' +
    '（3）当粒子 $a$ 从点 $\\left(\\frac{2mv}{5qB},\\, 0\\right)$ 离开区域Ⅱ进入区域Ⅲ时，带电荷量为 $+q$ 的粒子 $b$ 恰好从 $O$ 点以速率 $v$ 沿 $y$ 轴负方向进入区域Ⅱ，若粒子 $a$、$b$ 在 $x$ 轴相遇且相遇时速度都沿 $y$ 轴正方向，求粒子 $b$ 的质量 $M$ 及第一次相遇时的 $x$ 轴坐标 $x_1$。',
  officialAnswer:
    '（1）$B_0 = \\frac{E}{v}$，$B_1 = \\frac{mv}{qh}$；\n' +
    '（2）$\\frac{29\\pi m}{60qB}$；\n' +
    '（3）$M = \\frac{17}{10}m$，$x_1 = \\frac{34mv}{15qB}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P16–P20）+ 公开原卷交叉核对 + 独立周期通项与丢番图整数方程验算确认。',
  targetAnimation: {
    animId: 'anim-combined-fields',
    presetParams: {
      mode: 0,
      electricE: 300,
      magneticB1: 0.2,
      magneticB2: 1.5,
      vParticle: 1500,
      showAngles: 0,
    },
    presetDescription: '载入复合场与组合场仿真，观察速度选择器与匀强磁场偏转的衔接规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '速度选择器与四分之一圆偏转',
          textbookModule: '选择性必修二 · 复合场组合场模型',
          coreIdea: '速度选择器平衡条件 $qE = qvB_0 \\implies B_0 = \\frac{E}{v}$；区域Ⅰ内从 $(-h, h)$ 沿 $+x$ 进、沿 $-y$ 从 $(0, 0)$ 出，圆心在 $(-h, 0)$，半径 $R_1 = h$。',
          knowledgeId: 'electricity-3-4',
          animId: 'anim-combined-fields',
          animParams: {
            mode: 0,
            electricE: 300,
            magneticB1: 0.2,
            magneticB2: 1.5,
            vParticle: 1500,
            showAngles: 0,
          },
          animLabel: '打开复合场组合场动画',
        },
        {
          name: '双反向半径周期性进动',
          textbookModule: '选择性必修二 · 带电粒子在磁场中的运动',
          coreIdea: '在Ⅱ区（$5B$）向右半圆前进 $2r_2$，在Ⅲ区（$12B$）向左半圆退回 $2r_3$，每完成一个完整周期净右移 $\\Delta x = 2(r_2 - r_3) = \\frac{7mv}{30qB}$，耗时 $\\Delta t = \\frac{17\\pi m}{60qB}$。',
          knowledgeId: 'electricity-3-3',
        },
        {
          name: '双粒子整数相遇方程',
          textbookModule: '选择性必修二 · 磁场圆周几何模型',
          coreIdea: '同向（$+y$）穿过 $x$ 轴时同时满足位置相等与绝对时刻相等，消去质量 $M$ 得到整数方程 $10n - 17k = 5$。',
          knowledgeId: 'electricity-3-3-geom',
        },
      ],
      stitchingPoints: [
        '两粒子电荷量 $q$ 与速率 $v$ 均相同（因都经过同一速度选择器），所有半径与时间均严格正比于各自质量 $m$ 与 $M$，因此位置与时刻两个方程一除就能直接消掉 $M$！',
      ],
      disguises: [
        '区域Ⅱ磁场 $5B$ 和区域Ⅲ磁场 $12B$ 看起来数字奇怪，但通分到 $60$ 后恰有 $\\frac{1}{5} + \\frac{1}{12} = \\frac{17}{60}$ 和 $\\frac{1}{5} - \\frac{1}{12} = \\frac{7}{60}$，整数系数极其干净！',
      ],
    },
    conditionTable: [
      {
        signal: '粒子 $a$ 从 $(-h, h)$ 沿 $+x$ 进，从 $(0, 0)$ 沿 $-y$ 出',
        triggeredModel: '四分之一圆半径 $R_1 = h$',
        hiddenTrap: '把圆心误画在原点导致半径算成 $\\sqrt{2}h$',
        firstAction: '由 $qvB_1 = m\\frac{v^2}{h}$ 得 $B_1 = \\frac{mv}{qh}$',
      },
      {
        signal: '从 $O$ 到 $P\\left(\\frac{19mv}{30qB}, 0\\right)$',
        triggeredModel: 'Ⅱ区前进 $\\frac{12}{30}$、Ⅲ区后退 $\\frac{5}{30}$、Ⅱ区再前进 $\\frac{12}{30}$',
        hiddenTrap: '忽略粒子进入Ⅲ区后会向左回退一段',
        firstAction: '核对 $\\frac{12 - 5 + 12}{30} = \\frac{19}{30}$，共两段Ⅱ区半圆 + 一段Ⅲ区半圆',
      },
      {
        signal: '粒子 $b$ 在 $a$ 首次离开Ⅱ区时出发，相遇时速度均沿 $+y$',
        triggeredModel: '通项 $x_{a,n}=x_{b,k}$ 且 $t_{a,n}=T_{b,k}$',
        hiddenTrap: '忘记给 $b$ 的绝对时刻加上出发延迟 $t_{a,1} = \\frac{12\\pi m}{60qB}$',
        firstAction: '列 $(7n+5)m = (7k+5)M$ 与 $(17n-17)m = (17k-5)M$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：速度选择器与区域Ⅰ偏转',
        scorePoint: '4 分',
        derivation:
          '在速度选择器中粒子做匀速直线运动，电场力与洛伦兹力平衡：\n' +
          '$$qE = qvB_0 \\implies B_0 = \\frac{E}{v}$$\n' +
          '粒子 $a$ 从 $(-h, h)$ 沿 $+x$ 方向进入区域Ⅰ，从 $O(0, 0)$ 沿 $-y$ 方向离开，速度偏转 $90^\\circ$，圆心位于 $(-h, 0)$，轨迹半径 $R_1 = h$。由洛伦兹力提供向心力：\n' +
          '$$qvB_1 = m\\frac{v^2}{R_1} \\implies B_1 = \\frac{mv}{qh}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问：三段半圆往返抵达 P 点',
        scorePoint: '4 分',
        derivation:
          '在区域Ⅱ（$5B$）与区域Ⅲ（$12B$）中，粒子 $a$ 的轨迹半径与半周期分别为：\n' +
          '$$r_2 = \\frac{mv}{5qB},\\quad \\tau_2 = \\frac{\\pi m}{5qB} = \\frac{12\\pi m}{60qB}$$\n' +
          '$$r_3 = \\frac{mv}{12qB},\\quad \\tau_3 = \\frac{\\pi m}{12qB} = \\frac{5\\pi m}{60qB}$$\n' +
          '从 $O$ 点进入Ⅱ区沿 $+x$ 前进半圆至 $A\\left(\\frac{12mv}{30qB}, 0\\right)$；再入Ⅲ区沿 $-x$ 退回半圆至 $B\\left(\\frac{7mv}{30qB}, 0\\right)$；再次入Ⅱ区沿 $+x$ 前进半圆到达：\n' +
          '$$x_P = \\frac{7mv}{30qB} + \\frac{12mv}{30qB} = \\frac{19mv}{30qB}$$\n' +
          '故总时间为：\n' +
          '$$t = 2\\tau_2 + \\tau_3 = \\frac{24 + 5}{60}\\cdot\\frac{\\pi m}{qB} = \\frac{29\\pi m}{60qB}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：写齐第 n / k 次向上穿轴通项并消去 M',
        scorePoint: '8 分',
        isDecisiveMove: true,
        motivation:
          '只要抓住两个粒子在每次完成“Ⅱ区下半圆 + Ⅲ区上半圆”后位置和时间的等差通项，把“同时、同地、速度均沿 $+y$”写成两个整洁方程一除，质量 $M$ 瞬间消失，只剩一个小学就能试出来的整数方程 $10n - 17k = 5$！',
        derivation:
          '以粒子 $a$ 从 $O$ 点进入区域Ⅱ的时刻为 $t = 0$。每完成一次“Ⅲ区上半圆 + Ⅱ区下半圆”循环，粒子 $x$ 坐标净增 $\\Delta x = 2(r_2 - r_3)$，耗时 $\\Delta t = \\tau_2 + \\tau_3$。\n' +
          '粒子 $a$ 第 $n$ 次（$n = 1, 2, 3, \\dots$）沿 $+y$ 方向穿过 $x$ 轴时的位置与时刻为：\n' +
          '$$x_{a,n} = \\frac{12 + 7(n - 1)}{30}\\cdot\\frac{mv}{qB} = \\frac{7n + 5}{30}\\cdot\\frac{mv}{qB}$$\n' +
          '$$t_{a,n} = \\frac{12 + 17(n - 1)}{60}\\cdot\\frac{\\pi m}{qB} = \\frac{17n - 5}{60}\\cdot\\frac{\\pi m}{qB}$$\n' +
          '粒子 $b$ 在 $t_{a,1} = \\frac{12\\pi m}{60qB}$ 时从 $O$ 点出发，故第 $k$ 次（$k = 1, 2, 3, \\dots$）沿 $+y$ 方向穿过 $x$ 轴时的位置与绝对时刻为：\n' +
          '$$x_{b,k} = \\frac{7k + 5}{30}\\cdot\\frac{Mv}{qB}, \\quad T_{b,k} = \\frac{12m + (17k - 5)M}{60qB}\\pi$$\n' +
          '相遇条件 $x_{a,n} = x_{b,k}$、$t_{a,n} = T_{b,k}$ 化简为：\n' +
          '$$(7n + 5)m = (7k + 5)M, \\quad (17n - 17)m = (17k - 5)M$$\n' +
          '两式相除消去 $M/m$：\n' +
          '$$\\frac{17n - 17}{7n + 5} = \\frac{17k - 5}{7k + 5}$$\n' +
          '利用合分比（交叉相乘化简）得：\n' +
          '$$10n - 17k = 5$$\n' +
          '求最小正整数解：依次试 $k = 1,2,3,4,5$，当 $k = 5$ 时 $17k + 5 = 90$，得 $n = 9$！\n' +
          '代入得粒子 $b$ 的质量：\n' +
          '$$M = \\frac{7\\times 9 + 5}{7\\times 5 + 5}m = \\frac{68}{40}m = \\frac{17}{10}m$$\n' +
          '首次相遇时的 $x$ 轴坐标为：\n' +
          '$$x_1 = x_{a,9} = \\frac{7\\times 9 + 5}{30}\\cdot\\frac{mv}{qB} = \\frac{68mv}{30qB} = \\frac{34mv}{15qB}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '基石参数',
        prompt: '先算出粒子 $a$ 在 $5B$ 和 $12B$ 两个磁场的半径 $r_2, r_3$ 与半周期 $\\tau_2, \\tau_3$，全部通分到 $30$ 和 $60$！',
      },
      {
        level: 2,
        stage: '第(2)问路径',
        prompt: '向右走 $2r_2 = \\frac{12}{30}$、向左退 $2r_3 = \\frac{5}{30}$、再向右走 $\\frac{12}{30}$，刚好等于 $\\frac{19}{30}$ 吗？',
      },
      {
        level: 3,
        stage: '等差通项',
        prompt: '每多一次循环，位置多 $\\frac{7}{30}$、时间多 $\\frac{17}{60}$。写齐 $a$ 的第 $n$ 次和 $b$ 的第 $k$ 次（别忘加上 $b$ 的出发延迟 $\\frac{12}{60}$）。',
      },
      {
        level: 4,
        stage: '整数方程求解',
        prompt: '两式相除消去 $M/m$ 后整理得 $10n - 17k = 5$。逐个试 $k = 1..5$ 找出最小正整数解！',
      },
    ],
    microVariant: {
      title: '微变式：求满足条件的下一个（更大）n 与 k 解',
      statement: '在方程 $10n - 17k = 5$ 中，除最小正整数解 $(k=5, n=9)$ 外，下一组正整数解 $(k, n)$ 是多少？此时对应的质量 $M$ 仍等于 $\\frac{17}{10}m$ 吗？',
      oralRequirement: '口述整数通解步长与 $M/m$ 的变化。',
      referenceApproach:
        '下一组解为 $k = 5 + 10 = 15$，$n = 9 + 17 = 26$；代入得 $M = \\frac{7\\times 26 + 5}{7\\times 15 + 5}m = \\frac{187}{110}m = \\frac{17}{10}m$（实际上本题只要求首次相遇，对应最小解）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2026 山东压轴大题非常经典！分母通分到 $30$ 和 $60$ 后，整道题的代数之美会直接炸开。先拿前两问！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '完成 (1)(2) 问',
        prompt: '先写出 $B_0$ 与 $B_1$，再由 $P$ 点坐标为 $O\\to A\\to B\\to P$ 算出粒子 $a$ 的总时间 $t$。',
        expectedKeywords: ['E/v', 'mv/qh', '29'],
        successFeedback: '稳！$B_0 = \\frac{E}{v}$，$B_1 = \\frac{mv}{qh}$，$t = \\frac{29\\pi m}{60qB}$。',
        diagnostics: {
          missed_condition: '区域Ⅰ中粒子偏转 $90^\\circ$，半径恰等于 $h$。',
          wrong_model: '到 $P$ 点走过了 $2$ 次Ⅱ区半圆 + $1$ 次Ⅲ区半圆。',
          tool_conversion_stuck: '通分计算 $\\frac{24 + 5}{60} = \\frac{29}{60}$。',
          calculation_slip: '时间为 $\\frac{29\\pi m}{60qB}$。',
        },
      },
      {
        id: 'cp-2',
        title: '解整数方程得 M 与 x₁',
        prompt: '两式消去 $M$ 得 $10n - 17k = 5$。最小正整数解 $(k, n)$ 是多少？代回求出 $M$ 和 $x_1$。',
        expectedKeywords: ['5', '9', '17/10', '34/15'],
        successFeedback: '满分通关！$k=5, n=9$，$M = \\frac{17}{10}m$，$x_1 = \\frac{34mv}{15qB}$！',
        diagnostics: {
          missed_condition: '注意 $b$ 的绝对时刻要加上出发延迟 $\\frac{12\\pi m}{60qB}$。',
          wrong_model: '依次试 $k=1,2,3,4,5$ 看 $17k+5$ 能否被 $10$ 整除。',
          tool_conversion_stuck: '$k=5$ 时 $17\\times 5 + 5 = 90 \\implies n = 9$。',
          calculation_slip: '$M = \\frac{68}{40}m = \\frac{17}{10}m$，$x_1 = \\frac{68mv}{30qB} = \\frac{34mv}{15qB}$。',
        },
      },
    ],
    closingSummary: [
      '第一，多区拼接磁场问题第一时间把半径和半周期通分到同一公分母（本题为 $30$ 与 $60$）。',
      '第二，同向周期相遇必列“位置通项相等 + 绝对时刻通项相等”双方程，千万别漏出发延迟。',
      '第三，两式相除消去质量比即可得到整数丢番图方程，按从小到大试 $k$ 即得首次相遇解。',
    ],
    variantQuestion:
      '如果把 $k = 5, n = 9$ 换成下一组正整数解 $k = 15, n = 26$，口述质量比 $M/m$ 会不会改变？',
  },
}
