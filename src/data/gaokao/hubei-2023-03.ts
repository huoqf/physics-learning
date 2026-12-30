import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2023_03: GaokaoProblem = {
  id: 'prob-2023-hubei-03',
  subject: 'physics',
  year: 2023,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 3,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '正点电荷电场中电势、场强与电场力做功辨析',
  topic: 'electrostatics-circuits',
  topicLabel: '静电场',
  knowledgeIds: ['electricity-1-2', 'electricity-1-6', 'electricity-1-5'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2023年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P4',
  stem:
    '在正点电荷 $Q$ 产生的电场中有 $M$、$N$ 两点，其电势分别为 $\\varphi_M$、$\\varphi_N$，电场强度大小分别为 $E_M$、$E_N$。下列说法正确的是（ ）\n\nA. 若 $\\varphi_M > \\varphi_N$，则 $M$ 点到电荷 $Q$ 的距离比 $N$ 点的远\nB. 若 $E_M < E_N$，则 $M$ 点到电荷 $Q$ 的距离比 $N$ 点的近\nC. 若把带负电的试探电荷从 $M$ 点移到 $N$ 点，电场力做正功，则 $\\varphi_M < \\varphi_N$\nD. 若把带正电的试探电荷从 $M$ 点移到 $N$ 点，电场力做负功，则 $E_M > E_N$',
  officialAnswer:
    'C. 若把带负电的试探电荷从 M 点移到 N 点，电场力做正功，则 $\\varphi_M < \\varphi_N$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '2023 年湖北高考物理第 3 题，经文档页面渲染逐页核阅本地 2023 湖北卷解析卷 .docx（P4）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-electric-field',
    presetParams: {
      mode: 0,
      q: 5,
      chargeConfig: 0,
      qTest: -1.0,
      rTest: 3,
      showFieldLines: 1,
    },
    presetDescription:
      '载入正点电荷电场仿真并切换为负试探电荷，观察距源电荷远近与电场线疏密、电势高低的关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '正点电荷的场强与电势分布',
          textbookModule: '必修三 · 静电场及其应用',
          coreIdea:
            '正点电荷电场线从 $Q$ 向外发散：距离 $r$ 越近，场强 $E = \\frac{kQ}{r^2}$ 越大，沿电场线电势降低故 $\\varphi$ 越高。',
          knowledgeId: 'electricity-1-2',
          animId: 'anim-electric-field',
          animParams: {
            mode: 0,
            q: 5,
            chargeConfig: 0,
            qTest: -1.0,
            rTest: 3,
            showFieldLines: 1,
          },
          animLabel: '打开点电荷电场动画',
        },
        {
          name: '电场力做功与电势差关系',
          textbookModule: '必修三 · 静电场中的能量',
          coreIdea:
            '$W_{MN} = q(\\varphi_M - \\varphi_N)$，应用时必须把试探电荷 $q$ 的正负号一起代入。',
          knowledgeId: 'electricity-1-6',
        },
      ],
      stitchingPoints: [
        '用距离 $r$ 把正点电荷的“几何位置—场强 $E$—电势 $\\varphi$—功 $W_{MN}$”四者串联成单调链条。',
      ],
      disguises: [
        '把“正/负试探电荷”与“做正/负功”交叉组合，专门诱发符号翻转失误。',
      ],
    },
    conditionTable: [
      {
        signal: '正点电荷 $Q$ 产生的电场',
        triggeredModel: '距离 $r$ 越小 $\\iff E$ 越大 $\\iff \\varphi$ 越高',
        hiddenTrap: '若误把正点电荷当成负点电荷，电势高低与距离远近的关系就会完全相反',
        firstAction: '先在草稿纸写出一行单调口诀：$r \\downarrow \\implies E \\uparrow,\\,\\varphi \\uparrow$',
      },
      {
        signal: '带负电/正电试探电荷从 $M$ 移到 $N$，电场力做正/负功',
        triggeredModel: '$W_{MN} = q(\\varphi_M - \\varphi_N)$',
        hiddenTrap: '负电荷做正功 $\\implies q < 0, W_{MN} > 0 \\implies \\varphi_M - \\varphi_N < 0$',
        firstAction: '先用公式确定 $\\varphi_M$ 与 $\\varphi_N$ 的大小，再反推 $r_M, r_N$ 和 $E_M, E_N$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '建立正点电荷电场的单调关系（排除 A、B）',
        scorePoint: '2 分',
        derivation:
          '对于正点电荷 $Q$（$Q > 0$），电场线由 $Q$ 指向无穷远。距离 $Q$ 越近（$r$ 越小），电场线越密故场强 $E = \\frac{kQ}{r^2}$ 越大，且顺着电场线电势降低故电势 $\\varphi$ 越高。\n- A 项：$\\varphi_M > \\varphi_N \\implies r_M < r_N$，即 $M$ 点更近，A 错误。\n- B 项：$E_M < E_N \\implies r_M > r_N$，即 $M$ 点更远，B 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：带符号代入 $W_{MN} = q(\\varphi_M - \\varphi_N)$ 判断 C、D',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '只要严格把 $q$ 的正负号写进 $W_{MN} = q(\\varphi_M - \\varphi_N)$，电势高低和场强大小都能通过一次不等式链直接确定，不会绕晕。',
        derivation:
          '- C 项：试探电荷 $q < 0$，电场力做正功 $W_{MN} = q(\\varphi_M - \\varphi_N) > 0$，两边同除负数 $q$ 不等号反向，得 $\\varphi_M - \\varphi_N < 0$，即 $\\varphi_M < \\varphi_N$，故 C 正确。\n- D 项：试探电荷 $q > 0$，电场力做负功 $W_{MN} = q(\\varphi_M - \\varphi_N) < 0$，得 $\\varphi_M < \\varphi_N$；结合正点电荷单调性可知 $r_M > r_N$，故 $E_M < E_N$，D 错误。故选 C。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '正点电荷周围，离电荷越近的地方，电场线越密还是越疏？电势越高还是越低？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '写出 $W_{MN} = q(\\varphi_M - \\varphi_N)$，把 C 项中 $q < 0$、$W_{MN} > 0$ 代进去判断 $\\varphi_M$ 和 $\\varphi_N$ 的大小。',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: 'D 项算出 $\\varphi_M < \\varphi_N$ 后，再对应回 $r_M$ 与 $r_N$ 的远近，核对 $E_M$ 和 $E_N$ 哪个大。',
      },
    ],
    microVariant: {
      title: '微变式：把源电荷换成负点电荷 $-Q$',
      statement: '若产生电场的是负点电荷 $-Q$，选项 C 的结论“负电荷从 $M$ 到 $N$ 电场力做正功则 $\\varphi_M < \\varphi_N$”还成立吗？',
      oralRequirement: '口述：哪个选项的结论与源电荷正负无关，哪个选项必须反转？',
      referenceApproach:
        '选项 C 依然成立，因为 $W_{MN} = q(\\varphi_M - \\varphi_N)$ 是普适公式，不依赖场源电荷的正负；但 A 和 D 中“电势高低与距离远近的对应关系”必须全部反转。',
    },
  },
  coachScript: {
    openingMessage:
      '这道静电场辨析题最容易在正负号上栽跟头。我们先固定一条“锚点”：在正点电荷电场中，离源电荷越近，$E$ 和 $\\varphi$ 怎么变？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '建立距源远近与 E、φ 关系',
        prompt: '在正点电荷电场里，若 $r_M < r_N$，比较 $\\varphi_M$ 与 $\\varphi_N$、$E_M$ 与 $E_N$ 的大小，并判断 A、B 对错。',
        expectedKeywords: ['错', '大', '高', '近'],
        successFeedback: '非常清晰！离正电荷越近，$E$ 越大、$\\varphi$ 越高，所以 A、B 都把远近说反了。',
        diagnostics: {
          missed_condition: '看清场源是“正”点电荷 $Q$，电场线从 $Q$ 向外发散。',
          wrong_model: '顺着电场线电势降低，所以越靠近正电荷电势越高；越靠近电场线越密，场强越大。',
          tool_conversion_stuck: '同时对照 $E = \\frac{kQ}{r^2}$ 和“沿电场线电势降低”这两条规则。',
          calculation_slip: '核对一下 A 项 $\\varphi_M > \\varphi_N$ 应推出 $M$ 更近，而不是更远。',
        },
      },
      {
        id: 'cp-2',
        title: '用功与电势差定 C、D',
        prompt: '代入 $W_{MN} = q(\\varphi_M - \\varphi_N)$：负电荷做正功时 $\\varphi_M$ 与 $\\varphi_N$ 谁大？本题选哪一项？',
        expectedKeywords: ['C', '小于', 'φ_N', '低'],
        successFeedback: '满分！负电荷 $q<0$ 做正功必有 $\\varphi_M - \\varphi_N < 0$，即 $\\varphi_M < \\varphi_N$，选 C；D 项同理推出 $r_M > r_N$，故 $E_M < E_N$。',
        diagnostics: {
          missed_condition: '注意 C 项是带“负”电的试探电荷，D 项是带“正”电的试探电荷。',
          wrong_model: '电场力做功公式 $W_{MN} = q(\\varphi_M - \\varphi_N)$ 对任何电荷都成立，但必须保留 $q$ 的正负号。',
          tool_conversion_stuck: '负数乘以 $(\\varphi_M - \\varphi_N)$ 为正，说明括号里一定是负数。',
          calculation_slip: '两边同除以负数 $q$ 时，不等号的方向要记得翻转。',
        },
      },
    ],
    closingSummary: [
      '正点电荷电场中记住单调链：$r$ 越小，$E$ 越大且 $\\varphi$ 越高。',
      '涉及电场力做功与电势高低，一律代入 $W_{MN} = q(\\varphi_M - \\varphi_N)$ 并保留正负号。',
      '公式 $W_{MN} = q(\\varphi_M - \\varphi_N)$ 对任意静电场普适，而“$E$ 与 $\\varphi$ 同增同减”只在正点电荷电场中成立。',
    ],
    variantQuestion: '若在负点电荷电场中把带正电的试探电荷从 $M$ 移到 $N$，电场力做负功，那么 $E_M$ 和 $E_N$ 谁更大？',
  },
}
