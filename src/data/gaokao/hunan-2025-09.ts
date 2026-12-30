import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2025_09: GaokaoProblem = {
  id: 'prob-2025-hunan-09',
  subject: 'physics',
  year: 2025,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 9,
  totalScore: 5,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '抛物线光滑导轨切割磁感线与微元动量定理求围成面积',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应与交变电流',
  knowledgeIds: ['electricity-4-4', 'electricity-4-5', 'mechanics-8-3'],
  masterModelId: 'model-induction-single-rod',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2025年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P7–P8',
  diagramId: 'prob-2025-hunan-09',
  stem:
    '如图，关于 $x$ 轴对称的光滑导轨固定在水平面内，导轨形状为抛物线，顶点位于 $O$ 点。一足够长的金属杆初始位置与 $y$ 轴重合，金属杆的质量为 $m$，单位长度的电阻为 $r_0$。整个空间存在竖直向上的匀强磁场，磁感应强度为 $B$。现给金属杆一沿 $x$ 轴正方向的初速度 $v_0$，金属杆运动过程中始终与 $y$ 轴平行，且与电阻不计的导轨接触良好。下列说法正确的是（　　）\n\n' +
    'A. 金属杆沿 $x$ 轴正方向运动过程中，金属杆中电流沿 $y$ 轴负方向\n' +
    'B. 金属杆可以在沿 $x$ 轴正方向的恒力作用下做匀速直线运动\n' +
    'C. 金属杆停止运动时，与导轨围成的面积为 $\\frac{mv_0 r_0}{B^2}$\n' +
    'D. 若金属杆的初速度减半，则金属杆停止运动时经过的距离小于原来的一半',
  officialAnswer: 'AC',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖南卷教师版 .pdf（P7–P8）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-induction-single-rod',
    presetParams: {
      startMechanism: 1,
      initialVelocity: 6,
      magneticB: 1,
      resistance: 1,
      rodMass: 0.5,
      railSpacing: 1,
    },
    presetDescription: '载入电磁感应单杆动画（初速度减速模式），对照变轨宽情况下动量定理与扫过面积的关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '右手定则与动生感应电流',
          textbookModule: '选择性必修二 · 感应电动势与导体切割',
          coreIdea: '磁场竖直向上、杆向右运动时，由右手定则判得杆中感应电流沿 $y$ 轴负方向；匀速时接入电阻 $R = L r_0$ 随 $L$ 同步增大。',
          knowledgeId: 'electricity-4-4',
        },
        {
          name: '微元动量定理消去轨宽 L',
          textbookModule: '选择性必修二 · 单杆模型 + 选必一 · 动量定理',
          coreIdea: '在微小时间 $\\Delta t$ 内，$-BI L \\Delta t = m\\Delta v$；代入 $I = \\frac{BLv}{L r_0} = \\frac{Bv}{r_0}$ 得 $-\\frac{B^2 L v\\Delta t}{r_0} = -\\frac{B^2 \\Delta S}{r_0} = m\\Delta v$！',
          knowledgeId: 'electricity-4-5',
          animId: 'anim-induction-single-rod',
          animParams: {
            startMechanism: 1,
            initialVelocity: 6,
            magneticB: 1,
            resistance: 1,
            rodMass: 0.5,
            railSpacing: 1,
          },
          animLabel: '打开电磁感应单杆动画',
        },
      ],
      stitchingPoints: [
        '关键奇迹在于：感应电动势 $E = BLv$ 和接入电阻 $R = Lr_0$ 中的有效长度 $L$ 刚好约掉，使安培力 $F_{\\text{安}} = \\frac{B^2 L v}{r_0}$ 乘 $\\Delta t$ 恰好正比于扫过面积微元 $\\Delta S = Lv\\Delta t$。',
      ],
      disguises: [
        'D 项利用抛物线 $y^2 = 2px$ “越向右越宽”的非线性特征设陷阱：面积减半时，右侧丢掉的半块比左侧宽，故停止位置必然大于原来的一半！',
      ],
    },
    conditionTable: [
      {
        signal: '导轨形状为抛物线，电阻不计；杆单位长度电阻为 $r_0$',
        triggeredModel: '有效长度变化引起 $R = Lr_0$ 同步变化',
        hiddenTrap: '电流 $I = \\frac{BLv}{Lr_0} = \\frac{Bv}{r_0}$ 与 $L$ 无关，但安培力 $F_{\\text{安}} = BIL = \\frac{B^2 Lv}{r_0}$ 仍与 $L$ 成正比',
        firstAction: '先化简 $I$ 和 $F_{\\text{安}}$，检查谁还依赖 $L$',
      },
      {
        signal: '金属杆停止运动时，求与导轨围成的面积 $S$',
        triggeredModel: '微元动量定理全程累加',
        hiddenTrap: '不要误以为轨宽变化就不能用动量定理，凑出 $Lv\\Delta t = \\Delta S$ 即可全程累加',
        firstAction: '列 $-\\frac{B^2}{r_0} L\\Delta x = m\\Delta v$，全程累加得 $-\\frac{B^2 S}{r_0} = 0 - mv_0$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '右手定则判流向与恒力匀速可行性分析',
        scorePoint: '2 分',
        derivation:
          'A. 磁场竖直向上（穿过手心向上），金属杆沿 $x$ 轴正方向运动（拇指指向右），由右手定则可知四指指向 $y$ 轴负方向，故电流沿 $y$ 轴负方向，A 正确。\n' +
          'B. 设某时刻接入导轨的杆长为 $L$，则感应电动势 $E = BLv$，回路总电阻 $R = Lr_0$，电流 $I = \\frac{E}{R} = \\frac{Bv}{r_0}$。安培力大小为：\n' +
          '$$F_{\\text{安}} = BIL = \\frac{B^2 Lv}{r_0}$$\n' +
          '若杆以恒定速度 $v$ 向右匀速运动，随着 $x$ 增大，有效长度 $L$ 不断增大，$F_{\\text{安}}$ 随之增大，因此恒力无法与安培力保持平衡，B 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：取微小时间 Δt 凑出面积微元 ΔS 并全程累加',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '轨宽 $L$ 在变，直接对固定 $L$ 用 $BLq = mv_0$ 会出错！但只要取一小段位移 $\\Delta x$，杆扫过的窄条面积就是 $\\Delta S = L\\Delta x$，把 $-BIL\\Delta t$ 换成 $-\\frac{B^2}{r_0}\\Delta S$，累加起来就是总面积 $S$！',
        derivation:
          'C. 取微小时间 $\\Delta t$，此过程中杆接入导轨长度为 $L\'$、扫过面积为 $\\Delta S = L\'v\\Delta t$、速度变化量为 $\\Delta v$。\n' +
          '由动量定理：\n' +
          '$$-BI\'L\'\\Delta t = m\\Delta v$$\n' +
          '代入 $I\' = \\frac{Bv}{r_0}$ 得：\n' +
          '$$-\\frac{B^2}{r_0}(L\'v\\Delta t) = m\\Delta v \\implies -\\frac{B^2 \\Delta S}{r_0} = m\\Delta v$$\n' +
          '从开始运动到停止，对全过程所有微小时间段累加：\n' +
          '$$-\\frac{B^2 S}{r_0} = 0 - mv_0 \\implies S = \\frac{mv_0 r_0}{B^2}$$\n' +
          '故 C 正确。\n' +
          'D. 若初速度减半，则停止时围成面积减半：$S\' = \\frac{1}{2}S$。因为抛物线导轨越向右开口越宽（$L$ 随 $x$ 增大），在 $[0, x/2]$ 内围成的面积小于在 $[x/2, x]$ 内围成的面积，即 $[0, x/2]$ 的面积小于总面积的一半，所以要凑够 $\\frac{1}{2}S$ 必须走过大于 $\\frac{x}{2}$ 的距离，故 D 错误。\n' +
          '故选 AC。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '化简电流',
        prompt: '导轨电阻不计、金属杆单位长度电阻为 $r_0$，有效长度为 $L$ 时，感应电流 $I = \\frac{BLv}{R}$ 中的 $L$ 能否约掉？',
      },
      {
        level: 2,
        stage: '安培力与面积',
        prompt: '安培力 $F_{\\text{安}} = \\frac{B^2 Lv}{r_0}$ 随 $L$ 怎么变？在一小段时间 $\\Delta t$ 内，$Lv\\Delta t$ 刚好等于什么几何量？',
      },
      {
        level: 3,
        stage: '抛物线面积比较',
        prompt: '初速度减半后总面积 $S\' = S/2$。抛物线越往右越宽，左半段 $[0, x/2]$ 与右半段 $[x/2, x]$ 的面积谁大谁小？',
      },
    ],
    microVariant: {
      title: '微变式：若导轨换成平行导轨（轨宽 L 恒定）',
      statement: '若将抛物线导轨换成间距恒为 $L$ 的平行导轨，其他条件不变，金属杆停下来经过的距离 $x$ 与初速度 $v_0$ 成什么关系？',
      oralRequirement: '口述推导结论与面积表达式。',
      referenceApproach:
        '仍有 $S = Lx = \\frac{mv_0 r_0}{B^2}$，因为 $L$ 为常数，故停下来的距离 $x = \\frac{mv_0 r_0}{B^2 L}$ 与初速度 $v_0$ 成正比，初速度减半则距离恰好减半。',
    },
  },
  coachScript: {
    openingMessage:
      '抛物线导轨切割磁感线是 2025 湖南卷非常漂亮的一道电磁感应多选！先算电流 $I$，你会发现一个惊喜的约分。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判电流方向与安培力表达式',
        prompt: '用右手定则判断杆中电流方向；并写出安培力 $F_{\\text{安}}$ 关于 $B, L, v, r_0$ 的表达式。恒力能使杆匀速吗？',
        expectedKeywords: ['负', '不能', 'B^2Lv/r0'],
        successFeedback: '精准！电流沿 $y$ 轴负方向，$F_{\\text{安}} = \\frac{B^2 Lv}{r_0}$ 随 $L$ 增大，恒力不能匀速（A 对 B 错）。',
        diagnostics: {
          missed_condition: '导轨电阻不计，但金属杆单位长度有电阻 $r_0$，接入电阻 $R = Lr_0$。',
          wrong_model: '电流 $I = \\frac{Bv}{r_0}$ 确实不含 $L$，但安培力 $F_{\\text{安}} = BIL$ 仍含有一个 $L$！',
          tool_conversion_stuck: '右手定则：磁场向上穿手心，拇指沿 $+x$，四指沿 $-y$。',
          calculation_slip: '核对 $F_{\\text{安}} = \\frac{B^2 Lv}{r_0}$。',
        },
      },
      {
        id: 'cp-2',
        title: '微元动量定理求面积与 D 项判断',
        prompt: '利用 $L\'v\\Delta t = \\Delta S$ 全程累加动量定理求出停止时的面积 $S$；初速度减半后距离大于还是小于原来一半？选哪两项？',
        expectedKeywords: ['mv0r0/B^2', '大于', 'AC'],
        successFeedback: '通关！$S = \\frac{mv_0 r_0}{B^2}$，抛物线越向右越宽，面积减半距离大于一半，选 AC！',
        diagnostics: {
          missed_condition: '抛物线在 $x$ 越大处越宽，所以左半段 $[0, x/2]$ 面积小于 $S/2$。',
          wrong_model: '不要用等间距导轨的 $x \\propto v_0$，这里是面积 $S \\propto v_0$！',
          tool_conversion_stuck: '累加 $-\\frac{B^2}{r_0}\\Delta S = m\\Delta v$ 得 $S = \\frac{mv_0 r_0}{B^2}$。',
          calculation_slip: '核对选项字母为 AC。',
        },
      },
    ],
    closingSummary: [
      '第一，遇到“电阻不计的变轨宽导轨 + 均匀电阻杆”，首先化简 $I = \\frac{Bv}{r_0}$，约掉 $L$ 是核心技巧。',
      '第二，微元动量定理中遇到 $L\\Delta x$ 立刻整体识别为扫过面积 $\\Delta S$，累加即得 $S = \\frac{mv_0 r_0}{B^2}$。',
      '第三，初速度减半导致的是“围成面积减半”，再由抛物线越右越宽推出水平距离大于原来的一半。',
    ],
    variantQuestion:
      '如果把抛物线导轨换成向右逐渐收窄的三角形导轨（$L$ 随 $x$ 线性减小），初速度减半时停止距离会大于还是小于原来的一半？',
  },
}
