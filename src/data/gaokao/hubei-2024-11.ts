import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2024_11: GaokaoProblem = {
  id: 'prob-2024-hubei-11',
  subject: 'physics',
  year: 2024,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 11,
  totalScore: 7,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '激光测量半圆柱体玻璃砖折射率实验',
  topic: 'thermodynamics-optics',
  topicLabel: '光学实验：测定玻璃折射率',
  knowledgeIds: ['experiment-3-3', 'optics-1-2'],
  masterModelId: 'model-optics-refraction',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2024年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P10–P12',
  diagramId: 'prob-2024-hubei-11',
  stem:
    '某同学利用激光测量半圆柱体玻璃砖的折射率，具体步骤如下：\n① 平铺白纸，用铅笔画两条互相垂直的直线 $AA\'$ 和 $BB\'$，交点为 $O$。将半圆柱体玻璃砖的平直边紧贴 $AA\'$，并使其圆心位于 $O$ 点，画出玻璃砖的半圆弧轮廓线，如图（a）所示。\n② 将一细激光束沿 $CO$ 方向以某一入射角射入玻璃砖，记录折射光线与半圆弧的交点 $M$。\n③ 拿走玻璃砖，标记 $CO$ 光线与半圆弧的交点 $P$。\n④ 分别过 $M$、$P$ 作 $BB\'$ 的垂线 $MM\'$、$PP\'$，$M\'$、$P\'$ 是垂足，并用米尺分别测量 $MM\'$、$PP\'$ 的长度 $x$ 和 $y$。\n⑤ 改变入射角，重复步骤②③④，得到多组 $x$ 和 $y$ 的数据。根据这些数据作出 $y\\text{-}x$ 图像，如图（b）所示。\n\n（1）关于该实验，下列说法正确的是______（单选，填标号）。\nA. 入射角越小，误差越小\nB. 激光的平行度好，比用插针法测量更有利于减小误差\nC. 选择圆心 $O$ 点作为入射点，是因为此处的折射现象最明显\n（2）根据 $y\\text{-}x$ 图像，可得玻璃砖的折射率为______（保留三位有效数字）。\n（3）若描画的半圆弧轮廓线半径略大于玻璃砖的实际半径，则折射率的测量结果______（填“偏大”“偏小”或“不变”）。',
  officialAnswer: '（1）B；（2）1.57（1.56～1.58 均可）；（3）不变',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '2024 年湖北高考物理第 11 题，经文档页面渲染逐页核阅本地 2024 湖北卷解析卷 .docx（P10–P12）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-experiment-refraction',
    presetParams: { theta1: 45, n: 1.57 },
    presetDescription: '载入测定玻璃折射率实验演示：观察入射角、折射角与正弦比值',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '光的折射定律',
          textbookModule: '选择性必修一 · 光',
          coreIdea: '光从空气斜射入玻璃时 $n = \\frac{\\sin i}{\\sin r}$，利用同圆半径 $R$ 把三角函数直接化成垂线长度比 $n = \\frac{y}{x}$。',
          knowledgeId: 'optics-1-2',
        },
        {
          name: '测定玻璃折射率实验与误差分析',
          textbookModule: '选择性必修一 · 光（必做实验）',
          coreIdea: '激光束沿半径方向从圆弧面射出时不发生二次折射，保证了即使轮廓圆画大，光线仍沿同一径向直线交于大圆。',
          knowledgeId: 'experiment-3-3',
          animId: 'anim-experiment-refraction',
          animParams: { theta1: 45, n: 1.57 },
          animLabel: '打开测折射率实验动画',
        },
      ],
      stitchingPoints: [
        '将教材“插针法 + 量角器”升级为“激光 + 半圆几何 + 直尺测垂距作线性图像”，消去角度测量与反三角查表误差。',
      ],
      disguises: [
        '第（3）问故意设“半圆弧轮廓线画大了”，利用学生对“尺子偏大”的直觉诱导错填“偏大”或“偏小”。',
      ],
    },
    conditionTable: [
      {
        signal: '激光从圆心 $O$ 射入半圆柱体玻璃砖',
        triggeredModel: '圆弧出射处垂直界面，无二次折射',
        hiddenTrap: '选圆心 $O$ 不是因为“折射最明显”，而是为了确保光线沿半径直达圆弧、垂直射出不再偏折',
        firstAction: '第（1）问锁定 B（激光平行度好减小误差）',
      },
      {
        signal: '图（b）为 $y\\text{-}x$ 图像，且 $y = PP\'$、$x = MM\'$',
        triggeredModel: '斜率 $k = \\frac{y}{x} = \\frac{R\\sin i}{R\\sin r} = n$',
        hiddenTrap: '注意读准纵轴量程 $0$–$45\\,\\text{mm}$、横轴量程 $0$–$30\\,\\text{mm}$，取离原点远且压在网格线上的点求斜率',
        firstAction: '读取 $(28, 44)$ 计算 $n = \\frac{44}{28} \\approx 1.57$',
      },
      {
        signal: '描画的半圆弧轮廓线半径略大于玻璃砖实际半径',
        triggeredModel: '相似三角形比例不变性',
        hiddenTrap: '光线离开真实圆弧后沿径向直线传播，不会拐弯，与大轮廓圆交点仍给出完全相同的 $\\sin i$ 与 $\\sin r$',
        firstAction: '写出 $n = \\frac{R\'\\sin i}{R\'\\sin r} = \\frac{y}{x}$，得出“不变”',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '实验原理与操作判断（第 1 问）',
        scorePoint: '2 分',
        derivation:
          'A．入射角过小时，折射角也过小，$x$、$y$ 长度太短，相对测量误差反而增大，A 错误。\nB．激光具有良好的方向性与平行度，能精准确定光路，比人工插针法更能减小定线误差，B 正确。\nC．选择圆心 $O$ 作为入射点是为了使折射光线沿玻璃砖半径方向垂直于圆弧面射出，从而不发生二次偏折，而非此处折射最明显，C 错误。故选 B。',
      },
      {
        id: 'step-2',
        title: '胜负手：由几何定义化出 $n = \\frac{y}{x}$ 并从图（b）取斜率（第 2 问）',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '题目没有用量角器，而是量了两条到法线 $BB\'$ 的垂线长度 $x$ 和 $y$。因为 $P$ 和 $M$ 都在以 $O$ 为圆心、半径为 $R$ 的同一圆弧上，它们的正弦值除以同一个 $R$ 会瞬间约掉，所以斜率就是折射率本身！',
        derivation:
          '设所画半圆弧轮廓半径为 $R$，入射角为 $i$、折射角为 $r$，由图（a）几何关系有：\n$$\\sin i = \\frac{PP\'}{OP} = \\frac{y}{R},\\quad \\sin r = \\frac{MM\'}{OM} = \\frac{x}{R}$$\n代入折射定律得：\n$$n = \\frac{\\sin i}{\\sin r} = \\frac{y}{x}$$\n即 $y\\text{-}x$ 图像的斜率等于玻璃砖的折射率 $n$。由图（b）拟合直线过原点 $(0, 0)$ 及格点 $(28\\,\\text{mm},\\,44\\,\\text{mm})$，可得：\n$$n = \\frac{44}{28} \\approx 1.57$$',
      },
      {
        id: 'step-3',
        title: '轮廓半径画大时的误差分析（第 3 问）',
        scorePoint: '2 分',
        derivation:
          '光线从圆心 $O$ 射入后，到达玻璃砖真实圆弧面时沿半径方向垂直界面射出，不发生第二次折射，将继续沿原来的半径直线向外传播。因此无论所画轮廓圆半径 $R\'$ 略大于真实半径 $R$ 多少，光线交点 $M$ 与 $P$ 仍在同心圆 $R\'$ 上，满足：\n$$y\' = R\'\\sin i,\\quad x\' = R\'\\sin r \\implies \\frac{y\'}{x\'} = \\frac{\\sin i}{\\sin r} = n$$\n$y\\text{-}x$ 图像斜率不变，故折射率测量结果**不变**。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先看图（a）里两个直角三角形：$O P P\'$ 和 $O M M\'$ 的斜边是不是都等于圆弧半径 $R$？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '把 $\\sin i$ 和 $\\sin r$ 用 $x$、$y$、$R$ 写出来，再相除求折射率 $n$，看看哪个量约掉了？',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '第（3）问轮廓圆画大了，光离开真实玻璃砖圆弧面时发生二次偏折了吗？为什么？',
      },
    ],
    microVariant: {
      title: '微变式：把入射点误偏离圆心 $O$',
      statement: '如果实验时激光束仍然竖直向上射入，但玻璃砖的圆心向右平移了一点（未对准 $O$ 点），光线还能保证沿半径垂直圆弧射出吗？',
      oralRequirement: '口述：第（3）问“无二次折射”的前提还成立吗？',
      referenceApproach:
        '不成立。只有过圆心 $O$ 的直线才是半圆弧面的法线；如果圆心偏离 $O$ 点，折射光线到达圆弧面时入射角不为零，会发生第二次折射，从而导致 $y/x$ 不再等于真实折射率 $n$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道光学实验题把量角器换成了直尺和 $y\\text{-}x$ 图像。我们先从图（a）抓关键：为什么选半圆柱体玻璃砖的圆心 $O$ 作为入射点？这和第（1）问哪个选项有关？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '完成第（1）问与公式转化',
        prompt: '第（1）问选哪一项？再看图（a）：$n = \\frac{\\sin i}{\\sin r}$ 用 $x$ 和 $y$ 表示等于什么？',
        expectedKeywords: ['B', 'y/x', '斜率'],
        successFeedback: '非常棒！选 B；因为 $OP = OM = R$，所以 $n = \\frac{y/R}{x/R} = \\frac{y}{x}$，正是 $y\\text{-}x$ 图线的斜率！',
        diagnostics: {
          missed_condition: '注意图（a）中 $y = PP\'$ 对应入射角 $i$，$x = MM\'$ 对应折射角 $r$。',
          wrong_model: '选圆心 $O$ 是为了让出射光线垂直圆弧面不发生二次偏折，不是为了折射最明显。',
          tool_conversion_stuck: '在直角三角形里写 $\\sin i = \\frac{y}{R}$、$\\sin r = \\frac{x}{R}$，两式相除消去 $R$。',
          calculation_slip: '核对分子是 $y$ 还是 $x$：折射率 $n > 1$，所以应该是大边除以小边 $\\frac{y}{x}$。',
        },
      },
      {
        id: 'cp-2',
        title: '读斜率并完成误差分析',
        prompt: '图（b）直线过 $(0,0)$ 和 $(28,44)$，算出 $n$ 保留三位有效数字；若轮廓圆画大了，结果怎么变？',
        expectedKeywords: ['1.57', '不变', '1.56', '1.58'],
        successFeedback: '满分拿下！$n = \\frac{44}{28} \\approx 1.57$；光线离开玻璃砖后沿同一半径直线前进，轮廓圆画大也不改变 $\\frac{y}{x}$，故结果不变。',
        diagnostics: {
          missed_condition: '光线垂直真实圆弧面射出时不会再拐弯，会继续沿着同一条射线交到更大的轮廓圆上。',
          wrong_model: '大圆的半径 $R\'$ 在分子和分母中同步出现并约掉，不会导致测量值偏大或偏小。',
          tool_conversion_stuck: '计算 $\\frac{44}{28}$ 并四舍五入保留三位有效数字。',
          calculation_slip: '$44 \\div 28 = 1.5714...$，保留三位有效数字为 $1.57$。',
        },
      },
    ],
    closingSummary: [
      '半圆柱体玻璃砖实验中，从圆心 $O$ 入射保证了折射光线垂直圆弧面射出、不发生二次折射。',
      '同圆弦距比 $\\frac{y}{x} = \\frac{\\sin i}{\\sin r} = n$，把非线性三角函数转化成了线性斜率。',
      '轮廓圆画大时光线沿同一条半径延长，$R\'$ 在比值中消去，测量结果不变。',
    ],
    variantQuestion: '若操作失误导致玻璃砖圆心没有对齐 $O$ 点，那“轮廓圆半径画大结果不变”的结论还成立吗？',
  },
}
