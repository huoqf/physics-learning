import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2026_13: GaokaoProblem = {
  id: 'prob-2026-guangdong-13',
  subject: 'physics',
  year: 2026,
  province: '广东',
  paper: '广东卷',
  questionNumber: 13,
  totalScore: 9,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '包装空气垫多气室充气、“跑道”形挤压变形与爆破温度',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-2-1', 'thermodynamics-2-2'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2026年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P10–P11',
  diagramId: 'prob-2026-guangdong-13',
  stem:
    '图（a）所示的空气垫是由多个相连的独立气室构成的包装材料，其简化模型如图（b）。充气前气室内均没有气体，在室温 $T_0$ 下，将压强 $p_0$、体积 $V_0$ 的气体通过单向阀充入 $10$ 个气室（忽略气道内气体），此时每个气室均为圆柱体，横截面半径为 $r$，长度为 $h$。当充气后的气室受到挤压变形时，其横截面变成图（c）所示的“跑道”形（两端是直径为 $d$ 的半圆），且气室长度、横截面周长均保持不变，气室内气体可视为理想气体，充气及挤压变形过程中气体温度始终与室温相同。\n' +
    '（1）求充气后未挤压变形时气室中的压强 $p_1$；\n' +
    '（2）求挤压变形后气室中的压强 $p_2$；\n' +
    '（3）已知气室中的压强超过 $p_c$ 时气室会爆破，若气室经如图（c）所示的挤压变形后，体积不变、室温升高，求气室不爆破的最高室温 $T_c$。',
  officialAnswer:
    '（1）$p_1 = \\frac{p_0 V_0}{10\\pi r^2 h}$；\n' +
    '（2）$p_2 = \\frac{2p_0 V_0}{5\\pi d(4r - d)h}$；\n' +
    '（3）$T_c = \\frac{5\\pi d(4r - d)h p_c T_0}{2p_0 V_0}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 广东卷解析版 .pdf（P8–P9）+ 公开原卷交叉核对 + 独立周长/面积与气体实验定律验算确认（含 d=2r 极限还原检验）。',
  targetAnimation: {
    animId: 'anim-gas-laws',
    presetParams: { mode: 0, T: 300, V: 0.005 },
    presetDescription:
      '载入气体实验定律仿真并置于等温变化（玻意耳定律）模式，直观观察温度不变时体积被挤压减小后压强的反比上升规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '玻意耳定律（等温充气与挤压）',
          textbookModule: '选择性必修三 · 气体的等温变化',
          coreIdea:
            '以充入 $10$ 个气室的总气体为研究对象，温度始终为 $T_0$，充气与挤压变形前后均满足 $p_0 V_0 = p_1 V_1 = p_2 V_2$。',
          knowledgeId: 'thermodynamics-2-1',
          animId: 'anim-gas-laws',
          animParams: { mode: 0, T: 300, V: 0.005 },
          animLabel: '打开气体实验定律动画',
        },
        {
          name: '查理定律（等容升温爆破临界）',
          textbookModule: '选择性必修三 · 理想气体状态方程',
          coreIdea:
            '挤压后气室体积不变、温度升高至最高安全温度 $T_c$ 时压强达到 $p_c$，满足 $\\frac{p_2}{T_0} = \\frac{p_c}{T_c}$。',
          knowledgeId: 'thermodynamics-2-2',
          animId: 'anim-clapeyron',
          animParams: { mode: 0, V: 0.005, T: 300 },
          animLabel: '打开理想气体状态方程动画',
        },
      ],
      stitchingPoints: [
        '用生活化几何条件“跑道形周长与原圆周长相等”把圆柱面积 $\\pi r^2$ 转化为变形后的面积 $S\' = \\frac{\\pi d(4r - d)}{4}$。',
        '用“10 个独立气室总量守恒”把充气初态 $(p_0, V_0, T_0)$ 贯穿第（1）（2）（3）问。',
      ],
      disguises: [
        '“跑道”形截面看似复杂，其实拆成“两端两个直径为 $d$ 的半圆（合为一个整圆）+ 中间一个宽为 $d$、长为 $L$ 的矩形”，并用周长不变一眼消去未知直边长 $L$。',
      ],
    },
    conditionTable: [
      {
        signal: '压强 $p_0$、体积 $V_0$ 充入 $10$ 个圆柱气室，温度均为 $T_0$',
        triggeredModel: '总气体等温玻意耳定律',
        hiddenTrap: '别漏掉气室数量 $10$，总体积是 $10\\pi r^2 h$ 而不是 $\\pi r^2 h$',
        firstAction: '写 $p_0 V_0 = p_1 \\cdot 10\\pi r^2 h$',
      },
      {
        signal: '横截面变“跑道”形（两端直径 $d$ 半圆），周长与长度 $h$ 不变',
        triggeredModel: '几何周长守恒求面积',
        hiddenTrap: '跑道形两端半圆的直径是 $d$（半径是 $\\frac{d}{2}$），面积是 $\\frac{\\pi d^2}{4} + dL$',
        firstAction: '设直边长 $L$，写 $2\\pi r = \\pi d + 2L$ 解出 $L$ 再算 $S\'$',
      },
      {
        signal: '挤压后体积不变、室温升高，压强超过 $p_c$ 爆破',
        triggeredModel: '查理定律',
        hiddenTrap: '压强关系要用挤压后的 $p_2$ 而非未挤压的 $p_1$',
        firstAction: '写 $\\frac{p_2}{T_0} = \\frac{p_c}{T_c}$ 解出 $T_c$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：总气体等温充入 10 个圆柱气室',
        scorePoint: '2 分',
        derivation:
          '充气前气室内真空，充气过程温度不变（均为 $T_0$），$10$ 个圆柱气室的总体积为 $V_1 = 10\\pi r^2 h$。由玻意耳定律：\n' +
          '$$p_0 V_0 = p_1 \\cdot 10\\pi r^2 h \\implies p_1 = \\frac{p_0 V_0}{10\\pi r^2 h}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：由跑道周长守恒算出面积并用 d=2r 检验',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '这题唯一的卡点在于“跑道”形面积化简。两端半圆恰好拼成一个直径为 $d$ 的整圆，利用周长不变解出中间矩形直边长 $L$，最后把 $d = 2r$ 代回检查面积是否还原为 $\\pi r^2$，零出错！',
        derivation:
          '设“跑道”形中间矩形的直边长为 $L$。两端半圆周长之和等于直径为 $d$ 的圆周长 $\\pi d$，由周长不变：\n' +
          '$$2\\pi r = \\pi d + 2L \\implies L = \\pi r - \\frac{\\pi d}{2}$$\n' +
          '变形后单气室横截面积为：\n' +
          '$$S\' = \\frac{\\pi d^2}{4} + dL = \\frac{\\pi d^2}{4} + \\pi dr - \\frac{\\pi d^2}{2} = \\frac{\\pi d(4r - d)}{4}$$\n' +
          '（检验：当 $d = 2r$ 未挤压时，$S\' = \\frac{\\pi(2r)(2r)}{4} = \\pi r^2$，完全自洽。）\n' +
          '变形后总体积为 $V_2 = 10 S\' h = \\frac{5}{2}\\pi d(4r - d)h$。由等温玻意耳定律 $p_0 V_0 = p_2 V_2$ 得：\n' +
          '$$p_2 = \\frac{2p_0 V_0}{5\\pi d(4r - d)h}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问：挤压后等容升温至爆破压强临界',
        scorePoint: '3 分',
        derivation:
          '挤压后体积不变，室温升高至 $T_c$ 时压强恰好达到 $p_c$。由查理定律：\n' +
          '$$\\frac{p_2}{T_0} = \\frac{p_c}{T_c} \\implies T_c = \\frac{p_c}{p_2}T_0 = \\frac{5\\pi d(4r - d)h p_c T_0}{2p_0 V_0}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '充气总量',
        prompt: '充入 $10$ 个独立气室的总气体在压强 $p_0$ 下体积为 $V_0$，未挤压时总体积是多少？直接列玻意耳定律。',
      },
      {
        level: 2,
        stage: '跑道几何',
        prompt: '把“跑道”形拆成一个直径为 $d$ 的圆和中间的矩形，利用周长等于 $2\\pi r$ 先把矩形直边长 $L$ 表示出来。',
      },
      {
        level: 3,
        stage: '极限复核',
        prompt: '算出面积 $S\'$ 后立刻令 $d = 2r$ 检查是否等于 $\\pi r^2$；第（3）问体积不变、压强增大到 $p_c$，套用哪条气体实验定律？',
      },
    ],
    microVariant: {
      title: '若挤压后直径 d 减小为原来的半径 r',
      statement:
        '其他条件不变，将气室挤压至两端半圆直径 $d = r$（即原直径的一半）。',
      oralRequirement:
        '请口述：此时单气室的横截面积变成原来的几分之几？等温气压 $p_2$ 变成 $p_1$ 的多少倍？',
      referenceApproach:
        '将 $d = r$ 代入 $S\' = \\frac{\\pi d(4r - d)}{4}$ 得 $S\' = \\frac{3}{4}\\pi r^2$，面积变为原来的 $\\frac{3}{4}$；由玻意耳定律，等温气压 $p_2 = \\frac{4}{3}p_1$。',
    },
  },
  coachScript: {
    openingMessage:
      '2026 广东热学第 13 题取材自快递空气垫，物理模型其实就是“玻意耳定律 + 查理定律”，核心关卡在于把跑道形面积算准。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求未挤压气压 p₁',
        prompt: '将 $p_0$、$V_0$ 的气体等温充入 $10$ 个半径为 $r$、长为 $h$ 的圆柱气室，求压强 $p_1$。',
        expectedKeywords: ['10πr', '10'],
        successFeedback: '稳！$p_1 = \\frac{p_0 V_0}{10\\pi r^2 h}$，数量 $10$ 没漏。',
        diagnostics: {
          missed_condition: '共有 $10$ 个独立气室，总体积要乘以 $10$。',
          wrong_model: '充气过程温度不变，对总气体使用玻意耳定律 $p_0 V_0 = p_1 V_1$。',
          tool_conversion_stuck: '单个圆柱体体积是 $\\pi r^2 h$，$10$ 个就是 $10\\pi r^2 h$。',
          calculation_slip: '核对表达式：分母是 $10\\pi r^2 h$。',
        },
      },
      {
        id: 'cp-2',
        title: '跑道形面积与 p₂',
        prompt: '跑道两端半圆直径为 $d$，周长不变等于 $2\\pi r$。算出矩形直边长 $L$ 和跑道面积 $S\'$（建议用 $d=2r$ 自检）。',
        expectedKeywords: ['4r-d', '4r - d', 'πd'],
        successFeedback: '太精准了！$S\' = \\frac{\\pi d(4r - d)}{4}$，$d=2r$ 时刚好还原 $\\pi r^2$，从而得出 $p_2 = \\frac{2p_0 V_0}{5\\pi d(4r - d)h}$。',
        diagnostics: {
          missed_condition: '半圆的直径是 $d$（不是半径 $d$）。',
          wrong_model: '周长守恒方程为 $2\\pi r = \\pi d + 2L$，解出 $L$ 再加整圆面积 $\\frac{\\pi d^2}{4}$。',
          tool_conversion_stuck: '$S\' = \\frac{\\pi d^2}{4} + d(\\pi r - \\frac{\\pi d}{2})$，合并同类项即可。',
          calculation_slip: '总体积 $10 S\' h = \\frac{5}{2}\\pi d(4r-d)h$，倒数后系数是 $\\frac{2}{5}$。',
        },
      },
      {
        id: 'cp-3',
        title: '等容升温求最高温度 T_c',
        prompt: '挤压后体积不变、温度从 $T_0$ 升高，压强达 $p_c$ 时爆破，求最高室温 $T_c$。',
        expectedKeywords: ['5πd', 'p_c', 'pc'],
        successFeedback: '满分通关！$T_c = \\frac{5\\pi d(4r-d)h p_c T_0}{2p_0 V_0}$！',
        diagnostics: {
          missed_condition: '是在**挤压变形后**升温，初态压强是 $p_2$ 而非 $p_1$。',
          wrong_model: '体积不变用查理定律 $\\frac{p_2}{T_0} = \\frac{p_c}{T_c}$。',
          tool_conversion_stuck: '直接写成 $T_c = \\frac{p_c}{p_2}T_0$ 再代入 $p_2$ 的倒数。',
          calculation_slip: '核对分子分母：分子是 $5\\pi d(4r-d)h p_c T_0$，分母是 $2p_0 V_0$。',
        },
      },
    ],
    closingSummary: [
      '多气室充气问题统一把全部气体当成一个整体，第一眼就圈出气室总数（如 10 个）。',
      '非规则截面变形优先拆成“圆 + 矩形”，算完面积立刻代回未变形极限（$d=2r$）验算。',
      '判断“不爆破最高温度”时，先确认是在挤压前还是挤压后升温，避免选错初态压强。',
    ],
    variantQuestion:
      '从生活常识看，为什么包装空气垫被挤压变形（体积变小）后，在夏天高温下比未挤压时更容易爆破？请结合查理定律和玻意耳定律用一句话解释。',
  },
}
