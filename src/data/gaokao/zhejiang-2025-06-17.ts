import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_17: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-17',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 17,
  totalScore: 12,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '两级水平电磁弹射：阻尼终速、总电能与超导线圈二次加速',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-5', 'electricity-4-2', 'mechanics-8-3', 'mechanics-8-4'],
  masterModelId: 'model-induction-single-rod',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P14–P15',
  diagramId: 'prob-2025-zhejiang-06-17',
  stem:
    '如图所示，某兴趣小组设计了一新型两级水平电磁弹射系统。第一级由间距为 $l$ 的水平金属导轨、可在导轨上滑行的导电动子、输出电压恒为 $U$ 的电源和开关 $S$ 组成，由此构成的回路总电阻为 $R_1$；第二级由固定在动子上间距也为 $l$ 的导电“$\\subset$”形滑杆、锁定在滑杆上可导电的模型飞机组成，由此构成的回路总电阻为 $R_2$。另外在第二级回路内固定一超导线圈，它与第一、第二两级回路三者彼此绝缘。导轨间存在方向竖直向下、磁感应强度大小为 $B$ 的匀强磁场。接通开关 $S$，动子从静止开始运动，所受阻力与其速度成正比，比例系数为 $k$。当动子运动距离为 $x_m$ 时（可视为已匀速），立即断开 $S$，在极短时间内实现下列操作：首先让超导线圈通上大电流，产生竖直方向的强磁场，在第二级回路中产生磁通量 $\\Phi$；再让超导线圈断开，磁场快速消失，同时解锁飞机，对飞机实施第二次加速，飞机起飞。已知动子及安装其上所有装备的总质量为 $M$，其中飞机质量为 $m$，在运动过程中，动子始终与导轨保持良好接触，忽略导轨电阻。\n' +
    '（1）求动子在接通 $S$ 瞬间受力的大小；\n' +
    '（2）求第一级弹射过程中动子能达到的最大速度 $v_m$；\n' +
    '（3）求第一级弹射过程中电源输出的总能量 $W$；\n' +
    '（4）判断超导线圈中电流方向（俯视），并求飞机起飞时的速度大小。',
  officialAnswer:
    '（1）$F = \\frac{BUl}{R_1}$；（2）$v_m = \\frac{BUl}{B^2 l^2 + kR_1}$；（3）$W = \\frac{Ukx_m}{Bl} + \\frac{MU^2}{B^2 l^2 + kR_1}$；（4）电流方向（俯视）为顺时针，$v = \\frac{BUl}{B^2 l^2 + kR_1} + \\frac{B\\Phi l}{mR_2}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P14–P15）+ 原扫描参考答案交叉核对确认；注：教师版 P15 第（4）问方向表述有笔误（把断电磁通量减小误写为增加），本拆解按严格因果链（解锁需飞机受向右安培力→感应电流俯视顺时针→产生向下感场阻碍磁通量减小→原超导电流俯视顺时针）纠正。',
  targetAnimation: {
    animId: 'anim-induction-single-rod',
    presetParams: { startMechanism: 0, driveForce: 1.5, magneticB: 1, resistance: 1, rodMass: 0.5, railSpacing: 1 },
    presetDescription: '载入电磁感应单杆动画，理解电动势电源启动 → 反电动势增大 → 收尾匀速的动力学过程',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '电动势单杆启动与微元动量定理求电量', textbookModule: '选择性必修二 · 电磁感应单杆模型', coreIdea: '第一级动子从静止受安培力启动，匀速时 $B\\frac{U - Blv_m}{R_1}l = kv_m$；全程微元动量定理 $Blq - kx_m = Mv_m$ 解出电量 $q$，电源总输出能量 $W = qU$！', knowledgeId: 'electricity-4-5', animId: 'anim-induction-single-rod', animParams: { startMechanism: 0, driveForce: 1.5, magneticB: 1, resistance: 1, rodMass: 0.5, railSpacing: 1 }, animLabel: '打开电磁感应单杆动画' },
        { name: '楞次定律严谨反推超导电流 + 感应电量动量定理', textbookModule: '选择性必修二 · 楞次定律 + 选必一 · 动量定理', coreIdea: '断电解锁瞬间需让飞机受**向右**安培力 → 由左手定则（外磁场 $B$ 向下）判得感应电流在“$\\subset$”回路中为**俯视顺时针** → 感应磁场向下阻碍原磁通量减小 → 原超导线圈磁场向下 → **俯视顺时针**！', knowledgeId: 'electricity-4-2' },
      ],
      stitchingPoints: ['第（3）问通过动量定理巧妙绕开复杂的 $v(t)$ 函数，直接算出总电量 $q = \\frac{Mv_m + kx_m}{Bl}$，再乘恒定电压 $U$ 得总输出能量！'],
      disguises: ['第（4）问超导线圈先通电产生 $\\Phi$、再断电解锁：真正对飞机加速的冲量来自**断电磁场消失**时的感生电流 $q_2 = \\frac{\\Phi}{R_2}$，给飞机增量 $\\Delta p = Blq_2 = \\frac{B\\Phi l}{R_2}$！'],
    },
    conditionTable: [
      { signal: '恒压源 $U$，电阻 $R_1$，阻力 $f = kv$', triggeredModel: '反电动势单杆模型', hiddenTrap: '刚接通 $S$ 瞬间 $v = 0$，无反电动势；匀速时 $I_2 = \\frac{U - Blv_m}{R_1}$', firstAction: '解 $v_m = \\frac{BUl}{B^2 l^2 + kR_1}$' },
      { signal: '求电源输出总能量 $W$（已知位移 $x_m$）', triggeredModel: '微元动量定理求总电量 $q$', hiddenTrap: '总阻力冲量 $\\sum kv\\Delta t = kx_m$；电源输出总能量 $W = qU$', firstAction: '$Blq - kx_m = Mv_m \\implies W = qU$' },
      { signal: '超导线圈断电瞬间解锁飞机二次加速', triggeredModel: '楞次定律反推 + 动量定理', hiddenTrap: '飞机原本速度已是 $v_m$，加上增量 $\\frac{B\\Phi l}{mR_2}$', firstAction: '得俯视顺时针；$v = v_m + \\frac{B\\Phi l}{mR_2}$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '（1）（2）（3）第一级电磁弹射启动、终速与总输出能量', scorePoint: '7 分', derivation: '（1）接通 $S$ 瞬间 $v = 0$，电流 $I_1 = \\frac{U}{R_1}$，安培力 $F = BI_1 l = \\frac{BUl}{R_1}$。\n（2）匀速时反电动势 $E = Blv_m$，电流 $I_2 = \\frac{U - Blv_m}{R_1}$，平衡条件 $BI_2 l = kv_m$，解得：\n$$v_m = \\frac{BUl}{B^2 l^2 + kR_1}$$\n（3）对动子加速过程任取微小时间 $\\Delta t$ 列动量定理：$(BIl - kv)\\Delta t = M\\Delta v$。全程累加得 $Blq - kx_m = Mv_m$，故总电量 $q = \\frac{Mv_m + kx_m}{Bl}$。电源输出总能量为：\n$$W = qU = \\frac{Ukx_m}{Bl} + \\frac{MUv_m}{Bl} = \\frac{Ukx_m}{Bl} + \\frac{MU^2}{B^2 l^2 + kR_1}$$' },
      { id: 'step-2', title: '（4）胜负手：由加速方向逆推超导电流 + 感生电量冲量', scorePoint: '5 分', isDecisiveMove: true, motivation: '判断超导电流方向要顺着“我要它向右加速”逆推：向右安培力 → 感应电流方向 → 感应磁场方向 → 阻碍磁通量减小 → 原磁场方向 → 右手螺旋定则！', derivation: '超导线圈**断开**瞬间，同时解锁飞机使其获得**向右**加速，即飞机导电杆所受安培力向右。因导轨间匀强磁场 $B$ 竖直向下，由左手定则知飞机杆中感应电流方向沿导轨面**向外（俯视向下）**，即在“$\\subset$”形第二级回路中为**俯视顺时针**。\n由右手螺旋定则知该感应电流产生**竖直向下**的感应磁场。因这是超导线圈断电导致原磁通量**减小**时激发的，由楞次定律“减同”可知原超导线圈磁场方向必**竖直向下**，再由右手螺旋定则判得超导线圈中电流方向（俯视）为**顺时针**。\n断电极短时间内第二级回路通过的总电荷量为 $q_2 = \\frac{\\Phi}{R_2}$。对飞机由动量定理：\n$$Blq_2 = m(v - v_m) \\implies v = v_m + \\frac{B\\Phi l}{mR_2} = \\frac{BUl}{B^2 l^2 + kR_1} + \\frac{B\\Phi l}{mR_2}$$' },
    ],
    hintCards: [
      { level: 1, stage: '反电动势', prompt: '动子以 $v_m$ 匀速时，电路里的实际电流是 $\\frac{U}{R_1}$ 还是 $\\frac{U - Blv_m}{R_1}$？' },
      { level: 2, stage: '动量定理求 W', prompt: '对全过程累加动量定理得到 $Blq - kx_m = Mv_m$，再用电源做功 $W = qU$！' },
      { level: 3, stage: '逆推方向', prompt: '断电解锁瞬间飞机需要受到向右的安培力，用左手定则判感应电流方向，再用楞次定律“减同”推原磁场方向！' },
    ],
    microVariant: { title: '微变式：检查若超导线圈通电瞬间没锁飞机', statement: '若在超导线圈**通电**（而非断电）瞬间把飞机解锁，飞机是会被向前弹射还是向后减速？', oralRequirement: '口述原因。', referenceApproach: '向后减速！通电瞬间磁通量增加，感应电流与断电时相反，安培力向左阻碍飞机前进。' },
  },
  coachScript: {
    openingMessage: '2025 浙江 6 月电磁弹射压轴题！第一级算电量 $q$ 用动量定理，第二级用“逆推楞次定律”定顺时针！',
    checkpoints: [
      { id: 'cp-1', title: '求最大速度 v_m 与总能量 W', prompt: '由 $B\\frac{U - Blv_m}{R_1}l = kv_m$ 解出 $v_m$，再用 $Blq - kx_m = Mv_m$ 写出 $W = qU$。', expectedKeywords: ['B^2l^2', 'Ukx_m'], successFeedback: '精准！$v_m = \\frac{BUl}{B^2 l^2 + kR_1}$，$W = \\frac{Ukx_m}{Bl} + \\frac{MU^2}{B^2 l^2 + kR_1}$。', diagnostics: { missed_condition: '阻力冲量累加为 $kx_m$。', wrong_model: '电源总输出能量 $W = qU$。', tool_conversion_stuck: '把 $v_m$ 代回 $q = (Mv_m + kx_m)/(Bl)$。', calculation_slip: '核对两项表达式。' } },
      { id: 'cp-2', title: '判电流方向并求起飞速度 v', prompt: '超导线圈俯视电流方向是顺时针还是逆时针？飞机起飞速度增量 $\\Delta v$ 是多少？', expectedKeywords: ['顺时针', 'BΦl'], successFeedback: '满分通关！俯视顺时针，$v = v_m + \\frac{B\\Phi l}{mR_2}$！', diagnostics: { missed_condition: '断电是磁通量减小，满足“减同”。', wrong_model: '感生总电量 $q_2 = \\Phi / R_2$，冲量 $Blq_2 = m\\Delta v$。', tool_conversion_stuck: '$\\Delta v = \\frac{B\\Phi l}{mR_2}$。', calculation_slip: '核对顺时针与公式。' } },
    ],
    closingSummary: ['第一，恒压源电磁单杆启动，最终匀速由 $B\\frac{U-Blv_m}{R}l = f$ 决定。', '第二，求恒压电源总输出能量 $W = qU$，首选全程微元动量定理求总电量 $q$。', '第三，断电解锁加速的线圈方向，用“受力→感流→感场→减同→原场”五步逆推绝对不会错！'],
    variantQuestion: '在第二级加速瞬间，动子及除飞机外其他装备的速度会变为多大？',
  },
}
