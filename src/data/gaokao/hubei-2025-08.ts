import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2025_08: GaokaoProblem = {
  id: 'prob-2025-hubei-08',
  subject: 'physics',
  year: 2025,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 8,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '远距离输电中用户数增加与升压匝数调整的动态分析',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-5-3', 'electricity-5-4'],
  masterModelId: 'model-transformer-transmission',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2025年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P6–P8',
  diagramId: 'prob-2025-hubei-08',
  stem:
    '在如图所示的输电线路中，交流发电机的输出电压一定，两变压器均为理想变压器，左侧升压变压器的原、副线圈匝数分别为 $n_1$、$n_2$，两变压器间输电线路电阻为 $r$。下列说法正确的是（　　）\n\n' +
    'A. 仅增加用户数，$r$ 消耗的功率增大\n' +
    'B. 仅增加用户数，用户端的电压增大\n' +
    'C. 仅适当增加 $n_2$，用户端的电压增大\n' +
    'D. 仅适当增加 $n_2$，整个电路消耗的电功率减小',
  officialAnswer: 'AC',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025年高考物理试卷（湖北）（解析卷）.docx（P6–P8）+ 公开原卷交叉核对 + 变压器等效电阻动态分析独立验算确认。',
  targetAnimation: {
    animId: 'anim-power-transmission',
    presetParams: { mode: 0, P1: 100, U2: 11, r: 10, N: 10 },
    presetDescription:
      '载入远距离输电仿真，直观观察输电电压与负载变化对线路损耗功率和用户端电压的影响',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '理想变压器变压与变流规律',
          textbookModule: '选择性必修二 · 变压器',
          coreIdea:
            '输出电压由输入电压和匝数比决定：$\\frac{U_1}{U_2} = \\frac{n_1}{n_2}$、$\\frac{U_3}{U_4} = \\frac{n_3}{n_4}$；电流满足 $\\frac{I_3}{I_4} = \\frac{n_4}{n_3}$。',
          knowledgeId: 'electricity-5-3',
        },
        {
          name: '远距离输电与等效电阻法动态分析',
          textbookModule: '选择性必修二 · 电能的输送',
          coreIdea:
            '把降压变压器及其并联用户折算为输电线末端的等效电阻 $R_{\\text{等效}} = \\left(\\frac{n_3}{n_4}\\right)^2 R_{\\text{用户}}$，于是输电电流直接由 $I_2 = \\frac{U_2}{r + R_{\\text{等效}}}$ 一眼看穿！',
          knowledgeId: 'electricity-5-4',
          animId: 'anim-power-transmission',
          animParams: { mode: 0, P1: 100, U2: 11, r: 10, N: 10 },
          animLabel: '打开远距离输电仿真',
        },
      ],
      stitchingPoints: [
        '“交流发电机输出电压 $U_1$ 一定”锁死了升压副线圈电压 $U_2 = \\frac{n_2}{n_1}U_1$，从而允许把输电线与降压变压器视作一个由恒压源 $U_2$ 供电的简单串联电路。',
      ],
      disguises: [
        '如果直接用“功率不变”去套本题，就会错以为“升压后输电电流变小、总功率不变”（误选 D）。实际上发电机**电压**一定，不是输出功率一定！',
      ],
    },
    conditionTable: [
      {
        signal: '交流发电机输出电压 $U_1$ 一定（而非输出功率一定）',
        triggeredModel: '恒压源 + 等效电阻串并联模型',
        hiddenTrap: '切忌套用“$P$ 一定时升压则 $I_2$ 减小”！本题 $U_2$ 增大、负载不变时 $I_2$ 反而**增大**',
        firstAction: '写出 $I_2 = \\frac{U_2}{r + \\left(\\frac{n_3}{n_4}\\right)^2 R_{\\text{用户}}}$',
      },
      {
        signal: '仅增加用户数（用户并联）',
        triggeredModel: '并联总电阻减小规律',
        hiddenTrap: '用户越多并联越密，总电阻 $R_{\\text{用户}}$ 减小，导致线路分压 $I_2 r$ 增大',
        firstAction: '沿因果链推导：$R_{\\text{用户}}\\downarrow \\implies I_2\\uparrow \\implies P_r\\uparrow,\\ U_3\\downarrow,\\ U_{\\text{用户}}\\downarrow$',
      },
      {
        signal: '仅适当增加 $n_2$',
        triggeredModel: '升压变压器电压比 $U_2 = \\frac{n_2}{n_1}U_1$',
        hiddenTrap: '电路总功率 $P_{\\text{总}} = \\frac{U_2^2}{r + R_{\\text{等效}}}$ 随 $U_2$ 增大而增大',
        firstAction: '推出 $U_2\\uparrow \\implies I_2\\uparrow \\implies U_3 = I_2 R_{\\text{等效}}\\uparrow,\\ U_{\\text{用户}}\\uparrow,\\ P_{\\text{总}}\\uparrow$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：引入降压端等效电阻，把双变压器化为单回路',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '远距离输电动态分析最怕绕来绕去出错，只要把降压变压器和全部用户折算成一个等效电阻 $R_{\\text{等效}} = \\left(\\frac{n_3}{n_4}\\right)^2 R_{\\text{用户}}$，整条输电回路就是“电源 $U_2$ 串联 $r$ 与 $R_{\\text{等效}}$”，所有单调关系一眼看穿。',
        derivation:
          '设降压变压器原、副线圈匝数为 $n_3$、$n_4$，用户端总电阻为 $R_{\\text{用户}}$。由能量关系 $I_3^2 R_{\\text{等效}} = I_4^2 R_{\\text{用户}}$ 与 $I_3 n_3 = I_4 n_4$ 得：\n' +
          '$$R_{\\text{等效}} = \\left(\\frac{n_3}{n_4}\\right)^2 R_{\\text{用户}}$$\n' +
          '因 $I_2 = I_3$，输电线电流为：\n' +
          '$$I_2 = \\frac{U_2}{r + R_{\\text{等效}}} = \\frac{U_2}{r + \\left(\\frac{n_3}{n_4}\\right)^2 R_{\\text{用户}}}$$',
      },
      {
        id: 'step-2',
        title: '逐项检验 A、B（增加用户数）与 C、D（增加 n₂）',
        scorePoint: '选项核验',
        derivation:
          '① **仅增加用户数**：并联支路增多，$R_{\\text{用户}}$ 减小，$R_{\\text{等效}}$ 减小。因 $U_2 = \\frac{n_2}{n_1}U_1$ 不变，故 $I_2$ 增大。\n' +
          '线路损耗功率 $\\Delta P = I_2^2 r$ 增大（A 正确）；\n' +
          '降压输入电压 $U_3 = U_2 - I_2 r$ 减小，故用户端电压 $U_{\\text{用户}} = \\frac{n_4}{n_3}U_3$ 减小（B 错误）。\n' +
          '② **仅适当增加 $n_2$**：因 $U_1$ 一定，$U_2 = \\frac{n_2}{n_1}U_1$ 增大，而 $R_{\\text{等效}}$ 不变，故 $I_2$ 增大。\n' +
          '由 $U_3 = I_2 R_{\\text{等效}}$ 可知 $U_3$ 增大，故用户端电压 $U_{\\text{用户}} = \\frac{n_4}{n_3}U_3$ 增大（C 正确）；\n' +
          '整个电路消耗的电功率 $P_{\\text{总}} = U_2 I_2$ 因 $U_2$、$I_2$ 均增大而增大（D 错误）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先看清题干是“输出**电压**一定”还是“输出**功率**一定”！这个区别直接决定增加 $n_2$ 时 $I_2$ 是变大还是变小。',
      },
      {
        level: 2,
        stage: '等效电阻法',
        prompt: '把降压变压器和所有并联用户折算成输电线末端的等效电阻 $R_{\\text{等效}} = \\left(\\frac{n_3}{n_4}\\right)^2 R_{\\text{用户}}$，画出 $U_2$ 串联 $r$ 与 $R_{\\text{等效}}$ 的简单回路。',
      },
      {
        level: 3,
        stage: '动态因果链',
        prompt: '分别按“$R_{\\text{用户}}\\downarrow$”和“$U_2\\uparrow$”走一遍串并联分压，核对 $I_2$、$P_r$、$U_3$ 和 $P_{\\text{总}} = U_2 I_2$。',
      },
    ],
    microVariant: {
      title: '微变式：若改为发电机输出功率 P₁ 一定',
      statement: '如果把题干改成“交流发电机输出**功率** $P_1$ 一定”，此时仅适当增加 $n_2$，线路损耗功率 $P_r$ 如何变化？',
      oralRequirement: '口述为什么功率一定时增加 $n_2$ 反而会使 $P_r$ 减小。',
      referenceApproach:
        '$P_1 = U_2 I_2$ 一定时，增加 $n_2$ 使 $U_2$ 增大，从而 $I_2 = \\frac{P_1}{U_2}$ **减小**，故线路损耗功率 $P_r = I_2^2 r$ 减小。',
    },
  },
  coachScript: {
    openingMessage:
      '这道远距离输电多选题有一个超级致命的审题点：题干说的是发电机“输出**电压**一定”，不是输出功率一定！先把用户端折算成等效电阻 $R_{\\text{等效}}$，你来说说“仅增加用户数”时，$R_{\\text{等效}}$ 怎么变？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '增加用户数动态分析',
        prompt: '仅增加用户数（并联支路增多）时，$R_{\\text{用户}}$ 减小，导致输电电流 $I_2$ 怎么变？$r$ 消耗的功率和用户端电压各怎么变？',
        expectedKeywords: ['增大', '减小'],
        successFeedback: '非常稳！$I_2$ 增大，所以 $r$ 消耗的功率增大（A 正确），线路分压增大导致用户电压减小（排除 B）。',
        diagnostics: {
          missed_condition: '家庭/用户都是并联连接，用户越多，并联总电阻越小。',
          wrong_model: '用 $I_2 = \\frac{U_2}{r + R_{\\text{等效}}}$ 判断，分母变小则 $I_2$ 变大。',
          tool_conversion_stuck: '再看 $U_3 = U_2 - I_2 r$，$I_2$ 变大所以 $U_3$ 变小，$U_{\\text{用户}}$ 也变小。',
          calculation_slip: '核对对应关系：$P_r$ 增大，$U_{\\text{用户}}$ 减小。',
        },
      },
      {
        id: 'cp-2',
        title: '增加升压匝数 n₂ 分析',
        prompt: '仅适当增加 $n_2$ 时，$U_2$ 增大而总等效电阻不变。输电电流 $I_2$、用户端电压以及整个电路总功率分别怎么变？最终选哪两项？',
        expectedKeywords: ['AC'],
        successFeedback: '漂亮通关！$U_2$ 与 $I_2$ 都增大，用户电压与总功率均增大，答案 AC！',
        diagnostics: {
          missed_condition: '再盯一眼题干：输出**电压**一定，不是输出功率一定！',
          wrong_model: '回路总电阻不变，电压 $U_2$ 升高必然导致电流 $I_2$ 增大、总功率 $U_2 I_2$ 增大。',
          tool_conversion_stuck: '由 $U_3 = I_2 R_{\\text{等效}}$，电流变大则降压端电压和用户电压都变大。',
          calculation_slip: '核对选项字母：A 和 C 正确。',
        },
      },
    ],
    closingSummary: [
      '第一，审远距离输电题先圈关键词：是“输入电压 $U_1$ 一定”还是“输入功率 $P_1$ 一定”。',
      '第二，等效电阻法 $R_{\\text{等效}} = \\left(\\frac{n_3}{n_4}\\right)^2 R_{\\text{用户}}$ 能把双变压器瞬间化为简单串联电路。',
      '第三，增加并联用户 $\\Rightarrow R_{\\text{用户}}\\downarrow \\Rightarrow I_2\\uparrow \\Rightarrow P_r\\uparrow$ 且 $U_{\\text{用户}}\\downarrow$。',
    ],
    variantQuestion: '若题干改成“输出**功率** $P_1$ 一定”，口述仅增加 $n_2$ 时线路损耗功率 $P_r$ 怎么变？',
  },
}
