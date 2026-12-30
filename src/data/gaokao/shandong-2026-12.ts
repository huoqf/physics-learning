import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_12: GaokaoProblem = {
  id: 'prob-2026-shandong-12',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 12,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '感生充电与双电容器放电驱动导体棒的电荷守恒与动量定理',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-3', 'electricity-4-5', 'electricity-1-4'],
  masterModelId: 'model-induction-single-rod',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P10',
  diagramId: 'prob-2026-shandong-12',
  stem:
    '如图所示，足够长 U 形光滑金属导轨固定在绝缘水平面上，宽度为 $L$，电阻不计。区域Ⅰ为正方形，充满垂直轨道平面向上、磁感应强度大小 $B_1$ 随时间 $t$ 均匀变化的匀强磁场，即 $B_1 = kt$（$k$ 为大于零的常量）；区域Ⅱ内，导轨上接有开关 $\\text{S}_1$、$\\text{S}_2$，导轨间接有电容为 $C_1$、$C_2$ 的两电容器；区域Ⅲ内充满方向垂直轨道平面向下、磁感应强度大小为 $B$ 的匀强磁场。初始时，质量为 $m$、有一定阻值的导体棒 $MN$ 静止于区域Ⅲ中某处，$\\text{S}_1$ 闭合，$\\text{S}_2$ 断开，$C_1$ 充电。$C_1$ 充电完毕后，断开 $\\text{S}_1$，闭合 $\\text{S}_2$，$MN$ 开始运动，经过一段时间系统达到最终稳定状态。$MN$ 长度与导轨宽度相同并始终与导轨接触良好。下列说法正确的是（　　）\n\n' +
    'A. $C_1$ 充电完毕时的电荷量为 $C_1 kL^2$\n' +
    'B. $C_1$ 充电完毕时，上极板带负电\n' +
    'C. 最终 $MN$ 的速度为 $\\frac{kC_1 BL^3}{B^2 L^2(C_1 + C_2) + m}$\n' +
    'D. 最终 $C_2$ 的电荷量为 $\\frac{kC_1 C_2 B^2 L^4}{B^2 L^2 C_2 + m}$',
  officialAnswer: 'AC',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P10）+ 公开原卷交叉核对 + 独立电荷守恒与动量定理联立验算确认。',
  targetAnimation: {
    animId: 'anim-induction-single-rod',
    presetParams: {
      startMechanism: 0,
      driveForce: 1.2,
      initialVelocity: 5.0,
      magneticB: 1.2,
      resistance: 1.5,
      rodMass: 0.2,
      railSpacing: 0.8,
      enableChargeSlot: 1,
    },
    presetDescription: '载入电磁感应单杆仿真，回顾安培力冲量与电荷量 BLq = mv 的核心关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '感生电动势与电容器充电',
          textbookModule: '选择性必修二 · 法拉第电磁感应定律 / 必修三 · 电容器',
          coreIdea: '区域Ⅰ为正方形（面积 $L^2$），感生电动势 $U_1 = \\frac{\\Delta B_1}{\\Delta t}L^2 = kL^2$，故 $Q_1 = C_1 kL^2$。',
          knowledgeId: 'electricity-4-3',
        },
        {
          name: '电容放电驱动单杆（动量定理 + 电荷守恒）',
          textbookModule: '选择性必修二 · 电磁感应单杆模型',
          coreIdea: '稳定时回路电流为零，三者电压相等 $\\frac{Q_1\'}{C_1} = \\frac{Q_2}{C_2} = BLv$；对棒由动量定理得 $BLQ_{MN} = mv$；联立电荷守恒 $Q_1 = Q_1\' + Q_2 + Q_{MN}$ 求解。',
          knowledgeId: 'electricity-4-5',
          animId: 'anim-induction-single-rod',
          animParams: {
            startMechanism: 0,
            driveForce: 1.2,
            initialVelocity: 5.0,
            magneticB: 1.2,
            resistance: 1.5,
            rodMass: 0.2,
            railSpacing: 0.8,
            enableChargeSlot: 1,
          },
          animLabel: '打开电磁感应单杆动画',
        },
      ],
      stitchingPoints: [
        '将“两并联电容”与“运动切割电动势 $BLv$”在最终零电流稳态下等压锁定，再用总电荷守恒一式收口。',
      ],
      disguises: [
        'D 选项把分母写成 $B^2 L^2 C_2 + m$，故意漏掉了留在 $C_1$ 上极板的电荷 $C_1 BLv$！',
      ],
    },
    conditionTable: [
      {
        signal: '区域Ⅰ正方形，$B_1 = kt$ 垂直向上，$\\text{S}_1$ 闭 $\\text{S}_2$ 断',
        triggeredModel: '法拉第定律 + 楞次定律',
        hiddenTrap: '把电流流向电容器上极板误判为上极板带负电',
        firstAction: '算 $U_1 = kL^2$、$Q_1 = C_1 kL^2$；顺时针电流充上极板为正',
      },
      {
        signal: '断开 $\\text{S}_1$、闭合 $\\text{S}_2$ 后达到最终稳定状态',
        triggeredModel: '等压条件 + 动量定理 + 电荷守恒',
        hiddenTrap: '电荷守恒时漏掉 $C_1$ 上剩余的电荷 $Q_1\'$',
        firstAction: '写 $Q_1 = (C_1 + C_2)BLv + \\frac{mv}{BL}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '阶段一：感生电动势给 C₁ 充电（判 A、B）',
        scorePoint: '充电分析',
        derivation:
          'A．$\\text{S}_1$ 闭合、$\\text{S}_2$ 断开时，区域Ⅰ中正方形面积 $S = L^2$，磁感应强度均匀增大，产生恒定感生电动势：\n' +
          '$$U_1 = \\frac{\\Delta\\Phi}{\\Delta t} = \\frac{\\Delta B_1}{\\Delta t}L^2 = kL^2$$\n' +
          '故充电完毕时 $C_1$ 的电荷量为 $Q_1 = C_1 U_1 = C_1 kL^2$，A 正确。\n' +
          'B．区域Ⅰ磁场垂直向上且增强，由楞次定律与右手螺旋定则，感应电流沿**顺时针**方向（流向 $C_1$ 上极板），故上极板带正电，B 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：把 C₁、C₂ 并联看成总电容 C₁+C₂，一式解出终速 v',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '断开 $\\text{S}_1$、闭合 $\\text{S}_2$ 后，$C_1$ 和 $C_2$ 是严格并联的！稳定时电流为零，两电容端电压都等于棒的动生电动势 $BLv$，剩下的总电荷直接就是 $(C_1+C_2)BLv$，电荷守恒一行出解！',
        derivation:
          '设最终稳定时导体棒速度为 $v$，流过导体棒的总电荷量为 $Q_{MN}$。对导体棒由动量定理：\n' +
          '$$BLQ_{MN} = mv \\implies Q_{MN} = \\frac{mv}{BL}$$\n' +
          '稳定时回路电流为 $0$，故 $C_1$、$C_2$ 端电压均等于 $BLv$，两者剩余总电荷为 $Q_1\' + Q_2 = (C_1 + C_2)BLv$。\n' +
          '由电荷守恒定律 $Q_1 = Q_1\' + Q_2 + Q_{MN}$：\n' +
          '$$C_1 kL^2 = (C_1 + C_2)BLv + \\frac{mv}{BL}$$\n' +
          '解得最终速度为：\n' +
          '$$v = \\frac{kC_1 BL^3}{B^2 L^2(C_1 + C_2) + m}$$\n' +
          '故 C 正确。而最终 $C_2$ 的电荷量为：\n' +
          '$$Q_2 = C_2 BLv = \\frac{kC_1 C_2 B^2 L^4}{B^2 L^2(C_1 + C_2) + m}$$\n' +
          'D 项分母漏掉了 $C_1$，故 D 错误。故选 AC。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '充电极性',
        prompt: '区域Ⅰ向上磁场增强，感应电流的磁场向哪边？按右手螺旋定则，电流是顺时针还是逆时针？',
      },
      {
        level: 2,
        stage: '稳态等压',
        prompt: '闭合 $\\text{S}_2$ 稳定后电流为零，$C_1$、$C_2$ 和导体棒 $MN$ 三者两端电压有什么关系？',
      },
      {
        level: 3,
        stage: '电荷守恒收口',
        prompt: '写出 $Q_1 = Q_1\' + Q_2 + Q_{MN}$，把 $Q_{MN} = \\frac{mv}{BL}$ 代入解出 $v$ 和 $Q_2$。',
      },
    ],
    microVariant: {
      title: '微变式：若导体棒阻力为零且电阻忽略不计',
      statement: '在最终速度公式中，若磁感应强度 $B$ 非常大（$B^2 L^2(C_1+C_2) \\gg m$），$v$ 近似等于多少？',
      oralRequirement: '口述电容电荷几乎完全在 $C_1$、$C_2$ 间均分的物理图像。',
      referenceApproach:
        '当 $B$ 极大时只需极小电量 $Q_{MN}$ 就能加速棒，几乎全部电荷留在两并联电容上，此时 $BLv \\approx \\frac{C_1}{C_1+C_2}kL^2$，即 $v \\approx \\frac{kC_1 L}{B(C_1 + C_2)}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道压轴多选题是电容放电驱动单杆的升级版：记住“最终等压 $U=BLv$ + 动量定理 $BLq=mv$ + 电荷守恒”三板斧！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别充电电荷与极板极性',
        prompt: '区域Ⅰ正方形边长 $L$，$B_1 = kt$ 垂直向上增大。$Q_1$ 等于多少？$C_1$ 上极板带正电还是负电？',
        expectedKeywords: ['C1kL', '正'],
        successFeedback: '精准！$Q_1 = C_1 kL^2$（A 对），顺时针感应电流使上极板带正电（B 错）。',
        diagnostics: {
          missed_condition: '正方形面积是 $L^2$，磁感应强度变化率为 $k$。',
          wrong_model: '楞次定律：原磁场向上增强，感应磁场向下，由右手螺旋定则为顺时针电流。',
          tool_conversion_stuck: '先算 $U_1 = kL^2$，再乘 $C_1$。',
          calculation_slip: '$Q_1 = C_1 kL^2$，上极板带正电。',
        },
      },
      {
        id: 'cp-2',
        title: '联立求解 v 与 Q₂ 并选答案',
        prompt: '稳定时 $Q_1 = (C_1 + C_2)BLv + \\frac{mv}{BL}$，对比 C、D 两个选项的分母，最终选哪两项？',
        expectedKeywords: ['AC'],
        successFeedback: '满分通关！分母含 $(C_1 + C_2)$，故 C 对、D 错，最终答案是 AC！',
        diagnostics: {
          missed_condition: '$C_1$ 放电后上极板仍留有电荷 $C_1 BLv$。',
          wrong_model: '电荷守恒总式为 $Q_1 = C_1 BLv + C_2 BLv + \\frac{mv}{BL}$。',
          tool_conversion_stuck: '通分得 $v = \\frac{kC_1 BL^3}{B^2 L^2(C_1 + C_2) + m}$。',
          calculation_slip: '多选题完整答案为 AC。',
        },
      },
    ],
    closingSummary: [
      '第一，感生电动势先求变化率再乘有效面积：$U = \\frac{\\Delta B}{\\Delta t}S = kL^2$。',
      '第二，电容驱动导体棒的三板斧永远是：等压 $U=BLv$、动量定理 $BLq=mv$、总电荷守恒。',
      '第三，并联电容放电最终绝不会把 $C_1$ 放光，别漏掉分母里的 $(C_1 + C_2)$。',
    ],
    variantQuestion:
      '如果磁场 $B$ 非常大，使 $B^2 L^2(C_1+C_2) \\gg m$，口述导体棒最终速度 $v$ 近似等于多少？',
  },
}
