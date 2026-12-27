import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2026_08: GaokaoProblem = {
  id: 'prob-2026-hubei-08',
  subject: 'physics',
  year: 2026,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 8,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '双副线圈理想变压器有效值、频率与电流最大值辨析',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-5-2', 'electricity-5-3'],
  masterModelId: 'model-transformer-transmission',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2026/2026年高考湖北卷物理高考真题（网络 收集版）（原卷版）.docx',
  sourcePages: 'P3–P4',
  diagramId: 'prob-2026-hubei-08',
  stem:
    '如图所示，有一理想变压器，其原线圈输入电压为 $u = 100\\sqrt{2}\\sin 100\\pi t\\text{ (V)}$，在一个副线圈上接额定电压为 $220\\text{ V}$、额定功率为 $10\\text{ W}$ 的灯泡甲，在另一个单匝副线圈上接额定电压为 $2\\text{ V}$、额定功率为 $1\\text{ W}$ 的灯泡乙，两灯泡均能正常发光。下列说法正确的是（　　）\n\n' +
    'A. 原线圈的匝数为 $50$\n' +
    'B. 输入电压的频率为 $100\\text{ Hz}$\n' +
    'C. 原线圈的输入功率为 $11\\text{ W}$\n' +
    'D. 流过原线圈的电流最大值为 $0.11\\text{ A}$',
  officialAnswer: 'AC',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖北原卷版 .docx（P3–P4）与解析版 .docx（P7–P8）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-transformer',
    presetParams: { mode: 0, n1: 50, n2: 110, U1: 100, R: 100 },
    presetDescription:
      '载入理想变压器仿真（取原线圈 U₁=100 V、n₁=50 匝、副线圈 n₂=110 匝复现 220 V 升压关系与功率守恒）',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '正弦交流电有效值、峰值与频率',
          textbookModule: '选择性必修二 · 交变电流',
          coreIdea: '由 $u = U_m\\sin\\omega t$ 直接读取 $U_1 = \\frac{U_m}{\\sqrt{2}} = 100\\text{ V}$、$f = \\frac{\\omega}{2\\pi} = 50\\text{ Hz}$。',
          knowledgeId: 'electricity-5-2',
        },
        {
          name: '多副线圈理想变压器规律',
          textbookModule: '选择性必修二 · 变压器',
          coreIdea:
            '电压比仍严格等于匝数比 $\\frac{U_1}{n_1} = \\frac{U_2}{n_2} = \\frac{U_3}{n_3}$；输入功率等于全部副线圈输出功率之和 $P_1 = P_2 + P_3$。',
          knowledgeId: 'electricity-5-3',
          animId: 'anim-transformer',
          animParams: { mode: 0, n1: 50, n2: 110, U1: 100, R: 100 },
          animLabel: '打开变压器原理动画',
        },
      ],
      stitchingPoints: [
        '通过“单匝副线圈电压 $2\\text{ V}$”直接锁死每匝电压为 $2\\text{ V}$，进而用 $U_1 = 100\\text{ V}$ 算出原线圈匝数 $n_1 = 50$。',
      ],
      disguises: [
        '选项 D 把原线圈电流的**有效值** $0.11\\text{ A}$ 偷换概念写成“最大值”，是变压器选择题最经典的文字坑。',
        '选项 B 把角速度 $\\omega = 100\\pi$ 去掉 $\\pi$ 后直接当成频率 $100\\text{ Hz}$，漏掉了除以 $2$。',
      ],
    },
    conditionTable: [
      {
        signal: '$u = 100\\sqrt{2}\\sin 100\\pi t\\text{ (V)}$',
        triggeredModel: '正弦交流电四量读取',
        hiddenTrap: '计算匝数和功率必须用**有效值** $100\\text{ V}$，求频率必须用 $f = \\frac{\\omega}{2\\pi}$',
        firstAction: '立刻标出 $U_1 = 100\\text{ V}$、$f = 50\\text{ Hz}$',
      },
      {
        signal: '单匝副线圈接 $2\\text{ V}$、$1\\text{ W}$ 灯泡乙正常发光',
        triggeredModel: '每匝电动势相等 $\\frac{U_1}{n_1} = \\frac{U_3}{n_3}$',
        hiddenTrap: '多副线圈时不能用单副线圈电流反比公式 $\\frac{I_1}{I_2} = \\frac{n_2}{n_1}$，必须用功率守恒！',
        firstAction: '由 $\\frac{100}{n_1} = \\frac{2}{1}$ 解出 $n_1 = 50$',
      },
      {
        signal: '两灯泡均正常发光，问电流最大值',
        triggeredModel: '功率守恒 $P_1 = P_2 + P_3$ 与 $I_m = \\sqrt{2}I$',
        hiddenTrap: '算出的 $I_1 = \\frac{P_1}{U_1} = 0.11\\text{ A}$ 是有效值，最大值还要乘 $\\sqrt{2}$',
        firstAction: '先算 $P_1 = 10 + 1 = 11\\text{ W}$，再算 $I_{1m} = \\sqrt{2}\\cdot\\frac{11}{100}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '选项 A、B：读准有效值与频率，定出原线圈匝数',
        scorePoint: '选项 AB',
        derivation:
          '由 $u = 100\\sqrt{2}\\sin 100\\pi t\\text{ (V)}$ 可知，原线圈输入电压有效值 $U_1 = 100\\text{ V}$，角频率 $\\omega = 100\\pi\\text{ rad/s}$，故频率：\n' +
          '$$f = \\frac{\\omega}{2\\pi} = 50\\text{ Hz}$$（B 错误）\n' +
          '单匝副线圈接额定电压 $2\\text{ V}$ 的灯泡乙且正常发光，故每匝电压为 $2\\text{ V}$，由 $\\frac{U_1}{n_1} = \\frac{U_3}{1}$ 得：\n' +
          '$$n_1 = \\frac{100}{2} = 50$$（A 正确）',
      },
      {
        id: 'step-2',
        title: '选项 C、D 胜负手：多副线圈用功率守恒求输入电流，区分有效值与最大值',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '这题最大的陷阱不是计算，而是两个文字偷换——把有效值 $0.11\\text{ A}$ 说成最大值。只要养成“功率必用有效值、问最大值必乘 $\\sqrt{2}$”的条件反射，10 秒稳拿满分。',
        derivation:
          '理想变压器输入功率等于总输出功率：\n' +
          '$$P_1 = P_{\\text{甲}} + P_{\\text{乙}} = 10\\text{ W} + 1\\text{ W} = 11\\text{ W}$$（C 正确）\n' +
          '原线圈电流有效值为 $I_1 = \\frac{P_1}{U_1} = \\frac{11}{100}\\text{ A} = 0.11\\text{ A}$，故其电流最大值为：\n' +
          '$$I_{1m} = \\sqrt{2}I_1 = 0.11\\sqrt{2}\\text{ A}$$（D 错误）',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '从 $u = 100\\sqrt{2}\\sin 100\\pi t\\text{ (V)}$ 里分别找出输入电压有效值 $U_1$ 和频率 $f$。',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '单匝副线圈电压是 $2\\text{ V}$，那原线圈电压 $100\\text{ V}$ 对应多少匝？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '算出 $I_1 = 0.11\\text{ A}$ 后，回头盯紧选项 D 最后一个词是“有效值”还是“最大值”！',
      },
    ],
    microVariant: {
      title: '微变式：灯泡甲额定电压仍为 $220\\text{ V}$，求甲副线圈匝数',
      statement: '保持本题参数不变，接灯泡甲的那个副线圈匝数 $n_2$ 是多少？若灯泡乙突然断路，灯泡甲亮度如何变化？',
      oralRequirement: '只需口述匝数 $n_2$ 以及乙断路后甲亮度的变化原因。',
      referenceApproach:
        '每匝电压为 $2\\text{ V}$，故 $n_2 = \\frac{220}{2} = 110$ 匝。理想变压器输出电压只由输入电压与匝数比决定，故乙断路后甲电压不变、亮度不变（原线圈输入功率降为 $10\\text{ W}$）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2026 湖北第 8 题是双副线圈理想变压器送分好题，专门抓“有效值/最大值”和“频率”两个小坑。先从表达式 $u = 100\\sqrt{2}\\sin 100\\pi t$ 读出 $U_1$ 和 $f$ 吧！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '读有效值、频率并算匝数',
        prompt: '原线圈输入电压有效值 $U_1$ 和频率 $f$ 各是多少？结合单匝副线圈电压 $2\\text{ V}$，原线圈匝数 $n_1$ 是多少？',
        expectedKeywords: ['100', '50'],
        successFeedback: '稳！$U_1 = 100\\text{ V}$、$f = 50\\text{ Hz}$（排除 B）、$n_1 = 50$ 匝（A 正确）。',
        diagnostics: {
          missed_condition: '“单匝”就是 $n_3 = 1$，每匝电压直接等于 $2\\text{ V}$。',
          wrong_model: '正弦交流电有效值等于峰值除以 $\\sqrt{2}$，频率等于 $\\frac{\\omega}{2\\pi}$。',
          tool_conversion_stuck: '用 $\\frac{U_1}{n_1} = \\frac{U_3}{1}$ 把 $100$ 除以 $2$。',
          calculation_slip: '注意 $\\omega = 100\\pi$ 除以 $2\\pi$ 是 $50\\text{ Hz}$，不是 $100\\text{ Hz}$。',
        },
      },
      {
        id: 'cp-2',
        title: '功率守恒与电流最大值',
        prompt: '两灯泡额定功率为 $10\\text{ W}$ 和 $1\\text{ W}$。原线圈输入功率和电流最大值各是多少？',
        expectedKeywords: ['11', '√2', '0.11'],
        successFeedback: '通关！输入功率 $11\\text{ W}$（C 正确），电流有效值 $0.11\\text{ A}$，最大值是 $0.11\\sqrt{2}\\text{ A}$（排除 D），答案 AC！',
        diagnostics: {
          missed_condition: '回头看选项 D，问的是“最大值”而不是“有效值”！',
          wrong_model: '理想变压器输入功率等于所有副线圈功率之和 $P_1 = P_2 + P_3$。',
          tool_conversion_stuck: '先求有效值 $I_1 = P_1 / U_1$，最大值再乘 $\\sqrt{2}$。',
          calculation_slip: '核对小数点：$11 / 100 = 0.11\\text{ A}$。',
        },
      },
    ],
    closingSummary: [
      '第一，看到正弦电压表达式，第一步立刻把有效值 $U_1$ 和频率 $f = \\frac{\\omega}{2\\pi}$ 写在旁边。',
      '第二，多副线圈变压器永远紧扣“每匝电压相同”与“总功率守恒”。',
      '第三，算完电流务必再看一眼题干/选项问的是有效值还是最大值，差一个 $\\sqrt{2}$ 就是 4 分。',
    ],
    variantQuestion:
      '如果灯泡乙突然烧断，口述灯泡甲的亮度会不会变化？为什么？',
  },
}
