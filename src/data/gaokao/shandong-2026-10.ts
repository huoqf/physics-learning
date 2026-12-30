import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_10: GaokaoProblem = {
  id: 'prob-2026-shandong-10',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 10,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '光滑竖直绝缘椭圆轨道斜向匀强电场与压力传感器',
  topic: 'electrostatics-circuits',
  topicLabel: '电场与恒定电流',
  knowledgeIds: ['electricity-1-6', 'electricity-1-2', 'mechanics-7-3'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P7–P8',
  diagramId: 'prob-2026-shandong-10',
  stem:
    '融合新型功能材料的传感器在智能感知领域得到广泛应用。如图所示，光滑、绝缘椭圆轨道竖直放置，长轴 $AC = 2a$、短轴 $BD = 2b$，$AC$ 与 $BD$ 交于 $O$ 点，$B$ 为最低点，$A$ 点处内置可感知轨道压力的传感器。空间内充满平行轨道平面、斜向上的匀强电场（图中未画出）。质量为 $m$、电荷量为 $+q$ 的小球置于 $A$ 点时恰好静止，此时传感器示数等于 $mg$，$g$ 为重力加速度的大小。下列说法正确的是（　　）\n\n' +
    'A. 电场强度的大小为 $\\frac{mg}{q}$\n' +
    'B. 电场强度方向与 $OA$ 的夹角为 $45^\\circ$\n' +
    'C. $A$、$B$ 两点间的电势差 $U_{AB} = -\\frac{(a + b)mg}{q}$\n' +
    'D. 若小球在 $B$ 点的速度水平向右、大小为 $v_0$，则到达 $D$ 点时速度大小仍为 $v_0$',
  officialAnswer: 'BCD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P7–P8）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-electric-potential',
    presetParams: { baseEField: 150, qProbe: 1.0, zeroRef: 0, drawMode: 0, hoverX: 0.5 },
    presetDescription: '载入匀强电场电势差仿真，体会 U = Ed 中沿电场线方向投影距离的计算方法',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '共点力平衡与等效复合场',
          textbookModule: '必修三 · 电场强度',
          coreIdea: '在 $A$ 点小球受重力 $mg$ 向下、轨道支持力 $mg$ 向左，因此电场力必为 $(+mg,\\,+mg)$，即 $qE = \\sqrt{2}mg$，方向斜向右上方 $45^\\circ$。',
          knowledgeId: 'electricity-1-2',
        },
        {
          name: '匀强电场电势差 U = Ed',
          textbookModule: '必修三 · 电势差与电场强度的关系',
          coreIdea: '正交分量分别算电势差：$U_{AB} = -\\vec{E}\\cdot\\vec{r}_{AB} = -E_x a - E_y b = -\\frac{(a+b)mg}{q}$。',
          knowledgeId: 'electricity-1-6',
          animId: 'anim-electric-potential',
          animParams: { baseEField: 150, qProbe: 1.0, zeroRef: 0, drawMode: 0, hoverX: 0.5 },
          animLabel: '打开电势与电场动画',
        },
        {
          name: '动能定理与等效重力场零功面',
          textbookModule: '必修二 · 动能定理',
          coreIdea: '重力与电场力的合力水平向右，竖直方向 $BD$ 恰好垂直于等效重力方向，因此从 $B$ 到 $D$ 合力做功严格为 $0$！',
          knowledgeId: 'mechanics-7-3',
        },
      ],
      stitchingPoints: [
        '通过“$A$ 点静止且压力示数 $mg$”同时锁死匀强电场的大小、方向和等效重力方向，一口气串联 A、B、C、D 四个选项。',
      ],
      disguises: [
        '椭圆轨道看似几何复杂，但只用到了半长轴 $a$ 和半短轴 $b$ 两个坐标，完全不用椭圆方程！',
      ],
    },
    conditionTable: [
      {
        signal: '带 $+q$ 小球在 $A$ 点静止，传感器示数等于 $mg$',
        triggeredModel: '三力平衡反推 $q\\vec{E}$',
        hiddenTrap: '把支持力方向误画成向右（压在轨道内壁受力向左）',
        firstAction: '得 $qE_x = mg$（向右）、$qE_y = mg$（向上）',
      },
      {
        signal: '求 $A$、$B$ 两点电势差 $U_{AB}$',
        triggeredModel: '分量法 $U_{AB} = -E_x \\Delta x - E_y \\Delta y$',
        hiddenTrap: '正负号弄反：沿电场方向电势降低，故 $\\varphi_A < \\varphi_B$',
        firstAction: '算 $U_{AB} = -\\frac{mg}{q}a - \\frac{mg}{q}b = -\\frac{(a+b)mg}{q}$',
      },
      {
        signal: '小球从 $B$ 点运动到 $D$ 点',
        triggeredModel: '等效重力场（合力水平向右）',
        hiddenTrap: '误以为重力做了负功速度一定变小',
        firstAction: '因 $q\\vec{E} + m\\vec{g} = (mg, 0)$ 垂直于 $BD$，总功为 $0$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：由 A 点静止反推出电场分量 E_x = E_y = mg/q',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '题干说电场“斜向上”且 $A$ 在椭圆最右端，轨道支持力必水平向左、大小为 $mg$；要平衡它和竖直向下的重力 $mg$，电场力分量一眼就是水平向右 $mg$、竖直向上 $mg$！',
        derivation:
          '在 $A$ 点，小球受竖直向下的重力 $mg$、传感器水平向左的支持力 $F_N = mg$ 以及匀强电场力 $q\\vec{E}$ 处于静止平衡。\n' +
          '故电场力的水平、竖直分量分别为：$qE_x = mg$（向右），$qE_y = mg$（向上）。\n' +
          '因此电场强度大小为：\n' +
          '$$E = \\frac{\\sqrt{(mg)^2 + (mg)^2}}{q} = \\frac{\\sqrt{2}mg}{q}$$\n' +
          '电场强度方向与 $OA$（水平向右）的夹角 $\\alpha$ 满足 $\\tan\\alpha = 1$，即 $\\alpha = 45^\\circ$。\n' +
          '故 A 错误、B 正确。',
      },
      {
        id: 'step-2',
        title: '求 U_{AB} 与验证 B→D 合力做功为零（判 C、D）',
        scorePoint: '选项核验',
        derivation:
          'C．从 $A(a, 0)$ 到 $B(0, -b)$，沿电场方向的距离投影为 $d = (a + b)\\cos 45^\\circ$，且沿电场方向电势降低，故 $\\varphi_A < \\varphi_B$：\n' +
          '$$U_{AB} = -Ed = -\\frac{\\sqrt{2}mg}{q} \\cdot (a + b)\\frac{\\sqrt{2}}{2} = -\\frac{(a + b)mg}{q}$$\n' +
          '故 C 正确。\n' +
          'D．重力与电场力的合力为 $q\\vec{E} + m\\vec{g} = (mg,\\, 0)$，方向水平向右；而轨道支持力始终不做功，$BD$ 连线竖直，与合力方向垂直。因此小球从 $B$ 到达 $D$ 的过程中合力做功为 $0$，由动能定理得 $v_D = v_0$，D 正确。\n' +
          '故选 BCD。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: 'A 点平衡',
        prompt: '小球在椭圆最右端 $A$ 点静止，重力向下 $mg$，支持力向左 $mg$。电场力的大小和方向是什么？',
      },
      {
        level: 2,
        stage: '电势差投影',
        prompt: '$B$ 到 $A$ 既向右走 $a$ 又向上走 $b$，这与电场方向一致吗？由此判断 $U_{AB}$ 的正负和大小。',
      },
      {
        level: 3,
        stage: '等效重力',
        prompt: '把重力和电场力合成一个“等效重力”，它指向哪个方向？和 $BD$ 连线是什么角度？',
      },
    ],
    microVariant: {
      title: '微变式：求小球运动中的速度最小值位置',
      statement: '若小球在光滑椭圆轨道上做完整圆周运动，它在哪一点的速度最小？哪一点的速度最大？',
      oralRequirement: '口述等效重力方向上的“等效最高点”与“等效最低点”。',
      referenceApproach:
        '等效重力水平向右，故最左端 $C$ 点是等效最高点（速度最小），最右端 $A$ 点是等效最低点（速度最大）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道复合场椭圆题其实一点不难，把 $A$ 点平衡的两个分量写出来，四个选项全通！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '反推电场强度大小与方向',
        prompt: '在 $A$ 点重力向下 $mg$、支持力向左 $mg$。求电场强度 $E$ 的大小和它与 $OA$ 的夹角。',
        expectedKeywords: ['√2', '45'],
        successFeedback: '精准！$E = \\frac{\\sqrt{2}mg}{q}$（A 错），与 $OA$ 夹角 $45^\\circ$（B 对）。',
        diagnostics: {
          missed_condition: '“斜向上”的电场力须平衡向左的支持力和向下的重力。',
          wrong_model: '$qE = \\sqrt{(mg)^2 + (mg)^2} = \\sqrt{2}mg$。',
          tool_conversion_stuck: '$\\tan\\alpha = E_y / E_x = 1 \\implies \\alpha = 45^\\circ$。',
          calculation_slip: '$E = \\frac{\\sqrt{2}mg}{q}$，夹角 $45^\\circ$。',
        },
      },
      {
        id: 'cp-2',
        title: '判断 C 和 D 并选答案',
        prompt: '电场力与重力的合力指向哪边？从 $B$ 到 $D$ 合力做功多少？结合 $U_{AB} = -\\frac{(a+b)mg}{q}$，选哪几项？',
        expectedKeywords: ['右', '0', 'BCD'],
        successFeedback: '通关！合力水平向右垂直于 $BD$，总功为 $0$，故速度仍为 $v_0$，选 BCD！',
        diagnostics: {
          missed_condition: '$B$、$D$ 在同一竖直线上，而 $E_y$ 与重力刚好抵消。',
          wrong_model: '合外力与位移垂直时做功为 $0$，动能不变。',
          tool_conversion_stuck: '核对 $U_{AB} = -E_x a - E_y b = -\\frac{(a+b)mg}{q}$。',
          calculation_slip: '正确多选答案为 BCD。',
        },
      },
    ],
    closingSummary: [
      '第一，遇到斜向匀强电场先拆水平与竖直分量，用平衡条件直接锁死 $E_x$ 和 $E_y$。',
      '第二，匀强电场电势差用分量式 $U_{AB} = -(E_x \\Delta x + E_y \\Delta y)$ 算既快又不会丢负号。',
      '第三，重力与电场力的合力水平向右时，竖直线 $BD$ 就是“等效等势线”，沿它上下运动速度不变。',
    ],
    variantQuestion:
      '在这道题的椭圆轨道上，口述小球做完整运动时在哪个点速度最大、哪个点速度最小？',
  },
}
