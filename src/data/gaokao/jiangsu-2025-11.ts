import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2025_11: GaokaoProblem = {
  id: 'prob-2025-jiangsu-11',
  subject: 'physics',
  year: 2025,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 11,
  totalScore: 15,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '斜槽钢球验证机械能守恒与双斜槽摩擦损耗探究',
  topic: 'vibration-modern-experiment',
  topicLabel: '物理实验',
  knowledgeIds: ['experiment-2-2', 'experiment-1-1', 'mechanics-7-5'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2025年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P6–P8',
  diagramId: 'prob-2025-jiangsu-11',
  stem:
    '小明同学探究机械能守恒定律，实验装置如图。实验时，将小钢球在斜槽上某位置 $A$ 由静止释放，钢球沿斜槽通过末端 $O$ 处的光电门，光电门记录下钢球的遮光时间 $t$。用游标卡尺测出钢球的直径 $d$，由 $v = \\frac{d}{t}$ 得出其通过光电门的速度 $v$，再计算出动能增加量 $\\Delta E_k = \\frac{1}{2}mv^2$。用刻度尺测得钢球下降的高度 $h$，计算出重力势能减少量 $\\Delta E_p$。\n\n' +
    '（1）安装实验装置的操作有：\n' +
    '① 在斜槽末端安装光电门\n' +
    '② 调节斜槽在竖直平面内\n' +
    '③ 调节斜槽末端水平\n' +
    '④ 将斜槽安装到底座上\n' +
    '其合理的顺序是______（选填“A”“B”或“C”）。\n' +
    'A. ①②③④　　B. ④②③①　　C. ④①②③\n\n' +
    '（2）测量钢球直径的正确操作是图中的______（选填“甲”或“乙”）所示的方式。\n\n' +
    '（3）在斜槽上 $5$ 个不同的位置由静止释放钢球。测量得出的实验数据见表 1。已知钢球的质量 $m = 0.02\\,\\text{kg}$，重力加速度 $g = 9.80\\,\\text{m/s}^2$。请将下表的数据补充完整。\n\n' +
    '| 物理量 | 1 | 2 | 3 | 4 | 5 |\n' +
    '| --- | --- | --- | --- | --- | --- |\n' +
    '| $h/(10^{-2}\\,\\text{m})$ | 4.00 | 5.00 | 6.00 | 7.00 | 8.00 |\n' +
    '| $\\Delta E_k/(10^{-3}\\,\\text{J})$ | 4.90 | 6.25 | 7.45 | 8.78 | 10.0 |\n' +
    '| $\\Delta E_p/(10^{-3}\\,\\text{J})$ | 7.84 | 9.80 | 11.8 | 13.7 | ______ |\n\n' +
    '（4）实验数据表明，$\\Delta E_k$ 明显小于 $\\Delta E_p$，钢球在下降过程中发生机械能的损失。小明认为，机械能的损失主要是由于钢球受到的摩擦力做功造成的。为验证此猜想，小明另取一个完全相同的斜槽按图丙平滑对接。若钢球从左侧斜槽上 $A$ 点由静止释放，运动到右侧斜槽上，最高能到达 $B$ 点，$A$、$B$ 两点高度差为 $H$。则该过程中，摩擦力做功大小的理论值 $W_{\\text{理}} =$ ______（用 $m$、$g$、$H$ 表示）。\n\n' +
    '（5）用图丙的装置，按表 1 中所列部分高度 $h$ 进行实验，测得摩擦力做功大小 $W_{\\text{测}}$。由于观察到 $H$ 值较小，小明认为，$AO$ 过程摩擦力做功近似等于 $AB$ 过程的一半，即 $W_f = \\frac{W_{\\text{测}}}{2}$。然后通过表 1 的实验数据，计算出 $AO$ 过程损失的机械能 $\\Delta E = \\Delta E_p - \\Delta E_k$。整理相关数据，见表 2。\n\n' +
    '| 物理量 | 1 | 2 | 3 | 4 |\n' +
    '| --- | --- | --- | --- | --- |\n' +
    '| $h/(10^{-2}\\,\\text{m})$ | 4.00 | 5.00 | 6.00 | 7.00 |\n' +
    '| $\\Delta E/(10^{-3}\\,\\text{J})$ | 2.94 | 3.55 | 4.35 | 4.92 |\n' +
    '| $W_f/(10^{-3}\\,\\text{J})$ | 0.98 | 1.08 | 1.18 | 1.27 |\n\n' +
    '上表中 $\\Delta E$ 与 $W_f$ 相差明显。小明认为这是由于用 $\\frac{W_{\\text{测}}}{2}$ 近似计算 $W_f$ 不合理。你是否同意他的观点？不同意请根据表 2 数据简要说明理由。',
  officialAnswer:
    '（1）B；（2）甲；（3）15.7；（4）$mgH$；（5）不同意，因为 AB 段整个过程摩擦力做功的大小仍然明显小于 AO 段机械能的减少量',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 江苏卷教师版 .pdf（P6–P8）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-experiment-mechanical-energy',
    presetParams: { freq: 50, m: 0.2, friction: 2 },
    presetDescription: '载入验证机械能守恒实验仿真，观察动能增量与势能减少量差异',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '实验装置调试与游标卡尺规范操作',
          textbookModule: '必修第二册 · 验证机械能守恒定律',
          coreIdea: '先固定主体底座→调竖直面→调末端水平→最后装光电门；游标卡尺外测量爪需垂直夹紧球体最大直径处。',
          knowledgeId: 'experiment-2-2',
          animId: 'anim-experiment-mechanical-energy',
          animParams: { freq: 50, m: 0.2, friction: 2 },
          animLabel: '打开机械能守恒实验动画',
        },
        {
          name: '动能定理估算全过程阻力做功',
          textbookModule: '必修第二册 · 动能定理',
          coreIdea: '钢球从 $A$ 由静止到右侧最高点 $B$ 速度再次为零，全过程动能变化量为零，故 $mgH - W_{\\text{理}} = 0$。',
          knowledgeId: 'mechanics-7-5',
        },
      ],
      stitchingPoints: ['利用表 2 的定量倍比关系 $W_{\\text{测}} = 2W_f$ 直接与 $\\Delta E$ 对比，用极端上界论证排除“折半近似不合理”的猜想。'],
      disguises: ['故意设置“$W_f = W_{\\text{测}}/2$”这一看起来很有误差味道的步骤，诱导学生顺着小明的思路回答“同意”。'],
    },
    conditionTable: [
      {
        signal: '表 1 第 5 组 $h = 8.00\\times 10^{-2}\\,\\text{m}$',
        triggeredModel: '$\\Delta E_p = mgh$',
        hiddenTrap: '注意有效数字应保留 3 位（15.7）',
        firstAction: '算 $0.02\\times 9.80\\times 8.00\\times 10^{-2}\\,\\text{J} = 15.68\\times 10^{-3}\\,\\text{J} \\approx 15.7\\times 10^{-3}\\,\\text{J}$',
      },
      {
        signal: '表 2 中 $h = 4.00$ 时 $\\Delta E = 2.94$、$W_f = 0.98$（单位均为 $10^{-3}\\,\\text{J}$）',
        triggeredModel: '上界比较法 $W_{\\text{测}} = 2W_f$',
        hiddenTrap: '没把 $W_f$ 乘以 $2$ 还原成整段 $AB$ 的摩擦损耗',
        firstAction: '比较 $2W_f$（如 $1.96, 2.16, 2.36, 2.54$）与 $\\Delta E$（$2.94, 3.55, 4.35, 4.92$），全部满足 $W_{\\text{测}} < \\Delta E$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '（1）（2）（3）安装顺序、测量操作与数据计算',
        scorePoint: '9 分',
        motivation: '实验常规基本功，注意第(3)问单位倍率与三位有效数字。',
        derivation:
          '（1）合理安装顺序为：先将斜槽安装到底座上（④），再调节斜槽在竖直平面内（②），接着调节斜槽末端水平（③），最后在末端安装光电门（①），故顺序为 ④②③①，选 B。\n' +
          '（2）图甲将钢球夹在游标卡尺下方外测量爪的平直测量面之间，能准确测得直径；图乙误用上方内测量爪夹持钢球测外径，操作错误，故正确方式为甲。\n' +
          '（3）代入 $\\Delta E_p = mgh$：\n' +
          '$$\\Delta E_p = 0.02\\times 9.80\\times 8.00\\times 10^{-2}\\,\\text{J} = 1.568\\times 10^{-2}\\,\\text{J} \\approx 15.7\\times 10^{-3}\\,\\text{J}$$\n' +
          '故表格空格填 `15.7`。',
      },
      {
        id: 'step-2',
        title: '（4）（5）胜负手：由 $W_{\\text{测}} = 2W_f < \\Delta E$ 否证近似误差猜想',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation: '即使把 $AB$ 整段所有的摩擦耗能都算到 $AO$ 一段头上，仍然明显小于 $\\Delta E$，所以不可能是“除 2”近似导致的！',
        derivation:
          '（4）钢球从左侧 $A$ 点静止释放到右侧最高点 $B$，初末动能均为 $0$。由动能定理：\n' +
          '$$mgH - W_{\\text{理}} = 0 \\implies W_{\\text{理}} = mgH$$\n' +
          '（5）**不同意**。由表 2 数据计算 $AB$ 整段摩擦力做功 $W_{\\text{测}} = 2W_f$，分别为 $1.96, 2.16, 2.36, 2.54$（单位 $10^{-3}\\,\\text{J}$），均明显小于对应 $AO$ 段机械能的减少量 $\\Delta E$（$2.94, 3.55, 4.35, 4.92\\times 10^{-3}\\,\\text{J}$）。因此，$\\Delta E$ 与 $W_f$ 相差明显不是由用 $\\frac{W_{\\text{测}}}{2}$ 近似计算 $W_f$ 造成的。',
        extensionNote: '拓展/验证思路（不可直接写入大题步骤）：表中 $\\Delta E_k / \\Delta E_p \\approx 5/8 \\approx 5/7$，真实缺失的主要机械能是钢球沿斜槽滚动时获得的转动动能（对于均匀实心球，$E_{k\\text{转}} = \\frac{2}{5}E_{k\\text{平}}$，平动动能仅占总动能的 $\\frac{5}{7} \\approx 71\\%$）。',
      },
    ],
    hintCards: [
      { level: 1, stage: '安装顺序', prompt: '光电门和斜槽本体，应该先固定斜槽调好水平，还是先装光电门？' },
      { level: 2, stage: '重力势能计算', prompt: '注意表 1 第 5 组 $h = 8.00\\times 10^{-2}\\,\\text{m}$ 正好是第 1 组 $4.00$ 的几倍？注意保留 3 位有效数字。' },
      { level: 3, stage: '第(5)问证伪思路', prompt: '把表 2 的 $W_f$ 乘以 $2$ 还原成整段 $AB$ 的摩擦耗能 $W_{\\text{测}}$，再和 $\\Delta E$ 比较谁大？' },
    ],
    microVariant: {
      title: '微变式：若钢球改为在光滑气垫导轨上滑行（无转动）',
      statement: '若把斜槽钢球换成气垫导轨上的滑块，上述实验中 $\\Delta E_k$ 与 $\\Delta E_p$ 还会相差约 $30\\%$ 吗？',
      oralRequirement: '口述原因。',
      referenceApproach: '不会。滑块仅做平动无滚动，空气阻力极小，$\\Delta E_k$ 与 $\\Delta E_p$ 在误差范围内近似相等。',
    },
  },
  coachScript: {
    openingMessage: '2025 江苏超精彩的实验探究题！前 4 问送分稳拿，第(5)问用表 2 数据“算 2 倍”反杀错误猜想。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '完成前四问基础填空',
        prompt: '安装顺序选哪项？测直径用甲还是乙？$h=8.00\\times 10^{-2}\\,\\text{m}$ 时 $\\Delta E_p$（单位 $10^{-3}\\,\\text{J}$）是多少？$W_{\\text{理}}$ 等于什么？',
        expectedKeywords: ['B', '甲', '15.7', 'mgH'],
        successFeedback: '精准！依次是 B、甲、15.7、$mgH$！',
        diagnostics: {
          missed_condition: '先装底座调竖直调水平，最后装光电门（④②③①）。',
          wrong_model: '动能定理 $mgH - W_{\\text{理}} = 0$。',
          tool_conversion_stuck: '$0.02\\times 9.80\\times 0.08 = 15.68\\times 10^{-3}\\,\\text{J}$。',
          calculation_slip: '保留三位有效数字填 `15.7`。',
        },
      },
      {
        id: 'cp-2',
        title: '第(5)问证伪',
        prompt: '把表 2 的 $W_f$ 乘以 $2$ 得到整段 $AB$ 摩擦力做功 $W_{\\text{测}}$，它和 $\\Delta E$ 比谁大？所以同意小明的观点吗？',
        expectedKeywords: ['不同意', '小于'],
        successFeedback: '满分通关！即使算上 $AB$ 整段摩擦力做功仍明显小于 $\\Delta E$，所以不同意！',
        diagnostics: {
          missed_condition: '注意 $W_{\\text{测}} = 2W_f$，要比较 $2W_f$ 与 $\\Delta E$。',
          wrong_model: '以整段摩擦耗能作为 $AO$ 段摩擦耗能的上界做证伪。',
          tool_conversion_stuck: '如 $h=4.00$ 时 $2W_f = 1.96 < 2.94 = \\Delta E$。',
          calculation_slip: '结论是“不同意”。',
        },
      },
    ],
    closingSummary: [
      '第一，斜槽实验先装槽调水平再装光电门，游标卡尺要用外测量爪平直面夹紧。',
      '第二，由动能定理 $mgH - W_{\\text{理}} = 0$ 可直接求出双斜槽全过程摩擦损耗理论值。',
      '第三，表 2 中即使 $W_{\\text{测}} = 2W_f$ 仍远小于 $\\Delta E$，有力否证了“折半近似导致相差明显”的猜想。',
    ],
    variantQuestion: '如果 $2W_f$ 算出来大于 $\\Delta E$，那还可以用同样的方法否证小明的猜想吗？',
  },
}
