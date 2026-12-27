import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2026_12: GaokaoProblem = {
  id: 'prob-2026-hubei-12',
  subject: 'physics',
  year: 2026,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 12,
  totalScore: 9,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '双侧等钩码转移与双光电门验证牛顿第二定律实验',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['experiment-2-1', 'experiment-1-1', 'mechanics-4-2'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2026/2026年高考湖北卷物理高考真题（网络 收集版）（原卷版）.docx',
  sourcePages: 'P6–P7',
  diagramId: 'prob-2026-hubei-12',
  stem:
    '某同学设计了一个验证牛顿第二定律的实验，使用的器材有：直导轨、小车、光电门、数字毫秒计、遮光条、天平、钩码、刻度尺、游标卡尺、定滑轮、细绳等。实验装置如图所示，光电门 1、2 分别固定在导轨 $A$、$B$ 处，遮光条安装在小车上，连接小车两端的细绳分别跨过左右定滑轮，各悬挂 $10$ 个质量均为 $m_0$ 的钩码，定滑轮间的细绳与导轨平行。重力加速度大小为 $g$。实验步骤如下：\n' +
    'ⅰ. 用天平测量小车和遮光条的总质量 $m$，用刻度尺测量 $A$、$B$ 间的距离 $s$，用游标卡尺测量遮光条的宽度 $d$。\n' +
    'ⅱ. 调节导轨倾斜程度，使小车沿导轨向右下滑时通过两个光电门的遮光时间近似相等。\n' +
    'ⅲ. 从左侧细绳取下 $n$ 个钩码挂到右侧细绳，再从导轨左端静止释放小车，用数字毫秒计测量遮光条经过光电门 1、2 的遮光时间 $t_1$、$t_2$。\n' +
    '回答下列问题：\n' +
    '（1）步骤 ⅱ 操作的主要目的是 ______。\n' +
    '（2）由牛顿第二定律，小车的加速度大小 $a =$ ______（用 $m_0$、$m$、$g$ 和 $n$ 表示）。\n' +
    '（3）步骤 ⅲ 中测得的小车加速度大小 $a =$ ______（用 $d$、$s$、$t_1$ 和 $t_2$ 表示）。\n' +
    '（4）该同学根据测出的多组 $a$、$n$ 值，作出 $a\\text{-}n$ 图像。若该图像近似是一条通过原点的直线，则可以验证：质量一定时，物体的加速度与所受合外力成 ______。\n' +
    '（5）若 $a\\text{-}n$ 图像明显不过原点，原因可能是 ______（单选，填标号）。\n' +
    'A. 步骤 ⅲ 中小车没有从静止释放\n' +
    'B. 步骤 ⅱ 中导轨的倾斜程度调节不恰当\n' +
    'C. 钩码质量没有远小于小车和遮光条的总质量',
  officialAnswer:
    '（1）平衡摩擦力（或补偿阻力）；\n' +
    '（2）$\\frac{2nm_0 g}{m + 20m_0}$；\n' +
    '（3）$\\frac{d^2}{2s}\\left(\\frac{1}{t_2^2} - \\frac{1}{t_1^2}\\right)$；\n' +
    '（4）正比；\n' +
    '（5）B。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖北原卷版 .docx（P6–P7）与解析版 .docx（P13–P15）+ 公开原卷交叉核对 + 系统整体牛顿第二定律与双光电门运动学推导独立验算确认。',
  targetAnimation: {
    animId: 'anim-experiment-newton-second',
    presetParams: { mode: 0, M_cart: 0.4, m_hook: 0.05, balanceMode: 0, freq: 50 },
    presetDescription:
      '载入探究牛顿第二定律实验仿真，对比平衡摩擦力调节误差与传统单侧挂钩码所需 m≪M 条件',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '探究加速度与力、质量的关系',
          textbookModule: '必修一 · 运动和力的关系',
          coreIdea:
            '把小车与两侧全部 $20$ 个钩码视为整体，系统总质量恒定为 $m + 20m_0$；转移钩码只改变合力 $F_{\\text{合}} = 2nm_0 g$，从而彻底消除 $m_0 \\ll m$ 的系统误差。',
          knowledgeId: 'experiment-2-1',
          animId: 'anim-experiment-newton-second',
          animParams: { mode: 0, M_cart: 0.4, m_hook: 0.05, balanceMode: 0, freq: 50 },
          animLabel: '打开牛顿第二定律实验动画',
        },
        {
          name: '光电门瞬时速度近似与运动学公式',
          textbookModule: '必修一 · 匀变速直线运动的研究',
          coreIdea:
            '用遮光条通过光电门的平均速度近似瞬时速度 $v = \\frac{d}{t}$，再结合 $v_2^2 - v_1^2 = 2as$ 求实测加速度。',
          knowledgeId: 'experiment-1-1',
          animId: 'anim-mechanics-experiment-base',
          animParams: { mode: 1, v0: 0.8, a: 1.5, d: 0.01 },
          animLabel: '打开光电门测速动画',
        },
      ],
      stitchingPoints: [
        '这一巧妙改良把“转移钩码”同时用作两把钥匙：总质量锁死为 $m + 20m_0$（控制变量），合力变为 $2nm_0 g$（免去近似条件）。',
      ],
      disguises: [
        '“从左边取 $n$ 个挂右边”极易让人少算一倍写成 $nm_0 g$；第（5）问把传统实验里最常考的“钩码质量没有远小于小车质量”塞进选项 C 专门钓鱼。',
      ],
    },
    conditionTable: [
      {
        signal: '左右各挂 $10$ 个钩码，调节倾角使两光电门遮光时间近似相等',
        triggeredModel: '平衡摩擦力（补偿阻力）',
        hiddenTrap: '匀速下滑时两侧钩码重力恰好抵消，此时是重力沿导轨分力与阻力平衡',
        firstAction: '第（1）问直接答“平衡摩擦力（或补偿阻力）”',
      },
      {
        signal: '从左侧取下 $n$ 个挂到右侧',
        triggeredModel: '系统整体牛顿第二定律',
        hiddenTrap: '左侧少了 $n$ 个、右侧多了 $n$ 个，重力差是 $2nm_0 g$，且总质量是 $m + 20m_0$',
        firstAction: '列式 $(10+n)m_0 g - (10-n)m_0 g = (m+20m_0)a$',
      },
      {
        signal: '已知 $d$、$s$、$t_1$、$t_2$ 求实测加速度',
        triggeredModel: '双光电门测速 + $v_2^2 - v_1^2 = 2as$',
        hiddenTrap: '不要把分母里的 $t_1^2$ 和 $t_2^2$ 顺序写反（过光电门 2 更快，$t_2 < t_1$）',
        firstAction: '代入 $v_1 = \\frac{d}{t_1}$、$v_2 = \\frac{d}{t_2}$ 得 $a = \\frac{d^2}{2s}\\left(\\frac{1}{t_2^2}-\\frac{1}{t_1^2}\\right)$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：确认步骤 ⅱ 的目的',
        scorePoint: '1 分',
        derivation:
          '两侧各挂 $10$ 个相同钩码时拉力相互抵消；通过两个光电门的遮光时间近似相等意味着小车沿导轨做匀速直线运动，故步骤 ⅱ 的目的是**平衡摩擦力**（或补偿阻力）。',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：整体法锁死“$2nm_0 g$”和“$m + 20m_0$”',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '千万别隔离小车去算绳子拉力（还要担心 $m_0$ 是否远小于 $m$）！把小车和 20 个钩码打包成一个整体，总质量不变，左右重力差一目了然，这正是该实验设计的精髓。',
        derivation:
          '从左侧移 $n$ 个钩码到右侧后，右侧悬挂 $(10+n)$ 个、左侧悬挂 $(10-n)$ 个，系统总质量恒为 $m + 20m_0$。\n' +
          '对系统整体由牛顿第二定律：\n' +
          '$$[(10+n) - (10-n)]m_0 g = (m + 20m_0)a \\implies a = \\frac{2nm_0 g}{m + 20m_0}$$',
      },
      {
        id: 'step-3',
        title: '第（3）（4）（5）问：双光电门求 $a$ 与截距误差排查',
        scorePoint: '5 分',
        derivation:
          '（3）小车通过光电门 1、2 的瞬时速度近似为 $v_1 = \\frac{d}{t_1}$、$v_2 = \\frac{d}{t_2}$，由 $v_2^2 - v_1^2 = 2as$ 得：\n' +
          '$$a = \\frac{d^2}{2s}\\left(\\frac{1}{t_2^2} - \\frac{1}{t_1^2}\\right)$$\n' +
          '（4）系统总质量 $m + 20m_0$ 恒定，合外力 $F_{\\text{合}} = 2nm_0 g \\propto n$。若 $a\\text{-}n$ 图像是过原点的直线，即可验证质量一定时，加速度与所受合外力成**正比**。\n' +
          '（5）A．是否从静止释放不影响 $v_2^2 - v_1^2 = 2as$ 算出的加速度，故不会产生截距；\n' +
          'B．导轨倾斜程度调节不恰当会留有未平衡的残余阻力/分力 $\\Delta f$，此时 $a = \\frac{2m_0 g}{m + 20m_0}n + \\frac{\\Delta f}{m + 20m_0}$，图像明显不过原点，故 B 正确；\n' +
          'C．整体法无需 $m_0 \\ll m$ 的近似条件，故 C 错误。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '把小车和全部 20 个钩码看作一个整体，从左边挪 $n$ 个到右边，总质量变不变？左右两边重力差是几个 $m_0 g$？',
      },
      {
        level: 2,
        stage: '运动学联立',
        prompt: '分别写出小车经过光电门 1 和 2 的速度 $v_1 = \\frac{d}{t_1}$、$v_2 = \\frac{d}{t_2}$，代进哪个不含时间的匀变速公式？',
      },
      {
        level: 3,
        stage: '误差陷阱防坑',
        prompt: '既然采用了整体法，这个实验还需要“钩码质量远小于小车质量”吗？想清楚就能躲开选项 C！',
      },
    ],
    microVariant: {
      title: '微变式：若改为左侧减少 $n$ 个后直接拿走（不挂到右侧）',
      statement:
        '若从左侧取下 $n$ 个钩码直接放回桌面（不再挂到右侧），其他操作不变，系统加速度表达式怎么变？此时还能直接通过 $a\\text{-}n$ 过原点直线验证吗？',
      oralRequirement: '口述合力、系统总质量的变化以及是否还能控制质量一定。',
      referenceApproach:
        '合力变为 $nm_0 g$（少了一倍），且系统总质量变为 $m + (20-n)m_0$（随 $n$ 变化），不再满足“质量一定”，$a\\text{-}n$ 图像不再是过原点的直线。',
    },
  },
  coachScript: {
    openingMessage:
      '这道力学实验改进非常漂亮！最容易丢分的在第（2）问：从左侧取下 $n$ 个钩码挂到右侧，把小车和全部 20 个钩码看作整体，合外力和总质量各是多少？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '整体法列牛顿第二定律',
        prompt: '写出系统整体向右的合外力差（几个 $m_0 g$？）和总质量，求出理论加速度 $a$。',
        expectedKeywords: ['2n', '20'],
        successFeedback: '完全躲开了坑！$a = \\frac{2nm_0 g}{m + 20m_0}$，记住系数 2 和总质量 20 个钩码！',
        diagnostics: {
          missed_condition: '从左边移走 $n$ 个、同时挂到右边 $n$ 个，两边的差值翻倍了。',
          wrong_model: '采用整体法时，所有参与加速的物体质量都要算进去。',
          tool_conversion_stuck: '列式：$[(10+n) - (10-n)]m_0 g = (m + 20m_0)a$。',
          calculation_slip: '$(10+n) - (10-n) = 2n$，不是 $n$。',
        },
      },
      {
        id: 'cp-2',
        title: '双光电门求加速度',
        prompt: '用 $v_1 = \\frac{d}{t_1}$、$v_2 = \\frac{d}{t_2}$ 和间距 $s$，请写出实测加速度 $a$ 的表达式。',
        expectedKeywords: ['t_2', 't_1', '2s'],
        successFeedback: '表达式标准！$a = \\frac{d^2}{2s}\\left(\\frac{1}{t_2^2} - \\frac{1}{t_1^2}\\right)$。',
        diagnostics: {
          missed_condition: '小车向右加速，所以 $v_2 > v_1$，括号里是 $\\frac{1}{t_2^2} - \\frac{1}{t_1^2}$。',
          wrong_model: '不知道经过两门之间的时间，优先用 $v_2^2 - v_1^2 = 2as$。',
          tool_conversion_stuck: '把 $d^2$ 提出来除以 $2s$。',
          calculation_slip: '核对系数：分母是 $2s$，别漏掉 2。',
        },
      },
      {
        id: 'cp-3',
        title: '排除经典伪干扰项 C',
        prompt: '若 $a\\text{-}n$ 图像明显不过原点，在 A、B、C 中选哪项？为什么不是 C？',
        expectedKeywords: ['B', '整体'],
        successFeedback: '漂亮通关！选 B（导轨倾角未调好），整体法不需要 $m_0 \\ll m$ 这个近似条件！',
        diagnostics: {
          missed_condition: '题干里系统总质量恒为 $m + 20m_0$，已经被整体法精确算进去了。',
          wrong_model: '未静止释放不影响用 $v_2^2 - v_1^2 = 2as$ 算出的加速度，故排除 A。',
          tool_conversion_stuck: '如果平衡摩擦力不足或过度，公式里会多出常数项 $\\frac{\\Delta f}{m+20m_0}$。',
          calculation_slip: '再核对选项字母：导轨倾斜调节不当对应 B。',
        },
      },
    ],
    closingSummary: [
      '第一，两侧等钩码转移法用整体法直接得 $a = \\frac{2nm_0 g}{m + 20m_0}$，牢记系数 $2$ 和总质量 $20m_0$。',
      '第二，整体法把全部质量算进分母，因此彻底不需要“钩码质量远小于小车质量”。',
      '第三，$a\\text{-}n$ 图像不过原点，第一反应查导轨平衡摩擦力是否恰当。',
    ],
    variantQuestion:
      '如果把左侧取下的 $n$ 个钩码放回桌面而不挂到右侧，口述为什么实验不再满足控制变量？',
  },
}
