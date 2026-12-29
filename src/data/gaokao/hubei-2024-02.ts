import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2024_02: GaokaoProblem = {
  id: 'prob-2024-hubei-02',
  subject: 'physics',
  year: 2024,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 2,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '硼中子俘获疗法核反应方程配平',
  topic: 'vibration-modern-experiment',
  topicLabel: '原子核物理',
  knowledgeIds: ['nuclear-1-4'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2024年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P2',
  stem:
    '硼中子俘获疗法是目前治疗癌症最先进的手段之一，$_{5}^{10}\\mathrm{B} + _{0}^{1}\\mathrm{n} \\to _{3}^{a}\\mathrm{X} + _{b}^{4}\\mathrm{Y}$ 是该疗法中一种核反应的方程，其中 $\\mathrm{X}$、$\\mathrm{Y}$ 代表两种不同的原子核，则（ ）\n\nA. $a = 7$，$b = 1$\nB. $a = 7$，$b = 2$\nC. $a = 6$，$b = 1$\nD. $a = 6$，$b = 2$',
  officialAnswer: 'B. a = 7，b = 2',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '2024 年湖北高考物理第 2 题，经文档页面渲染逐页核阅本地 2024 湖北卷解析卷 .docx（P2）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-nuclear-reaction',
    presetParams: { mode: 1, reactionType: 0 },
    presetDescription: '载入核反应过程演示：观察核反应前后质量数与电荷数守恒',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '核反应双守恒规律',
          textbookModule: '选择性必修三 · 原子核',
          coreIdea: '任何核反应方程都严格遵循质量数守恒（上标之和相等）与电荷数守恒（下标之和相等）。',
          knowledgeId: 'nuclear-1-4',
          animId: 'anim-nuclear-reaction',
          animParams: { mode: 1, reactionType: 0 },
          animLabel: '打开核反应演示动画',
        },
      ],
      stitchingPoints: [
        '将医学前沿“硼中子俘获疗法”剥离为最基本的核反应方程上、下标双守恒代数方程。',
      ],
      disguises: [
        '使用未知元素符号 $\\mathrm{X}$、$\\mathrm{Y}$ 代替常见的 $\\mathrm{Li}$ 和 $\\mathrm{He}$，防止学生直接背诵化学符号。',
      ],
    },
    conditionTable: [
      {
        signal: '核反应方程 $_{5}^{10}\\mathrm{B} + _{0}^{1}\\mathrm{n} \\to _{3}^{a}\\mathrm{X} + _{b}^{4}\\mathrm{Y}$',
        triggeredModel: '质量数守恒 + 电荷数守恒',
        hiddenTrap: '把中子的电荷数误记为 $1$ 或把上下标相加方向写反',
        firstAction: '分别列出上标方程 $10 + 1 = a + 4$ 与下标方程 $5 + 0 = 3 + b$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：列质量数与电荷数双守恒方程',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '题干用陌生医学名词和字母 $\\mathrm{X}$、$\\mathrm{Y}$ 遮蔽了核素名称，但核反应配平不需要提前认识产物名称，只要牢记上下标分别守恒即可一步得出答案。',
        derivation:
          '由质量数守恒得 $10 + 1 = a + 4$，解得 $a = 7$。\n由电荷数守恒得 $5 + 0 = 3 + b$，解得 $b = 2$。\n对应产物实际上是 $_{3}^{7}\\mathrm{Li}$ 与 $_{2}^{4}\\mathrm{He}$（$\\alpha$ 粒子）。故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先忽略“硼中子俘获疗法”这个背景，直接盯着核反应箭头左右两边的上标数字看。',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '核反应方程必须满足哪两个数字之和守恒？分别写两条一元一次方程。',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '把解出的 $a = 7$、$b = 2$ 代回方程，看看 $\\mathrm{Y}$ 是我们熟悉的哪种常见粒子？',
      },
    ],
    microVariant: {
      title: '微变式：反推入射粒子',
      statement: '若把方程改写成 $_{5}^{10}\\mathrm{B} + \\mathrm{Z} \\to _{3}^{7}\\mathrm{Li} + _{2}^{4}\\mathrm{He}$，求粒子 $\\mathrm{Z}$。',
      oralRequirement: '口述：如何通过上下标差值识别未知粒子 $\\mathrm{Z}$？',
      referenceApproach:
        '右边上标之和为 $7+4=11$，下标之和为 $3+2=5$；扣除硼核的 $10$ 和 $5$，得 $\\mathrm{Z}$ 的质量数为 $1$、电荷数为 $0$，故为中子 $_{0}^{1}\\mathrm{n}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道核物理送分题我们快速拿下：题目用 $\\mathrm{X}$、$\\mathrm{Y}$ 隐去了产物名字，求 $a$ 和 $b$ 需要抓住哪两条守恒规律？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '双守恒配平',
        prompt: '请列出质量数和电荷数守恒式，并算出 $a$ 和 $b$ 各是多少，选哪一项？',
        expectedKeywords: ['7', '2', 'B', '质量数', '电荷数'],
        successFeedback: '完全正确！$a=7$、$b=2$，对应锂核和氦核（$\\alpha$ 粒子），选 B。',
        diagnostics: {
          missed_condition: '检查反应物中中子 $_{0}^{1}\\mathrm{n}$ 的质量数是 $1$、电荷数是 $0$。',
          wrong_model: '核反应不考化学元素化合价，应分别让箭头左右的上标之和相等、下标之和相等。',
          tool_conversion_stuck: '上标：$10+1=a+4$；下标：$5+0=3+b$，分别求解即可。',
          calculation_slip: '再核对一下 $11-4$ 和 $5-3$ 的减法结果。',
        },
      },
    ],
    closingSummary: [
      '核反应配平铁律：反应前后质量数（上标）和电荷数（下标）各自守恒。',
      '遇到字母代替原子核时不必猜元素名称，直接列代数式求解即可。',
      '求解后可顺手识别常见粒子（如 $_{2}^{4}\\mathrm{He}$ 为 $\\alpha$ 粒子）做二次复核。',
    ],
    variantQuestion: '在核反应方程中，如果产物里多出一个正电子 $_{1}^{0}\\mathrm{e}$，反应前后的质量数和电荷数会怎么变化？',
  },
}
