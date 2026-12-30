import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2026_15: GaokaoProblem = {
  id: 'prob-2026-jiangsu-15',
  subject: 'physics',
  year: 2026,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 15,
  totalScore: 12,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '高压输电线巡检机器人铁芯增磁悬浮、切割电动势与反向制动功率',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-3-1', 'electricity-4-4', 'mechanics-7-2'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2026年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P9–P10',
  diagramId: 'prob-2026-jiangsu-15',
  stem:
    '巡检机器人通过电磁悬浮与驱动技术对直流高压输电线进行巡检。简化模型如图所示，机器人由相对位置固定的矩形悬浮线圈 $abcd$ 和驱动线圈 $a\'b\'c\'d\'$ 组成，两线圈与高压长直导线 $\\text{A}$ 处在同一竖直平面内，且 $ab$ 边、$d\'a\'$ 边均平行于导线 $\\text{A}$。机器人始终处在导线 $\\text{A}$ 产生的磁场区域内，该区域磁场可视为匀强磁场，磁感应强度大小为 $B_0$，方向垂直于纸面向里，$ab$ 和 $a\'b\'$ 边被铁芯包裹，在铁芯作用下，两条边所在处的磁感应强度均增大为原来的 $k$ 倍。当悬浮线圈通有电流恰好使机器人悬浮时，给驱动线圈通另一电流，机器人沿平行于导线 $\\text{A}$ 的方向以速度 $v_0$ 向右匀速运动。已知机器人质量为 $m$，$ab$ 和 $a\'b\'$ 边的长度均为 $L$，重力加速度为 $g$，机器人运动过程中所受空气阻力保持不变，忽略两线圈之间的相互作用。\n' +
    '（1）求机器人悬浮时悬浮线圈中电流 $I$ 的大小；\n' +
    '（2）若给驱动线圈断电，求机器人的速度为 $v_1$ 时，$c\'d\'$ 边产生的感应电动势大小 $E$；\n' +
    '（3）若驱动线圈中电流大小保持不变，仅改变方向，机器人移动了距离 $s$ 后停止运动，求此过程中 $a\'b\'$ 边所受安培力做功的功率 $P$。',
  officialAnswer:
    '（1）$I = \\frac{mg}{(k - 1)B_0 L}$（电流方向为逆时针）；\n' +
    '（2）$E = B_0 Lv_1$；\n' +
    '（3）$P = \\frac{kmv_0^3}{8s(k - 1)}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 江苏卷教师版 .pdf（P9–P10）+ 公开原卷交叉核对 + 独立安培力平衡与制动平均功率验算确认。',
  targetAnimation: {
    animId: 'anim-cutting-emf',
    presetParams: { mode: 0, B: 1.5, L: 1.0, v: 2.0, R: 2.0, F_ext: 2.0, m: 0.2, showForceAnalysis: 1 },
    presetDescription: '载入导体切割磁感线仿真，回顾 E = BLv 与安培力分析方法',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '双边差动安培力悬浮平衡',
          textbookModule: '选择性必修二 · 安培力',
          coreIdea: '铁芯包裹边 $ab$ 处磁场为 $kB_0$，对边 $cd$ 处磁场为 $B_0$，两者电流等大反向，合力为 $(k - 1)B_0 IL = mg$。',
          knowledgeId: 'electricity-3-1',
        },
        {
          name: '动生切割感应电动势',
          textbookModule: '选择性必修二 · 法拉第电磁感应定律',
          coreIdea: '$c\'d\'$ 边未包裹铁芯（磁感应强度为 $B_0$），长度等于 $a\'b\'$ 边即 $L$，故 $E = B_0 Lv_1$。',
          knowledgeId: 'electricity-4-4',
          animId: 'anim-cutting-emf',
          animParams: { mode: 0, B: 1.5, L: 1.0, v: 2.0, R: 2.0, F_ext: 2.0, m: 0.2, showForceAnalysis: 1 },
          animLabel: '打开切割磁感线动画',
        },
        {
          name: '反向制动匀减速与平均功率',
          textbookModule: '必修二 · 功率 / 牛顿第二定律',
          coreIdea: '匀速时净驱动力平衡阻力 $f = F - \\frac{F}{k}$；电流反向时制动力为 $f + F - \\frac{F}{k} = 2\\frac{k-1}{k}F = ma$，配合 $v_0^2 = 2as$ 与平均功率 $P = F\\frac{v_0}{2}$ 求解。',
          knowledgeId: 'mechanics-7-2',
        },
      ],
      stitchingPoints: [
        '关键结构洞察：铁芯增磁倍数 $k$ 同时造就了“悬浮净升力 $(k-1)B_0 IL$”和“水平净驱动力 $\\left(1 - \\frac{1}{k}\\right)F$”！',
      ],
      disguises: [
        '第（3）问题目只问“$a\'b\'$ 边所受安培力做功的功率 $P$”，按恒力匀减速全程平均功率 $P = F\\bar{v} = F\\frac{v_0}{2}$ 求解（并非只用净推力 $f$）。',
      ],
    },
    conditionTable: [
      {
        signal: '$ab$ 边被铁芯包裹（$kB_0$），$cd$ 边在原磁场（$B_0$）',
        triggeredModel: '上下两边安培力差值平衡重力',
        hiddenTrap: '漏减 $cd$ 边向下的安培力 $B_0 IL$',
        firstAction: '列 $kB_0 IL - B_0 IL = mg$',
      },
      {
        signal: '$c\'d\'$ 边切割磁感线，速度为 $v_1$',
        triggeredModel: '动生电动势 $E = BLv$',
        hiddenTrap: '误把 $c\'d\'$ 边也乘上铁芯系数 $k$',
        firstAction: '写 $E = B_0 Lv_1$',
      },
      {
        signal: '驱动电流大小不变仅反向，移动距离 $s$ 停止',
        triggeredModel: '匀减速求 $F$ + 平均功率 $P = F\\bar{v}$',
        hiddenTrap: '误以为刹车时只受 $F - \\frac{F}{k}$ 而漏掉空气阻力 $f$',
        firstAction: '联立 $f = F - \\frac{F}{k}$、$f + F - \\frac{F}{k} = ma$ 与 $v_0^2 = 2as$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）（2）问：差动安培力悬浮与 c′d′ 边电动势',
        scorePoint: '6 分',
        derivation:
          '（1）悬浮线圈中 $bc$ 与 $da$ 两边安培力等大反向相互抵消；$ab$ 边处磁场为 $kB_0$，$cd$ 边处磁场为 $B_0$，两者电流方向相反，竖直方向净安培力平衡重力：\n' +
          '$$kB_0 IL - B_0 IL = mg \\implies I = \\frac{mg}{(k - 1)B_0 L}$$\n' +
          '（由左手定则，要使 $ab$ 边所受安培力向上，$ab$ 边电流须向右，即悬浮线圈中电流方向为**逆时针**。）\n' +
          '（2）驱动线圈断电后，$c\'d\'$ 边未包裹铁芯，所在处磁感应强度为 $B_0$，长度为 $L$，向右以速度 $v_1$ 切割磁感线，故感应电动势大小为：\n' +
          '$$E = B_0 Lv_1$$',
      },
      {
        id: 'step-2',
        title: '第（3）问胜负手：由匀速阻力与反向匀减速联立求 F，再算平均功率',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '注意题目明确区分了“$a\'b\'$ 边所受安培力 $F$”和“空气阻力 $f$”！匀速时净推力 $\\frac{k-1}{k}F = f$，反向后空气阻力仍向左帮你刹车，合制动力直接翻倍成 $2\\frac{k-1}{k}F$，再乘平均速度 $\\frac{v_0}{2}$ 就大功告成！',
        derivation:
          '设驱动线圈通电时 $a\'b\'$ 边所受安培力大小为 $F$，因磁场倍数为 $k$，则 $c\'d\'$ 边所受安培力大小为 $\\frac{F}{k}$（方向相反）。\n' +
          '机器人以 $v_0$ 向右匀速运动时，水平方向受力平衡：\n' +
          '$$F - \\frac{F}{k} = f$$\n' +
          '驱动电流大小不变仅改变方向后，安培力合力方向改为向左，而空气阻力 $f$ 仍向左，由牛顿第二定律：\n' +
          '$$f + F - \\frac{F}{k} = ma \\implies 2\\left(1 - \\frac{1}{k}\\right)F = ma$$\n' +
          '由匀减速运动学公式 $v_0^2 = 2as$，得 $a = \\frac{v_0^2}{2s}$，代入上式解得：\n' +
          '$$F = \\frac{kmv_0^2}{4s(k - 1)}$$\n' +
          '此过程中机器人做匀减速运动至停止，平均速度 $\\bar{v} = \\frac{v_0}{2}$，故 $a\'b\'$ 边所受安培力做功的平均功率大小为：\n' +
          '$$P = F\\bar{v} = F\\cdot\\frac{v_0}{2} = \\frac{kmv_0^3}{8s(k - 1)}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '差动安培力',
        prompt: '铁芯只包裹了 $ab$ 边（磁场 $kB_0$），别忘了对边 $cd$ 也有反向安培力（磁场 $B_0$）。写出悬浮平衡方程。',
      },
      {
        level: 2,
        stage: '判断 c′d′',
        prompt: '$c\'d\'$ 边有没有被铁芯包裹？它的磁场大小是 $kB_0$ 还是 $B_0$？',
      },
      {
        level: 3,
        stage: '反向制动力',
        prompt: '设 $a\'b\'$ 边安培力为 $F$，则 $c\'d\'$ 边为 $\\frac{F}{k}$。匀速时 $F - \\frac{F}{k} = f$；反向刹车时合力变成多少？再乘平均速度 $\\frac{v_0}{2}$。',
      },
    ],
    microVariant: {
      title: '微变式：求反向制动过程的时间 t',
      statement: '在题中电流反向制动距离为 $s$ 后停止的过程中，机器人减速所用时间 $t$ 是多少？',
      oralRequirement: '口述平均速度 $\\bar{v} = \\frac{v_0}{2}$ 求时间。',
      referenceApproach:
        '匀减速至停止：$s = \\frac{v_0}{2}t \\implies t = \\frac{2s}{v_0}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道江苏巡检机器人大题非常新颖，核心机关就是“铁芯增磁让两条对边安培力差出 $(k-1)$ 倍”！先拿下前两问。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '完成 (1)(2) 问',
        prompt: '写出悬浮电流 $I$ 的大小（注意扣除 $cd$ 边安培力）以及未包铁芯的 $c\'d\'$ 边切割电动势 $E$。',
        expectedKeywords: ['k-1', 'B0Lv1'],
        successFeedback: '精准！$I = \\frac{mg}{(k - 1)B_0 L}$，$E = B_0 Lv_1$。',
        diagnostics: {
          missed_condition: '$ab$ 边磁场为 $kB_0$，$cd$ 边和 $c\'d\'$ 边磁场均为 $B_0$。',
          wrong_model: '竖直平衡为 $kB_0 IL - B_0 IL = mg$。',
          tool_conversion_stuck: '提公因数得 $(k-1)B_0 IL = mg$。',
          calculation_slip: '$I = \\frac{mg}{(k-1)B_0 L}$，$E = B_0 Lv_1$。',
        },
      },
      {
        id: 'cp-2',
        title: '求刹车时 a′b′ 边安培力功率 P',
        prompt: '匀速时 $f = F - \\frac{F}{k}$，反向刹车时合制动力为 $2\\frac{k-1}{k}F = ma$ 且 $v_0^2 = 2as$。解出 $F$ 并乘平均速度 $\\frac{v_0}{2}$ 求 $P$。',
        expectedKeywords: ['8s', 'k-1'],
        successFeedback: '满分通关！$F = \\frac{kmv_0^2}{4s(k-1)}$，$P = F\\frac{v_0}{2} = \\frac{kmv_0^3}{8s(k-1)}$！',
        diagnostics: {
          missed_condition: '刹车时空气阻力 $f$ 与安培力合力同向向左。',
          wrong_model: '匀减速平均速度 $\\bar{v} = \\frac{v_0}{2}$，平均功率 $P = F\\bar{v}$。',
          tool_conversion_stuck: '将 $a = \\frac{v_0^2}{2s}$ 代入 $2\\frac{k-1}{k}F = ma$。',
          calculation_slip: '分母系数 $4 \\times 2 = 8$，得 $\\frac{kmv_0^3}{8s(k-1)}$。',
        },
      },
    ],
    closingSummary: [
      '第一，铁芯包裹某一条边时，矩形线框之所以能产生净安培力，是因为对边磁场大小不等（$kB_0$ 与 $B_0$）。',
      '第二，匀速时净驱动力等于阻力，反向后净驱动力与阻力叠加成 $2f$。',
      '第三，求恒力匀减速全程平均功率直接用 $P = F\\frac{v_0}{2}$，分清题目问的是单边安培力 $F$ 还是合力。',
    ],
    variantQuestion:
      '口述机器人在刹车距离为 $s$ 的匀减速过程中，一共用了多长时间停止？',
  },
}
