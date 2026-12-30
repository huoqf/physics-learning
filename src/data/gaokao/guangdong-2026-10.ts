import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2026_10: GaokaoProblem = {
  id: 'prob-2026-guangdong-10',
  subject: 'physics',
  year: 2026,
  province: '广东',
  paper: '广东卷',
  questionNumber: 10,
  totalScore: 6,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '长方体电子磁谱仪三侧面偏转的磁场圆周几何半径与动量动能',
  topic: 'magnetism-fields',
  topicLabel: '磁场与粒子运动',
  knowledgeIds: ['electricity-3-3', 'electricity-3-3-geom'],
  masterModelId: 'model-cyclotron-magnetic',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2026年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P6–P7',
  diagramId: 'prob-2026-guangdong-10',
  stem:
    '如图是一种长方体电子磁谱仪结构示意图，磁谱仪内存在磁感应强度大小为 $B$、方向垂直底面向上的匀强磁场，磁场区域长为 $a$、宽为 $b$。电子束中有三个电子通过准直器后垂直左侧面沿边缘进入磁场，偏转后分别到达磁谱仪三个侧面，与边缘的距离分别为 $x_1$、$x_2$ 和 $x_3$，电子电荷量为 $-e$、质量为 $m$，不考虑相对论效应，下列说法正确的有（　　）\n\n' +
    'A. 电子 $1$ 的动能比电子 $3$ 的大\n' +
    'B. 电子 $1$ 在磁场中的运动时间为 $\\frac{\\pi m}{eB}$\n' +
    'C. 电子 $2$ 的动能为 $\\frac{e^2 B^2 (x_2^2 + b^2)^2}{8mb^2}$\n' +
    'D. 电子 $3$ 的动量大小为 $\\frac{eB(x_3^2 + a^2)}{2x_3}$',
  officialAnswer: 'BCD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 广东卷教师版 .pdf（P6–P7）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-charge-in-bfield',
    presetParams: {
      mode: 0,
      boundaryType: 1,
      q: 1,
      m: 1,
      v: 12,
      B: 1.2,
      bDirection: 1,
      showGeometry: 1,
      showArc: 1,
    },
    presetDescription: '载入带电粒子在匀强磁场中运动仿真，观察双边界偏转轨迹的圆心定位与勾股求半径方法',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '洛伦兹力提供向心力与周期公式',
          textbookModule: '选择性必修二 · 带电粒子在匀强磁场中的运动',
          coreIdea: '由 $evB = m\\frac{v^2}{R}$ 得 $R = \\frac{mv}{eB} = \\frac{p}{eB}$，$E_k = \\frac{p^2}{2m} = \\frac{e^2 B^2 R^2}{2m}$，$T = \\frac{2\\pi m}{eB}$。',
          knowledgeId: 'electricity-3-3',
          animId: 'anim-charge-in-bfield',
          animParams: {
            mode: 0,
            boundaryType: 1,
            q: 1,
            m: 1,
            v: 12,
            B: 1.2,
            bDirection: 1,
            showGeometry: 1,
            showArc: 1,
          },
          animLabel: '打开磁场中粒子运动动画',
        },
        {
          name: '矩形磁场圆周几何勾股模型',
          textbookModule: '选择性必修二 · 磁场圆周几何模型',
          coreIdea: '粒子垂直左侧面沿前边缘射入，圆心必在左侧面上（距入射点 $R$）；对出射点直接列勾股方程即可解出 $R_2$、$R_3$。',
          knowledgeId: 'electricity-3-3-geom',
        },
      ],
      stitchingPoints: [
        '将立体长方体磁谱仪俯视投影为长 $a$、宽 $b$ 的矩形，三条轨迹共享同一个几何约束——圆心均落在左侧面上！',
      ],
      disguises: [
        '立体透视图容易让人看晕边长归属：电子 $2$ 打在后侧面上，到左侧面距 $x_2$、距前边缘 $b$；电子 $3$ 打在右侧面上，到左侧面距 $a$、距前边缘 $x_3$。',
      ],
    },
    conditionTable: [
      {
        signal: '电子垂直左侧面沿前边缘射入，磁场竖直向上',
        triggeredModel: '左手定则定圆心位置',
        hiddenTrap: '忘记电子带负电（$-e$）把圆心画到矩形外侧',
        firstAction: '俯视矩形坐标系：入射点 $(0, 0)$，圆心在 $(0, R)$',
      },
      {
        signal: '电子 $1$ 回到左侧面（半圆）',
        triggeredModel: '圆心角 $180^\\circ$，时间 $t_1 = \\frac{T}{2}$',
        hiddenTrap: '误以为半径小则动能大',
        firstAction: '直接写 $t_1 = \\frac{\\pi m}{eB}$，并比较 $R_1 < R_3$ 排 A',
      },
      {
        signal: '电子 $2$ 打在 $(x_2, b)$，电子 $3$ 打在 $(a, x_3)$',
        triggeredModel: '两点距离等于半径列勾股方程',
        hiddenTrap: '把 $a$ 与 $b$ 的位置代反',
        firstAction: '写 $(b - R_2)^2 + x_2^2 = R_2^2$ 和 $(R_3 - x_3)^2 + a^2 = R_3^2$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '俯视建系定圆心，判别 A、B',
        scorePoint: '基础定位',
        derivation:
          '将底面俯视建立直角坐标系：以电子入射点为原点 $(0, 0)$，前边缘向右为 $x$ 轴（长 $a$），左侧面向上为 $y$ 轴（宽 $b$）。\n' +
          '电子带负电向右射入、磁场竖直向上，由左手定则洛伦兹力指向 $+y$ 方向（向后偏转），因此所有电子的圆心均在左侧面 $y$ 轴上的 $(0, R)$ 处。\n' +
          'A．由 $evB = m\\frac{v^2}{R}$ 得 $v = \\frac{eBR}{m}$、$E_k = \\frac{e^2 B^2 R^2}{2m}$。由图知 $R_1 < R_3$，故 $E_{k1} < E_{k3}$，A 错误。\n' +
          'B．电子 $1$ 垂直左侧面射入并垂直返回左侧面，圆心角为 $180^\\circ$，运动时间为半个周期：\n' +
          '$$t_1 = \\frac{T}{2} = \\frac{\\pi m}{eB}$$\n' +
          '故 B 正确。',
      },
      {
        id: 'step-2',
        title: '胜负手：统一用圆心到出射点勾股方程解出 R₂、R₃（判 C、D）',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '立体的磁谱仪只要俯视拍平，圆心坐标永远是 $(0, R)$！把电子 $2$ 的落点 $(x_2, b)$ 和电子 $3$ 的落点 $(a, x_3)$ 直接代进圆方程，不用费劲找辅助三角形就能一次算对！',
        derivation:
          'C．电子 $2$ 到达后侧面坐标 $(x_2, b)$，与圆心 $(0, R_2)$ 距离为 $R_2$：\n' +
          '$$x_2^2 + (b - R_2)^2 = R_2^2 \\implies R_2 = \\frac{x_2^2 + b^2}{2b}$$\n' +
          '代入动能公式得：\n' +
          '$$E_{k2} = \\frac{e^2 B^2 R_2^2}{2m} = \\frac{e^2 B^2 (x_2^2 + b^2)^2}{8mb^2}$$\n' +
          '故 C 正确。\n' +
          'D．电子 $3$ 到达右侧面坐标 $(a, x_3)$，与圆心 $(0, R_3)$ 距离为 $R_3$：\n' +
          '$$a^2 + (R_3 - x_3)^2 = R_3^2 \\implies R_3 = \\frac{x_3^2 + a^2}{2x_3}$$\n' +
          '代入动量公式 $p = mv = eBR$ 得：\n' +
          '$$p_3 = eBR_3 = \\frac{eB(x_3^2 + a^2)}{2x_3}$$\n' +
          '故 D 正确。故选 BCD。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '俯视拍平',
        prompt: '把立体长方体拍平成长 $a$、宽 $b$ 的矩形，入射点在左下角 $(0,0)$，圆心一定在哪条边上？',
      },
      {
        level: 2,
        stage: '电子 1 判 A、B',
        prompt: '电子 $1$ 半径最小且转了半圈回到左侧面，它的动能比电子 $3$ 大还是小？运动时间是多少？',
      },
      {
        level: 3,
        stage: '统一圆方程',
        prompt: '电子 $2$ 落点为 $(x_2, b)$，电子 $3$ 落点为 $(a, x_3)$，它们到圆心 $(0, R)$ 的距离都等于 $R$，分别展开求 $R_2$ 和 $R_3$。',
      },
    ],
    microVariant: {
      title: '微变式：若电子恰从右上角 (a, b) 飞出',
      statement: '若某电子恰好打在磁场区域右上角（$x_2 = a$，$x_3 = b$），求其轨道半径 $R$ 的表达式。',
      oralRequirement: '口述将 $x_2 = a$ 或 $x_3 = b$ 代入 $R_2$ 或 $R_3$ 后的对称结果。',
      referenceApproach:
        '代入得 $R = \\frac{a^2 + b^2}{2b}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道压轴多选题是经典的“矩形磁场拍平大法”：电子从 $(0, 0)$ 垂直左侧面进入，所有圆心都在左侧面 $(0, R)$ 上。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别 A 和 B',
        prompt: '电子 $1$ 的半径比电子 $3$ 小，且绕行半圈回到左侧面。A 对吗？电子 $1$ 运动时间 $t_1$ 是多少？',
        expectedKeywords: ['错', 'πm', 'eB'],
        successFeedback: '稳！半径越小动能越小（A 错）；半圈时间 $t_1 = \\frac{\\pi m}{eB}$（B 对）。',
        diagnostics: {
          missed_condition: '电子 $1$ 从左侧面进、左侧面出，正好转过 $180^\\circ$。',
          wrong_model: '$E_k = \\frac{e^2 B^2 R^2}{2m}$，$R$ 越小动能越小。',
          tool_conversion_stuck: '周期 $T = \\frac{2\\pi m}{eB}$，半周期除以 $2$。',
          calculation_slip: '$t_1 = \\frac{\\pi m}{eB}$，A 错 B 对。',
        },
      },
      {
        id: 'cp-2',
        title: '求 R₂、R₃ 并确认答案',
        prompt: '电子 $2$ 到 $(x_2, b)$、电子 $3$ 到 $(a, x_3)$，列勾股方程解出 $R_2$ 和 $R_3$，选出最终答案。',
        expectedKeywords: ['BCD'],
        successFeedback: '满分通关！$R_2 = \\frac{x_2^2 + b^2}{2b}$、$R_3 = \\frac{x_3^2 + a^2}{2x_3}$，C、D 全对，答案是 BCD！',
        diagnostics: {
          missed_condition: '注意电子 $2$ 到前边缘的距离是 $b$，电子 $3$ 到左侧面的距离是 $a$。',
          wrong_model: '圆心在 $(0, R)$，直接写 $x^2 + (y - R)^2 = R^2$ 展开消掉 $R^2$。',
          tool_conversion_stuck: '再代入 $p = eBR$ 与 $E_k = \\frac{p^2}{2m}$ 逐个核对。',
          calculation_slip: '正确多选题答案为 BCD。',
        },
      },
    ],
    closingSummary: [
      '第一，立体磁场轨迹题第一时间做俯视投影，把长方体拍平成平面矩形。',
      '第二，垂直边界入射时圆心就在入射边界上 $(0, R)$，直接套 $x^2 + (y - R)^2 = R^2$ 通用方程最省心。',
      '第三，牢记磁场动量与动能两把快刀：$p = eBR$，$E_k = \\frac{e^2 B^2 R^2}{2m}$。',
    ],
    variantQuestion:
      '如果某个电子恰好打在磁场底面的右上角 $(a, b)$，口述它的轨道半径 $R$ 等于多少？',
  },
}
