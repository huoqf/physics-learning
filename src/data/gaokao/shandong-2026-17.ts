import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_17: GaokaoProblem = {
  id: 'prob-2026-shandong-17',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 17,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '竖直圆筒三叶片旋转门与顶面圆轨反冲平抛的相位同步多解',
  topic: 'energy-momentum',
  topicLabel: '动量与能量',
  knowledgeIds: ['mechanics-8-4', 'mechanics-5-2', 'mechanics-5-4'],
  masterModelId: 'model-projectile-motion',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P15–P16',
  diagramId: 'prob-2026-shandong-17',
  stem:
    '如图甲所示，半径 $r = 1\\text{ m}$ 的圆筒竖直放置，上下底面圆心分别为 $O$ 和 $O\'$，筒内有三个互成 $120^\\circ$ 角且可以绕 $OO\'$ 转动的竖直矩形叶片 $\\text{S}_1$、$\\text{S}_2$ 和 $\\text{S}_3$，叶片与圆筒上下齐平，宽度等于圆筒半径，$N$ 为圆筒上底边沿一点。圆筒上底面固定一半径 $R = \\frac{3}{\\pi}\\text{ m}$ 的水平圆形轨道，轨道上有一长度可忽略的缺口位于 $O$ 点，$OM$ 为轨道直径且 $OM \\perp ON$；在轨道的 $M$ 点放置一小物体，某时刻该物体在内力作用下突然分成 $\\text{A}$、$\\text{B}$ 两部分并弹开，其质量分别为 $m_A$、$m_B$。$\\text{A}$ 以 $v_A = 1\\text{ m/s}$ 的速率沿轨道运动至缺口进入圆筒，在筒内做平抛运动后恰好紧贴圆筒下底面沿边穿出。已知 $g = 10\\text{ m/s}^2$。忽略空气阻力及一切摩擦，轨道、圆筒和叶片的厚度均忽略不计。\n' +
    '（1）求 $\\text{A}$ 在轨道内运动的时间及圆筒高度；\n' +
    '（2）若叶片以恒定角速度 $\\omega$ 顺时针转动，且 $\\text{A}$ 运动至缺口时，$\\text{S}_1$ 恰好转过 $ON$ 位置，如图乙所示，随后 $\\text{A}$ 未与叶片碰撞，从圆筒下底面沿边穿出时，$\\text{S}_2$ 恰好转至 $ON$ 位置。\n' +
    'i. 求角速度的大小 $\\omega$；\n' +
    'ii. 若 $\\text{B}$ 运动至缺口后能从任意两个叶片间的区域穿过圆筒，且未与叶片及筒壁碰撞，求 $\\frac{m_A}{m_B}$。',
  officialAnswer:
    '（1）$t_0 = 3\\text{ s}$，$h = 5\\text{ m}$；\n' +
    '（2）i. $\\omega = \\frac{2\\pi}{3}\\text{ rad/s}$，ii. $\\frac{m_A}{m_B} = \\frac{6}{7 + 2k}$（$k = 0, 1, 2, 3, \\dots$）。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P15–P16）+ 公开原卷交叉核对 + 独立动量守恒、平抛与三叶片周期相位多解验算确认。',
  targetAnimation: {
    animId: 'anim-projectile',
    presetParams: { v0x: 10, g: 10, t: 0, modelMode: 0, airResistance: 0, showProjections: 1 },
    presetDescription: '载入平抛运动仿真（g=10 m/s²），直观理解竖直下落高度与水平射程的独立分解',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '水平圆轨道匀速运动与平抛分解',
          textbookModule: '必修二 · 圆周运动 / 抛体运动',
          coreIdea: 'A 从 $M$ 到缺口 $O$ 走半圆弧 $s = \\pi R = 3\\text{ m}$，用时 $t_0 = 3\\text{ s}$；进入筒内后沿 $ON$ 平抛，水平 $r = v_A t \\implies t = 1\\text{ s}$，竖直 $h = \\frac{1}{2}gt^2 = 5\\text{ m}$。',
          knowledgeId: 'mechanics-5-2',
          animId: 'anim-projectile',
          animParams: { v0x: 10, g: 10, t: 0, modelMode: 0, airResistance: 0, showProjections: 1 },
          animLabel: '打开平抛运动动画',
        },
        {
          name: '内力弹开动量守恒',
          textbookModule: '选择性必修一 · 动量守恒定律',
          coreIdea: '在 $M$ 点沿切线反向弹开，满足 $m_A v_A = m_B v_B$，故 $\\frac{m_A}{m_B} = v_B$（数值上等于 $v_B$，单位 $\\text{m/s}$）。',
          knowledgeId: 'mechanics-8-4',
        },
        {
          name: '三叶片旋转门周期相位同步',
          textbookModule: '必修二 · 匀速圆周运动多解性',
          coreIdea: 'A 未碰叶片且出筒时 $S_2$ 转至 $ON$，说明 $1\\text{ s}$ 内转过 $120^\\circ$（$\\omega = \\frac{2\\pi}{3}\\text{ rad/s}$）；B 从相反方向（$-ON$）进入，**只要在进入缺口后 $1\\text{ s}$ 下落期间不与转动的叶片相遇即可**。',
          knowledgeId: 'mechanics-5-4',
        },
      ],
      stitchingPoints: [
        '关键几何洞察：$A$ 从 $O$ 点沿 $+ON$ 平抛，$B$ 从 $O$ 点沿 $-ON$ 平抛，两者方向相差 $180^\\circ$（$\\pi$）！并且任意物体从 $O$ 点下落到筒底的时间恒为 $t = 1\\text{ s}$！',
      ],
      disguises: [
        '题目把圆轨半周长设计成 $\\pi R = 3\\text{ m}$，正好消掉 $\\pi$；把叶片做成 3 片互成 $120^\\circ$，且给出“恰好沿边穿出”的极限同步条件。',
      ],
    },
    conditionTable: [
      {
        signal: '$OM$ 为直径，$R = \\frac{3}{\\pi}\\text{ m}$，$v_A = 1\\text{ m/s}$，$r = 1\\text{ m}$',
        triggeredModel: '半圆弧长 $\\pi R$ + 平抛分解',
        hiddenTrap: '把半圆轨道长度误算成 $2\\pi R$',
        firstAction: '算 $t_0 = \\frac{\\pi R}{v_A} = 3\\text{ s}$，$t = \\frac{r}{v_A} = 1\\text{ s}$，$h = 5\\text{ m}$',
      },
      {
        signal: '$A$ 进缺口时 $S_1$ 过 $ON$，出筒时 $S_2$ 恰至 $ON$',
        triggeredModel: '唯一角速度 $\\omega = \\frac{2\\pi/3}{1}$',
        hiddenTrap: '未注意 $A$ 必须“未与叶片碰撞”排除了多转整圈的解',
        firstAction: '确定 $\\omega = \\frac{2\\pi}{3}\\text{ rad/s}$',
      },
      {
        signal: '$B$ 未与叶片及筒壁碰撞，从任意两叶片间穿过',
        triggeredModel: '筒壁约束 $v_B \\le 1\\text{ m/s}$ + 相位同步多解',
        hiddenTrap: '漏写不碰筒壁条件（排除 $k$ 为负值），或漏算 $B$ 反向进入的 $\\pi$ 相位差',
        firstAction: '列 $\\Delta t = 3(\\frac{1}{v_B} - 1) = \\frac{\\pi/3 + 2k\\pi/3}{\\omega}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：轨道运动时间与圆筒高度',
        scorePoint: '4 分',
        derivation:
          '$\\text{A}$ 沿半圆轨道从 $M$ 运动到缺口 $O$，弧长 $s = \\pi R = \\pi \\cdot \\frac{3}{\\pi}\\,\\text{m} = 3\\,\\text{m}$，故运动时间：\n' +
          '$$t_0 = \\frac{s}{v_A} = \\frac{3}{1}\\,\\text{s} = 3\\,\\text{s}$$\n' +
          '$\\text{A}$ 从 $O$ 点进入圆筒后做平抛运动，水平射程恰好等于圆筒半径 $r = 1\\text{ m}$，故平抛时间：\n' +
          '$$t = \\frac{r}{v_A} = 1\\,\\text{s}$$\n' +
          '圆筒高度为：\n' +
          '$$h = \\frac{1}{2}gt^2 = \\frac{1}{2} \\times 10 \\times 1^2\\,\\text{m} = 5\\,\\text{m}$$',
      },
      {
        id: 'step-2',
        title: '第（2）i 问：由 A 零碰撞同步条件求唯一角速度 ω',
        scorePoint: '4 分',
        derivation:
          '$\\text{A}$ 沿 $ON$ 方向平抛，下落时间为 $t = 1\\text{ s}$。若在 $1\\text{ s}$ 内叶片转过角大于 $\\frac{2\\pi}{3}$ 则后续叶片会撞上 $\\text{A}$。\n' +
          '已知 $\\text{A}$ 进入时 $\\text{S}_1$ 恰好转过 $ON$，穿出时 $\\text{S}_2$ 恰好转至 $ON$，说明 $1\\text{ s}$ 内叶片顺时针转过角度 $\\theta = \\frac{2\\pi}{3}$，故：\n' +
          '$$\\omega = \\frac{\\theta}{t} = \\frac{2\\pi}{3}\\,\\text{rad/s}$$',
      },
      {
        id: 'step-3',
        title: '第（2）ii 问胜负手：动量守恒 + B 沿 -ON 进入的相位多解',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '因为三个叶片在 $1\\text{ s}$ 内刚好转过 $120^\\circ$（一个扇区角度），所以 $\\text{B}$ 要在 $1\\text{ s}$ 下落全程都不被任何叶片扫到，它到达缺口 $O$ 的那一刻必须恰好紧贴某一片叶片“前脚刚过 $-ON$”切入扇区！',
        derivation:
          '在 $M$ 点弹开瞬间，由动量守恒定律得：\n' +
          '$$m_A v_A = m_B v_B \\implies \\frac{m_A}{m_B} = \\frac{v_B}{v_A}$$\n' +
          '因 $v_A = 1\\text{ m/s}$，数值上 $\\frac{m_A}{m_B} = v_B$。$\\text{B}$ 未与筒壁碰撞，下落时间仍为 $t = 1\\text{ s}$，故须满足 $v_B t \\le r \\implies v_B \\le 1\\text{ m/s}$。\n' +
          '$\\text{B}$ 沿半圆轨道从另一侧到达 $O$ 点的时间比 $\\text{A}$ 晚了：\n' +
          '$$\\Delta t = \\frac{\\pi R}{v_B} - \\frac{\\pi R}{v_A} = 3\\left(\\frac{1}{v_B} - 1\\right)$$\n' +
          '以 $\\text{A}$ 到达缺口 $O$ 的时刻为计时起点，此时 $\\text{S}_1$ 在 $ON$ 位置，$\\text{S}_3$ 在 $ON$ 顺时针前方 $\\frac{2\\pi}{3}$ 处；而 $\\text{B}$ 沿着 $ON$ 反向（即顺时针转角 $\\pi$ 处）进入圆筒。\n' +
          '为使 $\\text{B}$ 下落全程 $1\\text{ s}$ 内不与叶片碰撞，某叶片在 $\\text{B}$ 进入缺口时恰好转过 $-ON$ 位置，因此叶片从 $t=0$ 到 $\\text{B}$ 到达 $O$ 所转过的角度必满足：\n' +
          '$$\\theta\' = \\frac{\\pi}{3} + \\frac{2\\pi}{3}k \\quad (k = 0, 1, 2, 3, \\dots)$$\n' +
          '由相位同步条件 $\\Delta t = \\frac{\\theta\'}{\\omega}$：\n' +
          '$$3\\left(\\frac{1}{v_B} - 1\\right) = \\frac{\\frac{\\pi}{3} + \\frac{2\\pi}{3}k}{\\frac{2\\pi}{3}} = \\frac{1}{2} + k \\implies \\frac{1}{v_B} = \\frac{7 + 2k}{6}$$\n' +
          '故 $v_B = \\frac{6}{7 + 2k}\\,\\text{m/s}$，检验 $k \\ge 0$ 时均满足 $v_B < 1\\text{ m/s}$。因此：\n' +
          '$$\\frac{m_A}{m_B} = \\frac{6}{7 + 2k} \\quad (k = 0, 1, 2, 3, \\dots)$$',
        extensionNote:
          '本题参考山东教师版解析给出的离散临界同步解。注意在实际连续模型中，叶片宽度为 $r$ 而 $v_B < 1\\text{ m/s}$，$\\text{B}$ 落出前并非必须卡到扇区边缘（严格存在容许区间），答卷应按参考口径书写同步临界条件对应的离散通解。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '轨道与平抛',
        prompt: '圆轨半周长 $\\pi R$ 是多少米？$A$ 进筒后水平速度 $1\\text{ m/s}$ 恰好飞过半径 $1\\text{ m}$，下落时间和筒高各是多少？',
      },
      {
        level: 2,
        stage: '叶片角速度',
        prompt: '$1\\text{ s}$ 内 $S_2$ 转到 $S_1$ 原来的位置 $ON$，转动了多少弧度？求出 $\\omega$。',
      },
      {
        level: 3,
        stage: 'B 的反向相位',
        prompt: '$B$ 从 $M$ 沿另一侧到 $O$ 后是沿 $ON$ 反向飞入筒内的！写 $\\Delta t = 3(\\frac{1}{v_B} - 1)$ 并对接叶片转角 $\\theta\' = \\frac{\\pi}{3} + \\frac{2\\pi}{3}k$。',
      },
    ],
    microVariant: {
      title: '微变式：k = 0 时 B 落到圆筒底面距圆心 O′ 多远',
      statement: '当 $k = 0$ 时，求 $\\text{B}$ 从圆筒下底面穿出时距离底面圆心 $O\'$ 的水平距离。',
      oralRequirement: '口述水平位移 $x_B = v_B t$ 的数值。',
      referenceApproach:
        '$k = 0$ 时 $v_B = \\frac{6}{7}\\text{ m/s}$，下落时间仍为 $1\\text{ s}$，故距 $O\'$ 为 $\\frac{6}{7}\\text{ m} < 1\\text{ m}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道山东力学压轴题把圆轨反冲、平抛和旋转叶片周期同步揉在了一起。先轻松拿下第（1）问！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求时间 t₀、圆筒高度 h 和 ω',
        prompt: '$R = \\frac{3}{\\pi}\\text{ m}$，$v_A = 1\\text{ m/s}$，$r = 1\\text{ m}$。求 $t_0$、$h$ 以及 $1\\text{ s}$ 转过 $\\frac{2\\pi}{3}$ 的角速度 $\\omega$。',
        expectedKeywords: ['3', '5', '2π/3'],
        successFeedback: '太稳了！$t_0 = 3\\text{ s}$，$h = 5\\text{ m}$，$\\omega = \\frac{2\\pi}{3}\\text{ rad/s}$。',
        diagnostics: {
          missed_condition: '$OM$ 是直径，半圆弧长 $\\pi R = 3\\text{ m}$。',
          wrong_model: '平抛水平 $r = v_A t$ 得 $t = 1\\text{ s}$，竖直 $h = \\frac{1}{2}gt^2$。',
          tool_conversion_stuck: '$\\omega = \\frac{2\\pi/3}{1} = \\frac{2\\pi}{3}\\text{ rad/s}$。',
          calculation_slip: '$t_0 = 3\\text{ s}$，$h = 5\\text{ m}$，$\\omega = \\frac{2\\pi}{3}\\text{ rad/s}$。',
        },
      },
      {
        id: 'cp-2',
        title: '求质量比多解通式',
        prompt: '由 $\\Delta t = 3(\\frac{1}{v_B} - 1) = \\frac{\\pi/3 + 2k\\pi/3}{2\\pi/3}$ 解出 $v_B$，即得 $\\frac{m_A}{m_B}$ 的通式。',
        expectedKeywords: ['6', '7+2k'],
        successFeedback: '满分通关！$\\frac{m_A}{m_B} = \\frac{6}{7 + 2k}$（$k = 0, 1, 2, 3, \\dots$）！',
        diagnostics: {
          missed_condition: '$B$ 与 $A$ 速度反向，故进入方向为 $ON$ 反向，相差 $\\pi$。',
          wrong_model: '动量守恒 $m_A v_A = m_B v_B$，因 $v_A=1$ 故数值上 $\\frac{m_A}{m_B} = v_B$。',
          tool_conversion_stuck: '右边化简为 $\\frac{1}{2} + k$，故 $\\frac{1}{v_B} = 1 + \\frac{1}{3}(\\frac{1}{2}+k) = \\frac{7+2k}{6}$。',
          calculation_slip: '倒数得 $\\frac{6}{7 + 2k}$（$k = 0, 1, 2, \\dots$）。',
        },
      },
    ],
    closingSummary: [
      '第一，圆轨反冲问题先分别算清两球到缺口的时间差 $\\Delta t$，再结合筒壁约束 $v_B t \\le r$。',
      '第二，叶片周期同步问题务必统一计时起点和方向基准（本题 $A$ 沿 $+ON$、$B$ 沿 $-ON$ 相差 $\\pi$）。',
      '第三，三个互成 $120^\\circ$ 的叶片具有周期性 $\\frac{2\\pi}{3}k$，写出 $k = 0, 1, 2, \\dots$ 才能拿满多解分。',
    ],
    variantQuestion:
      '当 $k = 0$ 时，口述 $B$ 穿出圆筒下底面时到圆心 $O\'$ 的距离是多少米？',
  },
}
