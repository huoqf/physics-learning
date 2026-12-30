import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2025_11: GaokaoProblem = {
  id: 'prob-2025-guangdong-11',
  subject: 'physics',
  year: 2025,
  province: '广东',
  paper: '广东卷',
  questionNumber: 11,
  totalScore: 8,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '螺旋测微器读数与光电门双车碰撞测吸能材料动能比',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['experiment-1-1', 'experiment-2-3', 'mechanics-8-5'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2025年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P8–P9',
  diagramId: 'prob-2025-guangdong-11',
  stem:
    '请完成下列实验操作和计算。\n' +
    '（1）在“长度的测量及其测量工具的选用”实验中，用螺旋测微器测量小球的直径，示数如图 a 所示，读数 $\\underline{\\qquad}\\text{ mm}$。\n' +
    '（2）实验小组利用小车碰撞实验测量吸能材料的性能，装置如图 b 所示，图中轨道由轨道甲和乙平滑拼接而成，且轨道乙倾角较大。\n' +
    '① 选取相同的两辆小车，分别安装宽度为 $1.00\\text{ cm}$ 的遮光条。\n' +
    '② 轨道调节。调节螺母使轨道甲、乙连接处适当升高。将小车在轨道乙上释放，若测得小车通过光电门 $A$ 和 $B$ 的 $\\underline{\\qquad}$，证明已平衡小车在轨道甲上所受摩擦力及其他阻力。\n' +
    '③ 碰撞测试。先将小车 $1$ 静置于光电门 $A$ 和 $B$ 中间，再将小车 $2$ 在 $M$ 点由静止释放，测得小车 $2$ 通过光电门 $A$ 的时间为 $t_2$，碰撞后小车 $1$ 通过光电门 $B$ 的时间为 $t_1$。若 $t_2$ $\\underline{\\qquad}$ $t_1$，可将两小车的碰撞视为弹性碰撞。\n' +
    '④ 吸能材料性能测试。将吸能材料紧贴于小车 $2$ 的前端。重复步骤③。测得小车 $2$ 通过光电门 $A$ 的时间为 $10.00\\text{ ms}$，两车碰撞后，依次测得小车 $1$ 和 $2$ 通过光电门 $B$ 的时间分别为 $15.00\\text{ ms}$、$30.00\\text{ ms}$，不计吸能材料的质量，计算可得碰撞后两小车总动能与碰撞前小车 $2$ 动能的比值为 $\\underline{\\qquad}$（结果保留 $2$ 位有效数字）。',
  officialAnswer:
    '（1）$8.260$（$8.259\\sim 8.261$ 均正确）；（2）② 时间相等；③ $=$；④ $0.56$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 广东卷教师版 .pdf（P8–P9）+ 原扫描参考答案卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-experiment-momentum',
    presetParams: {
      m1_exp: 1,
      m2_exp: 1,
      v1_exp: 1,
      plateWidth_mm: 10,
      collisionType_exp: 1,
    },
    presetDescription: '载入光电门验证动量守恒实验动画，对比等质量弹性碰撞速度互换与非弹性碰撞动能损失',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '螺旋测微器读数规则',
          textbookModule: '必修一 · 长度测量',
          coreIdea: '固定刻度读出 $8.0\\text{ mm}$（注意下方未露出 $8.5\\text{ mm}$ 刻线），可动刻度估读 $26.0 \\times 0.01\\text{ mm} = 0.260\\text{ mm}$。',
          knowledgeId: 'experiment-1-1',
        },
        {
          name: '等质量碰撞与光电门测速',
          textbookModule: '选择性必修一 · 验证动量守恒定律',
          coreIdea: '遮光条宽度相同，故速度 $v \\propto \\frac{1}{\\Delta t}$、动能 $E_k \\propto \\frac{1}{\\Delta t^2}$；等质量弹性碰撞速度互换（$t_2 = t_1$），非弹性碰撞动能比直接用倒数平方比计算！',
          knowledgeId: 'experiment-2-3',
          animId: 'anim-experiment-momentum',
          animParams: {
            m1_exp: 1,
            m2_exp: 1,
            v1_exp: 1,
            plateWidth_mm: 10,
            collisionType_exp: 1,
          },
          animLabel: '打开动量守恒实验动画',
        },
      ],
      stitchingPoints: [
        '不需要真的算出 $v_0, v_1, v_2$ 的具体数值，因为两车完全相同且遮光条同宽，直接用 $\\frac{E_k\'}{E_k} = \\frac{1/t_1\'^2 + 1/t_2\'^2}{1/t_0^2}$ 口算最准！',
      ],
      disguises: [
        '第（1）问中 `8.260` 末尾的 `0` 是螺旋测微器的估读位，漏写会被判错；第（2）④问同时顺手验证动量守恒：$\\frac{1}{15} + \\frac{1}{30} = \\frac{1}{10}$，数据严丝合缝！',
      ],
    },
    conditionTable: [
      {
        signal: '螺旋测微器主尺露出 8 mm，副尺对齐 26.0 格',
        triggeredModel: '螺旋测微器读数',
        hiddenTrap: '末尾 `0` 是估读位，必须写 `8.260`',
        firstAction: '检查 $8.5\\text{ mm}$ 刻线是否露出，确认是 $8.0 + 0.260 = 8.260\\text{ mm}$',
      },
      {
        signal: '相同的两辆小车，遮光条宽度均为 $1.00\\text{ cm}$',
        triggeredModel: '等质量弹性碰撞速度互换',
        hiddenTrap: '遮光条同宽时，匀速运动等价于通过两光电门时间相等',
        firstAction: '弹性碰撞时 $v_1 = v_0 \\implies t_2 = t_1$',
      },
      {
        signal: '$t_0 = 10.00\\text{ ms}, t_1\' = 15.00\\text{ ms}, t_2\' = 30.00\\text{ ms}$',
        triggeredModel: '动能比与挡光时间倒数平方比',
        hiddenTrap: '不要忘记保留 2 位有效数字',
        firstAction: '$\\frac{E_k\'}{E_k} = \\left(\\frac{10}{15}\\right)^2 + \\left(\\frac{10}{30}\\right)^2 = \\frac{4}{9} + \\frac{1}{9} = \\frac{5}{9} \\approx 0.56$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '（1）（2）②③ 读数、平衡阻力与弹性碰撞判据',
        scorePoint: '5 分',
        derivation:
          '（1）固定刻度读数为 $8.0\\text{ mm}$（$8.5\\text{ mm}$ 半刻度线未露出），可动刻度读数为 $26.0 \\times 0.01\\text{ mm} = 0.260\\text{ mm}$，故小球直径为 $8.260\\text{ mm}$。\n' +
          '（2）② 平衡摩擦阻力后，小车在轨道甲上做匀速直线运动，故通过光电门 $A$ 和 $B$ 的**时间相等**。\n' +
          '③ 两小车质量相等，弹性碰撞时发生速度互换，即碰后小车 $1$ 的速度等于碰前小车 $2$ 的速度，因此 $t_2 = t_1$。',
      },
      {
        id: 'step-2',
        title: '（2）④ 胜负手：用挡光时间倒数平方直接算动能比',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '两车质量相同、遮光条宽度相同，动能 $E_k = \\frac{1}{2}m\\left(\\frac{d}{t}\\right)^2 \\propto \\frac{1}{t^2}$。直接比时间比值的平方，不用换算单位也不用除小数！',
        derivation:
          '由题意知碰前小车 $2$ 挡光时间 $t_0 = 10.00\\text{ ms}$，碰后小车 $1$、$2$ 挡光时间分别为 $t_1\' = 15.00\\text{ ms}$、$t_2\' = 30.00\\text{ ms}$。\n' +
          '（顺手验算动量守恒：$\\frac{1}{15} + \\frac{1}{30} = \\frac{3}{30} = \\frac{1}{10}$，完全守恒！）\n' +
          '碰撞后总动能与碰前动能之比为：\n' +
          '$$\\frac{E_k\'}{E_k} = \\frac{\\frac{1}{2}mv_1^2 + \\frac{1}{2}mv_2^2}{\\frac{1}{2}mv_0^2} = \\left(\\frac{t_0}{t_1\'}\\right)^2 + \\left(\\frac{t_0}{t_2\'}\\right)^2 = \\left(\\frac{10}{15}\\right)^2 + \\left(\\frac{10}{30}\\right)^2 = \\frac{4}{9} + \\frac{1}{9} = \\frac{5}{9} \\approx 0.56$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '估读检查',
        prompt: '螺旋测微器的读数应该保留到小数点后几位（单位 mm）？',
      },
      {
        level: 2,
        stage: '平衡阻力',
        prompt: '小车在轨道甲上匀速通过两个相同宽度的遮光条光电门时，测得的时间有什么关系？',
      },
      {
        level: 3,
        stage: '动能比速算',
        prompt: '计算 $\\left(\\frac{10}{15}\\right)^2 + \\left(\\frac{10}{30}\\right)^2$，并保留 $2$ 位有效数字！',
      },
    ],
    microVariant: {
      title: '微变式：求吸能材料吸收的机械能占比',
      statement: '在（2）④的实验中，吸能材料在碰撞过程中吸收的能量占碰撞前小车 $2$ 动能的百分比是多少？',
      oralRequirement: '口述百分比与计算依据。',
      referenceApproach:
        '碰撞后保留了 $\\frac{5}{9} \\approx 56\\%$，因此吸能材料吸收了 $\\frac{4}{9} \\approx 44\\%$ 的动能。',
    },
  },
  coachScript: {
    openingMessage:
      '这道力学实验题把螺旋测微器和光电门动量守恒结合在一起。重点记住：同宽遮光条时 $v \\propto 1/t$、$E_k \\propto 1/t^2$！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别平衡阻力与弹性碰撞',
        prompt: '平衡摩擦阻力后小车过光电门 $A, B$ 的时间什么关系？等质量弹性碰撞时 $t_2$ 和 $t_1$ 满足什么符号？',
        expectedKeywords: ['相等', '='],
        successFeedback: '精准！匀速时时间相等；等质量弹性碰撞速度互换，$t_2 = t_1$。',
        diagnostics: {
          missed_condition: '两小车完全相同（等质量）且遮光条同宽。',
          wrong_model: '等质量弹性碰撞时动量和动能同时守恒，两球速度互换。',
          tool_conversion_stuck: '匀速通过同宽遮光条则 $t_A = t_B$。',
          calculation_slip: '填入“时间相等”和“=”。',
        },
      },
      {
        id: 'cp-2',
        title: '计算碰撞后总动能与碰前动能之比',
        prompt: '代入 $t_0 = 10\\text{ ms}, t_1\' = 15\\text{ ms}, t_2\' = 30\\text{ ms}$，算 $\\left(\\frac{10}{15}\\right)^2 + \\left(\\frac{10}{30}\\right)^2$（保留 2 位有效数字）。',
        expectedKeywords: ['0.56'],
        successFeedback: '通关！$\\frac{4}{9} + \\frac{1}{9} = \\frac{5}{9} \\approx 0.56$！',
        diagnostics: {
          missed_condition: '别忘了题目要求保留 2 位有效数字。',
          wrong_model: '动能与速度平方成正比，与挡光时间平方成反比。',
          tool_conversion_stuck: '$10/15 = 2/3$，平方为 $4/9$；$10/30 = 1/3$，平方为 $1/9$。',
          calculation_slip: '$5 / 9 = 0.555\\ldots \\approx 0.56$。',
        },
      },
    ],
    closingSummary: [
      '第一，螺旋测微器读数固定保留到小数点后三位（千分位毫米），末尾估读零绝不能省。',
      '第二，等质量弹性碰撞发生速度互换，直接用挡光时间 $t_2 = t_1$ 判定。',
      '第三，求动能比时利用 $E_k \\propto 1/t^2$ 直接算分数比，既快又免单位换算误差。',
    ],
    variantQuestion:
      '如果吸能材料让两车发生完全非弹性碰撞（粘在一起），碰后共同通过光电门 $B$ 的时间是多少毫秒？',
  },
}
