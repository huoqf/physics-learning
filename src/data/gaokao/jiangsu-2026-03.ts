import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2026_03: GaokaoProblem = {
  id: 'prob-2026-jiangsu-03',
  subject: 'physics',
  year: 2026,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 3,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '锶原子钟能级跃迁辐射光子频率公式',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['modern-1-4'],
  masterModelId: 'model-bohr-transition',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2026年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P1',
  stem:
    '我国科学家研制出高精度锶原子钟。锶原子的基态能量为 $E_1$，激发态能量为 $E_2$，普朗克常量为 $h$。锶原子在这两个能级间跃迁时辐射光子的频率为（　　）\n\n' +
    'A. $\\frac{E_1}{h}$\n' +
    'B. $\\frac{E_2}{h}$\n' +
    'C. $\\frac{E_1 - E_2}{h}$\n' +
    'D. $\\frac{E_2 - E_1}{h}$',
  officialAnswer: 'D. $\\frac{E_2 - E_1}{h}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 江苏卷教师版 .pdf（P1）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-bohr-theory',
    presetParams: { mode: 0, targetLevel: 2 },
    presetDescription: '载入玻尔理论能级跃迁仿真，回顾 hν = E_高 - E_低 的频率公式',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '玻尔能级跃迁频率条件',
          textbookModule: '选择性必修三 · 玻尔的原子模型',
          coreIdea: '原子从高能级（激发态 $E_2$）跃迁到低能级（基态 $E_1$）时辐射光子，光子能量等于两能级能量差：$h\\nu = E_2 - E_1$。',
          knowledgeId: 'modern-1-4',
          animId: 'anim-bohr-theory',
          animParams: { mode: 0, targetLevel: 2 },
          animLabel: '打开能级跃迁动画',
        },
      ],
      stitchingPoints: [
        '借用“高精度锶原子钟”前沿背景，直接考查辐射光子频率恒为正值。',
      ],
      disguises: [
        'C 选项把 $E_1 - E_2$ 写在分子上（负值），容易看错顺序。',
      ],
    },
    conditionTable: [
      {
        signal: '基态能量 $E_1$，激发态能量 $E_2$',
        triggeredModel: '高能级大于低能级：$E_2 > E_1$',
        hiddenTrap: '误选负频率 $\\frac{E_1 - E_2}{h}$',
        firstAction: '写 $\\nu = \\frac{E_2 - E_1}{h} > 0$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：确认激发态能量高于基态，确保频率为正',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '原子向外辐射光子时一定是从高能级掉到低能级，且光子频率必须为正数，所以分子只能是 $E_2 - E_1$。',
        derivation:
          '锶原子激发态能量 $E_2$ 高于基态能量 $E_1$（$E_2 > E_1$）。从激发态跃迁至基态辐射光子的能量为：\n' +
          '$$h\\nu = E_2 - E_1 \\implies \\nu = \\frac{E_2 - E_1}{h}$$\n' +
          '故选 D。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '比高低',
        prompt: '基态能量 $E_1$ 和激发态能量 $E_2$ 哪一个更大？',
      },
      {
        level: 2,
        stage: '正频率',
        prompt: '光子频率 $\\nu$ 一定是正数，代入 $h\\nu = E_{\\text{高}} - E_{\\text{低}}$ 即可。',
      },
      {
        level: 3,
        stage: '核对选项',
        prompt: '对照 C 和 D，确保没有写反分子顺序。',
      },
    ],
    microVariant: {
      title: '微变式：求该辐射光子的波长 λ',
      statement: '若真空中光速为 $c$，用 $E_1, E_2, h, c$ 表示该光子的波长 $\\lambda$。',
      oralRequirement: '口述 $\\lambda = \\frac{c}{\\nu}$ 代入结果。',
      referenceApproach:
        '由 $\\lambda = \\frac{c}{\\nu}$ 得 $\\lambda = \\frac{hc}{E_2 - E_1}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道送分题只看一个细节：频率一定是正数，而激发态 $E_2 >$ 基态 $E_1$。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '写出辐射光子频率',
        prompt: '基态能量 $E_1$，激发态能量 $E_2$（$E_2 > E_1$）。辐射光子的频率 $\\nu$ 等于多少？选哪一项？',
        expectedKeywords: ['E2-E1', 'D'],
        successFeedback: '通关！$\\nu = \\frac{E_2 - E_1}{h}$，选 D。',
        diagnostics: {
          missed_condition: '激发态能量高于基态，即 $E_2 > E_1$。',
          wrong_model: '跃迁辐射公式为 $h\\nu = |E_2 - E_1|$。',
          tool_conversion_stuck: '确保分子为正数 $E_2 - E_1$，再除以 $h$。',
          calculation_slip: '对应选项 D。',
        },
      },
    ],
    closingSummary: [
      '第一，能级跃迁公式为 $h\\nu = |E_m - E_n|$，激发态能量永远大于基态能量。',
      '第二，光子频率恒为正值，因此写作 $\\frac{E_2 - E_1}{h}$。',
      '第三，求波长时只需把 $c = \\lambda\\nu$ 联立即可。',
    ],
    variantQuestion:
      '若真空光速为 $c$，口述该光子的波长 $\\lambda$ 怎么用 $h, c, E_1, E_2$ 表示？',
  },
}
