import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2026_15: GaokaoProblem = {
  id: 'prob-2026-hunan-15',
  subject: 'physics',
  year: 2026,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 15,
  totalScore: 16,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '轻杆倒下脱离临界、弹性反弹与智能弹射三维分裂',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-5-6', 'mechanics-5-3', 'mechanics-7-5', 'mechanics-8-4'],
  masterModelId: 'model-projectile-motion',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2026年高考物理试卷（湖南）（解析卷）.docx',
  sourcePages: 'P8, P12–P13',
  diagramId: 'prob-2026-hunan-15',
  stem:
    '如图，长为 $L$ 的轻杆竖直放置，上端固定一质量为 $m$ 的小球，下端连接于水平地面上某固定点，杆可绕该点无摩擦转动。小球内部安装了质量不计的智能弹射装置。受轻微扰动后，小球和杆从静止开始一起运动，当两者间弹力为 $0$ 时，小球脱离轻杆，重力加速度为 $g$，不计空气阻力。\n' +
    '（1）求小球接触地面瞬间的速度 $v$ 的大小；\n' +
    '（2）求小球接触地面瞬间的速度与水平面夹角 $\\alpha$ 的正切值；\n' +
    '（3）小球与地面碰撞前后，竖直方向分速度大小相等、方向相反，水平方向分速度相等。碰撞后瞬间，智能弹射装置工作，小球在极短时间内分裂成两部分，两部分速度方向均与小球分裂前瞬间的速度方向成 $\\theta$ 角（$\\theta$ 已知，且 $0 < \\theta < \\alpha$）。设两部分质量之比为 $k$，弹射装置释放的能量为 $E$。\n' +
    '（i）求 $E$ 与 $k$ 的关系；\n' +
    '（ii）当 $E$ 最小时，若分裂后两部分第一次落地时刻相同，求两部分第一次落地点的间距 $d$。',
  officialAnswer:
    '（1）$v = \\sqrt{2gL}$；\n' +
    '（2）$\\tan\\alpha = \\frac{\\sqrt{23}}{2}$；\n' +
    '（3）（i）$E = \\left[\\frac{(1+k)^2}{4k\\cos^2\\theta} - 1\\right]mgL$；（ii）$d = \\frac{8\\sqrt{69}}{9}L\\tan\\theta$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖南卷解析卷 .docx（P8, P12–P13）+ 公开原卷交叉核对 + 独立三维斜抛动量验算确认；注：第（3）（ii）问同时落地须满足三维水平侧向对称分裂（附加速度垂直于原运动竖直平面），已修正本地 .docx 解析中将飞行时间误写为 2v₂sinα/g 的中间步疏漏。',
  targetAnimation: {
    animId: 'anim-oblique-throw',
    presetParams: { v0: 20, angle: 67, g: 9.8, advancedMode: 0 },
    presetDescription:
      '载入斜抛运动仿真（抛射角 67° 近似原题反弹仰角 α = arctan(√23/2) ≈ 67.4°），直观观察斜抛飞行时间与水平射程规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '轻杆圆周脱离临界（弹力为零）',
          textbookModule: '必修二 · 圆周运动与机械能守恒',
          coreIdea:
            '受轻微扰动后绕底端转动，脱离瞬间杆弹力为零，仅重力径向分力提供向心力 $mg\\cos\\beta = m\\frac{v_1^2}{L}$，联立机械能守恒必得经典结论 $\\cos\\beta = \\frac{2}{3}$。',
          knowledgeId: 'mechanics-5-6',
          animId: 'anim-vertical-circular',
          animParams: { r: 3, v0: 10, m: 1, trackType: 0, showAcceleration: 1 },
          animLabel: '打开竖直圆模型动画',
        },
        {
          name: '极短时间分裂动量守恒',
          textbookModule: '选择性必修一 · 动量守恒定律',
          coreIdea:
            '以分裂前速度方向为轴正交分解：垂直方向动量抵消（$kv_1 = v_2$），沿原方向动量守恒（$(km_0 v_1 + m_0 v_2)\\cos\\theta = mv$）。',
          knowledgeId: 'mechanics-8-4',
        },
        {
          name: '三维侧向对称斜抛等时落地',
          textbookModule: '必修二 · 抛体运动',
          coreIdea:
            '两碎块要同时落地且都与原速度成 $\\theta$ 角，分裂附加速度 $\\pm\\vec{u}_\\perp$ 必须沿垂直于原运动竖直平面的水平方向，使两者竖直分速度同为 $v\\sin\\alpha$！',
          knowledgeId: 'mechanics-5-3',
          animId: 'anim-oblique-throw',
          animParams: { v0: 20, angle: 67, g: 9.8, advancedMode: 0 },
          animLabel: '打开斜抛运动动画',
        },
      ],
      stitchingPoints: [
        '轻杆脱离后小球做斜下抛运动，整个过程仅重力做功，落地总速率仍是 $\\sqrt{2gL}$，水平分速度保持脱离瞬间的 $v_{x1}$。',
        '从“同时落地”反向锁死分裂方向必须在三维水平侧向平面内对称分开，从而直接用相对分离速度 $2v\\tan\\theta$ 乘飞行时间得到落点间距。',
      ],
      disguises: [
        '第（3）问故意不明确说出“在水平侧向分裂”，而是通过“两部分速度方向均与原速度成 $\\theta$ 角”和“第一次落地时刻相同”两个条件联立逼出三维空间对称分裂！',
      ],
    },
    conditionTable: [
      {
        signal: '轻杆长 $L$ 无摩擦转动，弹力为 $0$ 时脱离',
        triggeredModel: '竖直圆周脱离临界',
        hiddenTrap: '脱离位置在杆与竖直夹角 $\\cos\\beta = \\frac{2}{3}$ 处；脱离后速度方向是圆弧切线（斜向右下），水平分速度是 $v_1\\cos\\beta$',
        firstAction: '联立 $mgL(1-\\cos\\beta) = \\frac{1}{2}mv_1^2$ 和 $mg\\cos\\beta = m\\frac{v_1^2}{L}$',
      },
      {
        signal: '求落地瞬间速度与水平面夹角 $\\alpha$ 的正切',
        triggeredModel: '全过程机械能守恒 + 勾股分解',
        hiddenTrap: '直接用 $v_y^2 = v^2 - v_{x1}^2$ 算竖直分速度，比再列一段斜下抛位移公式快且不易错',
        firstAction: '算 $v_{x1}^2 = \\frac{8}{27}gL$、$v_y^2 = 2gL - v_{x1}^2 = \\frac{46}{27}gL$，得 $\\tan\\alpha = \\frac{v_y}{v_{x1}}$',
      },
      {
        signal: '分裂质量比 $k$，两速度均与原速度成 $\\theta$ 角',
        triggeredModel: '正交分解动量守恒 + 均值不等式',
        hiddenTrap: '在垂直于原速度的方向上总动量必须为零（$m_1 v_1\\sin\\theta = m_2 v_2\\sin\\theta$）',
        firstAction: '设质量为 $m_0$ 与 $km_0$，列垂直与沿原速度两个动量守恒方程',
      },
      {
        signal: '$E$ 最小时，两部分第一次落地时刻相同',
        triggeredModel: '三维侧向对称分裂斜抛',
        hiddenTrap: '若在原竖直平面内分裂，两仰角分别为 $\\alpha+\\theta$ 与 $\\alpha-\\theta$，竖直分速度不等不可能同时落地！',
        firstAction: '将两碎块速度沿垂直于原运动竖直平面的水平方向对称展开，得 $t = \\frac{2v\\sin\\alpha}{g}$ 和 $d = 2v\\tan\\theta \\cdot t$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：全过程机械能守恒求落地速度大小',
        scorePoint: '2 分',
        derivation:
          '轻杆可无摩擦转动，杆对小球不做功，脱离后不计空气阻力，全过程机械能守恒：\n' +
          '$$mgL = \\frac{1}{2}mv^2 \\implies v = \\sqrt{2gL}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问：脱离临界求 cosβ = 2/3 与落地仰角正切',
        scorePoint: '5 分',
        derivation:
          '设脱离轻杆瞬间杆与竖直方向夹角为 $\\beta$、速率为 $v_1$。此时杆弹力为零，由机械能守恒与向心力方程：\n' +
          '$$mgL(1 - \\cos\\beta) = \\frac{1}{2}mv_1^2, \\quad mg\\cos\\beta = m\\frac{v_1^2}{L}$$\n' +
          '联立解得 $\\cos\\beta = \\frac{2}{3}$、$v_1 = \\sqrt{\\frac{2gL}{3}}$。\n' +
          '脱离后水平方向匀速，故落地水平分速度等于脱离时水平分速度：\n' +
          '$$v_x = v_{x1} = v_1\\cos\\beta = \\frac{2}{3}\\sqrt{\\frac{2gL}{3}} \\implies v_x^2 = \\frac{8}{27}gL$$\n' +
          '结合第（1）问总速度平方 $v^2 = 2gL = \\frac{54}{27}gL$，得落地竖直分速度平方：\n' +
          '$$v_y^2 = v^2 - v_x^2 = \\frac{46}{27}gL \\implies \\tan\\alpha = \\frac{v_y}{v_x} = \\sqrt{\\frac{46}{8}} = \\frac{\\sqrt{23}}{2}$$',
      },
      {
        id: 'step-3',
        title: '第（3）（i）问胜负手：沿分裂前速度正交分解动量守恒',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '不知道分裂平面具体怎么摆也没关系！只要取“分裂前速度 $\\vec{v}$”为坐标轴，垂直轴总动量为零、沿轴总动量等于 $mv$，两式直接锁定 $v_1$、$v_2$ 与释放能量 $E$。',
        derivation:
          '设两部分质量分别为 $m_1 = \\frac{k}{1+k}m$、$m_2 = \\frac{1}{1+k}m$（满足 $m_1/m_2 = k$），分裂后速度大小分别为 $v_1$、$v_2$，与原速度 $\\vec{v}$ 夹角均为 $\\theta$。\n' +
          '垂直于 $\\vec{v}$ 方向动量守恒（对称抵消）：$m_1 v_1\\sin\\theta = m_2 v_2\\sin\\theta \\implies kv_1 = v_2$。\n' +
          '沿 $\\vec{v}$ 方向动量守恒：$(m_1 v_1 + m_2 v_2)\\cos\\theta = mv$。\n' +
          '联立解得：\n' +
          '$$v_1 = \\frac{(1+k)v}{2k\\cos\\theta}, \\quad v_2 = \\frac{(1+k)v}{2\\cos\\theta}$$\n' +
          '弹射装置释放的能量等于分裂前后动能增量：\n' +
          '$$E = \\frac{1}{2}m_1 v_1^2 + \\frac{1}{2}m_2 v_2^2 - \\frac{1}{2}mv^2 = \\left[\\frac{(1+k)^2}{4k\\cos^2\\theta} - 1\\right]mgL$$',
      },
      {
        id: 'step-4',
        title: '第（3）（ii）问胜负手：用三维水平侧向分裂解释“同时落地”',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '$E$ 最小时 $k = 1$（两等质量碎块、等速率 $v_1 = v_2 = \\frac{v}{\\cos\\theta}$）。若在竖直平面内分裂，两仰角为 $\\alpha \\pm \\theta$，竖直分速度不等不可能同时落地！只有沿水平侧向（垂直原运动竖直平面）对称炸开，两者竖直分速度才严格相等。',
        derivation:
          '由 $\\frac{(1+k)^2}{4k} = \\frac{1}{4}\\left(k + \\frac{1}{k} + 2\\right) \\ge 1$，当且仅当 $k = 1$ 时 $E$ 取得最小值（此时 $m_1 = m_2 = \\frac{m}{2}$，$v_1 = v_2 = \\frac{v}{\\cos\\theta}$）。\n' +
          '要使两部分同时落地，两者的初始竖直分速度必须相等，即附加速度 $\\pm\\vec{u}_\\perp$ 必须沿垂直于原运动竖直平面的**水平侧向**方向，大小为 $u_\\perp = v\\tan\\theta$。\n' +
          '此时两者竖直分速度均保持为 $v_{z} = v\\sin\\alpha$，共同飞行时间为：\n' +
          '$$t = \\frac{2v\\sin\\alpha}{g}$$\n' +
          '由 $\\tan\\alpha = \\frac{\\sqrt{23}}{2}$ 得 $\\sin\\alpha = \\sqrt{\\frac{23}{27}} = \\frac{\\sqrt{69}}{9}$。两部分水平侧向相对速度为 $2u_\\perp = 2v\\tan\\theta$，故首次落地点间距为：\n' +
          '$$d = 2v\\tan\\theta \\cdot \\frac{2v\\sin\\alpha}{g} = \\frac{4v^2\\sin\\alpha\\tan\\theta}{g} = \\frac{4(2gL)\\cdot\\frac{\\sqrt{69}}{9}\\tan\\theta}{g} = \\frac{8\\sqrt{69}}{9}L\\tan\\theta$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '脱离临界',
        prompt: '轻杆弹力为零时仅重力径向分力提供向心力，联立机械能守恒求出 $\\cos\\beta$，再算落地总速 $v$ 与脱离水平速 $v_{x1}$。',
      },
      {
        level: 2,
        stage: '勾股求角',
        prompt: '脱离后水平速度不变，直接用 $v_y^2 = v^2 - v_{x1}^2$ 算出落地竖直分速度，比值就是 $\\tan\\alpha$。',
      },
      {
        level: 3,
        stage: '分裂守恒',
        prompt: '设质量为 $m_0$ 和 $km_0$，沿分裂前速度 $\\vec{v}$ 方向和垂直 $\\vec{v}$ 方向各写一条动量守恒，再求动能增量 $E$。',
      },
      {
        level: 4,
        stage: '三维等时',
        prompt: '$k=1$ 时 $E$ 最小。思考：为什么两碎块不能在原竖直平面内分裂？如果沿垂直原平面的水平侧向分开，飞行时间和相对间距各是多少？',
      },
    ],
    microVariant: {
      title: '若题干改成小球固定在光滑圆弧轨道顶部下滑',
      statement:
        '其他条件不变，将轻杆改为半径为 $L$ 的光滑四分之一圆弧凸面轨道，小球仍从最高点受轻微扰动由静止下滑。',
      oralRequirement:
        '请口述：第（1）问落地速度和第（2）问落地仰角 $\\alpha$ 会与轻杆模型完全一样吗？为什么？',
      referenceApproach:
        '完全一样！轻杆在受压脱离前的作用力与光滑凸面轨道支持力同样始终垂直于速度不做功，且脱离条件都是径向弹力为零，因此 $\\cos\\beta = \\frac{2}{3}$、$v = \\sqrt{2gL}$ 与 $\\tan\\alpha = \\frac{\\sqrt{23}}{2}$ 全部相同。',
    },
  },
  coachScript: {
    openingMessage:
      '2026 湖南压轴第 15 题非常有新意：轻杆脱离 + 弹性反弹 + 三维空间分裂！我们一关一关把物理图景看透。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '脱离临界与落地仰角正切',
        prompt: '轻杆长 $L$，弹力为零脱离时 $\\cos\\beta = \\frac{2}{3}$。求落地速度 $v$ 与落地仰角正切 $\\tan\\alpha$。',
        expectedKeywords: ['2gL', '√23/2', '23'],
        successFeedback: '精准！$v = \\sqrt{2gL}$，$v_x^2 = \\frac{8}{27}gL$、$v_y^2 = \\frac{46}{27}gL$，得 $\\tan\\alpha = \\frac{\\sqrt{23}}{2}$。',
        diagnostics: {
          missed_condition: '脱离后水平分速度保持不变，且全过程机械能守恒 $v^2 = 2gL$。',
          wrong_model: '先由 $mg\\cos\\beta = mv_1^2/L$ 结合机械能守恒得 $\\cos\\beta = 2/3$，再算 $v_x = v_1\\cos\\beta$。',
          tool_conversion_stuck: '用 $v_y^2 = v^2 - v_x^2 = \\frac{54-8}{27}gL = \\frac{46}{27}gL$。',
          calculation_slip: '$\\tan\\alpha = \\sqrt{46/8} = \\frac{\\sqrt{23}}{2}$。',
        },
      },
      {
        id: 'cp-2',
        title: '分裂能量 E(k) 与最小值',
        prompt: '两碎块质量比 $k$，速度均与原速度成 $\\theta$ 角。写出 $E$ 关于 $k$ 的表达式，并说明 $k$ 取何值时 $E$ 最小？',
        expectedKeywords: ['(1+k)^2', 'cos', '1'],
        successFeedback: '稳！$E = \\left[\\frac{(1+k)^2}{4k\\cos^2\\theta} - 1\\right]mgL$，由均值不等式在 $k = 1$ 时 $E$ 最小。',
        diagnostics: {
          missed_condition: '两碎块速度方向均与分裂前速度成 $\\theta$ 角。',
          wrong_model: '沿 $\\vec{v}$ 方向动量守恒，垂直 $\\vec{v}$ 方向总动量为零（$kv_1 = v_2$）。',
          tool_conversion_stuck: '解出 $v_1 = \\frac{(1+k)v}{2k\\cos\\theta}$、$v_2 = \\frac{(1+k)v}{2\\cos\\theta}$ 后代入动能增量公式。',
          calculation_slip: '核对极限：$\\theta=0, k=1$ 时 $E = 0$。',
        },
      },
      {
        id: 'cp-3',
        title: '三维同时落地间距 d',
        prompt: '$k=1$ 时要同时落地，附加速度必须沿垂直原竖直平面的水平侧向展开（$u_\\perp = v\\tan\\theta$）。算出落点间距 $d$。',
        expectedKeywords: ['8√69/9', '69', 'tan'],
        successFeedback: '硬核满分通关！飞行时间 $t = \\frac{2v\\sin\\alpha}{g}$，水平侧向相对速 $2v\\tan\\theta$，得 $d = \\frac{8\\sqrt{69}}{9}L\\tan\\theta$！',
        diagnostics: {
          missed_condition: '若在原竖直平面内分裂，竖直分速度不等不可能同时落地；必须是水平侧向对称分裂！',
          wrong_model: '侧向分裂不改变竖直分速度 $v\\sin\\alpha$，共同飞行时间 $t = \\frac{2v\\sin\\alpha}{g}$。',
          tool_conversion_stuck: '由 $\\tan\\alpha = \\frac{\\sqrt{23}}{2}$ 算出 $\\sin\\alpha = \\frac{\\sqrt{69}}{9}$，再乘相对速度 $2v\\tan\\theta$。',
          calculation_slip: '$d = \\frac{4v^2\\sin\\alpha\\tan\\theta}{g} = \\frac{8\\sqrt{69}}{9}L\\tan\\theta$。',
        },
      },
    ],
    closingSummary: [
      '轻杆绕底端无摩擦倒下脱离模型永远导出 $\\cos\\beta = \\frac{2}{3}$，记住这个核心中间结论能省大量排查时间。',
      '反推落地仰角时，用总速度守恒加勾股定理 $v_y^2 = v^2 - v_x^2$ 比硬算斜下抛方程干净得多。',
      '遇到“同角分裂且同时落地”，立刻跳出纸面二维思维，想到垂直于原运动竖直平面的水平侧向对称展开。',
    ],
    variantQuestion:
      '如果第（3）（ii）问要求两碎块是在原运动**竖直平面内**分裂（分别以 $\\alpha+\\theta$ 与 $\\alpha-\\theta$ 飞出），在 $k = 1$ 时它们还会同时落地吗？请口述判断。',
  },
}
