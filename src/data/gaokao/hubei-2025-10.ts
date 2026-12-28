import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2025_10: GaokaoProblem = {
  id: 'prob-2025-hubei-10',
  subject: 'physics',
  year: 2025,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 10,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '正五边形顶点不等量正点电荷在中心的电场叠加',
  topic: 'electrostatics-circuits',
  topicLabel: '静电场与电路',
  knowledgeIds: ['electricity-1-2', 'electricity-1-1'],
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2025年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P9–P10',
  diagramId: 'prob-2025-hubei-10',
  stem:
    '如图所示，在 $xOy$ 平面内有一以 $O$ 点为中心的正五边形，顶点到 $O$ 点的距离为 $R$。在正五边形的顶点上顺时针方向依次固定电荷量为 $q$、$2q$、$3q$、$4q$、$5q$ 的正点电荷，且电荷量为 $3q$ 的电荷在 $y$ 轴正半轴上。静电力常量为 $k$，则 $O$ 点处的电场强度（　　）\n\n' +
    'A. 方向沿 $x$ 轴负方向\n' +
    'B. 方向与 $x$ 轴负方向成 $18^\\circ$ 夹角斜向下\n' +
    'C. 大小为 $\\frac{2kq}{R^2}(\\cos 54^\\circ + \\cos 18^\\circ)$\n' +
    'D. 大小为 $\\frac{2kq}{R^2}(2\\cos 54^\\circ + \\cos 18^\\circ)$',
  officialAnswer: 'AD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025年高考物理试卷（湖北）（解析卷）.docx（P9–P10）+ 公开原卷交叉核对 + 补偿对称法与正交分解独立验算确认。',
  targetAnimation: {
    animId: 'anim-electric-field',
    presetParams: { mode: 0, q: 5, chargeConfig: 0, showFieldLines: 1 },
    presetDescription:
      '载入点电荷电场强度仿真，直观理解点电荷场强公式 E=kq/R² 与矢量叠加法则',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '点电荷电场强度与矢量叠加',
          textbookModule: '必修三 · 静电场及其应用',
          coreIdea:
            '每个顶点电荷在中心 $O$ 处产生场强大小 $E_i = \\frac{kQ_i}{R^2}$，方向沿背离该电荷的连线指向中心 $O$ 另一侧。',
          knowledgeId: 'electricity-1-2',
          animId: 'anim-electric-field',
          animParams: { mode: 0, q: 5, chargeConfig: 0, showFieldLines: 1 },
          animLabel: '打开电场强度叠加仿真',
        },
        {
          name: '对称补偿法（等量正电荷中心场强为零）',
          textbookModule: '必修三 · 静电场及其应用',
          coreIdea:
            '正五边形五个顶点均放等量正电荷 $+3q$ 时，中心 $O$ 点合场强必为零；将本题电荷拆为“全 $+3q$”叠加“剩余电荷”，即可把 5 项瞬间压成两对左右反号对称电荷！',
          knowledgeId: 'electricity-1-1',
        },
      ],
      stitchingPoints: [
        '扣去对称的 $+3q$ 背景后，左侧 $2q$ 变 $-q$、$q$ 变 $-2q$，右侧 $4q$ 变 $+q$、$5q$ 变 $+2q$，顶部 $3q$ 变 $0$——左右对称、符号恰好相反，导致 $y$ 分量全抵消、$x$ 分量全叠加！',
      ],
      disguises: [
        '硬算 5 个矢量的三角函数非常容易算乱符号；利用 $54^\\circ$ 与 $18^\\circ$ 的角度关系（相邻顶点夹角 $72^\\circ$），一眼就能核验是 $2\\cos 54^\\circ + \\cos 18^\\circ$ 而非 $\\cos 54^\\circ + \\cos 18^\\circ$。',
      ],
    },
    conditionTable: [
      {
        signal: '正五边形顶点顺时针固定 $q, 2q, 3q, 4q, 5q$，$3q$ 在 $+y$ 轴',
        triggeredModel: '对称补偿法（全体减去 $3q$）',
        hiddenTrap: '注意**顺时针**排布：顶部 $3q$、右上 $4q$、右下 $5q$、左下 $q$、左上 $2q$',
        firstAction: '五个顶点均减去 $3q$，得到：顶 $0$、右上 $+q$、右下 $+2q$、左下 $-2q$、左上 $-q$',
      },
      {
        signal: '求合场强方向与大小（选项含 $18^\\circ$ 与 $54^\\circ$）',
        triggeredModel: '正五边形中心角 $72^\\circ$ 正交投影',
        hiddenTrap: '左上与右上那对等值反号电荷（$-q$ 与 $+q$）在 $x$ 方向同向叠加产生 $2E_0\\cos 18^\\circ$，左下与右下（$-2q$ 与 $+2q$）产生 $2(2E_0)\\cos 54^\\circ$',
        firstAction: '标出上排连线与 $x$ 轴夹角 $90^\\circ - 72^\\circ = 18^\\circ$，下排连线与 $x$ 轴夹角 $90^\\circ - 36^\\circ = 54^\\circ$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：对称补偿扣去 3q，五电荷变两对反号电荷',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '看到正多边形中心求场强，先找平均值！$1,2,3,4,5$ 的平均数正好是 $3$。把每个顶点都拆成“$3q$ + 剩余电荷”，由于五个 $3q$ 的合场强为零，运算量立刻砍掉大半。',
        derivation:
          '将正五边形顶点电荷等价分解为“五个 $+3q$”与“剩余电荷”叠加。因为五个 $+3q$ 在中心 $O$ 处的合场强为零，故只需求剩余电荷产生的场强：\n' +
          '顶点（$+y$ 轴）：$3q - 3q = 0$；\n' +
          '右上顶点：$4q - 3q = +q$，左上顶点：$2q - 3q = -q$；\n' +
          '右下顶点：$5q - 3q = +2q$，左下顶点：$q - 3q = -2q$。',
      },
      {
        id: 'step-2',
        title: '角度拆解与正交叠加求方向和大小',
        scorePoint: '结果计算',
        derivation:
          '正五边形相邻顶点与中心连线的夹角为 $\\frac{360^\\circ}{5} = 72^\\circ$。因此：\n' +
          '① 上排两顶点连线与 $x$ 轴夹角为 $90^\\circ - 72^\\circ = 18^\\circ$；\n' +
          '② 下排两顶点连线与 $y$ 轴负半轴夹角为 $\\frac{72^\\circ}{2} = 36^\\circ$，故与 $x$ 轴夹角为 $90^\\circ - 36^\\circ = 54^\\circ$。\n' +
          '设 $E_0 = \\frac{kq}{R^2}$。右上 $+q$ 与左上 $-q$ 在 $O$ 点产生的场强大小均为 $E_0$，方向都斜向左下/左上——具体来说，右上 $+q$ 场强指向左下（$-x,-y$），左上 $-q$ 场强指向左上（$-x,+y$），其 $y$ 分量等大反向抵消，$x$ 分量均沿 $-x$ 方向，合场强为 $2E_0\\cos 18^\\circ$（沿 $-x$）。\n' +
          '同理，右下 $+2q$ 与左下 $-2q$ 在 $O$ 点产生的场强大小均为 $2E_0$，其 $y$ 分量抵消，$x$ 分量均沿 $-x$ 方向，合场强为 $2(2E_0)\\cos 54^\\circ = 4E_0\\cos 54^\\circ$（沿 $-x$）。\n' +
          '因此 $O$ 点总场强方向沿 $x$ 轴负方向（A 正确，B 错误），大小为：\n' +
          '$$E = 4E_0\\cos 54^\\circ + 2E_0\\cos 18^\\circ = \\frac{2kq}{R^2}(2\\cos 54^\\circ + \\cos 18^\\circ)$$\n' +
          '故选项 D 正确，C 错误。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '正五边形五个顶点如果都放 $+3q$，中心 $O$ 点合场强是多少？试着把每个顶点的电荷量都减去 $3q$。',
      },
      {
        level: 2,
        stage: '方向判定',
        prompt: '减去 $3q$ 后，右上是 $+q$、左上是 $-q$；右下是 $+2q$、左下是 $-2q$。画一下这四个电荷在 $O$ 点的场强箭头，看看竖直方向是不是全部抵消了？',
      },
      {
        level: 3,
        stage: '几何投影',
        prompt: '相邻顶点中心角是 $72^\\circ$，所以上排连线与 $x$ 轴成 $18^\\circ$，下排连线与 $x$ 轴成 $54^\\circ$。别忘了下排电荷量是 $2q$（右上是 $q$）！',
      },
    ],
    microVariant: {
      title: '微变式：若 5 个电荷顺时针与逆时针互换',
      statement: '保持 $3q$ 在 $y$ 轴正半轴，把五个电荷改为**逆时针**依次固定 $q, 2q, 3q, 4q, 5q$，$O$ 点合场强方向与大小如何变化？',
      oralRequirement: '口述方向改变及大小是否不变。',
      referenceApproach:
        '相当于原图形关于 $y$ 轴镜像翻转，合场强大小仍为 $\\frac{2kq}{R^2}(2\\cos 54^\\circ + \\cos 18^\\circ)$，方向反过来沿 $x$ 轴**正**方向。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2025 湖北多选压轴题用对称补偿法超级丝滑！注意到 $1,2,3,4,5$ 的平均值正好是 $3$，如果每个顶点都减掉 $3q$（因为五个 $3q$ 合场强为 0），剩下的四个电荷分别是多少？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '对称补偿简化电荷',
        prompt: '扣去全顶点 $+3q$ 后，右上、左上、右下、左下四个顶点剩余的电荷量分别是多少？$O$ 点合场强方向指向哪边？',
        expectedKeywords: ['-x', '负'],
        successFeedback: '漂亮！右上 $+q$、左上 $-q$、右下 $+2q$、左下 $-2q$，$y$ 分量全抵消，合场强沿 $x$ 轴负方向（A 正确）。',
        diagnostics: {
          missed_condition: '看清题干是**顺时针**放置：$3q$ 在最上面，顺时针依次是右上 $4q$、右下 $5q$、左下 $q$、左上 $2q$。',
          wrong_model: '正电荷场强背离自身，负电荷场强指向自身。',
          tool_conversion_stuck: '右上 $+q$ 指向左下，左上 $-q$ 指向左上，两者竖直分量抵消、水平分量都向左！',
          calculation_slip: '核对方向：合场强沿 $x$ 轴负方向。',
        },
      },
      {
        id: 'cp-2',
        title: '正交投影求场强大小',
        prompt: '上排（$\\pm q$）与 $x$ 轴成 $18^\\circ$，下排（$\\pm 2q$）与 $x$ 轴成 $54^\\circ$。叠加后总场强选 C 还是 D？最终答案是？',
        expectedKeywords: ['AD'],
        successFeedback: '全部通关！$E = 2(2E_0)\\cos 54^\\circ + 2E_0\\cos 18^\\circ = \\frac{2kq}{R^2}(2\\cos 54^\\circ + \\cos 18^\\circ)$，答案 AD！',
        diagnostics: {
          missed_condition: '注意下排剩余电荷量是 $\\pm 2q$（系数是 $2$），上排是 $\\pm q$（系数是 $1$）。',
          wrong_model: '每对等量异号对称电荷在 $x$ 方向贡献 $2$ 倍单个分量的场强。',
          tool_conversion_stuck: '写出 $2\\cdot\\frac{k(2q)}{R^2}\\cos 54^\\circ + 2\\cdot\\frac{kq}{R^2}\\cos 18^\\circ$ 并提取公因式 $\\frac{2kq}{R^2}$。',
          calculation_slip: '核对选项字母：A 和 D 正确。',
        },
      },
    ],
    closingSummary: [
      '第一，正多边形中心求场强，优先用“对称补偿法”减去平均值，化繁为简。',
      '第二，顺时针与逆时针读图一定要核对每个电荷落在哪个象限。',
      '第三，利用中心角 $72^\\circ$ 确定投影角 $18^\\circ$ 和 $54^\\circ$，提取公因式时盯紧系数 $2$。',
    ],
    variantQuestion: '若保持 $3q$ 在 $+y$ 轴，把电荷改为逆时针放置，口述 $O$ 点合场强方向和大小怎么变？',
  },
}
