import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2026_14: GaokaoProblem = {
  id: 'prob-2026-hubei-14',
  subject: 'physics',
  year: 2026,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 14,
  totalScore: 16,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '匀强电场与半圆无场区外匀强磁场中的周期往返轨迹',
  topic: 'magnetism-fields',
  topicLabel: '磁场与组合场',
  knowledgeIds: [
    'electricity-1-3',
    'electricity-3-3',
    'electricity-3-3-geom',
    'electricity-3-4',
  ],
  masterModelId: 'model-combined-fields',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2026/2026年高考湖北卷物理高考真题（网络 收集版）（原卷版）.docx',
  sourcePages: 'P7–P8',
  diagramId: 'prob-2026-hubei-14',
  stem:
    '如图所示，在 $xOy$ 平面内，$y>0$ 区域存在匀强电场，电场强度大小为 $E$、方向沿 $y$ 轴负方向；在 $y<0$ 区域，有一个以 $O$ 为圆心、$r$ 为半径的半圆形区域，半圆形区域内既无电场也无磁场，半圆形区域外存在匀强磁场，磁场方向垂直于 $xOy$ 平面向里。一质量为 $m$、电荷量为 $q$ 的带正电粒子从坐标为 $\\left(0,\\,\\frac{25}{12}r\\right)$ 的 $M$ 点静止释放，之后从坐标为 $(2r,\\,0)$ 的 $N$ 点第一次射出磁场。不计重力，求：\n' +
    '（1）粒子第一次进入磁场时的速度大小；\n' +
    '（2）磁场的磁感应强度大小；\n' +
    '（3）粒子第二次射出磁场时的位置坐标。',
  officialAnswer:
    '（1）$v_0 = \\sqrt{\\frac{25Eqr}{6m}}$；\n' +
    '（2）$B = \\sqrt{\\frac{8Em}{3qr}}$；\n' +
    '（3）$(0,\\,-r)$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖北原卷版 .docx（P7–P8）与解析版 .docx（P17–P20）+ 公开原卷交叉核对 + 独立物理验算，三问结果与圆弧不撞半圆边界几何检验全部一致。',
  targetAnimation: {
    animId: 'anim-combined-fields',
    presetParams: {
      mode: 0,
      electricE: 300,
      magneticB1: 0.5,
      magneticB2: 1.0,
      vParticle: 1500,
    },
    presetDescription:
      '载入电场+磁场组合场仿真（示意演示粒子在电场加速与磁场圆周偏转间的衔接，非半圆无场区原几何）',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '匀强电场直线加速与类斜抛',
          textbookModule: '必修三 · 带电粒子在匀强电场中的运动',
          coreIdea:
            '第一段从静止竖直向下加速 $qEy_M = \\frac{1}{2}mv_0^2$；从 $N$ 点斜左上射回电场后做类竖直上抛 + 水平匀速，往返时间 $t = \\frac{2v_y}{a}$。',
          knowledgeId: 'electricity-1-3',
          animId: 'anim-charge-in-efield',
          animParams: { U: 150, v0: 15, q: 2, isAC: 0 },
          animLabel: '打开匀强电场偏转动画',
        },
        {
          name: '匀强磁场圆周运动与弦长勾股几何',
          textbookModule: '选择性必修二 · 带电粒子在磁场中的运动',
          coreIdea:
            '粒子竖直穿过无场半圆到达 $(0,-r)$ 后才进入磁场，圆心 $C_1(R,-r)$；由出射点 $N(2r,0)$ 与勾股定理得 $R = \\frac{5}{4}r$，恰好构成 3-4-5 直角三角形。',
          knowledgeId: 'electricity-3-3-geom',
          animId: 'anim-charge-in-bfield',
          animParams: { mode: 0, boundaryType: 2, bDirection: 1, v: 12, B: 1.2, showGeometry: 1 },
          animLabel: '打开磁场边界偏转动画',
        },
      ],
      stitchingPoints: [
        '“无场半圆”把第一段入磁点从原点 $(0,0)$ 推到了 $(0,-r)$，从而在第一段轨迹的水平弦长与竖直高度上构造出精确的 3-4-5 比例。',
        '出射角 $\\cos\\theta = \\frac{r}{R} = \\frac{4}{5}$ 把磁场圆周与电场类斜抛焊在一起，使水平射程正好等于 $-4r$，从而把粒子精准送到 $N$ 点的镜像点 $(-2r, 0)$。',
      ],
      disguises: [
        '用看起来奇怪的分数 $\\frac{25}{12}r$ 当纵坐标，其实是为了最后和 $\\frac{4}{5} \\times \\frac{3}{5} = \\frac{12}{25}$ 完美约分，把水平位移凑成整数 $-4r$！',
        '第（3）问问“第二次**射出磁场**的位置坐标”，而非“回到 $x$ 轴的坐标”，专门诱骗学生忽略下半圆无场区边界 $(0,-r)$。',
      ],
    },
    conditionTable: [
      {
        signal: '从 $M\\left(0, \\frac{25}{12}r\\right)$ 静止释放，$y>0$ 电场沿 $-y$ 方向',
        triggeredModel: '匀强电场加速（动能定理）',
        hiddenTrap: '粒子到达 $O(0,0)$ 后速度不立即进磁场，而是先匀速穿过半径为 $r$ 的无场半圆',
        firstAction: '列 $qE\\cdot\\frac{25}{12}r = \\frac{1}{2}mv_0^2$ 求出进入磁场前的速率 $v_0$',
      },
      {
        signal: '半圆内无电无磁，从 $N(2r,0)$ 第一次射出磁场',
        triggeredModel: '洛伦兹力提供向心力 + 圆心定位勾股定理',
        hiddenTrap: '极易误把 $O(0,0)$ 当作入磁点而错写圆心为 $(R,0)$',
        firstAction: '标出真正入磁点 $P(0,-r)$，设圆心 $C_1(R,-r)$，写 $(2r-R)^2 + r^2 = R^2$',
      },
      {
        signal: '求第二次射出磁场时的位置坐标',
        triggeredModel: '类斜抛对称射程 + 镜像圆弧边界相交检验',
        hiddenTrap: '一定要验算粒子第二次进入磁场后先撞到半圆边界 $(0,-r)$，而不是继续转完半圆到 $x$ 轴',
        firstAction: '在 $N(2r,0)$ 分解速度 $v_x = -\\frac{4}{5}v_0$、$v_y = \\frac{3}{5}v_0$，算回到 $x$ 轴的位移 $\\Delta x$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：匀强电场加速与无场区匀速衔接',
        scorePoint: '4 分',
        derivation:
          '粒子在 $y>0$ 区域仅受沿 $y$ 轴负方向的电场力，加速度 $a = \\frac{qE}{m}$。\n' +
          '到达 $O(0,0)$ 后进入无电场、无磁场的半圆区域，沿 $-y$ 方向做匀速直线运动，故从 $P(0,-r)$ 首次进入磁场时的速度与到达 $O$ 点时相同。由动能定理：\n' +
          '$$qE\\cdot\\frac{25}{12}r = \\frac{1}{2}mv_0^2 \\implies v_0 = \\sqrt{\\frac{25Eqr}{6m}}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手 1：找准入磁点 $(0,-r)$，用勾股定理定出 3-4-5 圆弧',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '看到半圆内“既无电场也无磁场”，最关键的是顺着粒子轨迹往下走完那段直线——它真正受到洛伦兹力的起点不是 $O(0,0)$，而是 $P(0,-r)$！只要把圆心写在 $(R,-r)$ 并连向出射点 $N(2r,0)$，直角三角形立刻现形。',
        derivation:
          '粒子在 $P(0,-r)$ 沿 $-y$ 方向进入向里磁场，由左手定则洛伦兹力向右，粒子做逆时针圆周运动，圆心必在 $P$ 点右侧的 $C_1(R,-r)$ 处。\n' +
          '因 $N(2r,0)$ 在轨迹圆上，$|C_1N| = R$：\n' +
          '$$(2r - R)^2 + r^2 = R^2 \\implies 4r^2 - 4rR + r^2 = 0 \\implies R = \\frac{5}{4}r$$\n' +
          '轨迹检验：圆心 $C_1\\left(\\frac{5}{4}r,\\,-r\\right)$。粒子从 $P(0,-r)$ 以竖直向下速度入磁后沿逆时针方向运动，实际经过的弧段（圆心角从 $180^\\circ$ 增至约 $413^\\circ$ 到达 $N$）上各点到 $O$ 的距离除起点 $P$ 外均大于 $r$，故途中不会提前再次进入无场半圆（轨迹圆上落在无场半圆内的另一小段位于入磁点后方，粒子并不经过）。\n' +
          '由洛伦兹力提供向心力 $qv_0B = m\\frac{v_0^2}{R}$，代入 $v_0$ 与 $R$：\n' +
          '$$B = \\frac{mv_0}{qR} = \\frac{m}{q\\cdot\\frac{5}{4}r}\\sqrt{\\frac{25Eqr}{6m}} = \\sqrt{\\frac{8Em}{3qr}}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手 2：算出类斜抛水平位移 $-4r$，抓准关于 $y$ 轴镜像对称',
        scorePoint: '7 分',
        isDecisiveMove: true,
        motivation:
          '粒子从 $N(2r,0)$ 斜飞进电场后，轨迹和速度看似复杂，但只要先利用 3-4-5 三角形写出 $v_x, v_y$，再用竖直上抛对称性算出滞空时间，题干开头那个别扭的分数 $\\frac{25}{12}$ 就会奇迹般约掉，直接把粒子送回 $y$ 轴的另一侧对称点！',
        derivation:
          '在 $N(2r,0)$ 处，半径向量 $\\overrightarrow{C_1N} = \\left(\\frac{3}{4}r,\\, r\\right)$，它与竖直方向夹角满足 $\\sin\\theta = \\frac{3}{5}$、$\\cos\\theta = \\frac{4}{5}$。切线方向（逆时针）与 $x$ 轴负方向夹角为 $\\theta$，故速度分量为：\n' +
          '$$v_x = -v_0\\cos\\theta = -\\frac{4}{5}v_0, \\qquad v_y = v_0\\sin\\theta = \\frac{3}{5}v_0$$\n' +
          '粒子在 $y>0$ 区域做类斜抛运动，再次落回 $x$ 轴的时间为：\n' +
          '$$t = \\frac{2v_y}{a} = \\frac{6mv_0}{5qE}$$\n' +
          '水平位移为：\n' +
          '$$\\Delta x = v_x t = -\\frac{4}{5}v_0 \\cdot \\frac{6mv_0}{5qE} = -\\frac{24}{25}\\cdot\\frac{mv_0^2}{qE}$$\n' +
          '代入 $\\frac{mv_0^2}{qE} = \\frac{25}{6}r$，得 $\\Delta x = -4r$。因此粒子第二次进入磁场的坐标为 $N\'(2r - 4r,\\,0) = (-2r,\\,0)$，且此时速度为 $v_x\' = -\\frac{4}{5}v_0$、$v_y\' = -\\frac{3}{5}v_0$（与第一次离开磁场时关于 $y$ 轴镜像对称）。\n' +
          '由左手定则，第二次在磁场中洛伦兹力指向右下方，圆心位于 $C_2\\left(-\\frac{5}{4}r,\\,-r\\right)$，轨迹半径仍为 $R = \\frac{5}{4}r$。该圆弧与第一次磁场轨迹关于 $y$ 轴严格对称，粒子顺着逆时针圆弧向右下方运动时，首先抵达下半圆无场区边界点 $(0,\\,-r)$ 并在此处离开磁场（此时速度方向竖直向上）。\n' +
          '故粒子第二次射出磁场时的位置坐标为 $(0,\\,-r)$。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '粒子从 $M$ 释放穿过原点 $O$ 后，下半圆内部有磁场吗？它第一次受到洛伦兹力的位置坐标是什么？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '圆心 $C_1$ 位于 $(R,-r)$，出射点是 $N(2r,0)$。利用 $|C_1N| = R$ 列勾股方程，看看 $R$ 是 $r$ 的多少倍？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '在 $N$ 点把 $v_0$ 分解成 $v_x, v_y$ 后算出回到 $x$ 轴的落点。注意这个落点横坐标和 $+2r$ 有什么几何关系？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '第二次在磁场中画出的圆弧和第一段关于 $y$ 轴对称吗？按逆时针方向走，它会先碰到哪条磁场边界？',
      },
    ],
    microVariant: {
      title: '微变式：释放高度改为 $y_M = \\frac{25}{6}r$（变为原高度 2 倍）',
      statement:
        '其他条件不变，若把释放点改为 $M\'\\left(0,\\,\\frac{25}{6}r\\right)$，仍要粒子从 $N(2r,0)$ 首次射出磁场，问磁场 $B$ 要怎么变？第二次进入磁场的落点坐标会变成哪里？',
      oralRequirement:
        '只需口述：① $v_0$ 与 $B$ 各变成原来的多少倍；② 水平位移 $\\Delta x$ 变成多少。',
      referenceApproach:
        '高度加倍使 $v_0$ 变为 $\\sqrt{2}$ 倍；因几何路径不变、$R$ 仍为 $\\frac{5}{4}r$，故 $B$ 也变为 $\\sqrt{2}$ 倍。而在电场中 $\\Delta x \\propto v_0^2 \\propto y_M$，故水平位移变为 $-8r$，二次入磁点移至 $(-6r, 0)$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2026 湖北第 14 题把“无场半圆 + 磁场圆弧 + 电场类斜抛”扣得非常精巧。我们先盯住粒子出发后的第一段：你先判断它第一次真正进入磁场时的坐标是多少？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '定位入磁点与速度',
        prompt: '粒子从 $M(0,\\frac{25}{12}r)$ 静止释放，穿过无场半圆后首次进磁场的坐标是什么？到达时的速度 $v_0$ 表达式？',
        expectedKeywords: ['0', '-r', '25', '6'],
        successFeedback: '找准了！无场半圆内做匀速直线运动，入磁点是 $P(0,-r)$，$v_0 = \\sqrt{\\frac{25Eqr}{6m}}$。',
        diagnostics: {
          missed_condition: '再读一遍题干：$y<0$ 有个半径为 $r$ 的半圆既无电场也无磁场，粒子到了 $O(0,0)$ 还要继续往下飞多远？',
          wrong_model: '在 $y>0$ 电场中只用动能定理 $qEy_M = \\frac{1}{2}mv_0^2$，半圆内不受力速度不变。',
          tool_conversion_stuck: '把 $\\frac{25}{12}r \\times 2$ 化简一下，得到 $\\frac{25}{6}r$。',
          calculation_slip: '核对系数：$2 \\times \\frac{25}{12} = \\frac{25}{6}$，不是 $\\frac{25}{24}$ 哦。',
        },
      },
      {
        id: 'cp-2',
        title: '勾股定理求半径 R',
        prompt: '粒子在 $(0,-r)$ 向下进向里磁场，从 $N(2r,0)$ 射出。设圆心 $(R,-r)$，用勾股定理算出 $R$ 是多少 $r$？',
        expectedKeywords: ['5/4', '1.25', '5r/4'],
        successFeedback: '非常漂亮！$(2r-R)^2 + r^2 = R^2$ 解出 $R = \\frac{5}{4}r$，经典的 3-4-5 直角三角形！',
        diagnostics: {
          missed_condition: '用左手定则判一下正电荷向下进向里磁场，圆心在 $(0,-r)$ 的右边，坐标是 $(R,-r)$。',
          wrong_model: '不要把 $(0,0)$ 当入磁点！入磁点是 $(0,-r)$，出射点是 $(2r,0)$，两点到圆心距离都等于 $R$。',
          tool_conversion_stuck: '展开 $(2r-R)^2 + r^2 = R^2$，两边的 $R^2$ 会直接消掉！',
          calculation_slip: '展开后是 $4r^2 - 4rR + r^2 = 0$，即 $4R = 5r$。',
        },
      },
      {
        id: 'cp-3',
        title: '类斜抛水平位移与对称出射',
        prompt: '在 $N$ 点速度满足 $\\cos\\theta=\\frac{4}{5}, \\sin\\theta=\\frac{3}{5}$。粒子飞回 $x$ 轴时水平位移 $\\Delta x$ 是多少？第二次射出磁场在哪一点？',
        expectedKeywords: ['-4r', '-2r', '0', '-r'],
        successFeedback: '满分通关！$\\Delta x = -4r$ 把粒子送到 $(-2r,0)$，由 $y$ 轴镜像对称，它恰好从 $(0,-r)$ 再次射出磁场！',
        diagnostics: {
          missed_condition: '题干问的是“第二次射出磁场”，粒子会先撞上无场半圆的边界 $(0,-r)$。',
          wrong_model: '从 $N$ 点飞入 $y>0$ 后是类斜抛运动，往返时间 $t = \\frac{2v_y}{a}$，水平匀速。',
          tool_conversion_stuck: '先写 $\\Delta x = -\\frac{4}{5}v_0 \\cdot \\frac{2\\cdot\\frac{3}{5}v_0}{qE/m}$，再把第（1）问的 $\\frac{mv_0^2}{qE}=\\frac{25}{6}r$ 代入！',
          calculation_slip: '核对系数：$-\\frac{24}{25} \\times \\frac{25}{6}r = -4r$，所以二次入磁点是 $2r - 4r = -2r$。',
        },
      },
    ],
    closingSummary: [
      '第一，遇到“无场区 + 磁场”，务必沿直线走到真正受到洛伦兹力的边界点再找圆心。',
      '第二，题干中看似别扭的分数 $\\frac{25}{12}r$，往往是出题人为了和 3-4-5 角度因子约分凑整数留下的暗号。',
      '第三，求射出磁场位置时，一定要把轨迹与所有磁场边界（包括内凹无场半圆）逐一比对，善用对称性大幅省算力。',
    ],
    variantQuestion:
      '如果把释放点高度加倍到 $\\frac{25}{6}r$，同时仍要粒子从 $N(2r,0)$ 射出，口述磁场 $B$ 和二次入磁点坐标怎么变？',
  },
}
