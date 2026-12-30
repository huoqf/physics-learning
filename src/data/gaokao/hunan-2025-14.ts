import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2025_14: GaokaoProblem = {
  id: 'prob-2025-hunan-14',
  subject: 'physics',
  year: 2025,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 14,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '分压电容器偏转、磁场圆周回返与配速法求最远水平距离',
  topic: 'magnetism-fields',
  topicLabel: '磁场与带电粒子运动',
  knowledgeIds: ['electricity-2-3', 'electricity-1-3', 'electricity-3-3', 'electricity-3-4'],
  masterModelId: 'model-combined-fields',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2025年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P13–P14',
  diagramId: 'prob-2025-hunan-14',
  stem:
    '如图，直流电源的电动势为 $E_0$，内阻为 $r_0$，滑动变阻器 $R$ 的最大阻值为 $2r_0$，平行板电容器两极板水平放置，板间距离为 $d$，板长为 $\\sqrt{3}d$，平行板电容器的右侧存在方向垂直纸面向里的匀强磁场。闭合开关 $S$，当滑片处于滑动变阻器中点时，质量为 $m$ 的带正电粒子以初速度 $v_0$ 水平向右从电容器左侧中点 $a$ 进入电容器，恰好从电容器下极板右侧边缘 $b$ 点进入磁场，随后又从电容器上极板右侧边缘 $c$ 点进入电容器，忽略粒子重力和空气阻力。\n' +
    '（1）求粒子所带电荷量 $q$；\n' +
    '（2）求磁感应强度 $B$ 的大小；\n' +
    '（3）若粒子离开 $b$ 点时，在平行板电容器的右侧再加一个方向水平向右的匀强电场，场强大小为 $\\frac{4\\sqrt{3}E_0}{3d}$，求粒子相对于电容器右侧的最远水平距离 $x_m$。',
  officialAnswer:
    '（1）$q = \\frac{mv_0^2}{E_0}$；（2）$B = \\frac{2E_0}{dv_0}$；（3）$x_m = \\frac{2 + \\sqrt{3}}{2}d$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖南卷教师版 .pdf（P13–P14）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-combined-fields',
    presetParams: { mode: 0, electricE: 300, magneticB1: 0.2, vParticle: 1500 },
    presetDescription: '载入复合场与组合场动画，观察带电粒子在正交电磁场中的运动合成与轨迹',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '闭合电路分压与电容器类平抛',
          textbookModule: '必修三 · 闭合电路欧姆定律与带电粒子偏转',
          coreIdea: '滑动变阻器中点分压 $U = \\frac{r_0}{r_0 + 2r_0}E_0 = \\frac{E_0}{3}$；类平抛水平 $\\sqrt{3}d = v_0 t$、竖直 $\\frac{d}{2} = \\frac{1}{2}at^2$。',
          knowledgeId: 'electricity-1-3',
        },
        {
          name: '磁场匀速圆周弦长几何',
          textbookModule: '选择性必修二 · 带电粒子在匀强磁场中的运动',
          coreIdea: '由弦长 $bc = d$ 与速度偏转角 $\\theta$ 确定轨道半径 $R = \\frac{d/2}{\\cos 30^\\circ} = \\frac{\\sqrt{3}d}{3}$，联立 $qvB = m\\frac{v^2}{R}$ 求 $B$。',
          knowledgeId: 'electricity-3-3',
        },
        {
          name: '正交电磁场配速法（旋轮线分解）',
          textbookModule: '选择性必修二 · 复合场模型',
          coreIdea: '给粒子拆出一个竖直向上的分速度 $v_{y1} = \\frac{E}{B}$ 使洛伦兹力与电场力 $qE$ 抵消；剩余合速度 $\\vec{v}\'$ 在磁场中做匀速圆周运动！',
          knowledgeId: 'electricity-3-4',
          animId: 'anim-combined-fields',
          animParams: { mode: 0, electricE: 300, magneticB1: 0.2, vParticle: 1500 },
          animLabel: '打开复合场与组合场动画',
        },
      ],
      stitchingPoints: [
        '前两问用电路分压 + 类平抛 + 圆周几何锁定 $q$ 与 $B$；第三问把右侧空间变成正交电磁复合场，用“配速法”拆成竖直匀速 + 圆周运动，水平方向只剩圆周运动！',
      ],
      disguises: [
        '电场方向水平向右（而不是常见的竖直方向），导致要抵消向右的电场力必须配一个**竖直向上**的速度分量 $v_{y1}$。',
      ],
    },
    conditionTable: [
      {
        signal: '电动势 $E_0$、内阻 $r_0$、滑阻 $R=2r_0$ 滑片在中点',
        triggeredModel: '闭合电路分压',
        hiddenTrap: '电容器两极板接在滑片与一端之间，分压是总阻值 $3r_0$ 中的 $r_0$，即 $U = \\frac{E_0}{3}$',
        firstAction: '写出 $U = \\frac{r_0}{r_0 + 2r_0}E_0 = \\frac{E_0}{3}$',
      },
      {
        signal: '从 $b$ 进入右侧磁场，又从正上方 $c$ 点（间距 $d$）返回',
        triggeredModel: '磁场圆周几何',
        hiddenTrap: '注意粒子进出边界都是竖直边界，画出速度垂线与 $bc$ 中垂线即可找到圆心',
        firstAction: '求偏角 $\\tan\\alpha = \\frac{v_y}{v_0} = \\frac{\\sqrt{3}}{3} \\implies \\alpha = 30^\\circ$，故 $R = \\frac{d/2}{\\cos 30^\\circ}$',
      },
      {
        signal: '右侧再加水平向右电场 $E = \\frac{4\\sqrt{3}E_0}{3d}$，求最远水平距离 $x_m$',
        triggeredModel: '配速法（洛伦兹力抵消电场力）',
        hiddenTrap: '竖直向上匀速运动不产生水平位移，因此水平最远距离完全由圆周分运动的“矢径旋转”决定！',
        firstAction: '配竖直向上速度 $v_{y1} = \\frac{E}{B}$ 使 $qv_{y1}B = qE$，用剩余速度 $\\vec{v}\' = \\vec{v} - \\vec{v}_{y1}$ 算半径与圆心位置',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：闭合电路分压与类平抛求 q',
        scorePoint: '4 分',
        derivation:
          '滑片处于滑动变阻器中点时，与电容器并联的电阻为 $r_0$，由闭合电路欧姆定律得极板电压：\n' +
          '$$U = \\frac{r_0}{r_0 + 2r_0}E_0 = \\frac{E_0}{3}$$\n' +
          '粒子在电容器内做类平抛运动：\n' +
          '$$\\sqrt{3}d = v_0 t, \\quad \\frac{d}{2} = \\frac{1}{2}\\frac{qU}{md}t^2$$\n' +
          '联立解得：\n' +
          '$$q = \\frac{mv_0^2}{E_0}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问：由 b 点速度与弦长 bc = d 求 B',
        scorePoint: '4 分',
        derivation:
          '由竖直位移 $\\frac{d}{2} = \\frac{v_y}{2}t$ 与水平位移 $\\sqrt{3}d = v_0 t$ 相除得：\n' +
          '$$\\frac{v_y}{v_0} = \\frac{1}{\\sqrt{3}} \\implies v_y = \\frac{\\sqrt{3}}{3}v_0$$\n' +
          '故粒子离开 $b$ 点时速度偏向角（与水平方向夹角）为 $30^\\circ$（与竖直边界夹角为 $60^\\circ$），速度大小：\n' +
          '$$v = \\frac{v_0}{\\cos 30^\\circ} = \\frac{2\\sqrt{3}}{3}v_0$$\n' +
          '粒子在磁场中从 $b$ 逆时针圆周运动至正上方 $c$ 点，弦长 $bc = d$。由几何关系知轨迹半径满足 $R\\cos 30^\\circ = \\frac{d}{2}$，得 $R = \\frac{\\sqrt{3}}{3}d$。\n' +
          '由洛伦兹力提供向心力 $qvB = m\\frac{v^2}{R}$ 解得：\n' +
          '$$B = \\frac{mv}{qR} = \\frac{2E_0}{dv_0}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：配速法消去水平电场力求水平最远距离',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '正电荷受向右的电场力 $qE$，磁场向里。用左手定则试一下：只有给正电荷一个**竖直向上**的分速度 $v_{y1}$，洛伦兹力才水平向左！让它正好抵消 $qE$，剩下的运动就是一个干净的匀速圆周！',
        derivation:
          '为抵消水平向右的电场力 $qE$，引入竖直向上的匀速分速度 $v_{y1}$，满足 $qv_{y1}B = qE$（由左手定则知该洛伦兹力水平向左）：\n' +
          '$$v_{y1} = \\frac{E}{B} = \\frac{\\frac{4\\sqrt{3}E_0}{3d}}{\\frac{2E_0}{dv_0}} = \\frac{2\\sqrt{3}}{3}v_0$$\n' +
          '在 $b$ 点，粒子真实速度为 $v_x = v_0$（向右）、$v_y = -\\frac{\\sqrt{3}}{3}v_0$（向下）。拆去竖直向上的 $v_{y1}$ 后，剩余圆周分运动在 $b$ 点的初速度为：\n' +
          '$$v_x\' = v_0\\text{（向右）}, \\quad v_y\' = v_y - v_{y1} = -\\sqrt{3}v_0\\text{（向下）}$$\n' +
          '合速度大小 $v\' = \\sqrt{v_0^2 + (\\sqrt{3}v_0)^2} = 2v_0$，方向斜向右下方，与竖直向下方向夹角 $\\alpha$ 满足 $\\tan\\alpha = \\frac{v_x\'}{|v_y\'|} = \\frac{1}{\\sqrt{3}}$，即 $\\alpha = 30^\\circ$。\n' +
          '圆周分运动半径为：\n' +
          '$$r = \\frac{mv\'}{qB} = \\frac{m(2v_0)}{\\frac{mv_0^2}{E_0} \\cdot \\frac{2E_0}{dv_0}} = d$$\n' +
          '由于 $\\vec{v}\'$ 斜向右下方与竖直夹角 $30^\\circ$，洛伦兹力斜向右上方与水平夹角 $30^\\circ$，因此圆心在 $b$ 点右上方，其水平坐标为 $x_O = r\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}d$。\n' +
          '因为竖直匀速运动 $v_{y1}$ 不贡献水平位移，粒子相对电容器右侧的最远水平距离为：\n' +
          '$$x_m = x_O + r = r\\cos 30^\\circ + r = \\frac{2 + \\sqrt{3}}{2}d$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '分压与类平抛',
        prompt: '滑阻总阻值 $2r_0$，滑片在中点时电容器两端电压 $U$ 是 $E_0$ 的几分之几？',
      },
      {
        level: 2,
        stage: '圆周半径',
        prompt: '在 $b$ 点速度与水平成 $30^\\circ$（与竖直边界成 $60^\\circ$），由弦长 $bc = d$ 画出圆心，算出半径 $R$。',
      },
      {
        level: 3,
        stage: '配速方向',
        prompt: '电场向右、磁场向里，带正电粒子需要配哪一个方向的分速度 $v_{y1}$ 才能产生向左的洛伦兹力抵消 $qE$？',
      },
      {
        level: 4,
        stage: '圆心定位',
        prompt: '算出剩余速度 $\\vec{v}\' = (v_0, -\\sqrt{3}v_0)$ 与圆半径 $r = d$ 后，圆心在 $b$ 点右侧多远？再加一个 $r$ 就是最远距离！',
      },
    ],
    microVariant: {
      title: '微变式：改求最远位置处粒子的速度大小',
      statement: '在第（3）问情境下，当粒子到达相对于电容器右侧的最远水平位置时，粒子的实际速度大小是多少？',
      oralRequirement: '口述配速合成方法与结果。',
      referenceApproach:
        '水平最远点处圆周分速度恰好竖直向上、大小为 $v\' = 2v_0$，与匀速分速度 $v_{y1} = \\frac{2\\sqrt{3}}{3}v_0$（同向向上）叠加，总速度大小为 $\\left(2 + \\frac{2\\sqrt{3}}{3}\\right)v_0$。',
    },
  },
  coachScript: {
    openingMessage:
      '2025 湖南第 14 题把电路、类平抛、磁场圆周与正交场配速法焊成一道标准压轴训练题！我们一关一关拿下。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求电容器电压与粒子电荷量 q',
        prompt: '滑片在阻值 $2r_0$ 的滑阻中点，电源 $(E_0, r_0)$，先写出电容器电压 $U$，再用类平抛求出 $q$。',
        expectedKeywords: ['E_0/3', 'mv_0^2/E_0'],
        successFeedback: '稳！$U = \\frac{E_0}{3}$，结合 $\\sqrt{3}d = v_0 t$、$\\frac{d}{2} = \\frac{qU}{2md}t^2$ 解得 $q = \\frac{mv_0^2}{E_0}$。',
        diagnostics: {
          missed_condition: '电容器两端接的是滑阻的一半阻值 $r_0$。',
          wrong_model: '总电阻 $R_{\\text{总}} = r_0 + 2r_0 = 3r_0$，故 $U = \\frac{E_0}{3}$。',
          tool_conversion_stuck: '先由水平求 $t = \\frac{\\sqrt{3}d}{v_0}$，再代入竖直位移方程。',
          calculation_slip: '$q = \\frac{mv_0^2}{E_0}$。',
        },
      },
      {
        id: 'cp-2',
        title: '求磁感应强度 B',
        prompt: '$b$ 点速度与水平夹角 $30^\\circ$、速率 $v = \\frac{2\\sqrt{3}}{3}v_0$，圆周弦长 $bc = d$。求半径 $R$ 和磁感应强度 $B$。',
        expectedKeywords: ['2E_0', 'dv_0'],
        successFeedback: '精准！$R = \\frac{\\sqrt{3}}{3}d$，代入 $B = \\frac{mv}{qR}$ 得 $B = \\frac{2E_0}{dv_0}$。',
        diagnostics: {
          missed_condition: '注意是 $R\\cos 30^\\circ = \\frac{d}{2}$ 而不是 $R\\sin 30^\\circ = \\frac{d}{2}$！',
          wrong_model: '在 $b$ 点画速度垂线（与竖直方向成 $30^\\circ$），与 $bc$ 中垂线交点即为圆心。',
          tool_conversion_stuck: '把 $q = \\frac{mv_0^2}{E_0}$ 和 $v$、$R$ 一起代入 $B = \\frac{mv}{qR}$。',
          calculation_slip: '$B = \\frac{2E_0}{dv_0}$。',
        },
      },
      {
        id: 'cp-3',
        title: '配速法求最远水平距离 x_m',
        prompt: '配竖直向上速度 $v_{y1} = \\frac{E}{B} = \\frac{2\\sqrt{3}}{3}v_0$ 后，剩余速度 $\\vec{v}\' = (v_0, -\\sqrt{3}v_0)$ 对应圆半径 $r = d$。算出最远水平距离 $x_m$。',
        expectedKeywords: ['2+√3', '3'],
        successFeedback: '满分通关！圆心水平位置 $r\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}d$，再加半径 $r = d$，得 $x_m = \\frac{2+\\sqrt{3}}{2}d$！',
        diagnostics: {
          missed_condition: '记得最远距离是从右极板算起：$x_m = x_O + r$。',
          wrong_model: '竖直向上匀速分量 $v_{y1}$ 不改变水平坐标。',
          tool_conversion_stuck: '由 $\\vec{v}\'$ 与竖直向下成 $30^\\circ$，知圆心在 $b$ 右上方与水平成 $30^\\circ$ 处。',
          calculation_slip: '$d\\cos 30^\\circ + d = \\frac{2+\\sqrt{3}}{2}d$。',
        },
      },
    ],
    closingSummary: [
      '第一，直流电路驱动电容器偏转，先算准分压比例再进类平抛方程，一步不错。',
      '第二，正交电磁场问题用“配速法”：想抵消哪个方向的电场力，就配出垂直于它与磁场的匀速分速度。',
      '第三，配速后求最远距离时，只需看圆周分运动的圆心坐标加半径 $r$，几何图景一清二楚。',
    ],
    variantQuestion:
      '如果第（3）问所加水平匀强电场方向改为水平向左，为了抵消电场力，配速方向应改成竖直向上还是竖直向下？',
  },
}
