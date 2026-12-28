import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2026_14: GaokaoProblem = {
  id: 'prob-2026-hunan-14',
  subject: 'physics',
  year: 2026,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 14,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '水平单杆配单刀三掷开关与线性储能器充电/电阻耗能',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-5', 'mechanics-8-3', 'electricity-1-4'],
  masterModelId: 'model-induction-single-rod',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2026年高考物理试卷（湖南）（解析卷）.docx',
  sourcePages: 'P7–P8, P12',
  diagramId: 'prob-2026-hunan-14',
  stem:
    '某小组制作了一储能器，其两端电压 $U$ 与其储存的电荷量 $q$ 间的函数关系近似为 $U = kq$（$k$ 为常量）。将该储能器接入如图所示电路，$a$、$b$、$c$ 为固定的三个触点。两足够长的平行金属导轨固定于水平面上，电阻不计，间距为 $L$。导轨间有竖直向下的匀强磁场，磁感应强度为 $B$。质量为 $m$ 的导体棒垂直导轨放置，接入电路的阻值为 $r$。电源电动势为 $E$，内阻不计。定值电阻阻值为 $R$。$t_0$ 时刻开关 $S$ 与 $a$ 连接，直到导体棒做匀速运动，再于 $t_1$ 时刻切换开关与 $b$ 或 $c$ 连接。运动过程中导体棒与导轨始终垂直且接触良好，忽略摩擦。\n' +
    '（1）求 $t_0$ 时刻导体棒加速度 $a_0$ 的大小；\n' +
    '（2）若 $t_1$ 时刻开关与 $b$ 连接，储能器接入电路前电压为 $0$，当储能器电压为 $U_0$ 时（此时电路中电流不为 $0$），求导体棒速度 $v$ 的大小；\n' +
    '（3）若 $t_1$ 时刻开关与 $c$ 连接，求从 $t_0$ 时刻起到导体棒静止的过程中，导体棒上产生的焦耳热 $Q$。',
  officialAnswer:
    '（1）$a_0 = \\frac{BEL}{mr}$；\n' +
    '（2）$v = \\frac{E}{BL} - \\frac{BLU_0}{mk}$；\n' +
    '（3）$Q = \\frac{(R + 2r)mE^2}{2(R + r)B^2 L^2}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖南卷解析卷 .docx（P7–P8, P12）+ 公开原卷交叉核对 + 独立动量定理求和与能量守恒验算确认。',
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
      '载入电磁感应单杆模型仿真，观察恒压/驱动力作用下导体棒从初始最大加速度收敛至匀速收尾状态的动力学过程',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '电磁感应单杆与电动势平衡',
          textbookModule: '选择性必修二 · 电磁感应',
          coreIdea:
            '接 $a$ 时由电源驱动加速，静止瞬时无反电动势（$I_0 = E/r$）；匀速时感应电动势抵消电源电动势，即 $v_0 = \\frac{E}{BL}$。',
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
          name: '安培力冲量与动量定理',
          textbookModule: '选择性必修一 · 动量定理',
          coreIdea:
            '无论电流如何随时间变化，安培力冲量始终满足 $\\sum BIL\\Delta t = BLq$，把变速问题瞬间变成“电荷量 ↔ 速度差”的线性关系。',
          knowledgeId: 'mechanics-8-3',
        },
        {
          name: '储能器（类电容器）电压与电量关系',
          textbookModule: '必修三 · 电容器',
          coreIdea:
            '题给 $U = kq$ 本质是电容为 $C = \\frac{1}{k}$ 的理想电容器，充电至电压 $U_0$ 恰好通过电荷量 $q = \\frac{U_0}{k}$。',
          knowledgeId: 'electricity-1-4',
        },
      ],
      stitchingPoints: [
        '用动量定理把储能器充电电量 $q = \\frac{U_0}{k}$ 和导体棒速度减小量 $\\Delta v = v_0 - v$ 直接锁定。',
        '第（3）问分两段结算导体棒热：加速段只有棒阻 $r$（电源功一半变动能一半变热），减速段总热为动能 $\\frac{1}{2}mv_0^2$ 再按电阻比例分给 $r$！',
      ],
      disguises: [
        '用“某小组制作的储能器 $U = kq$”包装了高中熟悉的电容器 $q = CU$，并故意提示“(此时电路中电流不为 $0$)”以打消学生对终态平衡的误判。',
      ],
    },
    conditionTable: [
      {
        signal: '$t_0$ 时刻静止，开关 $S$ 接电源 $E$（内阻不计、棒阻 $r$）',
        triggeredModel: '瞬时欧姆定律 + 牛顿第二定律',
        hiddenTrap: '静止瞬间感应电动势为零，回路总电阻只有导体棒自身电阻 $r$',
        firstAction: '写 $I_0 = \\frac{E}{r}$、$BI_0 L = ma_0$',
      },
      {
        signal: '接 $a$ 至匀速后切至 $b$，储能器电压升至 $U_0$',
        triggeredModel: '动量定理 + 电荷量转化',
        hiddenTrap: '别去算储能器与导体棒串联后的动态电流函数；只用安培力冲量 $-BLq = mv - mv_0$ 即可',
        firstAction: '先写匀速速 $v_0 = \\frac{E}{BL}$ 和 $q = \\frac{U_0}{k}$，再列动量定理',
      },
      {
        signal: '接 $c$（电阻 $R$）至静止，求**从 $t_0$ 起**导体棒上的焦耳热',
        triggeredModel: '分段能量守恒 + 串联分热',
        hiddenTrap: '看清起点是 **$t_0$** 而非 $t_1$！而且只求**导体棒**上的热（减速段要乘 $\\frac{r}{R+r}$）',
        firstAction: '分别算加速段 $Q_1 = q_1 E - \\frac{1}{2}mv_0^2$ 和减速段 $Q_2 = \\frac{r}{R+r}\\cdot\\frac{1}{2}mv_0^2$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：t₀ 时刻导体棒初始加速度',
        scorePoint: '3 分',
        derivation:
          '$t_0$ 时刻导体棒速度为 $0$，感应电动势为 $0$，回路电流为 $I_0 = \\frac{E}{r}$。\n' +
          '导体棒所受安培力 $F_0 = BI_0 L = \\frac{BEL}{r}$，由牛顿第二定律得：\n' +
          '$$a_0 = \\frac{F_0}{m} = \\frac{BEL}{mr}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：用安培力冲量把充电电压 U₀ 变成速度差',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '接上储能器后电流不断衰减，想直接写出速度表达式几乎不可能；立刻启动电磁感应铁律——看到电量/电压变化就写动量定理 $\\sum BIL\\Delta t = BLq = m\\Delta v$！',
        derivation:
          '接 $a$ 达到匀速运动时，反电动势恰好等于电源电动势：$E = BLv_0 \\implies v_0 = \\frac{E}{BL}$。\n' +
          '$t_1$ 时刻切至 $b$ 后，导体棒切割磁感线对储能器充电，所受安培力与运动方向相反。取运动方向为正，由动量定理（累加求和）：\n' +
          '$$-\\sum BIL\\Delta t = mv - mv_0 \\implies -BLq = mv - mv_0$$\n' +
          '当储能器电压达到 $U_0$ 时，充电电荷量为 $q = \\frac{U_0}{k}$，代入得：\n' +
          '$$v = v_0 - \\frac{BLq}{m} = \\frac{E}{BL} - \\frac{BLU_0}{mk}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：分两段结算导体棒焦耳热（切勿漏加速段）',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '题干问的是“从 **$t_0$ 时刻**起到导体棒静止的过程中，**导体棒上**产生的焦耳热”。拆成两段极其干净：加速段回路只有 $r$，减速段是 $R$ 与 $r$ 串联按阻值分配。',
        derivation:
          '• **加速段（$t_0 \\to t_1$）**：回路仅含导体棒电阻 $r$。由动量定理 $\\sum BI_1 L\\Delta t = BLq_1 = mv_0$，得通过的电荷量：\n' +
          '$$q_1 = \\frac{mv_0}{BL} = \\frac{mE}{B^2 L^2}$$\n' +
          '电源做的总功为 $W_E = q_1 E = \\frac{mE^2}{B^2 L^2}$，导体棒获得动能 $\\frac{1}{2}mv_0^2 = \\frac{mE^2}{2B^2 L^2}$，故加速段导体棒产生焦耳热：\n' +
          '$$Q_1 = q_1 E - \\frac{1}{2}mv_0^2 = \\frac{mE^2}{2B^2 L^2}$$\n' +
          '• **减速段（$t_1 \\to$ 静止）**：切至 $c$ 后 $R$ 与 $r$ 串联消耗全部动能，总焦耳热 $Q_{\\text{总}} = \\frac{1}{2}mv_0^2 = \\frac{mE^2}{2B^2 L^2}$，导体棒分得：\n' +
          '$$Q_2 = \\frac{r}{R + r} Q_{\\text{总}} = \\frac{mrE^2}{2(R + r)B^2 L^2}$$\n' +
          '两段相加得导体棒总焦耳热：\n' +
          '$$Q = Q_1 + Q_2 = \\left(1 + \\frac{r}{R + r}\\right)\\frac{mE^2}{2B^2 L^2} = \\frac{(R + 2r)mE^2}{2(R + r)B^2 L^2}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '初态与终态',
        prompt: '$t_0$ 静止瞬间反电动势为多少？一直加速到匀速时，导体棒速度 $v_0$ 满足什么关系？',
      },
      {
        level: 2,
        stage: '冲量转电量',
        prompt: '接储能器 $b$ 后电流随时间变小，用什么定理能绕过电流函数、直接把充电电量 $q = \\frac{U_0}{k}$ 和速度变化联系起来？',
      },
      {
        level: 3,
        stage: '两段算热',
        prompt: '第（3）问必须从 **$t_0$** 算起！先用能量守恒算加速段 $Q_1$（电源总功减动能），再按串联电阻比例算减速段导体棒分到的 $Q_2$。',
      },
    ],
    microVariant: {
      title: '若第（3）问改为问定值电阻 R 上产生的焦耳热',
      statement:
        '其他条件不变，将第（3）问设问改为求从 $t_0$ 时刻起到导体棒静止的过程中，定值电阻 $R$ 上产生的焦耳热 $Q_R$。',
      oralRequirement:
        '请口述：$Q_R$ 是否包含加速段？它等于多少？',
      referenceApproach:
        '加速段开关接在 $a$，定值电阻 $R$ 根本不在回路中（发热量为零）；仅减速段消耗动能 $\\frac{1}{2}mv_0^2$ 时 $R$ 与 $r$ 串联，故 $Q_R = \\frac{R}{R + r}\\cdot\\frac{mE^2}{2B^2 L^2}$。',
    },
  },
  coachScript: {
    openingMessage:
      '2026 湖南第 14 题是经典的“单杆 + 电容类储能器 + 开关切换”，只要用好动量定理转电量和分段能量守恒，非常清爽！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '初始加速度与匀速速度',
        prompt: '接 $a$ 时，$t_0$ 静止瞬间加速度 $a_0$ 是多少？加速到匀速时的速度 $v_0$ 是多少？',
        expectedKeywords: ['BEL/mr', 'E/BL'],
        successFeedback: '稳！$a_0 = \\frac{BEL}{mr}$，匀速收尾时 $v_0 = \\frac{E}{BL}$。',
        diagnostics: {
          missed_condition: '电源内阻不计、导轨电阻不计，接 $a$ 回路电阻只有 $r$。',
          wrong_model: '匀速时反电动势 $BLv_0$ 恰好抵消电源电动势 $E$。',
          tool_conversion_stuck: '$I_0 = E/r$，代入 $a_0 = BI_0 L / m$。',
          calculation_slip: '核对分子分母：$a_0 = \\frac{BEL}{mr}$，$v_0 = \\frac{E}{BL}$。',
        },
      },
      {
        id: 'cp-2',
        title: '接储能器 b 求速度 v',
        prompt: '切至 $b$ 后，由动量定理 $-BLq = mv - mv_0$ 和 $U_0 = kq$，直接写出导体棒速度 $v$。',
        expectedKeywords: ['E/BL', 'BLU', 'mk'],
        successFeedback: '漂亮！$v = \\frac{E}{BL} - \\frac{BLU_0}{mk}$，完美绕开变速电流。',
        diagnostics: {
          missed_condition: '题干给出 $U = kq$，所以电压为 $U_0$ 时电荷量 $q = U_0 / k$。',
          wrong_model: '安培力冲量为 $-BLq$，它等于导体棒动量的变化量 $mv - mv_0$。',
          tool_conversion_stuck: '把 $v_0 = E/(BL)$ 与 $q = U_0/k$ 代进 $v = v_0 - BLq/m$。',
          calculation_slip: '减速过程是减号：$\\frac{E}{BL} - \\frac{BLU_0}{mk}$。',
        },
      },
      {
        id: 'cp-3',
        title: '接电阻 c 全过程导体棒焦耳热 Q',
        prompt: '从 $t_0$ 起算：加速段棒热 $Q_1$ 与减速段棒热 $Q_2$ 相加，最终总焦耳热 $Q$ 是多少？',
        expectedKeywords: ['R+2r', 'R + 2r', '2(R+r)'],
        successFeedback: '满分通关！$Q = \\frac{(R+2r)mE^2}{2(R+r)B^2L^2}$，加速段和串联分热一分没丢！',
        diagnostics: {
          missed_condition: '看清起点是 **$t_0$**（包含加速段），且问的是**导体棒上**的热。',
          wrong_model: '加速段电源总功 $q_1 E = mv_0^2$，一半变动能一半变热 $Q_1 = \\frac{1}{2}mv_0^2$；减速段按 $\\frac{r}{R+r}$ 分热。',
          tool_conversion_stuck: '先写 $Q_1 = \\frac{mE^2}{2B^2L^2}$ 与 $Q_2 = \\frac{r}{R+r}Q_1$ 再相加。',
          calculation_slip: '$1 + \\frac{r}{R+r} = \\frac{R+2r}{R+r}$。',
        },
      },
    ],
    closingSummary: [
      '电磁感应题只要遇到“求充电电压/电量与速度的关系”，首选动量定理 $\\sum BIL\\Delta t = BLq = m\\Delta v$。',
      '电源驱动导体棒从静止到匀速的过程中，电源总功恰好一半转化为动能、一半转化为回路焦耳热。',
      '凡问焦耳热必做两项核对：算哪一段过程（起点终点）、算哪个元件（是否要乘串联阻值占比）。',
    ],
    variantQuestion:
      '如果第（2）问接 $b$ 后一直等到电路中电流彻底变为 $0$，此时储能器最终稳定电压 $U_{\\text{稳}}$ 与导体棒最终速度 $v_{\\text{稳}}$ 满足什么等量关系？请口述。',
  },
}
