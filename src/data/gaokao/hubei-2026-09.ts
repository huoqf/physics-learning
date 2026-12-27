import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2026_09: GaokaoProblem = {
  id: 'prob-2026-hubei-09',
  subject: 'physics',
  year: 2026,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 9,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '竖直光滑圆环双球反向追及与圆环合力判定',
  topic: 'circular-gravitation',
  topicLabel: '圆周与天体',
  knowledgeIds: ['mechanics-5-5', 'mechanics-5-6', 'mechanics-7-5'],
  masterModelId: 'model-circular-critical',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2026/2026年高考湖北卷物理高考真题（网络 收集版）（原卷版）.docx',
  sourcePages: 'P4',
  diagramId: 'prob-2026-hubei-09',
  stem:
    '如图所示，半径为 $R$、内壁光滑的圆环轨道固定在竖直平面内。初始时刻，质量为 $m$ 的小球甲从圆环内表面最高处以大小为 $v_0 = \\sqrt{2gR}$（$g$ 为重力加速度大小）的水平初速度向右运动，同时质量为 $2m$ 的小球乙从圆环内表面最低处以某一水平初速度向左运动。当甲第一次运动到圆环最低点时，乙恰好第一次运动到圆环最高点。不计空气阻力，下列说法正确的是（　　）\n\n' +
    'A. 乙的初速度大小为 $3\\sqrt{gR}$\n' +
    'B. 甲、乙两小球运动的周期相等\n' +
    'C. 任意时刻两小球的连线均过圆环圆心\n' +
    'D. 任意时刻两小球对圆环作用力的合力均不为零',
  officialAnswer: 'BD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖北原卷版 .docx（P4）与解析版 .docx（P8–P10）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-vertical-circular',
    presetParams: { r: 3, v0: 13.5, m: 1, trackType: 0, showAcceleration: 1 },
    presetDescription:
      '载入竖直圆单面轨仿真（r=3 m 时 √(6gR)≈13.28 m/s，取最低点初速 13.5 m/s 复现“上慢下快且全程不脱轨”的圆周运动与弹力变化）',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '竖直圆周机械能守恒',
          textbookModule: '必修二 · 机械能守恒定律',
          coreIdea:
            '同一光滑竖直圆环内机械能守恒，运动速率分布只与高度有关（与质量无关）：最高点 $\\sqrt{2gR}$、最低点 $\\sqrt{6gR}$。',
          knowledgeId: 'mechanics-7-5',
          animId: 'anim-vertical-circular',
          animParams: { r: 3, v0: 13.5, m: 1, trackType: 0, showAcceleration: 1 },
          animLabel: '打开竖直圆模型动画',
        },
        {
          name: '向心力与牛顿第三定律',
          textbookModule: '必修二 · 竖直圆周运动临界',
          coreIdea:
            '轨道对球的弹力沿径向指向圆心，球对轨道的作用力必沿径向背离圆心；只有两力**共线且等大反向**时合力才可能为零。',
          knowledgeId: 'mechanics-5-6',
        },
      ],
      stitchingPoints: [
        '甲从顶到底与乙从底到顶用时相同，加上两球均沿顺时针方向运动，说明它们的速率-位置曲线完全重合（同位置同速），只是相位差半圈！',
      ],
      disguises: [
        '故意把甲、乙质量设为 $m$ 和 $2m$，迷惑学生去担心周期不同；实际上重力加速度相同，运动学完全与质量无关，而质量差恰恰破坏了上下极点压力的平衡！',
      ],
    },
    conditionTable: [
      {
        signal: '甲从最高点向右、乙从最低点向左同时出发并同时到达对方起点',
        triggeredModel: '运动学时间对称性 + 同向顺时针圆周',
        hiddenTrap: '甲从最高点向右、乙从最低点向左，两球其实是**同为顺时针**运动，不是一顺一逆！',
        firstAction: '由机械能守恒先算甲在最低点的速度 $v_{\\text{低}} = \\sqrt{v_0^2 + 4gR} = \\sqrt{6gR}$',
      },
      {
        signal: '判断任意时刻两球连线是否过圆心（C 项）',
        triggeredModel: '速率“上慢下快”定性比较',
        hiddenTrap: '刚出发的一小段时间内，甲在高处走得慢，乙在低处走得快，转过的圆心角不相等',
        firstAction: '取出发后极短时间 $\\Delta t$，比较两球弧长 $\\Delta s = v\\Delta t$ 即可否掉 C',
      },
      {
        signal: '判断任意时刻两球对圆环作用力的合力是否不为零（D 项）',
        triggeredModel: '矢量合力为零的充要条件（共线 + 等大 + 反向）',
        hiddenTrap: '两球对圆环的力总是沿径向向外，只有在上下极点才共线！',
        firstAction: '只须单独验算上下极点两处共线位置的压力大小差是否非零',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '选项 A、B：利用机械能守恒与对称性定出乙的初速与周期',
        scorePoint: '选项 AB',
        derivation:
          '甲从最高点运动到最低点，由机械能守恒：\n' +
          '$$\\frac{1}{2}mv_0^2 + 2mgR = \\frac{1}{2}mv_{\\text{低}}^2 \\implies v_{\\text{低}} = \\sqrt{2gR + 4gR} = \\sqrt{6gR}$$\n' +
          '两球同沿顺时针方向运动，甲从顶到底的时间等于乙从底到顶的时间，而同一圆环上最高点速率至少为 $\\sqrt{gR}$ 时均可完整绕行；乙的初速度等于甲到达最低点的速率 $\\sqrt{6gR}$（A 错误）。两球完成各自半圈的时间相等，且左右两侧对称，故两球周期相等（B 正确）。',
      },
      {
        id: 'step-2',
        title: '选项 C、D 胜负手：抓“径向力必共线才能抵消”，只算两极点即可锁定 D',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '如果逐个角度算两个力的矢量和，考场上根本算不完！换个角度想：两个非零向量相加为零，必须**先共线、再反向、最后等大**。两球对圆环的作用力永远沿半径向外，所以只有在连线过圆心（上下极点）时才有机会抵消。',
        derivation:
          '① **判断是否共线（C）**：在初始极短时间 $\\Delta t$ 内，甲在最高点附近速率为 $\\sqrt{2gR}$，乙在最低点附近速率为 $\\sqrt{6gR}$，相同时间内弧长不同、转过的圆心角不同，故两球连线不经过圆心（C 错误）。\n' +
          '② **验算唯二共线位置（D）**：\n' +
          '- $t = 0$ 时（甲在顶、乙在底）：$F_{\\text{甲}} = m\\frac{2gR}{R} - mg = mg$（向上），$F_{\\text{乙}} = 2m\\frac{6gR}{R} + 2mg = 14mg$（向下），合力 $13mg \\ne 0$。\n' +
          '- 半周期时（甲在底、乙在顶）：$F_{\\text{甲}} = m\\frac{6gR}{R} + mg = 7mg$（向下），$F_{\\text{乙}} = 2m\\frac{2gR}{R} - 2mg = 2mg$（向上），合力 $5mg \\ne 0$。\n' +
          '其余任意时刻两力既不共线又不为零，矢量合力必然不为零（D 正确）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '用机械能守恒算出甲到达最低点时的速度，注意甲、乙都是沿顺时针方向运动还是反向？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '刚出发的极短时间内，在顶端的甲和在底端的乙谁走得更快？它们的连线还会一直经过圆心吗？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '两球对圆环的作用力合力要为零，必须同时满足共线、反向、等大。算一算在上下极点那两个位置压力差是多少？',
      },
    ],
    microVariant: {
      title: '微变式：若甲、乙质量相等（均为 $m$）',
      statement: '其他条件不变，若乙的质量也改为 $m$，选项 C 和 D 哪些会改变？',
      oralRequirement: '只需口述上下极点合力是否依然不为零。',
      referenceApproach:
        '甲在顶、乙在底时 $F_{\\text{甲}} = mg$（向上），$F_{\\text{乙}} = 7mg$（向下），合力为 $6mg \\ne 0$；连线依然不恒过圆心。故 C、D 结论均不变！',
    },
  },
  coachScript: {
    openingMessage:
      '这道双球竖直圆环题（2026 湖北第 9 题）把机械能和受力巧妙捆在一起。我们先算甲：它从最高点以 $\\sqrt{2gR}$ 滑到最低点时，速度大小是多少？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求最低点速率与周期判断',
        prompt: '甲从顶到底下降 $2R$，速度变为多少？结合对称性，乙的初速和周期各有什么结论？',
        expectedKeywords: ['6gR', '相等'],
        successFeedback: '漂亮！乙初速是 $\\sqrt{6gR}$（所以 A 错），且两球周期相等（B 正确）。',
        diagnostics: {
          missed_condition: '最高点到最低点的高度差是直径 $2R$，不是半径 $R$！',
          wrong_model: '用机械能守恒：$\\frac{1}{2}mv_0^2 + 2mgR = \\frac{1}{2}mv^2$。',
          tool_conversion_stuck: '把 $v_0^2 = 2gR$ 代入，得 $v^2 = 2gR + 4gR = 6gR$。',
          calculation_slip: '核对一下：$\\sqrt{6gR}$ 不是 $3\\sqrt{gR} = \\sqrt{9gR}$ 哦。',
        },
      },
      {
        id: 'cp-2',
        title: '连线过圆心与合力判定',
        prompt: '刚出发时甲慢乙快，连线还会过圆心吗？在甲顶乙底那一刻，两球对圆环的作用力合力是多少？',
        expectedKeywords: ['不会', '13', '不为零'],
        successFeedback: '彻底通关！甲顶乙底时压力差 $14mg - mg = 13mg$，半周期时 $7mg - 2mg = 5mg$，其余时刻不共线，答案锁定 BD！',
        diagnostics: {
          missed_condition: '注意乙的质量是 $2m$，算乙对圆环的压力时别漏掉系数 2！',
          wrong_model: '两个力方向永远沿径向向外，只有共线（上下极点）时才可能抵消为零。',
          tool_conversion_stuck: '最高点 $F_N + mg = m\\frac{v^2}{R}$，最低点 $F_N - mg = m\\frac{v^2}{R}$，再由牛顿第三定律看对圆环的压力。',
          calculation_slip: '乙在底：$2m\\cdot 6g + 2mg = 14mg$；甲在顶：$m\\cdot 2g - mg = mg$。',
        },
      },
    ],
    closingSummary: [
      '第一，同一光滑竖直圆环内机械能守恒，运动速率只由高度决定、与质量无关。',
      '第二，非匀速圆周运动“上慢下快”，两球只有同时处于上下极点时连线才过圆心。',
      '第三，判断两个矢量合力能否为零，先查“共线”把无限多个位置砍成仅剩一两个点，再代入验算。',
    ],
    variantQuestion:
      '如果把乙的质量也改成 $m$（两球质量相同），口述甲顶乙底时圆环所受合力是否会变成零？',
  },
}
