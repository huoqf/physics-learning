import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2022_16: GaokaoProblem = {
  id: 'prob-2022-hubei-16',
  subject: 'physics',
  year: 2022,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 16,
  totalScore: 16,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '双滑轮打桩机模型：平衡、碰撞下陷与系统总动能极大值',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-3-5', 'mechanics-8-4', 'mechanics-7-5', 'mechanics-7-6-2'],
  masterModelId: 'model-momentum-collision',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2022年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P20–P23',
  diagramId: 'prob-2022-hubei-16',
  stem:
    '打桩机是基建常用工具。某种简易打桩机模型如图所示，重物 $A$、$B$ 和 $C$ 通过不可伸长的轻质长绳跨过两个光滑的等高小定滑轮连接，$C$ 与滑轮等高（图中实线位置）时，$C$ 到两定滑轮的距离均为 $L$。重物 $A$ 和 $B$ 的质量均为 $m$，系统可以在如图虚线位置保持静止，此时连接 $C$ 的绳与水平方向的夹角为 $60^\\circ$。某次打桩时，用外力将 $C$ 拉到图中实线位置，然后由静止释放。设 $C$ 的下落速度为 $\\sqrt{\\frac{3gL}{5}}$ 时，与正下方质量为 $2m$ 的静止桩 $D$ 正碰，碰撞时间极短，碰撞后 $C$ 的速度为零，$D$ 竖直向下运动 $\\frac{L}{10}$ 距离后静止（不考虑 $C$、$D$ 再次相碰）。$A$、$B$、$C$、$D$ 均可视为质点。\n' +
    '（1）求 $C$ 的质量；\n' +
    '（2）若 $D$ 在运动过程中受到的阻力 $F$ 可视为恒力，求 $F$ 的大小；\n' +
    '（3）撤掉桩 $D$，将 $C$ 再次拉到图中实线位置，然后由静止释放，求 $A$、$B$、$C$ 的总动能最大时 $C$ 的动能。',
  officialAnswer:
    '（1）$\\sqrt{3}m$；\n' +
    '（2）$6.5mg$；\n' +
    '（3）$(4 - 2\\sqrt{3})mgL$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2022 湖北卷解析卷 .docx（P20–P23）+ 公开原卷交叉核对 + 独立动量、机械能与瞬时功率极值验算确认；第（3）问改用纯高中瞬时功率零点法表述，避免解析卷中的超纲工具。',
  targetAnimation: {
    animId: 'anim-light-rod-rope',
    presetParams: {
      m1: 1.0,
      m2: 1.0,
      L: 1.2,
      constraint: 1,
      showParticles: 1,
      theta0: 30,
      v0: 0.0,
      showGravity: 1,
      showTension: 1,
      showResolution: 1,
      showVelocityDecomp: 1,
    },
    presetDescription:
      '载入轻杆/轻绳连接体仿真并切至定滑轮绳连模式，开启速度分解辅助线，直观观察绳端速度投影关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '共点力平衡与滑轮张力',
          textbookModule: '必修一 · 相互作用与平衡',
          coreIdea:
            '系统静止时两侧绳拉力均等于 $mg$，对 $C$ 列竖直平衡 $m_C g = 2T\\sin 60^\\circ$ 直接锁定 $m_C = \\sqrt{3}m$。',
          knowledgeId: 'mechanics-3-5',
        },
        {
          name: '短时正碰动量守恒与动能定理',
          textbookModule: '选择性必修一 · 动量守恒 + 必修二 · 动能定理',
          coreIdea:
            '碰撞时间极短且 $C$ 速度突减时轻绳松弛，$C$、$D$ 系统动量守恒求出 $v_D$；再对 $D$ 下陷列动能定理求阻力 $F$。',
          knowledgeId: 'mechanics-8-4',
        },
        {
          name: '绳端速度分解与系统总动能极大值',
          textbookModule: '必修二 · 机械能守恒与功率',
          coreIdea:
            '由绳端不可伸长约束 $v_A = v_B = v_C\\sin\\beta$，系统总动能增减完全由重力总瞬时功率 $P_{\\text{总}} = m_C g v_C - 2mg v_A$ 的正负决定！',
          knowledgeId: 'mechanics-7-6-2',
          animId: 'anim-light-rod-rope',
          animParams: {
            m1: 1.0,
            m2: 1.0,
            L: 1.2,
            constraint: 1,
            showParticles: 1,
            theta0: 30,
            v0: 0.0,
            showGravity: 1,
            showTension: 1,
            showResolution: 1,
            showVelocityDecomp: 1,
          },
          animLabel: '打开轻绳连接体速度分解动画',
        },
      ],
      stitchingPoints: [
        '第一问给出的平衡位置 $\\beta = 60^\\circ$，恰好就是第三问系统总动能取最大值的临界位置！',
        '用绳端速度关联 $v_A = v_B = v_C\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}v_C$ 完成从“总动能最大值”到“$C$ 的动能占比”的最后分配。',
      ],
      disguises: [
        '第（3）问表面像复杂的三角函数极值题，其实用重力对系统的总功率 $P_{\\text{总}} = mgv_C(\\sqrt{3} - 2\\sin\\beta)$ 一眼看出它在平衡位置 $\\beta = 60^\\circ$ 由正变负！',
      ],
    },
    conditionTable: [
      {
        signal: '系统在连接 $C$ 的绳与水平夹角 $60^\\circ$ 处静止',
        triggeredModel: '共点力平衡 + 绳张力相等',
        hiddenTrap: '两侧绳拉力大小相等均为 $mg$，竖直分力是 $T\\sin 60^\\circ$（别误写成 $\\cos 60^\\circ$）',
        firstAction: '写 $m_C g = 2mg\\sin 60^\\circ \\implies m_C = \\sqrt{3}m$',
      },
      {
        signal: '$C$ 与 $2m$ 桩 $D$ 正碰后速度为零，$D$ 向下运动 $\\frac{L}{10}$ 静止',
        triggeredModel: '动量守恒 + 动能定理',
        hiddenTrap: '算 $D$ 下陷的动能定理时，别漏掉 $D$ 自身重力做的正功 $2mg\\cdot\\frac{L}{10}$',
        firstAction: '写 $m_C v_C = 2m v_D$，再写 $(2mg - F)\\frac{L}{10} = 0 - \\frac{1}{2}(2m)v_D^2$',
      },
      {
        signal: '撤去桩 $D$，求 $A$、$B$、$C$ 总动能最大时 $C$ 的动能',
        triggeredModel: '重力总功率零点 + 速度关联分配',
        hiddenTrap: '绳长不可伸长，故 $v_A = v_B = v_C\\sin\\beta$；$A$、$B$ 上升高度是斜边减直角边 $\\frac{L}{\\cos\\beta} - L$',
        firstAction: '先用总功率 $P_{\\text{总}} = 0$ 锁定 $\\beta = 60^\\circ$，算总动能后再按速度比例分配给 $C$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：静止平衡位置求 C 的质量',
        scorePoint: '4 分',
        derivation:
          '系统在虚线位置保持静止，光滑定滑轮两侧绳拉力相等，均为 $T = mg$。对重物 $C$ 列竖直方向平衡方程：\n' +
          '$$m_C g = 2T\\sin 60^\\circ = 2mg\\cdot\\frac{\\sqrt{3}}{2} \\implies m_C = \\sqrt{3}m$$',
      },
      {
        id: 'step-2',
        title: '第（2）问：碰撞动量守恒与桩下陷动能定理',
        scorePoint: '5 分',
        derivation:
          '碰撞时间极短，竖直方向动量守恒（碰后 $C$ 速度为零）：\n' +
          '$$m_C\\sqrt{\\frac{3gL}{5}} = 2m v_D \\implies v_D = \\frac{3}{2}\\sqrt{\\frac{gL}{5}}$$\n' +
          '对桩 $D$ 向下运动 $\\frac{L}{10}$ 至静止的过程，由动能定理：\n' +
          '$$(2mg - F)\\frac{L}{10} = 0 - \\frac{1}{2}(2m)v_D^2 = -\\frac{9}{20}mgL$$\n' +
          '解得阻力大小为：\n' +
          '$$F = 2mg + 4.5mg = 6.5mg$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手 1：用重力总功率零点锁定总动能极大值位置',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '常规硬写三角函数求最值计算极繁琐。换个物理视角：系统只受重力和内力（绳拉力总功为零），总动能何时最大？就是重力对系统的总瞬时功率刚好由正转负的瞬间！',
        derivation:
          '设某时刻连接 $C$ 的轻绳与水平方向夹角为 $\\beta$，由轻绳不可伸长，将 $C$ 的速度沿绳方向分解得：\n' +
          '$$v_A = v_B = v_C\\sin\\beta$$\n' +
          '整个系统（$A$、$B$、$C$）只有重力做功，总动能变化率等于重力对系统的总瞬时功率：\n' +
          '$$P_{\\text{总}} = m_C g v_C - mg v_A - mg v_B = mg v_C(\\sqrt{3} - 2\\sin\\beta)$$\n' +
          '• 当 $\\beta < 60^\\circ$ 时，$\\sin\\beta < \\frac{\\sqrt{3}}{2}$，$P_{\\text{总}} > 0$，系统总动能持续增大；\n' +
          '• 当 $\\beta > 60^\\circ$ 时，$\\sin\\beta > \\frac{\\sqrt{3}}{2}$，$P_{\\text{总}} < 0$，系统总动能开始减小。\n' +
          '故系统总动能恰好在 $\\beta = 60^\\circ$（即初始虚线平衡位置）达到最大值。',
        extensionNote:
          '亦可用三角辅助角不等式复核：系统总动能 $E_{k\\text{总}} = mgL\\left(2 + \\frac{\\sqrt{3}\\sin\\beta - 2}{\\cos\\beta}\\right)$；令 $k = \\frac{\\sqrt{3}\\sin\\beta - 2}{\\cos\\beta}$，整理得 $\\sqrt{3}\\sin\\beta - k\\cos\\beta = 2 \\le \\sqrt{3 + k^2}$，结合 $k < 0$ 得 $k_{\\max} = -1$（恰好在 $\\beta = 60^\\circ$ 取等），故 $E_{k\\text{总},\\max} = mgL$。',
      },
      {
        id: 'step-4',
        title: '第（3）问胜负手 2：计算最大总动能并按速度比例分配给 C',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '求出最大总动能 $mgL$ 只是半步，题目最终问的是“$C$ 的动能”。利用此时 $\\beta = 60^\\circ$ 的速度关联 $v_A = v_B = \\frac{\\sqrt{3}}{2}v_C$，把总动能拆成 $C$ 与 $A+B$ 的比例即可。',
        derivation:
          '当 $\\beta = 60^\\circ$ 时，$C$ 下降的高度为 $h_C = L\\tan 60^\\circ = \\sqrt{3}L$；单侧绳长由 $L$ 变为 $\\frac{L}{\\cos 60^\\circ} = 2L$，故 $A$、$B$ 各上升 $h_A = h_B = L$。\n' +
          '由系统机械能守恒，此时最大总动能为：\n' +
          '$$E_{k\\text{总},\\max} = m_C g h_C - 2mg h_A = \\sqrt{3}mg(\\sqrt{3}L) - 2mgL = mgL$$\n' +
          '此时有 $v_A = v_B = v_C\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}v_C$，代入总动能表达式：\n' +
          '$$\\frac{1}{2}(\\sqrt{3}m)v_C^2 + 2\\times\\frac{1}{2}m\\left(\\frac{\\sqrt{3}}{2}v_C\\right)^2 = mgL \\implies \\left(\\frac{\\sqrt{3}}{2} + \\frac{3}{4}\\right)mv_C^2 = mgL$$\n' +
          '因此 $C$ 的动能为：\n' +
          '$$E_{kC} = \\frac{1}{2}(\\sqrt{3}m)v_C^2 = \\frac{2}{2 + \\sqrt{3}}mgL = (4 - 2\\sqrt{3})mgL$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '平衡定质量',
        prompt: '在虚线静止位置，跨过光滑定滑轮的两侧绳拉力各等于 $mg$，列 $C$ 的竖直平衡就能求出 $m_C$。',
      },
      {
        level: 2,
        stage: '碰撞与下陷',
        prompt: '第（2）问先用 $C$、$D$ 正碰动量守恒求 $v_D$；再对 $D$ 列动能定理时，别漏掉重力做的正功 $2mg\\cdot\\frac{L}{10}$。',
      },
      {
        level: 3,
        stage: '物理找极值',
        prompt: '第（3）问别急着算复杂函数极值！写出绳端速度关系 $v_A = v_B = v_C\\sin\\beta$，看重力对系统的总功率何时从正变负？',
      },
      {
        level: 4,
        stage: '动能分配',
        prompt: '在 $\\beta = 60^\\circ$ 处算出系统最大总动能 $mgL$ 后，记住 $v_A = v_B = \\frac{\\sqrt{3}}{2}v_C$，把 $C$ 的动能份额拆出来并分母有理化。',
      },
    ],
    microVariant: {
      title: '若将系统静止位置夹角改为 45°',
      statement:
        '其他结构不变，调整 $C$ 的质量使系统在绳与水平夹角为 $45^\\circ$ 处保持静止，仍从与滑轮等高的实线位置由静止释放。',
      oralRequirement:
        '请口述：此时系统总动能最大时的绳角 $\\beta$ 是多少？总动能中 $C$ 占的比例和原题相比变大还是变小？',
      referenceApproach:
        '总动能仍在平衡位置 $\\beta = 45^\\circ$ 最大，此时 $m_C = \\sqrt{2}m$ 且 $v_A = v_B = \\frac{\\sqrt{2}}{2}v_C$，则 $E_{kC} : (E_{kA}+E_{kB}) = \\frac{\\sqrt{2}}{2} : \\frac{1}{2} = \\sqrt{2} : 1$，占比 $\\frac{\\sqrt{2}}{\\sqrt{2}+1} = 2 - \\sqrt{2} \\approx 0.586$，比原题 $4 - 2\\sqrt{3} \\approx 0.536$ 更大。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2022 湖北压轴第 16 题设计得极其巧妙：第（1）问的平衡位置，就是第（3）问总动能最大的地方！我们一步步把它吃透。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求 C 的质量与阻力 F',
        prompt: '先由虚线静止位置（$\\beta = 60^\\circ$）算出 $m_C$，再用正碰动量守恒和动能定理算出桩 $D$ 受到的阻力 $F$。',
        expectedKeywords: ['√3', '6.5'],
        successFeedback: '漂亮！$m_C = \\sqrt{3}m$，阻力 $F = 6.5mg$（注意重力正功别漏）。',
        diagnostics: {
          missed_condition: '绳与水平方向夹角是 $60^\\circ$，且 $D$ 质量是 $2m$、下陷距离 $\\frac{L}{10}$。',
          wrong_model: '竖直平衡为 $m_C g = 2mg\\sin 60^\\circ$；下陷动能定理包含重力和阻力两个力做功。',
          tool_conversion_stuck: '先算 $v_D = \\frac{3}{2}\\sqrt{\\frac{gL}{5}}$，再代入 $(2mg - F)\\frac{L}{10} = -mv_D^2$。',
          calculation_slip: '核对数值：$F = 2mg + 4.5mg = 6.5mg$。',
        },
      },
      {
        id: 'cp-2',
        title: '锁定总动能最大位置与总动能',
        prompt: '撤去桩 $D$，由 $v_A = v_B = v_C\\sin\\beta$ 写出重力总功率，它在哪个角度 $\\beta$ 由正转负？此时最大总动能是多少？',
        expectedKeywords: ['60', 'mgL'],
        successFeedback: '抓住本质了！恰好在平衡位置 $\\beta = 60^\\circ$ 功率为零，总动能最大为 $mgL$！',
        diagnostics: {
          missed_condition: '轻绳不可伸长，沿绳分速度相等：$v_A = v_B = v_C\\sin\\beta$。',
          wrong_model: '总动能变化率等于重力总瞬时功率 $P_{\\text{总}} = mgv_C(\\sqrt{3} - 2\\sin\\beta)$。',
          tool_conversion_stuck: '$\\beta = 60^\\circ$ 时 $C$ 降 $\\sqrt{3}L$，单侧绳长变 $2L$ 所以 $A$、$B$ 各升 $L$。',
          calculation_slip: '$E_{k\\text{总},\\max} = \\sqrt{3}mg(\\sqrt{3}L) - 2mgL = 3mgL - 2mgL = mgL$。',
        },
      },
      {
        id: 'cp-3',
        title: '分配 C 的动能',
        prompt: '在 $\\beta = 60^\\circ$ 时 $v_A = v_B = \\frac{\\sqrt{3}}{2}v_C$，系统最大总动能为 $mgL$，求此时 $C$ 的动能 $E_{kC}$。',
        expectedKeywords: ['4-2√3', '4 - 2√3', '2/(2+√3)'],
        successFeedback: '硬核满分通关！$E_{kC} = \\frac{2}{2+\\sqrt{3}}mgL = (4 - 2\\sqrt{3})mgL$！',
        diagnostics: {
          missed_condition: '此时 $m_C = \\sqrt{3}m$，$m_A = m_B = m$，且两物体同时上升。',
          wrong_model: '速度关系是 $v_A = \\frac{\\sqrt{3}}{2}v_C$，动能和速度平方成正比。',
          tool_conversion_stuck: '算出 $E_{kC} : (E_{kA} + E_{kB}) = \\frac{\\sqrt{3}}{2} : 2\\cdot\\frac{1}{2}\\cdot\\frac{3}{4} = 2 : \\sqrt{3}$。',
          calculation_slip: '分母有理化：$\\frac{2}{2+\\sqrt{3}} = \\frac{2(2-\\sqrt{3})}{4-3} = 4 - 2\\sqrt{3}$。',
        },
      },
    ],
    closingSummary: [
      '连接体系统中“总动能最大”的物理判据就是合外力（往往是重力）总功率由正转负，也就是系统瞬时平衡位置。',
      '绳端速度分解铁律：沿绳方向分速度相等，永远从物体真实合速度出发去投影到绳上。',
      '当系统总动能拆分成单个物体的动能时，优先写动能比值再分母有理化，最不容易算错。',
    ],
    variantQuestion:
      '撤去桩 $D$ 后，当系统总动能达到最大（$\\beta = 60^\\circ$）的瞬间，$A$、$B$、$C$ 的加速度是否同时为零？请口述原因。',
  },
}
