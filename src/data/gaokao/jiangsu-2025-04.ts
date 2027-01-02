import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2025_04: GaokaoProblem = {
  id: 'prob-2025-jiangsu-04',
  subject: 'physics',
  year: 2025,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 4,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '游乐设施“旋转杯”的合运动与线速度比较',
  topic: 'circular-gravitation',
  topicLabel: '圆周与天体运动',
  knowledgeIds: ['mechanics-5-1', 'mechanics-5-4'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2025年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P2',
  diagramId: 'prob-2025-jiangsu-04',
  stem:
    '游乐设施“旋转杯”的底盘和转杯分别以 $O$、$O\'$ 为转轴，在水平面内沿顺时针方向匀速转动。$O\'$ 固定在底盘上。某时刻转杯转到如图所示位置，杯上 $A$ 点与 $O$、$O\'$ 恰好在同一条直线上。则（　　）\n\n' +
    'A. $A$ 点做匀速圆周运动\n' +
    'B. $O\'$ 点做匀速圆周运动\n' +
    'C. 此时 $A$ 点的速度小于 $O\'$ 点\n' +
    'D. 此时 $A$ 点的速度等于 $O\'$ 点',
  officialAnswer: 'B. $O\'$ 点做匀速圆周运动',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 江苏卷教师版 .pdf（P2）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-circular-motion',
    presetParams: { r: 5, omega: 1, t: 0 },
    presetDescription: '回顾匀速圆周运动的线速度方向与大小特征',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '匀速圆周运动与速度合成',
          textbookModule: '必修第二册 · 圆周运动',
          coreIdea: '相对地面，$O\'$ 固连底盘做匀速圆周运动；$A$ 点的速度是底盘圆周运动与转杯自转的矢量和：$\\vec{v}_A = \\vec{v}_{O\'} + \\vec{v}_{A\\text{绕}O\'}$。',
          knowledgeId: 'mechanics-5-4',
          animId: 'anim-circular-motion',
          animParams: { r: 5, omega: 1, t: 0 },
          animLabel: '打开匀速圆周运动动画',
        },
      ],
      stitchingPoints: ['在 $O, O\', A$ 共线且 $A$ 在 $OO\'$ 延长线上时，两个同向旋转产生的分速度方向相同，直接相加。'],
      disguises: ['旋转杯的双重转动容易让人忽略“$O\'$ 是转杯轴但固定在底盘上”这一事实。'],
    },
    conditionTable: [
      {
        signal: '底盘和转杯分别以 $O, O\'$ 为轴顺时针匀速转动，$O\'$ 固定在底盘上',
        triggeredModel: '运动合成与参考系',
        hiddenTrap: '误把 $A$ 绕 $O\'$ 的圆周运动当作 $A$ 相对地面的真实轨迹',
        firstAction: '确认 $O\'$ 绕 $O$ 做匀速圆周运动，$A$ 轨迹非圆周',
      },
      {
        signal: '图示时刻 $A$ 在 $OO\'$ 延长线上',
        triggeredModel: '同向速度矢量叠加',
        hiddenTrap: '忽视底盘和转杯均为顺时针转动',
        firstAction: '判断 $A$ 相对 $O\'$ 速度向左，$O\'$ 相对 $O$ 速度也向左，故 $v_A > v_{O\'}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '判别轨迹性质（排除 A、锁定 B）',
        scorePoint: '2 分',
        motivation: '先确定谁相对地面只有单一转动。',
        derivation:
          '$O\'$ 固定在匀速转动的底盘上，故 $O\'$ 相对地面绕 $O$ 点做匀速圆周运动（B 正确）。而 $A$ 点同时参与绕 $O\'$ 的转动与随 $O\'$ 绕 $O$ 的转动，合轨迹一般不是圆周，不做匀速圆周运动（A 错误）。',
      },
      {
        id: 'step-2',
        title: '胜负手：共线时刻同向叠加比较 $v_A$ 与 $v_{O\'}$',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation: '在 $O, O\', A$ 自上而下共线的图示时刻，切线方向都水平向左，速度大小可直接比较。',
        derivation:
          '底盘与转杯均沿顺时针转动。图示时刻 $A$ 在 $OO\'$ 延长线（最下端）：\n' +
          '1. 随平动参考系平移时，$O\'$ 的速度 $v_{O\'}$ 水平向左；\n' +
          '2. 在随 $O\'$ 平动但方向不变的参考系中，$A$ 绕 $O\'$ 的线速度 $v_{A\\text{绕}O\'}$ 同样水平向左。\n' +
          '两速度同向叠加（$\\vec{v}_A = \\vec{v}_{O\'} + \\vec{v}_{A\\text{绕}O\'}$），故此时 $v_A > v_{O\'}$，C、D 错误。选 B。',
      },
    ],
    hintCards: [
      { level: 1, stage: '找单一转动', prompt: '$O\'$ 固定在底盘上，它相对地面做什么运动？' },
      { level: 2, stage: '判切线方向', prompt: '底盘和转杯都顺时针转，在最下端 $A$ 点，两种转动带来的速度方向分别指向哪边？' },
      { level: 3, stage: '比大小', prompt: '两个速度方向相同，$v_A$ 和 $v_{O\'}$ 谁更大？' },
    ],
    microVariant: {
      title: '微变式：转杯转过半圈后 $A$ 位于 $O$ 与 $O\'$ 之间',
      statement: '若底盘与转杯角速度不同且仍同向顺时针，当 $A$ 转至 $OO\'$ 连线之间时，$v_A$ 与 $v_{O\'}$ 的大小关系是否仍一定满足 $v_A > v_{O\'}$？',
      oralRequirement: '口述原因。',
      referenceApproach: '不一定。此时 $A$ 相对 $O\'$ 的速度向右，与 $O\'$ 向左的速度反向叠加，合速度可能小于 $v_{O\'}$。',
    },
  },
  coachScript: {
    openingMessage: '双重旋转的“旋转杯”！记住先分清谁是单一圆周运动，再用速度合成比较最下端 $A$ 与 $O\'$。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别运动性质与选项',
        prompt: '在 $O\'$ 和 $A$ 中，谁做匀速圆周运动？图示时刻 $A$ 点速度比 $O\'$ 大还是小？选哪项？',
        expectedKeywords: ['O', '大', 'B'],
        successFeedback: '通关！$O\'$ 做匀速圆周运动且此时 $v_A > v_{O\'}$，选 B！',
        diagnostics: {
          missed_condition: '$O\'$ 固定在底盘上，只参与底盘的圆周运动。',
          wrong_model: '顺时针旋转在最下端切线方向水平向左。',
          tool_conversion_stuck: '两分速度同向叠加，故 $v_A > v_{O\'}$。',
          calculation_slip: '核对选项字母为 B。',
        },
      },
    ],
    closingSummary: [
      '第一，相对地面只有 $O\'$ 做单一的匀速圆周运动，$A$ 是复合运动。',
      '第二，底盘和转杯同向顺时针转动，共线外侧 $A$ 点处两分速度同向叠加。',
      '第三，因此图示时刻 $v_A > v_{O\'}$，本题选 B。',
    ],
    variantQuestion: '若转杯改为逆时针转动，图示时刻 $v_A$ 一定大于 $v_{O\'}$ 吗？',
  },
}
