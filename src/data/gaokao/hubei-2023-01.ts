import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2023_01: GaokaoProblem = {
  id: 'prob-2023-hubei-01',
  subject: 'physics',
  year: 2023,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 1,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '“夸父一号”莱曼阿尔法氢原子能级跃迁',
  topic: 'vibration-modern-experiment',
  topicLabel: '原子物理',
  knowledgeIds: ['modern-1-4'],
  masterModelId: 'model-bohr-transition',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2023年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P1–P2',
  diagramId: 'prob-2023-hubei-01',
  stem:
    '2022 年 10 月，我国自主研发的“夸父一号”太阳探测卫星成功发射。该卫星搭载的莱曼阿尔法太阳望远镜可用于探测波长为 $121.6\\,\\text{nm}$ 的氢原子谱线（对应的光子能量为 $10.2\\,\\text{eV}$）。根据如图所示的氢原子能级图，可知此谱线来源于太阳中氢原子（ ）\n\nA. $n = 2$ 和 $n = 1$ 能级之间的跃迁\nB. $n = 3$ 和 $n = 1$ 能级之间的跃迁\nC. $n = 3$ 和 $n = 2$ 能级之间的跃迁\nD. $n = 4$ 和 $n = 2$ 能级之间的跃迁',
  officialAnswer: 'A. n = 2 和 n = 1 能级之间的跃迁',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '2023 年湖北高考物理第 1 题，经文档页面渲染逐页核阅本地 2023 湖北卷解析卷 .docx（P1–P2）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-bohr-theory',
    presetParams: { mode: 0, targetLevel: 2, realScale: 0 },
    presetDescription:
      '载入玻尔原子理论与氢光谱能级跃迁仿真，观察 $n = 2$ 与 $n = 1$ 能级间跃迁辐射光子的能量关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '玻尔原子能级跃迁公式',
          textbookModule: '选择性必修三 · 原子结构和波粒二象性',
          coreIdea:
            '氢原子在两个定态能级之间跃迁时，辐射或吸收的光子能量严格等于两能级之差的绝对值：$\\Delta E = |E_m - E_n|$。',
          knowledgeId: 'modern-1-4',
          animId: 'anim-bohr-theory',
          animParams: { mode: 0, targetLevel: 2, realScale: 0 },
          animLabel: '打开能级跃迁动画',
        },
      ],
      stitchingPoints: [
        '将科技背景“夸父一号莱曼阿尔法望远镜”直接落到能级图上求差值，与给定光子能量 $10.2\\,\\text{eV}$ 一一比对。',
      ],
      disguises: [
        '同时给出了波长 $121.6\\,\\text{nm}$ 和光子能量 $10.2\\,\\text{eV}$，若不审题去硬算 $hc/\\lambda$ 反而白白浪费时间。',
      ],
    },
    conditionTable: [
      {
        signal: '对应的光子能量为 $10.2\\,\\text{eV}$ + 氢原子能级图',
        triggeredModel: '能级跃迁能量差 $\\Delta E = |E_m - E_n|$',
        hiddenTrap: '负号容易看混，计算 $E_2 - E_1$ 时应为 $-3.40 - (-13.6) = +10.2\\,\\text{eV}$',
        firstAction: '逐项计算四个选项的能级差并与 $10.2\\,\\text{eV}$ 比对',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：直接比对能级差与光子能量',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '题干括号里已经直接帮我们把波长换算成了光子能量 $10.2\\,\\text{eV}$，因此无需动用普朗克常量反算波长，直接用能级图做减法即可。',
        derivation:
          '由氢原子能级图逐项计算能级差：\n- A 项：$|E_2 - E_1| = |-3.40 - (-13.6)|\\,\\text{eV} = 10.2\\,\\text{eV}$，与题意吻合；\n- B 项：$|E_3 - E_1| = |-1.51 - (-13.6)|\\,\\text{eV} = 12.09\\,\\text{eV}$；\n- C 项：$|E_3 - E_2| = |-1.51 - (-3.40)|\\,\\text{eV} = 1.89\\,\\text{eV}$；\n- D 项：$|E_4 - E_2| = |-0.85 - (-3.40)|\\,\\text{eV} = 2.55\\,\\text{eV}$。\n\n交叉印证：由 $\\lambda = \\frac{hc}{\\Delta E} \\approx \\frac{1240\\,\\text{eV}\\cdot\\text{nm}}{10.2\\,\\text{eV}} \\approx 121.6\\,\\text{nm}$，与题干一致。故选 A。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先划出括号里的“对应的光子能量为 $10.2\\,\\text{eV}$”，还需要用波长 $121.6\\,\\text{nm}$ 去算吗？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '根据玻尔理论，辐射光子的能量和两个定态能级 $E_m$、$E_n$ 之间有什么关系？',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '算完 $-3.40 - (-13.6)$ 后，检查是不是正好等于 $10.2\\,\\text{eV}$。',
      },
    ],
    microVariant: {
      title: '微变式：改求波长较长的可见光谱线',
      statement: '若探测到的光子能量为 $1.89\\,\\text{eV}$，该谱线对应哪两个能级之间的跃迁？',
      oralRequirement: '口述：为什么它不可能来自涉及基态 $n = 1$ 的跃迁？',
      referenceApproach:
        '因为基态与第一激发态之间的最小能级差已经是 $10.2\\,\\text{eV}$，远大于 $1.89\\,\\text{eV}$。计算得 $E_3 - E_2 = -1.51 - (-3.40) = 1.89\\,\\text{eV}$，故对应 $n = 3$ 和 $n = 2$ 能级间的跃迁。',
    },
  },
  coachScript: {
    openingMessage:
      '这道原子物理题把“夸父一号”放在开头，其实核心只考玻尔跃迁公式。题干已经给了光子能量 $10.2\\,\\text{eV}$，我们第一步该怎么对照能级图？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '能级差比对',
        prompt: '请计算 $n=2$ 与 $n=1$ 的能级差是多少 $\\text{eV}$？由此应选哪一项？',
        expectedKeywords: ['10.2', 'A', 'n=2', 'n=1'],
        successFeedback: '准确！$|{-3.40} - (-13.6)| = 10.2\\,\\text{eV}$，正好对应探测谱线能量，故选 A。',
        diagnostics: {
          missed_condition: '记得看括号里直接给出的 $10.2\\,\\text{eV}$，不必再从波长反算。',
          wrong_model: '跃迁辐射光子的能量等于两能级能量之差的绝对值，不是单个能级的值。',
          tool_conversion_stuck: '从能级图读出 $E_1 = -13.6\\,\\text{eV}$、$E_2 = -3.40\\,\\text{eV}$，相减取绝对值即可。',
          calculation_slip: '留意负数相减：$-3.40 - (-13.6) = 13.6 - 3.40 = 10.2\\,\\text{eV}$。',
        },
      },
    ],
    closingSummary: [
      '看到科技新闻背景先抓括号里的核心物理量（如光子能量 $10.2\\,\\text{eV}$）。',
      '氢原子跃迁铁律：$|E_m - E_n| = h\\nu$，直接做减法比对能级图即可。',
      '可用经验换算 $hc \\approx 1240\\,\\text{eV}\\cdot\\text{nm}$ 快速反核波长是否自洽。',
    ],
    variantQuestion: '如果一个能量为 $10.5\\,\\text{eV}$ 的光子照射基态氢原子，它能不能被吸收而跃迁到 $n = 2$ 能级？',
  },
}
