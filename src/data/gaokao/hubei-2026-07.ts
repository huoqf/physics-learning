import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2026_07: GaokaoProblem = {
  id: 'prob-2026-hubei-07',
  subject: 'physics',
  year: 2026,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 7,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '水平导轨正方形区域磁场突变与全过程动量定理求位移',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-3', 'electricity-4-5', 'mechanics-8-3'],
  masterModelId: 'model-induction-single-rod',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2026/2026年高考湖北卷物理高考真题（网络 收集版）（原卷版）.docx',
  sourcePages: 'P3',
  diagramId: 'prob-2026-hubei-07',
  stem:
    '如图所示，固定在水平面内的两足够长平行金属导轨相距 $L$，其左端用导线连接一阻值为 $R$ 的电阻，两导轨间存在垂直于导轨平面向下的匀强磁场，磁感应强度大小为 $B$。质量为 $m$ 的导体棒跨放在两导轨上，导体棒在两导轨间的电阻为 $2R$。导轨上 $a$、$b$、$c$、$d$ 是正方形的四个顶点。导体棒以大小为 $v_0 = \\frac{4B^2L^3}{mR}$ 的初速度从 $ab$ 出发沿导轨向右运动，刚过 $cd$ 后，$abcd$ 区域内磁场的磁感应强度方向不变、大小在极短时间内增大到 $3B$，然后保持不变。导体棒运动过程中始终与导轨垂直，且与导轨接触良好，不计导轨电阻与所有摩擦，导体棒最终静止的位置离初始位置的距离为（　　）\n\n' +
    'A. $9L$\n' +
    'B. $10L$\n' +
    'C. $11L$\n' +
    'D. $12L$',
  officialAnswer: 'B. 10L',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖北原卷版 .docx（P3）与解析版 .docx（P6–P7）+ 公开原卷交叉核对 + 独立物理验算确认（含越过 cd 瞬态安培冲量与同向感生电流检验）。',
  targetAnimation: {
    animId: 'anim-induction-single-rod',
    presetParams: {
      startMechanism: 1,
      initialVelocity: 5.0,
      magneticB: 1.2,
      resistance: 1.5,
      rodMass: 0.2,
      railSpacing: 0.8,
      enableChargeSlot: 1,
    },
    presetDescription:
      '载入电磁感应单杆初速释放模型（开启电荷量槽，直观体会全过程动量定理 BLq = mv₀ 与位移的直接对应关系）',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '法拉第电磁感应定律与电荷量公式',
          textbookModule: '选择性必修二 · 电磁感应',
          coreIdea:
            '只要感应电流方向不反转，通过闭合回路的总电荷量只取决于初末磁通量之差：$q = \\frac{\\Delta\\Phi}{R_{\\text{总}}}$。',
          knowledgeId: 'electricity-4-3',
        },
        {
          name: '动量定理求解变力制动位移',
          textbookModule: '选择性必修一 + 选择性必修二',
          coreIdea:
            '导体棒所受安培力 $F = BIL$ 中的 $B$ 始终是棒所在处的磁场 $B$，对全过程积分即 $-BLq_{\\text{总}} = 0 - mv_0$。',
          knowledgeId: 'electricity-4-5',
          animId: 'anim-induction-single-rod',
          animParams: {
            startMechanism: 1,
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
        '磁场突变发生在导体棒**刚过 $cd$ 后**且仅限于 $abcd$ 区域，所以棒本身处的磁场永远是 $B$！动生与感生电流均沿逆时针方向叠加，总电荷量可直接由全过程磁通量改变量一次写出。',
      ],
      disguises: [
        '极短时间内磁场突增到 $3B$，看似要拆成“过 $cd$ 前、突变瞬间、过 $cd$ 后”三段分别求速度；其实只要验明感生电流与动生电流同向（棒没在突变中倒车），三段可以一口气合并成一次全过程动量定理！',
      ],
    },
    conditionTable: [
      {
        signal: '导轨左端接电阻 $R$，导体棒电阻为 $2R$',
        triggeredModel: '闭合回路总电阻串联',
        hiddenTrap: '极易漏算导体棒内阻 $2R$，误把总电阻写成 $R$',
        firstAction: '写 $R_{\\text{总}} = R + 2R = 3R$',
      },
      {
        signal: '刚过 $cd$ 后，$abcd$ 区域磁场极短时间增至 $3B$',
        triggeredModel: '全过程磁通量变化 $\\Delta\\Phi = \\Phi_{\\text{末}} - \\Phi_{\\text{初}}$',
        hiddenTrap: '一定要验算突变期间感生电流方向与动生电流是否同向，以及棒是否仍在向右运动',
        firstAction: '由楞次定律判感生与动生均逆时针（向左制动），写 $\\Delta\\Phi = 3BL^2 + BL(x - L)$',
      },
      {
        signal: '不计摩擦，求最终静止离初始位置距离 $x$',
        triggeredModel: '动量定理 $-BLq_{\\text{总}} = 0 - mv_0$',
        hiddenTrap: '棒始终在 $cd$ 右侧的 $B$ 磁场中运动，安培力里的磁感应强度是 $B$ 而不是 $3B$',
        firstAction: '联立 $BL\\cdot\\frac{\\Delta\\Phi}{3R} = mv_0$ 解出 $x$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '判向与总磁通量：确认感生、动生同向制动',
        scorePoint: '关键检验',
        derivation:
          '导体棒向右运动时，回路磁通量增加，由楞次定律感应电流为逆时针，棒受向左安培力。\n' +
          '棒刚过 $cd$ 时，$abcd$ 区域内向下的磁场从 $B$ 增至 $3B$，磁通量突变增加 $\\Delta\\Phi_{\\text{感}} = (3B - B)L^2 = 2BL^2$，感生电流同样为逆时针，对棒施加极短的向左冲量。\n' +
          '设棒在过 $cd$ 前减速至 $v_1$，由 $-BL\\frac{BL^2}{3R} = mv_1 - mv_0$ 得 $v_1 = \\frac{11}{12}v_0$；突增 $2BL^2$ 产生的向左冲量为 $BL\\frac{2BL^2}{3R} = \\frac{1}{6}mv_0$，故突变后速度 $v_2 = \\frac{3}{4}v_0 > 0$，棒全程向右单向减速至停。',
      },
      {
        id: 'step-2',
        title: '胜负手：抓“棒所在处磁场恒为 B”，全过程一步动量定理锁死 10L',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '考场上面对“极短时间磁场突变”，最怕慌神去分段逐时刻求速度。其实只要先确认棒没被倒推回去，全过程中切割磁感线并受安培力的导体棒始终待在强度为 $B$ 的区域，把三段的动量定理加起来就是一条干净无比的总方程！',
        derivation:
          '全过程初态磁通量 $\\Phi_{\\text{初}} = 0$；设最终静止位置离初始位置距离为 $x$，末态回路磁通量为：\n' +
          '$$\\Phi_{\\text{末}} = 3BL^2 + BL(x - L) = BL(2L + x)$$\n' +
          '回路总电阻 $R_{\\text{总}} = R + 2R = 3R$，全过程通过的总电荷量为：\n' +
          '$$q_{\\text{总}} = \\frac{\\Delta\\Phi}{R_{\\text{总}}} = \\frac{BL(2L + x)}{3R}$$\n' +
          '因棒始终处于磁感应强度为 $B$ 的区域，全过程动量定理为：\n' +
          '$$-BLq_{\\text{总}} = 0 - mv_0 \\implies \\frac{B^2L^2(2L + x)}{3R} = m\\cdot\\frac{4B^2L^3}{mR}$$\n' +
          '化简得 $2L + x = 12L \\implies x = 10L$（选 B）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先确认两件基础事：回路总电阻是多少 $R$？导体棒刚过 $cd$ 时，它自己所在的磁场强度变了吗？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '导体棒停在离起点距离 $x$ 处时，整个闭合回路（左侧正方形 $abcd$ 加右侧矩形）的总磁通量 $\\Phi_{\\text{末}}$ 是多少？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '把总电荷量 $q = \\frac{\\Delta\\Phi}{3R}$ 代入动量定理 $BLq = mv_0$，解出的 $2L + x = 12L$ 别忘了最后减去 $2L$！',
      },
    ],
    microVariant: {
      title: '微变式：若刚过 $cd$ 后 $abcd$ 区域磁场在极短时间内增至 $5B$',
      statement:
        '其他条件不变，若刚过 $cd$ 后 $abcd$ 区域磁场极短时间内增至 $5B$，棒最终静止位置离初始位置距离变为多少 $L$？（先判断棒会不会倒车）',
      oralRequirement: '只需口述突增产生的 $\\Delta\\Phi$ 变成多少 $BL^2$，以及最终距离 $x$。',
      referenceApproach:
        '突变增量为 $(5B-B)L^2 = 4BL^2$，向左冲量大小为 $\\frac{1}{3}mv_0$，突变后速度 $v_2 = \\frac{11}{12}v_0 - \\frac{1}{3}v_0 = \\frac{7}{12}v_0 > 0$ 仍向右。由 $4L + x = 12L$ 得 $x = 8L$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2026 湖北选择压轴题（第 7 题）其实藏着“一眼看穿”的捷径。你先告诉我：导体棒刚过 $cd$ 后，$abcd$ 区域磁场突增到 $3B$ 时，导体棒**所在位置**的磁场变了吗？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '确认受力磁场与总电阻',
        prompt: '导体棒所在处磁场仍为 $B$，且感应电流始终同向制动。那回路总电阻和最终位置 $x$ 处的总磁通量 $\\Phi_{\\text{末}}$ 各是多少？',
        expectedKeywords: ['3R', '2L+x', '3BL'],
        successFeedback: '非常精准！总电阻 $3R$，$\\Phi_{\\text{末}} = 3BL^2 + BL(x-L) = BL(2L+x)$！',
        diagnostics: {
          missed_condition: '别漏掉导体棒自身电阻 $2R$，总电阻是 $R + 2R = 3R$！',
          wrong_model: '磁通量要分成两块算：正方形 $abcd$（磁场 $3B$，面积 $L^2$）加右边矩形（磁场 $B$，面积 $L(x-L)$）。',
          tool_conversion_stuck: '合并同类项：$3BL^2 + BLx - BL^2 = BL(2L + x)$。',
          calculation_slip: '检查 $3 - 1 = 2$，所以括号里是 $2L + x$。',
        },
      },
      {
        id: 'cp-2',
        title: '全过程动量定理求位移',
        prompt: '代入全过程动量定理 $BL\\cdot\\frac{\\Delta\\Phi}{3R} = mv_0$（其中 $v_0 = \\frac{4B^2L^3}{mR}$），解出距离 $x$ 是多少 $L$？',
        expectedKeywords: ['10'],
        successFeedback: '漂亮通关！$2L + x = 12L \\implies x = 10L$，选 B！',
        diagnostics: {
          missed_condition: '题目问的是“离初始位置的距离 $x$”，不是 $2L + x$！',
          wrong_model: '安培力 $F = BIL$ 中的 $B$ 是导体棒所在处的 $B$，不要错写成 $3B$。',
          tool_conversion_stuck: '等式两边把 $\\frac{B^2L^2}{R}$ 约掉，直接剩 $\\frac{2L+x}{3} = 4L$。',
          calculation_slip: '$3 \\times 4L = 12L$，再减去 $2L$ 得到 $10L$。',
        },
      },
    ],
    closingSummary: [
      '第一，遇到单杆在磁场中减速到停，先想全过程动量定理 $BLq = mv_0$，能绕开复杂的变速过程。',
      '第二，局部区域磁场突变时，先验明感生电流与动生电流是否同向制动、棒是否倒车。',
      '第三，时刻区分“棒所在处的磁场 $B$”（决定安培力）与“变化区域的磁场 $3B$”（决定磁通量 $\\Delta\\Phi$）。',
    ],
    variantQuestion:
      '如果 $abcd$ 区域磁场改为突增到 $5B$，口述最后静止距离 $x$ 会变成多少 $L$？',
  },
}
