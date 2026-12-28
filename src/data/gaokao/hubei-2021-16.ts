import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2021_16: GaokaoProblem = {
  id: 'prob-2021-hubei-16',
  subject: 'physics',
  year: 2021,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 16,
  totalScore: 16,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '竖直导轨单杆串联非线性稳压元件 Z 与开关通断突变',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-5', 'electricity-2-3', 'mechanics-4-2'],
  masterModelId: 'model-induction-single-rod',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2021年高考物理试卷（湖北）（解析卷）.doc',
  sourcePages: 'P18–P21',
  diagramId: 'prob-2021-hubei-16',
  stem:
    '如图（a）所示，两根不计电阻、间距为 $L$ 的足够长平行光滑金属导轨，竖直固定在匀强磁场中，磁场方向垂直于导轨平面向里，磁感应强度大小为 $B$。导轨上端串联非线性电子元件 $Z$ 和阻值为 $R$ 的电阻，开关 $S$ 并联在元件 $Z$ 两端。元件 $Z$ 的 $U-I$ 图像如图（b）所示，当流过元件 $Z$ 的电流大于或等于 $I_0$ 时，电压稳定为 $U_m$。质量为 $m$、不计电阻的金属棒可沿导轨运动，运动中金属棒始终水平且与导轨保持良好接触。忽略空气阻力及回路中的电流对原磁场的影响，重力加速度大小为 $g$。为了方便计算，取 $I_0 = \\frac{mg}{4BL}$，$U_m = \\frac{mgR}{2BL}$。以下计算结果只能选用 $m$、$g$、$B$、$L$、$R$ 表示。\n' +
    '（1）闭合开关 $S$，由静止释放金属棒，求金属棒下落的最大速度 $v_1$；\n' +
    '（2）断开开关 $S$，由静止释放金属棒，求金属棒下落的最大速度 $v_2$；\n' +
    '（3）先闭合开关 $S$，由静止释放金属棒，金属棒达到最大速度后，再断开开关 $S$。忽略回路中电流突变的时间，求 $S$ 断开瞬间金属棒的加速度大小 $a$。',
  officialAnswer:
    '（1）$v_1 = \\frac{mgR}{B^2L^2}$；\n' +
    '（2）$v_2 = \\frac{3mgR}{2B^2L^2}$；\n' +
    '（3）$a = \\frac{g}{2}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2021 湖北卷解析卷 .doc（P18–P21）+ 公开原卷交叉核对 + 独立电磁感应、电路稳压区间自洽性与动力学验算确认。',
  targetAnimation: {
    animId: 'anim-induction-single-rod',
    presetParams: {
      startMechanism: 0,
      driveForce: 1.2,
      magneticB: 1.0,
      resistance: 1.5,
      rodMass: 0.2,
      railSpacing: 0.8,
    },
    presetDescription:
      '载入电磁感应单杆模型仿真，观察恒力驱动下导体棒从静止加速至安培力与驱动力平衡的收尾速度过程',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '电磁感应单杆收尾速度',
          textbookModule: '选择性必修二 · 电磁感应',
          coreIdea:
            '竖直下落收尾平衡条件均为 $mg = BIL$，故无论电路如何串联非线性元件，收尾稳态电流永远锁定为 $I = \\frac{mg}{BL}$！',
          knowledgeId: 'electricity-4-5',
          animId: 'anim-induction-single-rod',
          animParams: {
            startMechanism: 0,
            driveForce: 1.2,
            magneticB: 1.0,
            resistance: 1.5,
            rodMass: 0.2,
            railSpacing: 0.8,
          },
          animLabel: '打开电磁感应单杆动画',
        },
        {
          name: '串联电路分压与非线性伏安特性判区',
          textbookModule: '必修三 · 闭合电路欧姆定律',
          coreIdea:
            '回路电动势 $E = BLv = U_Z + IR$；使用稳压区结论 $U_Z = U_m$ 前后，必须检验实际电流是否满足 $I \\ge I_0$。',
          knowledgeId: 'electricity-2-3',
        },
      ],
      stitchingPoints: [
        '第（2）问接口：力平衡直接锁定稳态电流 $I_2 = \\frac{mg}{BL} = 4I_0 > I_0$，无需反查曲线即可断定 $Z$ 进入稳压区。',
        '第（3）问接口：断开开关瞬间机械惯性保证速度 $v_1$（从而电动势 $E_1$）不突变，但电路拓扑突变导致电流从 $I_1$ 跌落为 $I\'$，且必须回代检验 $I\' \\ge I_0$ 成立！',
      ],
      disguises: [
        '给出一条没有解析式的非线性 $U-I$ 曲线，其实真正用到的只有平台拐点 $(I_0, U_m)$；题干末尾专门贴心给定 $I_0 = \\frac{mg}{4BL}$ 与 $U_m = \\frac{mgR}{2BL}$，就是为区间判定铺路。',
      ],
    },
    conditionTable: [
      {
        signal: '闭合开关 $S$，开关 $S$ 并联在元件 $Z$ 两端',
        triggeredModel: '局部短路 + 单杆收尾速度',
        hiddenTrap: '闭合 $S$ 会把元件 $Z$ **短路**，回路里只剩电阻 $R$',
        firstAction: '写 $mg = BI_1 L$ 与 $BLv_1 = I_1 R$',
      },
      {
        signal: '断开 $S$，$I \\ge I_0$ 时 $Z$ 电压稳定为 $U_m$',
        triggeredModel: '串联分压 + 稳压区间核验',
        hiddenTrap: '不能直接默认 $U_Z = U_m$，必须先比较稳态电流 $I_2 = \\frac{mg}{BL}$ 与 $I_0 = \\frac{mg}{4BL}$',
        firstAction: '先验 $I_2 = 4I_0 > I_0$，再列 $BLv_2 = U_m + I_2 R$',
      },
      {
        signal: '达最大速度后突然断开 $S$，求断开瞬间加速度',
        triggeredModel: '速度不突变 + 假设回代校验',
        hiddenTrap: '断开瞬间电动势仍为 $E_1 = BLv_1$；假设 $U_Z = U_m$ 算出 $I\'$ 后，**务必回代验证 $I\' \\ge I_0$**',
        firstAction: '算 $U_R\' = E_1 - U_m$、$I\' = \\frac{U_R\'}{R}$，核验 $I\' \\ge I_0$ 后列 $mg - BI\'L = ma$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：闭合开关短路元件 Z 求最大速度 v₁',
        scorePoint: '4 分',
        derivation:
          '闭合开关 $S$ 后，元件 $Z$ 被短路，仅定值电阻 $R$ 接入回路。当金属棒下落达到最大速度 $v_1$ 时加速度为零，重力与安培力平衡：\n' +
          '$$mg = BI_1 L \\implies I_1 = \\frac{mg}{BL}$$\n' +
          '由法拉第电磁感应定律与欧姆定律 $BLv_1 = I_1 R$，解得：\n' +
          '$$v_1 = \\frac{mgR}{B^2 L^2}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问：断开开关校验稳压区求最大速度 v₂',
        scorePoint: '6 分',
        derivation:
          '断开开关 $S$ 后，$Z$ 与 $R$ 串联。达到最大速度 $v_2$ 时仍满足受力平衡 $mg = BI_2 L$，故稳态电流为：\n' +
          '$$I_2 = \\frac{mg}{BL} = 4I_0 > I_0$$\n' +
          '结合图（b），此时元件 $Z$ 处于稳压区，两端电压稳定为 $U_m = \\frac{mgR}{2BL}$。由串联电路电压分配：\n' +
          '$$BLv_2 = U_m + I_2 R = \\frac{mgR}{2BL} + \\frac{mgR}{BL} = \\frac{3mgR}{2BL}$$\n' +
          '解得最大速度：\n' +
          '$$v_2 = \\frac{3mgR}{2B^2 L^2}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：抓住速度不突变并回代校验稳压区间',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '开关断开瞬间，金属棒有质量不能突变速度，因此电动势依然锁在 $E_1 = BLv_1$；但串联进来的元件 $Z$ 会分走一部分电压，导致电流瞬间跌落。使用 $U_Z = U_m$ 之前必须先假设再回代检验 $I\' \\ge I_0$，这样逻辑才无懈可击！',
        derivation:
          '先闭合 $S$ 达到最大速度 $v_1$ 时，金属棒感应电动势为 $E_1 = BLv_1 = \\frac{mgR}{BL}$。\n' +
          '断开 $S$ 的瞬间，速度来不及变化，电动势仍为 $E_1$。假设此时流过元件 $Z$ 的电流仍满足 $I\' \\ge I_0$，即 $U_Z = U_m = \\frac{mgR}{2BL}$，则定值电阻 $R$ 两端电压为：\n' +
          '$$U_R\' = E_1 - U_m = \\frac{mgR}{BL} - \\frac{mgR}{2BL} = \\frac{mgR}{2BL}$$\n' +
          '瞬时电流为：\n' +
          '$$I\' = \\frac{U_R\'}{R} = \\frac{mg}{2BL} = 2I_0$$\n' +
          '检验得 $I\' = 2I_0 > I_0$，故稳压假设完全自洽！此时金属棒受到的安培力为 $F_A = BI\'L = \\frac{1}{2}mg$，由牛顿第二定律：\n' +
          '$$mg - F_A = ma \\implies a = \\frac{g}{2}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '看清短路',
        prompt: '开关 $S$ 并联在元件 $Z$ 两端，闭合 $S$ 后回路里还有 $Z$ 吗？此时最大速度对应的电流 $I_1$ 是多少？',
      },
      {
        level: 2,
        stage: '区间核验',
        prompt: '断开 $S$ 后最大速度时受力仍平衡，电流 $I_2$ 和 $I_0 = \\frac{mg}{4BL}$ 谁大？由此能确定 $U_Z$ 等于什么？',
      },
      {
        level: 3,
        stage: '瞬间不突变',
        prompt: '断开 $S$ 瞬间什么物理量来不及突变？算完瞬时电流 $I\'$ 后，别忘了再和 $I_0$ 比一次大小做自洽校验！',
      },
    ],
    microVariant: {
      title: '若元件 Z 的稳压电压改为 Um = mgR/(BL)',
      statement:
        '其他条件不变，将元件 $Z$ 的稳压值改为 $U_m\' = \\frac{mgR}{BL}$（$I_0$ 仍为 $\\frac{mg}{4BL}$）。',
      oralRequirement:
        '请口述：第（3）问断开开关瞬间，还能直接套用 $U_Z = U_m\'$ 来算电流吗？瞬时电流 $I\'$ 落在什么区间？',
      referenceApproach:
        '若假设仍处于稳压区，则 $U_R\' = E_1 - U_m\' = 0 \\implies I\' = 0 < I_0$，与稳压假设矛盾！说明断开瞬间电流必然跌入曲线上升段（$0 < I\' < I_0$），不能再套用稳压公式 $U_m\'$。',
    },
  },
  coachScript: {
    openingMessage:
      '2021 湖北压轴第 16 题把电磁感应单杆和非线性稳压元件焊在了一起，核心口诀：“收尾先锁电流，突变必验区间”。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '闭合开关求 v₁',
        prompt: '闭合开关 $S$ 将元件 $Z$ 短路，达到最大速度 $v_1$ 时电流 $I_1$ 和最大速度 $v_1$ 各是多少？',
        expectedKeywords: ['mg/BL', 'mgR/B^2L^2', 'B2L2'],
        successFeedback: '稳！$I_1 = \\frac{mg}{BL}$，$v_1 = \\frac{mgR}{B^2L^2}$。',
        diagnostics: {
          missed_condition: '开关 $S$ 并联在 $Z$ 两端，闭合时 $Z$ 被短路。',
          wrong_model: '收尾最大速度对应加速度为零，即 $mg = BI_1 L$。',
          tool_conversion_stuck: '由 $BLv_1 = I_1 R$ 消去 $I_1$。',
          calculation_slip: '分母是 $B^2 L^2$，别漏平方。',
        },
      },
      {
        id: 'cp-2',
        title: '断开开关求 v₂',
        prompt: '断开 $S$ 后稳态电流 $I_2$ 仍是 $\\frac{mg}{BL}$，它和 $I_0 = \\frac{mg}{4BL}$ 比哪个大？由此算出最大速度 $v_2$。',
        expectedKeywords: ['3/2', '3mgR'],
        successFeedback: '正确！$I_2 = 4I_0 > I_0$ 落在稳压区，$BLv_2 = U_m + I_2 R = \\frac{3mgR}{2BL}$，得 $v_2 = \\frac{3mgR}{2B^2L^2}$。',
        diagnostics: {
          missed_condition: '必须先确认 $I_2 \\ge I_0$ 才能使用 $U_Z = U_m = \\frac{mgR}{2BL}$。',
          wrong_model: '串联回路电动势等于元件电压加电阻电压：$BLv_2 = U_Z + I_2 R$。',
          tool_conversion_stuck: '代入 $U_m = \\frac{mgR}{2BL}$ 与 $I_2 R = \\frac{mgR}{BL}$ 相加。',
          calculation_slip: '$\\frac{1}{2} + 1 = \\frac{3}{2}$。',
        },
      },
      {
        id: 'cp-3',
        title: '断开瞬间加速度与校验',
        prompt: '达 $v_1$ 后突然断开 $S$，电动势保持 $E_1 = \\frac{mgR}{BL}$。算出瞬时电流 $I\'$（校验与 $I_0$ 关系）和加速度 $a$。',
        expectedKeywords: ['2I', 'mg/2BL', 'g/2', '0.5g'],
        successFeedback: '满分通关！$I\' = \\frac{mg}{2BL} = 2I_0 > I_0$ 自洽成立，安培力减半，故瞬时加速度 $a = \\frac{g}{2}$！',
        diagnostics: {
          missed_condition: '断开瞬间机械速度来不及变，所以电动势仍等于 $E_1$。',
          wrong_model: '先按 $U_Z = U_m$ 算出 $I\'$，再必须回代检验 $I\' \\ge I_0$ 是否成立。',
          tool_conversion_stuck: '$U_R\' = E_1 - U_m = \\frac{mgR}{2BL}$，除以 $R$ 得 $I\'$，再算 $mg - BI\'L = ma$。',
          calculation_slip: '安培力为 $\\frac{1}{2}mg$，合力为 $\\frac{1}{2}mg$，所以 $a = \\frac{g}{2}$。',
        },
      },
    ],
    closingSummary: [
      '竖直导轨单杆无论串联什么元件，只要受力平衡（收尾速度），电流永远第一时间由 $mg = BIL$ 锁死。',
      '遇到分段非线性 $U-I$ 元件，使用稳压值前后必须写一句“回代检验 $I \\ge I_0$”，这是高考满分规范。',
      '开关切换瞬间抓住“导体棒速度不突变 → 电动势 $BLv$ 不突变”，再重算电路新电流。',
    ],
    variantQuestion:
      '如果第（3）问在断开开关 $S$ 之后让金属棒继续下落，最终金属棒的速度会从 $v_1$ 如何变化、最终稳定在多少？请口述。',
  },
}
