import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2024_08: GaokaoProblem = {
  id: 'prob-2024-hubei-08',
  subject: 'physics',
  year: 2024,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 8,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '电荷守恒定律与静电场电势能判断',
  topic: 'electrostatics-circuits',
  topicLabel: '静电场概念与电势能',
  knowledgeIds: ['electricity-1-0', 'electricity-1-5', 'electricity-1-6'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2024年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P7–P8',
  stem:
    '关于电荷和静电场，下列说法正确的是（ ）\n\nA. 一个与外界没有电荷交换的系统，电荷的代数和保持不变\nB. 电场线与等势面垂直，且由电势低的等势面指向电势高的等势面\nC. 点电荷仅在电场力作用下从静止释放，该点电荷的电势能将减小\nD. 点电荷仅在电场力作用下从静止释放，将从高电势的地方向低电势的地方运动',
  officialAnswer: 'AC',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '2024 年湖北高考物理第 8 题，经文档页面渲染逐页核阅本地 2024 湖北卷解析卷 .docx（P7–P8）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-field-lines',
    presetParams: { showFieldLines: 1, showEquipotentials: 1 },
    presetDescription: '载入电场线与等势面关系演示：观察电场线指向电势降低方向',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '电荷守恒定律',
          textbookModule: '必修三 · 静电场及其应用',
          coreIdea: '电荷既不会创生，也不会消灭，只能从一个物体转移到另一个物体；与外界无电荷交换的系统，电荷代数和恒定。',
          knowledgeId: 'electricity-1-0',
        },
        {
          name: '电场线与等势面关系',
          textbookModule: '必修三 · 静电场中的能量',
          coreIdea: '电场线与等势面处处垂直，且总是由电势高的等势面指向电势低的等势面。',
          knowledgeId: 'electricity-1-5',
          animId: 'anim-field-lines',
          animParams: { showFieldLines: 1, showEquipotentials: 1 },
          animLabel: '打开电场线与等势面动画',
        },
        {
          name: '电场力做功与电势能变化',
          textbookModule: '必修三 · 静电场中的能量',
          coreIdea: '电场力做正功电势能减小；而电势高低走向取决于点电荷的正负（$E_p = q\\varphi$）。',
          knowledgeId: 'electricity-1-6',
        },
      ],
      stitchingPoints: [
        '把“电势能变化”与“电势变化”放在同一情境（仅在电场力作用下从静止释放）中对照考查，检验学生是否清楚两者的电性差异。',
      ],
      disguises: [
        'C、D 选项前半句完全相同，刻意隐去“正/负”点电荷的电性，诱使学生把“电势能减小”和“电势降低”混为一谈。',
      ],
    },
    conditionTable: [
      {
        signal: '点电荷仅在电场力作用下从静止释放',
        triggeredModel: '功能关系 $W_{\\text{电}} = -\\Delta E_p = \\Delta E_k$',
        hiddenTrap: '从静止开始动起来，动能必然从 $0$ 增加，所以电场力一定做正功、电势能一定减小（与电性无关）',
        firstAction: '确认 C 一定正确',
      },
      {
        signal: '选项 D 未说明点电荷是正电荷还是负电荷',
        triggeredModel: '电势与电势能关系 $\\varphi = \\frac{E_p}{q}$',
        hiddenTrap: '负电荷顺着电场力加速时电势能减小，但它的电势反而在升高',
        firstAction: '举负电荷反例，排除 D',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '逐项核查定义（A、B 项）',
        scorePoint: '2 分',
        derivation:
          'A．根据电荷守恒定律，一个与外界没有电荷交换的系统，电荷的代数和保持不变，A 正确。\nB．沿电场线方向电势逐渐降低，因此电场线与等势面垂直，且由电势高的等势面指向电势低的等势面，B 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：区分“电势能必然减小”与“电势未必降低”（C、D 项）',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          'C 和 D 像一对双胞胎，很多同学会把“从高电势向低电势运动”当成常识。只要牢记公式 $E_p = q\\varphi$，在 $E_p$ 减小的同时，乘了负号的 $q < 0$ 会让 $\\varphi$ 反过来增大！',
        derivation:
          'C．点电荷从静止释放且仅受电场力，除非受力恰好为零保持静止（题干隐含非零电场力驱动运动），否则电场力一定做正功，动能增加、电势能减小，C 正确。\nD．由 $E_p = q\\varphi$ 可知，正电荷电势能减小时向低电势运动，而负电荷电势能减小时向高电势运动，题干未限定正电荷，故 D 错误。故选 AC。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先检查最基础的 A、B：沿着电场线走，电势是越来越高还是越来越低？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '一个静止的粒子仅受电场力开始运动，它的动能变大了，这部分能量是从哪儿来的？',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '把题目里的“点电荷”换成“电子（负电荷）”，它从静止释放后会往电势高处跑还是低处跑？',
      },
    ],
    microVariant: {
      title: '微变式：带初速度进入电场',
      statement: '如果把“从静止释放”改为“以一定初速度仅在电场力作用下运动”，C 项还一定成立吗？',
      oralRequirement: '口述：举一个反例说明电势能也可以增大。',
      referenceApproach:
        '不一定成立。当带电粒子逆着电场力方向运动（如正电荷逆电场线射入）时，电场力做负功，动能转化为电势能，电势能反而增大。',
    },
  },
  coachScript: {
    openingMessage:
      '这道多选题重点考静电场几个最容易混淆的概念。我们先看前两项：电荷守恒和电场线方向，A 和 B 哪个对、哪个说反了？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判断 A、B 两项',
        prompt: 'A 说电荷代数和不变，B 说电场线由低电势指向高电势，哪个正确？',
        expectedKeywords: ['A', 'B错', '高到低', '高电势', '降低'],
        successFeedback: '答对了！A 是电荷守恒定律的表述；B 说反了，电场线总是由高电势指向低电势。',
        diagnostics: {
          missed_condition: '注意看 B 项字眼，写的是“由电势低的指向电势高的”。',
          wrong_model: '沿着电场线方向电势逐渐降低，记住“顺线降电势”。',
          tool_conversion_stuck: '想象正检验电荷顺电场线加速，电势能降低，所以电势降低。',
          calculation_slip: '再核对一下 A 项“代数和”包含正负电荷符号抵消。',
        },
      },
      {
        id: 'cp-2',
        title: '辨析 C、D 的电性陷阱',
        prompt: '点电荷从静止释放仅受电场力，电势能一定减小吗？它一定从高电势去低电势吗？',
        expectedKeywords: ['AC', 'C对', 'D错', '负电荷'],
        successFeedback: '非常清醒！动能增加必伴随电势能减小（C 对）；但负电荷会向高电势运动（D 错），答案 AC。',
        diagnostics: {
          missed_condition: '题干没有写明是“正”点电荷，必须同时考虑负电荷。',
          wrong_model: '“电势能减小”不等于“电势降低”，负电荷满足 $E_p = q\\varphi$ 反号关系。',
          tool_conversion_stuck: '把电子放进平行板电场，它会从负极板（低电势）奔向正极板（高电势）。',
          calculation_slip: '把 C 和 D 分开判断，选 AC。',
        },
      },
    ],
    closingSummary: [
      '电荷守恒针对孤立系统而言，是指正负电荷的“代数和”保持不变。',
      '电场线处处垂直等势面，且永远由高电势指向低电势。',
      '静电释放时电势能必减（与电性无关），但电势高低走向必须先看电荷正负。',
    ],
    variantQuestion: '若点电荷带一定初速度进入电场且仅受电场力，它的电势能还一定减小吗？',
  },
}
