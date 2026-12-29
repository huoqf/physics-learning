import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2024_05: GaokaoProblem = {
  id: 'prob-2024-hubei-05',
  subject: 'physics',
  year: 2024,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 5,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '正弦交流电双向理想二极管分时短路功率比',
  topic: 'electromagnetic-induction',
  topicLabel: '交变电流与二极管',
  knowledgeIds: ['electricity-5-2', 'electricity-2-2'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2024年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P3–P4',
  diagramId: 'prob-2024-hubei-05',
  stem:
    '在如图所示电路中接入正弦交流电，灯泡 $\\mathrm{L}_1$ 的电阻是灯泡 $\\mathrm{L}_2$ 的 $2$ 倍。假设两个二极管正向电阻为 $0$、反向电阻无穷大。闭合开关 $\\mathrm{S}$，灯泡 $\\mathrm{L}_1$、$\\mathrm{L}_2$ 的电功率之比 $P_1 : P_2$ 为（ ）\n\nA. $2 : 1$\nB. $1 : 1$\nC. $1 : 2$\nD. $1 : 4$',
  officialAnswer: 'C. 1:2',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '2024 年湖北高考物理第 5 题，经文档页面渲染逐页核阅本地 2024 湖北卷解析卷 .docx（P3–P4）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-ac-values',
    presetParams: { mode: 0, waveform: 0 },
    presetDescription: '载入交变电流有效值演示：理解半波导通时的有效值与平均功率计算',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '理想二极管的单向导电性',
          textbookModule: '选择性必修二 · 交变电流',
          coreIdea: '理想二极管正向导通时可视为导线（电阻为 $0$，短路并联支路），反向截止时可视为断路。',
          knowledgeId: 'electricity-2-2',
        },
        {
          name: '交流电有效值与电功率',
          textbookModule: '选择性必修二 · 交变电流',
          coreIdea: '在一个周期内分别统计每只灯泡两端电压的波形与有效值，用 $P = \\frac{U_{\\text{eff}}^2}{R}$ 计算平均功率。',
          knowledgeId: 'electricity-5-2',
          animId: 'anim-ac-values',
          animParams: { mode: 0, waveform: 0 },
          animLabel: '打开交流电有效值动画',
        },
      ],
      stitchingPoints: [
        '将正弦交流电按正、负半周期拆成两张等效直流电路图，发现两只灯泡轮流单独接在电源两端。',
      ],
      disguises: [
        '两只灯泡看似上下串联，容易误用串联功率比公式 $P_1 : P_2 = R_1 : R_2 = 2 : 1$（错选 A）。',
      ],
    },
    conditionTable: [
      {
        signal: '两个二极管一正一反分别与 $\\mathrm{L}_1$、$\\mathrm{L}_2$ 并联',
        triggeredModel: '分半周期画等效电路（短路/断路分析）',
        hiddenTrap: '二极管的导通方向是相反的，每个半周期总有一个二极管把与它并联的灯泡短路',
        firstAction: '分别标出“上正下负”和“下正上负”两种电流路径',
      },
      {
        signal: '两个灯泡均工作半个周期、其余半个周期短路熄灭',
        triggeredModel: '半波有效值与功率比 $P = \\frac{U_{\\text{eff}}^2}{R}$',
        hiddenTrap: '此时两灯不是串联分压关系，而是轮流承受全部电源电压，等效电压有效值相等',
        firstAction: '写出 $U_{\\text{灯}} = \\frac{U}{\\sqrt{2}}$，再算 $P_1 : P_2 = R_2 : R_1$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：分正负半周期画出两张等效电路',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '看到电路里出现二极管和交流电，千万别把它当成固定串联电路！最稳的做法是假设两个半周期的电流方向，把正向导通的二极管涂成导线（短路并联灯泡），把反向截止的擦成断路。',
        derivation:
          '1. 当电源上端为正、下端为负时（正半周）：与 $\\mathrm{L}_1$ 并联的二极管正向导通，将 $\\mathrm{L}_1$ 短路；与 $\\mathrm{L}_2$ 并联的二极管反向截止。此时只有 $\\mathrm{L}_2$ 单独接在交流电源两端。\n2. 当电源下端为正、上端为负时（负半周）：与 $\\mathrm{L}_2$ 并联的二极管正向导通，将 $\\mathrm{L}_2$ 短路；与 $\\mathrm{L}_1$ 并联的二极管反向截止。此时只有 $\\mathrm{L}_1$ 单独接在交流电源两端。',
      },
      {
        id: 'step-2',
        title: '用有效值计算两灯电功率之比',
        scorePoint: '2 分',
        derivation:
          '设正弦交流电源电压的有效值为 $U$。在一个周期 $T$ 内，每只灯泡都恰有 $\\frac{T}{2}$ 的时间承受电源电压，另 $\\frac{T}{2}$ 的时间电压为 $0$，因此两灯泡两端电压有效值均为：\n$$U_1 = U_2 = \\frac{U}{\\sqrt{2}}$$\n由平均电功率公式 $P = \\frac{U_{\\text{eff}}^2}{R}$ 及 $R_1 = 2R_2$ 可得：\n$$P_1 : P_2 = \\frac{U_1^2}{R_1} : \\frac{U_2^2}{R_2} = R_2 : R_1 = 1 : 2$$\n故选 C。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '在交流电的某一个半周期里，两个二极管能同时导通吗？还是只能通一个？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '当上面的二极管导通时，它的电阻为 $0$，会把它旁边并联的灯泡 $\\mathrm{L}_1$ 怎么样？',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '既然 $\\mathrm{L}_1$ 和 $\\mathrm{L}_2$ 各自单独接在电源上工作半个周期，它们两端的电压有效值相等，那功率比和电阻比是正比还是反比？',
      },
    ],
    microVariant: {
      title: '微变式：仅保留与 $\\mathrm{L}_1$ 并联的上方二极管',
      statement: '若撤去与 $\\mathrm{L}_2$ 并联的下方二极管，仅保留与 $\\mathrm{L}_1$ 并联的上方二极管，其余条件不变，闭合开关后两灯电功率之比 $P_1 : P_2$ 为多少？',
      oralRequirement: '口述：正、负半周期里电路分别是什么连接方式？',
      referenceApproach:
        '正半周上二极管导通短路 $\\mathrm{L}_1$，$\\mathrm{L}_2$ 单独接电源（瞬时平均功率 $P_{2+} = \\frac{U^2}{R_2}$，$P_{1+} = 0$）；负半周上二极管截止，两灯串联（总电阻 $3R_2$，分得功率 $P_{1-} = \\frac{2U^2}{9R_2}$、$P_{2-} = \\frac{U^2}{9R_2}$）。全周期平均得 $P_1 = \\frac{U^2}{9R_2}$、$P_2 = \\frac{5U^2}{9R_2}$，故 $P_1 : P_2 = 1 : 5$。',
    },
  },
  coachScript: {
    openingMessage:
      '这题最容易掉进“串联功率跟电阻成正比”的陷阱。我们先把两个二极管看清：当交流电源上正下负时，哪只灯泡会被二极管短路？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '画出正半周期等效电路',
        prompt: '上端为正、下端为负时，上面那个箭头朝下的二极管导通吗？谁被短路、谁接在电源上？',
        expectedKeywords: ['L1', '短路', 'L2', '导通'],
        successFeedback: '准确！上管导通把 $\\mathrm{L}_1$ 短路，此时只有 $\\mathrm{L}_2$ 单独接在电源两端。',
        diagnostics: {
          missed_condition: '看图中的二极管方向：上方二极管三角形尖端朝下，电流从上往下才能导通。',
          wrong_model: '理想二极管正向电阻为 $0$，一旦导通就会把与它并联的灯泡短路掉。',
          tool_conversion_stuck: '想象电流从上端出发，遇到二极管和 $\\mathrm{L}_1$ 两条并联支路时，全走零电阻的二极管。',
          calculation_slip: '先确认通断，暂不用算电阻比。',
        },
      },
      {
        id: 'cp-2',
        title: '对比两灯电压有效值求功率比',
        prompt: '同理负半周只有 $\\mathrm{L}_1$ 单独接电源。两灯电压有效值相同且 $R_1 = 2R_2$，则 $P_1 : P_2$ 是多少？',
        expectedKeywords: ['1:2', '1：2', 'C', '反比'],
        successFeedback: '稳准狠！电压有效值相等时用 $P = \\frac{U^2}{R}$，功率与电阻成反比，所以 $P_1 : P_2 = 1 : 2$，选 C。',
        diagnostics: {
          missed_condition: '因为轮流工作，两灯各自都只承担了半个周期的电源电压，有效值完全相同。',
          wrong_model: '两灯并不是串联分压，不能用 $P = I^2 R$ 去推 $2:1$。',
          tool_conversion_stuck: '把 $U_1 = U_2$ 代入 $P_1 : P_2 = \\frac{U_1^2}{R_1} : \\frac{U_2^2}{R_2}$。',
          calculation_slip: '检查 $R_1 = 2R_2$ 代入分母后的比例方向，应该是 $1:2$。',
        },
      },
    ],
    closingSummary: [
      '含理想二极管的交流电路，第一步永远是分“正半周、负半周”画等效电路。',
      '与导通二极管并联的元件会被短路，千万别盲目套用串联比例关系。',
      '确认两灯轮流单独工作半个周期、电压有效值相等后，直接用 $P = \\frac{U^2}{R}$ 得反比关系。',
    ],
    variantQuestion: '若把与 $\\mathrm{L}_2$ 并联的下方二极管拆掉，只保留上方二极管，两灯电功率之比 $P_1 : P_2$ 会变成多少？',
  },
}
