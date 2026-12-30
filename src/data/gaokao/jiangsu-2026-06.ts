import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2026_06: GaokaoProblem = {
  id: 'prob-2026-jiangsu-06',
  subject: 'physics',
  year: 2026,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 6,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '非匀强电场等势面中正电荷沿直线运动的电势与电势能变化',
  topic: 'electrostatics-circuits',
  topicLabel: '电场与恒定电流',
  knowledgeIds: ['electricity-1-5', 'electricity-1-6'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2026年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P2–P3',
  diagramId: 'prob-2026-jiangsu-06',
  stem:
    '某电场的等势面如图所示，$A$、$B$ 两点位于同一等势面上，一个带正电的点电荷沿直线从 $A$ 运动到 $B$ 的过程中（　　）\n\n' +
    'A. 所受的电场力保持不变\n' +
    'B. 所受的电场力一直做负功\n' +
    'C. 电势能先减小后增大\n' +
    'D. 经过的各点电势先增大后减小',
  officialAnswer: 'C',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 江苏卷教师版 .pdf（P2–P3）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-field-lines',
    presetParams: { topology: 2, qSource: 5, showFieldLines: 1, showEquipotentials: 1 },
    presetDescription: '载入电场线与等势面仿真，回顾等差等势面疏密表示场强大小的规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '等差等势面疏密与场强大小',
          textbookModule: '必修三 · 等势面',
          coreIdea: '图中等势面数值依次为 $15\\text{ V}, 10\\text{ V}, 5\\text{ V}, 0$，相邻差值恒为 $5\\text{ V}$；间距疏密不同说明是非匀强电场，电场力会变化。',
          knowledgeId: 'electricity-1-5',
          animId: 'anim-field-lines',
          animParams: { topology: 2, qSource: 5, showFieldLines: 1, showEquipotentials: 1 },
          animLabel: '打开等势面仿真',
        },
        {
          name: '正电荷电势能 E_p = qφ',
          textbookModule: '必修三 · 电势能和电势',
          coreIdea: '正电荷（$q > 0$）的电势能与电势同增同减；从 $15\\text{ V}$ 穿过中心低电势区再到 $15\\text{ V}$，电势先降后升，电势能先减后增。',
          knowledgeId: 'electricity-1-6',
        },
      ],
      stitchingPoints: [
        '沿直线路径读取依次穿过的等势面数值 $15\\text{ V} \\to 10\\text{ V} \\to 5\\text{ V} \\to 0 \\to 5\\text{ V} \\to 10\\text{ V} \\to 15\\text{ V}$，瞬间定性所有选项！',
      ],
      disguises: [
        '偏心嵌套等势面右侧更密、左侧更疏，直观展示是非匀强电场，直接排除 A。',
      ],
    },
    conditionTable: [
      {
        signal: '偏心等差等势面（$15\\text{ V}, 10\\text{ V}, 5\\text{ V}, 0$）',
        triggeredModel: '疏密不均 $\\Rightarrow$ 场强变化',
        hiddenTrap: '忽略等势面疏密变化误以为匀强电场',
        firstAction: '排除 A（电场力不变）',
      },
      {
        signal: '带**正电**电荷从 $A$ 沿直线穿过内部到 $B$',
        triggeredModel: '$E_p = q\\varphi$（$q > 0$）与 $W = -\\Delta E_p$',
        hiddenTrap: '混淆正电荷与负电荷的电势能走势',
        firstAction: '标出 $\\varphi$ 先减后增 $\\implies E_p$ 先减后增 $\\implies$ 电场力先做正功后做负功',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：沿路径读出电势序列 15→10→5→0→5→10→15',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '不用画复杂的电场线！直接沿着虚线 $AB$ 读经过的等势面数值：从 $15\\text{ V}$ 一路降到 $0$ 再升回 $15\\text{ V}$，正电荷电势能跟着“先减后增”，四个选项一秒清盘！',
        derivation:
          'A．图中相邻等势面电势差均为 $5\\text{ V}$，但间距疏密明显不均（右侧更密、左侧更疏），说明是非匀强电场，电场强度大小和方向都在变化，故正电荷所受电场力不断变化，A 错误。\n' +
          'C、D．沿直线从 $A$（$15\\text{ V}$）运动到 $B$（$15\\text{ V}$），经过各点的电势先减小（降至内部接近 $0\\text{ V}$）后增大（升回 $15\\text{ V}$），故 D 错误。由于点电荷带正电，由 $E_p = q\\varphi$ 可知其电势能先减小后增大，C 正确。\n' +
          'B．电势能先减小后增大，说明电场力先做正功后做负功，故 B 错误。故选 C。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '看疏密',
        prompt: '图中相邻等差等势面的间距一样宽吗？这说明电场力恒定吗？',
      },
      {
        level: 2,
        stage: '读电势序列',
        prompt: '从 $A$ 点沿虚直线走到 $B$ 点，读出经过的等势面数值怎么变化？',
      },
      {
        level: 3,
        stage: '正电荷电势能',
        prompt: '正电荷电势能 $E_p = q\\varphi$ 与电势同增同减，据此判定 C 和 B 谁正确。',
      },
    ],
    microVariant: {
      title: '微变式：若改为带负电的点电荷',
      statement: '如果把题中正电荷换成负电荷沿直线从 $A$ 运动到 $B$，其电势能和电场力做功情况如何变化？',
      oralRequirement: '口述负电荷电势能变化方向与做功正负。',
      referenceApproach:
        '负电荷电势能与电势反增反减，电势先减后增则电势能**先增大后减小**，电场力先做负功后做正功。',
    },
  },
  coachScript: {
    openingMessage:
      '等势面题最稳的方法就是“沿路读数”。顺着虚线从 $A$ 走到 $B$，看看电势怎么变！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别电势、电势能与做功',
        prompt: '从 $A$ 沿直线到 $B$，电势先减小后增大。对正电荷而言，电势能怎么变？选哪个选项？',
        expectedKeywords: ['先减小后增大', 'C'],
        successFeedback: '通关！正电荷电势能与电势同增同减，先减小后增大，选 C！',
        diagnostics: {
          missed_condition: '题干明确是“带正电”的点电荷。',
          wrong_model: '正电荷满足 $E_p = q\\varphi$（$q > 0$），与电势变化趋势相同。',
          tool_conversion_stuck: '等差等势面疏密不均，排除 A；先正功后负功，排除 B。',
          calculation_slip: '唯一正确的选项是 C。',
        },
      },
    ],
    closingSummary: [
      '第一，等差等势面越密的地方场强越大，疏密不均直接判定为非匀强电场。',
      '第二，做题时直接顺着路径读等势面数值变化，比空想电场线方向快且准。',
      '第三，正电荷 $E_p$ 与 $\\varphi$ 同增同减，负电荷则相反。',
    ],
    variantQuestion:
      '如果把带正电的点电荷换成带负电的，口述从 $A$ 到 $B$ 电势能怎么变化？',
  },
}
