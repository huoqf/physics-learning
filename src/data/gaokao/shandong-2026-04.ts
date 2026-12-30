import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_04: GaokaoProblem = {
  id: 'prob-2026-shandong-04',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 4,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '海卫二与地球等周期绕行的轨道半长轴比值',
  topic: 'circular-gravitation',
  topicLabel: '圆周与万有引力',
  knowledgeIds: ['mechanics-6-1', 'mechanics-6-2'],
  masterModelId: 'model-gravitational-orbit',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P2–P3',
  stem:
    '海王星的卫星海卫二绕海王星的公转周期与地球公转周期近似相等。若太阳与海王星的质量比为 $a$，定义地球与太阳间的距离为 $1$ 个天文单位（$1\\text{ AU}$），则海卫二公转轨道的半长轴约为（　　）\n\n' +
    'A. $\\frac{1}{\\sqrt[3]{a}}\\text{ AU}$\n' +
    'B. $\\frac{1}{\\sqrt{a}}\\text{ AU}$\n' +
    'C. $\\sqrt[3]{a}\\text{ AU}$\n' +
    'D. $\\sqrt{a}\\text{ AU}$',
  officialAnswer: 'A. $\\frac{1}{\\sqrt[3]{a}}\\text{ AU}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P2–P3）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-kepler',
    presetParams: { a: 4.5, e: 0.75, mass: 36, mode: 0, a2: 7.5, e2: 0.6 },
    presetDescription: '载入开普勒定律仿真，回顾 r³/T² = GM/(4π²) 与中心天体质量 M 的正比关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '开普勒第三定律与中心天体质量',
          textbookModule: '必修二 · 行星的运动 / 万有引力理论的成就',
          coreIdea: '不同中心天体系统的开普勒常量不同：$\\frac{r^3}{T^2} = \\frac{GM}{4\\pi^2}$，即同周期时 $r^3 \\propto M$。',
          knowledgeId: 'mechanics-6-1',
          animId: 'anim-kepler',
          animParams: { a: 4.5, e: 0.75, mass: 36, mode: 0, a2: 7.5, e2: 0.6 },
          animLabel: '打开开普勒定律动画',
        },
        {
          name: '万有引力提供向心力',
          textbookModule: '必修二 · 万有引力定律',
          coreIdea: '由 $G\\frac{Mm}{r^2} = m\\frac{4\\pi^2}{T^2}r$ 可直接推出 $r^3 = \\frac{GMT^2}{4\\pi^2}$。',
          knowledgeId: 'mechanics-6-2',
        },
      ],
      stitchingPoints: [
        '将地球-太阳与海卫二-海王星两套独立天体系统用“周期相等 $T_{\\text{卫}} \\approx T_{\\text{地}}$”联系起来，直接比较 $r^3$ 与中心天体质量 $M$。',
      ],
      disguises: [
        '海卫二轨道实际偏心率极大（题目用“半长轴”表述），但开普勒第三定律对椭圆轨道与圆轨道同样适用；生活常识也可瞬间排除大于 $1\\text{ AU}$ 的 C、D。',
      ],
    },
    conditionTable: [
      {
        signal: '海卫二绕海王星与地球绕太阳周期近似相等',
        triggeredModel: '不同中心天体的开普勒第三定律 $r^3 = \\frac{GMT^2}{4\\pi^2}$',
        hiddenTrap: '把开普勒常量误当成不同星系共用，得出 $r_{\\text{卫}} = 1\\text{ AU}$',
        firstAction: '写 $\\frac{r_{\\text{卫}}^3}{r_{\\text{地}}^3} = \\frac{M_{\\text{海}}}{M_{\\text{太}}}$',
      },
      {
        signal: '太阳与海王星质量比为 $a$（$a > 1$）',
        triggeredModel: '比例开立方',
        hiddenTrap: '把 $M_{\\text{太}}/M_{\\text{海}} = a$ 上下颠倒写成 $\\sqrt[3]{a}$',
        firstAction: '常识核验：海王星比太阳轻得多，卫星半长轴必远小于 $1\\text{ AU}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：由开普勒第三定律建立等周期下的 r³ ∝ M 关系',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '海王星质量远小于太阳，绕海王星转一年肯定比绕太阳转一年近得多（先秒排 C、D）；再写出两系统各自的 $r^3 = \\frac{GMT^2}{4\\pi^2}$，一比就得出开立方结果！',
        derivation:
          '对圆轨道（可推广至椭圆轨道半长轴 $r$），由万有引力提供向心力：\n' +
          '$$G\\frac{Mm}{r^2} = m\\frac{4\\pi^2}{T^2}r \\implies \\frac{r^3}{T^2} = \\frac{GM}{4\\pi^2}$$\n' +
          '因为海卫二公转周期与地球公转周期近似相等（$T_{\\text{卫}} \\approx T_{\\text{地}}$），所以：\n' +
          '$$\\frac{r_{\\text{卫}}^3}{r_{\\text{地}}^3} = \\frac{M_{\\text{海}}}{M_{\\text{太}}} = \\frac{1}{a}$$\n' +
          '代入 $r_{\\text{地}} = 1\\text{ AU}$ 并开立方得：\n' +
          '$$r_{\\text{卫}} = \\frac{1}{\\sqrt[3]{a}}\\,\\text{AU}$$\n' +
          '故选 A。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '常识排错',
        prompt: '海王星比太阳轻得多（$a > 1$），周期同样是一年，海卫二轨道比日地距离大还是小？先排两个选项。',
      },
      {
        level: 2,
        stage: '写出比例式',
        prompt: '周期相同的情况下，由 $r^3 = \\frac{GMT^2}{4\\pi^2}$ 可知 $r^3$ 与中心天体质量 $M$ 成什么关系？',
      },
      {
        level: 3,
        stage: '开立方求解',
        prompt: '由 $r_{\\text{卫}}^3 = \\frac{1}{a}(1\\text{ AU})^3$ 解出 $r_{\\text{卫}}$，注意是三次方根。',
      },
    ],
    microVariant: {
      title: '微变式：若两系统半长轴相等',
      statement: '若某行星到另一恒星的距离也是 $1\\text{ AU}$，且该恒星质量是太阳质量的 $4$ 倍，其公转周期是多少年？',
      oralRequirement: '口述周期与中心天体质量的关系。',
      referenceApproach:
        '由 $T^2 = \\frac{4\\pi^2 r^3}{GM}$ 知半长轴相同时 $T \\propto \\frac{1}{\\sqrt{M}}$，故周期为 $\\frac{1}{\\sqrt{4}} = 0.5$ 年。',
    },
  },
  coachScript: {
    openingMessage:
      '这道天体题把“地球绕太阳”和“海卫二绕海王星”放在一起比。记住：不同星系要用 $r^3/T^2 = GM/(4\\pi^2)$！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '推导等周期下的轨道比',
        prompt: '两星周期相等，太阳与海王星质量比为 $a$，那么 $\\frac{r_{\\text{卫}}^3}{r_{\\text{地}}^3}$ 等于多少？开立方后选哪一项？',
        expectedKeywords: ['1/a', 'A'],
        successFeedback: '通关！$r_{\\text{卫}}^3 / r_{\\text{地}}^3 = 1/a$，开立方得 $\\frac{1}{\\sqrt[3]{a}}\\text{ AU}$，选 A。',
        diagnostics: {
          missed_condition: '题目给的是“太阳与海王星的质量比”为 $a$，海王星质量在分子上。',
          wrong_model: '同周期时 $r^3 \\propto M$，不是 $r^2 \\propto M$。',
          tool_conversion_stuck: '由 $r_{\\text{卫}}^3 = \\frac{1}{a}(1\\text{ AU})^3$ 两边开三次方根。',
          calculation_slip: '结果为 $\\frac{1}{\\sqrt[3]{a}}\\text{ AU}$，对应 A。',
        },
      },
    ],
    closingSummary: [
      '第一，不同中心天体的开普勒常量不同，比较时一定要带上质量 $M$：$\\frac{r^3}{T^2} \\propto M$。',
      '第二，周期相等时 $r \\propto \\sqrt[3]{M}$，先用“质量越大轨道越远”快速排除反比例错误选项。',
      '第三，开普勒第三定律对圆轨道和椭圆轨道半长轴同样成立。',
    ],
    variantQuestion:
      '如果两颗行星轨道半径都是 $1\\text{ AU}$，另一颗恒星质量是太阳的 $4$ 倍，口述它的公转周期是多少年？',
  },
}
