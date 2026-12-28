import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2025_12: GaokaoProblem = {
  id: 'prob-2025-hubei-12',
  subject: 'physics',
  year: 2025,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 12,
  totalScore: 9,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '跨固定圆柱体阿特伍德机光电门测重力加速度与逐差法',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['experiment-1-1', 'experiment-2-2', 'mechanics-7-5'],
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2025年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P12–P14',
  diagramId: 'prob-2025-hubei-12',
  stem:
    '某同学利用如图（a）所示的实验装置来测量重力加速度大小 $g$。细绳跨过固定在铁架台上不可转动的小圆柱体，两端各悬挂一个重锤。实验步骤如下：\n' +
    '① 用游标卡尺测量遮光片的宽度 $d$。\n' +
    '② 将遮光片固定在重锤 $1$ 上，用天平测量重锤 $1$ 和遮光片的总质量 $m$、重锤 $2$ 的质量 $M$（$M > m$）。\n' +
    '③ 将光电门安装在铁架台上，将重锤 $1$ 压在桌面上，保持系统静止，重锤 $2$ 离地面足够高。用刻度尺测量遮光片中心到光电门的竖直距离 $H$。\n' +
    '④ 启动光电门，释放重锤 $1$，用毫秒计测出遮光片经过光电门所用时间 $t$。\n' +
    '⑤ 根据上述数据求出重力加速度 $g$。\n' +
    '⑥ 多次改变光电门高度，重复步骤，求出 $g$ 的平均值。\n' +
    '回答下列问题：\n' +
    '（1）测量 $d$ 时，游标卡尺的示数如图（b）所示，可知 ______ $\\text{cm}$。\n' +
    '（2）重锤 $1$ 通过光电门时的速度大小为 $v =$ ______（用遮光片 $d$、$t$ 表示）。若不计摩擦，$g$ 与 $m$、$M$、$d$、$t$、$H$ 的关系式为 ______。\n' +
    '（3）实验发现，当 $M$ 和 $m$ 之比接近于 $1$ 时，$g$ 的测量值明显小于真实值。主要原因是圆柱体表面不光滑，导致跨过圆柱体的绳两端拉力不相等。理论分析表明，圆柱体与绳之间的动摩擦因数很小时，跨过圆柱体的绳两端拉力差 $\\Delta T = 4\\gamma\\frac{Mm}{M + m}g$，其中 $\\gamma$ 是只与圆柱体表面动摩擦因数有关的常数。保持 $M + m = 2m_0$ 不变，其中 $M = (1 + \\beta)m_0$，$m = (1 - \\beta)m_0$。$\\beta$ 足够小时，重锤运动的加速度大小可近似表示为 $a = (\\beta - \\gamma)g$。调整两重锤的质量，测得不同 $\\beta$ 时重锤的加速度大小 $a$，结果如下表。根据表格数据，采用逐差法得到重力加速度大小 $g =$ ______ $\\text{m/s}^2$（保留三位有效数字）。\n\n' +
    '| $\\beta$ | $0.04$ | $0.06$ | $0.08$ | $0.10$ |\n' +
    '| --- | --- | --- | --- | --- |\n' +
    '| $a/(\\text{m/s}^2)$ | $0.084$ | $0.281$ | $0.477$ | $0.673$ |',
  officialAnswer:
    '（1）$0.515$；\n' +
    '（2）$\\frac{d}{t}$，$\\frac{(M + m)d^2}{2(M - m)Ht^2}$；\n' +
    '（3）$9.81$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025年高考物理试卷（湖北）（解析卷）.docx（P12–P14）+ 公开原卷交叉核对 + 20 分度游标卡尺读数、系统机械能守恒与逐差法独立验算确认（注：原 .docx 表格第 3 列 β₃ 印刷漏小数点写作 “0 08”，已透明还原为 0.08）。',
  targetAnimation: {
    animId: 'anim-experiment-mechanical-energy',
    presetParams: { freq: 50, m: 0.2, friction: 2 },
    presetDescription:
      '载入验证机械能守恒实验仿真，理解摩擦阻力对加速度与重力加速度测量值造成的系统偏小效应',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '光电门测速与 20 分度游标卡尺读数',
          textbookModule: '必修一 · 实验：测量速度与游标卡尺',
          coreIdea:
            '20 分度游标卡尺精度为 $0.05\\text{ mm}$，不估读，单位务必按填空要求由 $\\text{mm}$ 换算为 $\\text{cm}$；极窄遮光片经过光电门的瞬时速度用平均速度 $v = \\frac{d}{t}$ 替代。',
          knowledgeId: 'experiment-1-1',
        },
        {
          name: '连接体系统机械能守恒定律',
          textbookModule: '必修二 · 机械能守恒定律',
          coreIdea:
            '把重锤 $1$（$m$）和重锤 $2$（$M$）作为整体，重力势能减少量 $(M - m)gH$ 全部转化为系统动能增加量 $\\frac{1}{2}(M + m)v^2$。',
          knowledgeId: 'mechanics-7-5',
          animId: 'anim-experiment-mechanical-energy',
          animParams: { freq: 50, m: 0.2, friction: 2 },
          animLabel: '打开机械能守恒实验仿真',
        },
        {
          name: '逐差法消除未知系统误差常数 γ',
          textbookModule: '必修一 · 实验数据处理（逐差法）',
          coreIdea:
            '将 $a = g\\beta - g\\gamma$ 视为关于 $\\beta$ 的一次线性函数，斜率为 $g$；利用 $(a_3 + a_4) - (a_1 + a_2) = g[(\\beta_3 + \\beta_4) - (\\beta_1 + \\beta_2)]$ 消去常数项 $-g\\gamma$！',
          knowledgeId: 'experiment-2-2',
        },
      ],
      stitchingPoints: [
        '前两问用理想机械能守恒得出 $g$ 的理论表达式；第（3）问引入未知摩擦常数 $\\gamma$，让学生用线性斜率思想做逐差法，巧妙把系统误差 $-g\\gamma$ 彻底消掉！',
      ],
      disguises: [
        '第（1）空单位是 **$\\text{cm}$** 而不是常见的 $\\text{mm}$，容易漏移一位小数点；第（3）问表格里特意给了等间隔 $\\beta$ 数据，若直接用单个点算而不做逐差法，就会被未知的 $\\gamma$ 卡住。',
      ],
    },
    conditionTable: [
      {
        signal: '图（b）为 20 分度游标卡尺，填空单位为 $\\text{cm}$',
        triggeredModel: '游标卡尺读数规则（精度 $0.05\\text{ mm}$，不估读）',
        hiddenTrap: '易误填毫米值 $5.15$ 而忘换成厘米值 $0.515$',
        firstAction: '主尺 $5\\text{ mm}$ + 第 $3$ 格对齐 $3 \\times 0.05\\text{ mm} = 5.15\\text{ mm} = 0.515\\text{ cm}$',
      },
      {
        signal: '重锤 $1$（$m$）上升 $H$，重锤 $2$（$M$）下降 $H$',
        triggeredModel: '系统机械能守恒定律',
        hiddenTrap: '别写成单个重锤动能！两个重锤速度大小始终相等，总动能是 $\\frac{1}{2}(M + m)v^2$',
        firstAction: '写出 $(M - m)gH = \\frac{1}{2}(M + m)\\left(\\frac{d}{t}\\right)^2$',
      },
      {
        signal: '$a = (\\beta - \\gamma)g$，给出 4 组等间距 $\\beta$ 与 $a$，要求逐差法求 $g$',
        triggeredModel: '线性关系逐差法求斜率',
        hiddenTrap: '注意四组数据中要配对做差：$(a_3 + a_4) - (a_1 + a_2)$ 才能充分利用全部 4 组数据',
        firstAction: '写出 $g = \\frac{(a_3 + a_4) - (a_1 + a_2)}{(\\beta_3 + \\beta_4) - (\\beta_1 + \\beta_2)}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：20 分度游标卡尺读数与单位换算',
        scorePoint: '2 分',
        derivation:
          '图（b）为 $20$ 分度游标卡尺（精度 $0.05\\text{ mm}$，不估读）。游标尺 $0$ 刻度线在主尺 $5\\text{ mm}$ 与 $6\\text{ mm}$ 之间，游标尺第 $3$ 条刻线与主尺刻线对齐：\n' +
          '$$d = 5\\text{ mm} + 3 \\times 0.05\\text{ mm} = 5.15\\text{ mm} = 0.515\\text{ cm}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问：光电门测速与双体系统机械能守恒',
        scorePoint: '3 分',
        derivation:
          '遮光片通过光电门时间极短，重锤 $1$ 的瞬时速度大小约为：\n' +
          '$$v = \\frac{d}{t}$$\n' +
          '以重锤 $1$ 和重锤 $2$ 组成的系统为研究对象，不计摩擦时系统机械能守恒：\n' +
          '$$(M - m)gH = \\frac{1}{2}(M + m)v^2$$\n' +
          '代入 $v = \\frac{d}{t}$ 解得：\n' +
          '$$g = \\frac{(M + m)d^2}{2(M - m)Ht^2}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：逐差法消去摩擦常数 γ 求解 g',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '摩擦常数 $\\gamma$ 是未知的，但只要把 $a = (\\beta - \\gamma)g$ 展开成 $a = g\\beta - g\\gamma$，就能发现 $a$ 与 $\\beta$ 是斜率为 $g$ 的直线！用逐差法直接消掉截距 $-g\\gamma$，四组数据一个不落全部用上。',
        derivation:
          '将 $a = (\\beta - \\gamma)g$ 改写为 $a = g\\beta - g\\gamma$。按顺序记四组数据为 $(\\beta_1, a_1)$ 至 $(\\beta_4, a_4)$，由逐差法得：\n' +
          '$$(a_3 + a_4) - (a_1 + a_2) = g[(\\beta_3 + \\beta_4) - (\\beta_1 + \\beta_2)]$$\n' +
          '代入表格数据：\n' +
          '$$g = \\frac{(0.477 + 0.673) - (0.084 + 0.281)}{(0.08 + 0.10) - (0.04 + 0.06)}\\text{ m/s}^2 = \\frac{1.150 - 0.365}{0.18 - 0.10}\\text{ m/s}^2 = \\frac{0.785}{0.08}\\text{ m/s}^2 = 9.8125\\text{ m/s}^2 \\approx 9.81\\text{ m/s}^2$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '读数防坑',
        prompt: '看清第（1）空后面的单位是 $\\text{cm}$！读出毫米数后记得除以 $10$。',
      },
      {
        level: 2,
        stage: '系统机械能守恒',
        prompt: '重锤 $1$ 和重锤 $2$ 通过细绳连在一起，速度大小相同！势能减少量 $(M - m)gH$ 等于谁的动能？',
      },
      {
        level: 3,
        stage: '逐差法消除 γ',
        prompt: '把 $a = (\\beta - \\gamma)g$ 写成 $a = g\\beta - g\\gamma$，用 $(a_3 + a_4) - (a_1 + a_2)$ 配对相减，看看 $\\gamma$ 是不是直接消掉了？',
      },
    ],
    microVariant: {
      title: '微变式：若用 a-β 图像法如何估算摩擦常数 γ？',
      statement: '根据表格数据，若先求得 $g = 9.81\\text{ m/s}^2$，请估算该小圆柱体对应的摩擦常数 $\\gamma$ 大约是多少？',
      oralRequirement: '口述利用哪一组数据代入 $a = (\\beta - \\gamma)g$ 估算 $\\gamma$。',
      referenceApproach:
        '任取一组数据如 $\\beta = 0.04, a = 0.084\\text{ m/s}^2$，代入 $\\gamma = \\beta - \\frac{a}{g} \\approx 0.04 - \\frac{0.084}{9.81} \\approx 0.031$（也可取四组平均值计算）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2025 湖北力学实验题把经典阿特伍德机玩出了新花样！第一步先读游标卡尺，特别盯紧填空后面的单位是 **$\\text{cm}$** 哦。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '游标卡尺读数与单位',
        prompt: '图（b）是 20 分度游标卡尺，主尺读到 $5\\text{ mm}$，游标尺第 $3$ 格对齐。请填出以 $\\text{cm}$ 为单位的 $d$。',
        expectedKeywords: ['0.515'],
        successFeedback: '非常细心！$5.15\\text{ mm} = 0.515\\text{ cm}$，单位换算满分。',
        diagnostics: {
          missed_condition: '注意填空后面印的单位是 $\\text{cm}$，不是 $\\text{mm}$！',
          wrong_model: '20 分度游标卡尺精度为 $0.05\\text{ mm}$，读数公式 = 主尺整毫米数 + 对齐格数 × $0.05\\text{ mm}$。',
          tool_conversion_stuck: '先算 $5 + 3\\times 0.05 = 5.15\\text{ mm}$，再除以 $10$ 换成厘米。',
          calculation_slip: '核对小数点：$0.515\\text{ cm}$。',
        },
      },
      {
        id: 'cp-2',
        title: '推导 g 的表达式',
        prompt: '重锤 $1$ 过光电门速度 $v = \\frac{d}{t}$。对两重锤系统列机械能守恒，反解出 $g$ 的表达式。',
        expectedKeywords: ['M+m', 'M-m'],
        successFeedback: '稳！$g = \\frac{(M+m)d^2}{2(M-m)Ht^2}$，没漏掉总质量 $M+m$。',
        diagnostics: {
          missed_condition: '两个重锤通过细绳相连一起运动，动能之和要算 $M + m$。',
          wrong_model: '重力势能减少量 $(M - m)gH = \\frac{1}{2}(M + m)v^2$。',
          tool_conversion_stuck: '把 $v = \\frac{d}{t}$ 代入平方后反解 $g$。',
          calculation_slip: '核对分子分母：分子有 $(M+m)d^2$，分母有 $2(M-m)Ht^2$。',
        },
      },
      {
        id: 'cp-3',
        title: '逐差法求重力加速度',
        prompt: '用逐差法公式 $g = \\frac{(a_3+a_4)-(a_1+a_2)}{(\\beta_3+\\beta_4)-(\\beta_1+\\beta_2)}$ 代入表格数据，算出 $g$（保留三位有效数字）。',
        expectedKeywords: ['9.81'],
        successFeedback: '漂亮通关！$\\frac{0.785}{0.08} = 9.8125 \\approx 9.81\\text{ m/s}^2$！',
        diagnostics: {
          missed_condition: '四组数据配对时要前后两半相减：$(0.477+0.673) - (0.084+0.281)$。',
          wrong_model: '因为 $a = g\\beta - g\\gamma$，做差能直接把未知摩擦常数 $-g\\gamma$ 消掉。',
          tool_conversion_stuck: '分子 $= 1.150 - 0.365 = 0.785$，分母 $= 0.18 - 0.10 = 0.08$。',
          calculation_slip: '核对除法：$0.785 / 0.08 = 9.8125$，保留三位有效数字为 $9.81$。',
        },
      },
    ],
    closingSummary: [
      '第一，游标卡尺不估读，且读完务必检查横线后面的单位是 $\\text{mm}$ 还是 $\\text{cm}$。',
      '第二，阿特伍德机连接体系统列机械能守恒：势能差 $(M-m)gH$，总动能 $\\frac{1}{2}(M+m)v^2$。',
      '第三，遇未知常数截距的线性实验表，果断用逐差法消除系统误差常数。',
    ],
    variantQuestion: '求出 $g = 9.81\\text{ m/s}^2$ 后，口述如何利用表格数据估算圆柱体的摩擦常数 $\\gamma$。',
  },
}
