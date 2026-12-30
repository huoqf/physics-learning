import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2025_10: GaokaoProblem = {
  id: 'prob-2025-guangdong-10',
  subject: 'physics',
  year: 2025,
  province: '广东',
  paper: '广东卷',
  questionNumber: 10,
  totalScore: 6,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '无人机水平匀速动态平衡与线性变力冲量计算',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-3-5', 'mechanics-8-2', 'mechanics-8-3'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2025年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P7–P8',
  diagramId: 'prob-2025-guangdong-10',
  stem:
    '如图所示，无人机在空中作业时，受到一个方向不变（斜向左下方）、大小随时间变化的拉力。无人机经飞控系统实时调控，在拉力、空气作用力和重力作用下沿水平方向做匀速直线运动。已知拉力与水平面成 $30^\\circ$ 角，其大小 $F$ 随时间 $t$ 的变化关系为 $F = F_0 - kt$（$F \\neq 0$，$F_0$、$k$ 均为大于 $0$ 的常量），无人机的质量为 $m$，重力加速度为 $g$。关于该无人机在 $0$ 到 $T$ 时间段内（$T$ 是满足 $F > 0$ 的任一时刻），下列说法正确的有（　　）\n\n' +
    'A. 受到空气作用力的方向会变化\n' +
    'B. 受到拉力的冲量大小为 $\\left(F_0 - \\frac{1}{2}kT\\right)T$\n' +
    'C. 受到重力和拉力的合力的冲量大小为 $mgT + \\left(F_0 - \\frac{1}{2}kT\\right)T$\n' +
    'D. $T$ 时刻受到空气作用力的大小为 $\\sqrt{\\frac{3}{4}(F_0 - kT)^2 + \\left(mg - \\frac{F_0 - kT}{2}\\right)^2}$',
  officialAnswer: 'AB',
  answerAnchorStatus: 'official_with_pdf_typo_fixed',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 广东卷教师版 .pdf（P7–P8）并交叉核对广东官方原卷与参考答案：新版教师版 .pdf 误将选项 D 根号内竖直分量减号印成加号并改判为 ABD；实际官方原卷与标准答案（8.AC 9.BD 10.AB）中选项 D 为减号（拉力斜向下与重力竖直分力应相加而非相减），故 D 错误、正确答案为 AB。',
  targetAnimation: {
    animId: 'anim-impulse-concept',
    presetParams: { F: 10, t_duration: 3, FMax: 20, t_total: 4, forceType: 1 },
    presetDescription: '载入冲量概念与 F-t 图像面积动画，观察线性变化力在 0~T 内的冲量等于梯形面积',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '三力平衡动态矢量三角形',
          textbookModule: '必修一 · 共点力的平衡',
          coreIdea: '无人机水平匀速飞行，合外力恒为 $0$。空气作用力 $\\vec{F}_{\\text{空}} = -(\\vec{mg} + \\vec{F})$；因 $F$ 斜向左下方且大小不断减小，其与竖直重力 $\\vec{mg}$ 的合力方向不断旋转。',
          knowledgeId: 'mechanics-3-5',
        },
        {
          name: '方向不变线性变力的冲量（F-t 面积）',
          textbookModule: '选择性必修一 · 动量与冲量',
          coreIdea: '拉力方向不变且大小随 $t$ 线性减小，在 $0\\sim T$ 内的冲量大小等于 $F\\text{-}t$ 图像梯形面积：$\\frac{F_0 + (F_0 - kT)}{2}T = \\left(F_0 - \\frac{1}{2}kT\\right)T$。',
          knowledgeId: 'mechanics-8-2',
          animId: 'anim-impulse-concept',
          animParams: { F: 10, t_duration: 3, FMax: 20, t_total: 4, forceType: 1 },
          animLabel: '打开冲量概念动画',
        },
      ],
      stitchingPoints: [
        '把“冲量是矢量”这一核心概念贯彻到 C 项（重力与斜向下拉力不共线，冲量不能直接标量相加）和 D 项（正交分解平衡，斜向下拉力竖直分力与重力同向相加）。',
      ],
      disguises: [
        '原卷 D 项把竖直方向的加号 `mg + F/2` 偷换成减号 `mg - F/2`，若不看图确认拉力是斜向**下**拉还是斜向上拉就会踩坑！',
      ],
    },
    conditionTable: [
      {
        signal: '沿水平方向做匀速直线运动',
        triggeredModel: '三力平衡动态分析',
        hiddenTrap: '空气作用力与（重力 + 拉力）等大反向',
        firstAction: '画出重力竖直向下、拉力斜向左下成 $30^\\circ$，观察拉力缩短时空气作用力的矢量变化',
      },
      {
        signal: '$F = F_0 - kt$，方向不变，求 $0\\sim T$ 拉力冲量',
        triggeredModel: 'F-t 图像梯形面积求冲量',
        hiddenTrap: '只有**方向不变**且**线性变化**的力才能直接用梯形面积（平均力乘时间）求冲量',
        firstAction: '$I_F = \\frac{F_0 + (F_0 - kT)}{2}T = \\left(F_0 - \\frac{1}{2}kT\\right)T$',
      },
      {
        signal: '重力和拉力的合力冲量（C 项）与 $T$ 时刻空气作用力（D 项）',
        triggeredModel: '矢量合成正交分解',
        hiddenTrap: '重力竖直向下、拉力斜向左下，二者夹角为 $60^\\circ$（不是 $0^\\circ$）',
        firstAction: '检查 $F_{\\text{空},x} = F\\cos 30^\\circ$，$F_{\\text{空},y} = mg + F\\sin 30^\\circ$（加号！）',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '判 A、B：动态三角形看方向变化 + 梯形面积求变力冲量',
        scorePoint: '3 分',
        derivation:
          'A. 无人机匀速直线运动，合力为零，故空气作用力 $\\vec{F}_{\\text{空}}$ 与重力 $\\vec{mg}$、拉力 $\\vec{F}$ 的合力等大反向。在矢量三角形中 $\\vec{mg}$ 恒定、$\\vec{F}$ 方向不变而大小减小，因此 $\\vec{F}_{\\text{空}}$ 的大小和方向均会发生变化，A 正确。\n' +
          'B. 拉力 $F = F_0 - kt$ 方向不变、大小随时间线性减小，在 $0\\sim T$ 时间内其冲量大小等于 $F\\text{-}t$ 图像下的梯形面积：\n' +
          '$$I_F = \\frac{F_0 + (F_0 - kT)}{2}T = \\left(F_0 - \\frac{1}{2}kT\\right)T$$\n' +
          '故 B 正确。',
      },
      {
        id: 'step-2',
        title: '胜负手：判 C、D——牢记矢量叠加与拉力斜向下的符号',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '冲量是矢量，力也是矢量！重力和斜向下的拉力不在一条直线上，冲量直接标量相加（C 项）必错；正交分解时拉力竖直分力与重力同向向下，空气作用力必须用**加号**托住它们！',
        derivation:
          'C. 重力的冲量竖直向下，拉力的冲量斜向左下方（与水平面成 $30^\\circ$），两者方向不同，其合冲量大小必须按矢量平行四边形定则合成，一定**小于**二者冲量大小之和 $mgT + \\left(F_0 - \\frac{1}{2}kT\\right)T$，C 错误。\n' +
          'D. 在 $T$ 时刻，拉力大小 $F_T = F_0 - kT$，方向斜向左下方与水平面成 $30^\\circ$。\n' +
          '水平方向平衡：$F_{\\text{空},x} = F_T\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}(F_0 - kT)$。\n' +
          '竖直方向平衡：空气作用力的竖直分力需同时抵消向下的重力与向下的拉力竖直分力：\n' +
          '$$F_{\\text{空},y} = mg + F_T\\sin 30^\\circ = mg + \\frac{F_0 - kT}{2}$$\n' +
          '因此 $T$ 时刻空气作用力的真实大小为：\n' +
          '$$F_{\\text{空}} = \\sqrt{\\frac{3}{4}(F_0 - kT)^2 + \\left(mg + \\frac{F_0 - kT}{2}\\right)^2}$$\n' +
          '原卷 D 项根号内为减号 $\\left(mg - \\frac{F_0 - kT}{2}\\right)^2$，故 D 错误。\n' +
          '综上选 AB。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '方向判定',
        prompt: '拉力方向不变而大小减小，重力恒定，为了保持三力平衡，空气作用力的方向会变化吗？',
      },
      {
        level: 2,
        stage: '变力冲量',
        prompt: '拉力大小随时间线性减小且方向不变，用 $F\\text{-}t$ 图像梯形面积算 $0\\sim T$ 的冲量大小。',
      },
      {
        level: 3,
        stage: '符号纠偏',
        prompt: '看图！拉力斜向**下**拉无人机，它的竖直分力和重力同向还是反向？空气作用力竖直分力应写加号还是减号？',
      },
    ],
    microVariant: {
      title: '微变式：若拉力改为斜向左上方成 30°',
      statement: '若题干配图中拉力改为斜向左**上**方与水平面成 $30^\\circ$（其余条件不变），此时 D 项表达式是否正确？',
      oralRequirement: '口述竖直方向平衡方程与结论。',
      referenceApproach:
        '正确！因为拉力竖直分力向上帮空气托住无人机，此时 $F_{\\text{空},y} = mg - \\frac{F_0 - kT}{2}$（需保证 $mg > F_T/2$），平方项正好与原卷 D 项一致。',
    },
  },
  coachScript: {
    openingMessage:
      '这道无人机动态平衡多选最容易踩坑的地方在 D 项的正负号！先盯紧原图：拉力 $F$ 是斜向**下**拉的。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判 A、B 与 C 项矢量性',
        prompt: '线性变力 $F = F_0 - kt$ 在 $0\\sim T$ 内冲量大小是多少？重力和拉力的合冲量能直接写成标量相加（C 项）吗？',
        expectedKeywords: ['1/2', '不能'],
        successFeedback: '精准！$I_F = \\left(F_0 - \\frac{1}{2}kT\\right)T$（B 对）；重力和拉力不在同一直线，不能标量相加（C 错）。',
        diagnostics: {
          missed_condition: '拉力方向斜向左下，与竖直重力成 $60^\\circ$ 角。',
          wrong_model: '冲量是矢量，不共线时合冲量大小小于两冲量大小之和。',
          tool_conversion_stuck: '梯形面积：$\\frac{F_0 + (F_0-kT)}{2} \\cdot T$。',
          calculation_slip: '核对化简得 $(F_0 - \\frac{1}{2}kT)T$。',
        },
      },
      {
        id: 'cp-2',
        title: '核对 D 项竖直分量符号并选答案',
        prompt: '拉力斜向左下方，竖直分力向下，与重力同向。空气作用力的竖直分力是 $mg + \\frac{F_T}{2}$ 还是 $mg - \\frac{F_T}{2}$？本题选哪两项？',
        expectedKeywords: ['+', 'AB'],
        successFeedback: '通关！应该是加号 $mg + \\frac{F_0 - kT}{2}$，故原卷 D 项错误，正确答案 AB！',
        diagnostics: {
          missed_condition: '一定看清题图箭头方向：拉力斜向左下方。',
          wrong_model: '向上的空气作用力竖直分量要同时平衡重力与向下的拉力分量。',
          tool_conversion_stuck: '勾股合成得 $\\sqrt{\\frac{3}{4}F_T^2 + (mg + F_T/2)^2}$。',
          calculation_slip: '核对选项字母为 AB。',
        },
      },
    ],
    closingSummary: [
      '第一，方向不变且随时间线性变化的力，其冲量大小等于 $F\\text{-}t$ 图像下的梯形面积。',
      '第二，冲量合成遵循矢量平行四边形定则，不共线的力绝不能把冲量大小直接相加。',
      '第三，动态平衡计算前一定看准题图箭头方向，一字（正负号）之差决定多选对错。',
    ],
    variantQuestion:
      '如果将 $T$ 时刻的拉力大小减半，空气作用力的水平分力会减半，它的总大小也会减半吗？',
  },
}
