import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2025_04: GaokaoProblem = {
  id: 'prob-2025-guangdong-04',
  subject: 'physics',
  year: 2025,
  province: '广东',
  paper: '广东卷',
  questionNumber: 4,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '单色光垂直射入玻璃棱镜的偏转角与折射率计算',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['optics-1-2'],
  masterModelId: 'model-optics-refraction',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2025年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P2–P3',
  diagramId: 'prob-2025-guangdong-04',
  stem:
    '如图为测量某种玻璃折射率的光路图。某单色光从空气垂直射入顶角为 $\\alpha$ 的玻璃棱镜，出射光相对于入射光的偏转角为 $\\beta$，该折射率为（　　）\n\n' +
    'A. $\\frac{\\sin(\\alpha + \\beta)}{\\sin\\alpha}$\n' +
    'B. $\\frac{\\sin(\\alpha + \\beta)}{\\sin\\beta}$\n' +
    'C. $\\frac{\\sin\\alpha}{\\sin\\beta}$\n' +
    'D. $\\frac{\\sin\\beta}{\\sin\\alpha}$',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 广东卷教师版 .pdf（P2–P3）+ 原扫描参考答案卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-refraction',
    presetParams: { theta1: 30, n: 1.5, advancedMode: 0 },
    presetDescription: '载入光的折射定律动画，观察光线从玻璃斜射入空气时折射角大于入射角的规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '棱镜直角几何与折射定律',
          textbookModule: '选择性必修一 · 光的折射',
          coreIdea: '光线垂直第一界面不偏折，到第二界面时入射角等于棱镜顶角 $\\alpha$，出射折射角为 $\\alpha + \\beta$，故 $n = \\frac{\\sin(\\alpha + \\beta)}{\\sin\\alpha}$。',
          knowledgeId: 'optics-1-2',
          animId: 'anim-refraction',
          animParams: { theta1: 30, n: 1.5, advancedMode: 0 },
          animLabel: '打开光的折射定律动画',
        },
      ],
      stitchingPoints: [
        '用“两角对应边互相垂直则两角相等”直接得到第二界面入射角为 $\\alpha$，再由偏转角定义得折射角为 $\\alpha + \\beta$。',
      ],
      disguises: [
        'B、C、D 项故意混入 $\\sin\\beta$，考查学生是否误把偏转角 $\\beta$ 直接当成折射角或入射角。',
      ],
    },
    conditionTable: [
      {
        signal: '垂直射入顶角为 $\\alpha$ 的玻璃棱镜',
        triggeredModel: '垂直入射不偏折 + 几何找角',
        hiddenTrap: '第二界面的法线与第一界面平行线的夹角为 $\\alpha$',
        firstAction: '画出第二界面的法线，标出玻璃内入射角为 $\\alpha$',
      },
      {
        signal: '出射光相对于入射光的偏转角为 $\\beta$',
        triggeredModel: '偏转角定义 + 折射定律',
        hiddenTrap: '空气中的折射角是入射角与偏转角之和 $\\alpha + \\beta$',
        firstAction: '写出 $n = \\frac{\\sin(\\alpha + \\beta)}{\\sin\\alpha}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：画出第二界面法线，读出入射角 α 与折射角 α + β',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '光路题最稳的是补全法线并标出入射光延长线！玻璃内光线与法线夹角等于顶角 $\\alpha$，出射光相对于延长线多偏了 $\\beta$，所以空气中折射角必为 $\\alpha + \\beta$。',
        derivation:
          '光线从空气垂直射入左界面时不发生偏折，直线传播至右界面。\n' +
          '过右界面入射点作法线，因为入射光线垂直左界面、法线垂直右界面，故两直线夹角等于棱镜顶角 $\\alpha$，即右界面上的入射角为 $\\theta_1 = \\alpha$。\n' +
          '出射光相对原入射方向向下偏转角为 $\\beta$，故空气中出射光与法线夹角（折射角）为 $\\theta_2 = \\alpha + \\beta$。\n' +
          '由光的折射定律得：\n' +
          '$$n = \\frac{\\sin\\theta_2}{\\sin\\theta_1} = \\frac{\\sin(\\alpha + \\beta)}{\\sin\\alpha}$$\n' +
          '故选 A。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '找入射角',
        prompt: '光线垂直进入左面后沿直线打到右面，右面上的入射角与棱镜顶角 $\\alpha$ 是什么关系？',
      },
      {
        level: 2,
        stage: '找折射角',
        prompt: '偏转角 $\\beta$ 是出射光与原入射光延长线的夹角，那么出射光与法线的夹角是多少？',
      },
      {
        level: 3,
        stage: '检查 n > 1',
        prompt: '由折射定律写出 $n$ 的表达式，并检验是否一定满足 $n > 1$。',
      },
    ],
    microVariant: {
      title: '微变式：恰好在右界面发生全反射',
      statement: '若玻璃棱镜折射率为 $n$，顶角 $\\alpha$ 增大到多大时，垂直左面射入的光线恰好无法从右面射出？',
      oralRequirement: '口述临界条件与公式。',
      referenceApproach:
        '此时右面入射角 $\\alpha$ 等于临界角 $C$，即 $\\sin\\alpha = \\frac{1}{n}$，或 $\\alpha = \\arcsin\\left(\\frac{1}{n}\\right)$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道棱镜折射题只要在右侧出射点补一条法线，角度关系马上就出来了！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '读出右界面入射角与折射角',
        prompt: '光线打到右界面时，玻璃内的入射角和空气中的折射角分别是多少？（用 $\\alpha$、$\\beta$ 表示）',
        expectedKeywords: ['α', 'α+β'],
        successFeedback: '精准！入射角为 $\\alpha$，折射角为 $\\alpha + \\beta$。',
        diagnostics: {
          missed_condition: '入射光线延长线与法线的夹角等于棱镜顶角 $\\alpha$。',
          wrong_model: '偏转角 $\\beta$ 是出射光相对于入射光延长线的偏角，不是折射角本身。',
          tool_conversion_stuck: '在出射点画法线，把 $\\alpha$ 和 $\\beta$ 相加即得折射角。',
          calculation_slip: '核对空气中角度大于玻璃中角度：$\\alpha + \\beta > \\alpha$。',
        },
      },
      {
        id: 'cp-2',
        title: '套折射定律选选项',
        prompt: '由 $n = \\frac{\\sin\\theta_{\\text{空}}}{\\sin\\theta_{\\text{玻}}}$ 写出折射率并选出选项。',
        expectedKeywords: ['A'],
        successFeedback: '通关！$n = \\frac{\\sin(\\alpha+\\beta)}{\\sin\\alpha}$，选 A！',
        diagnostics: {
          missed_condition: '玻璃折射率 $n > 1$，因此分子一定是较大的角 $\\alpha+\\beta$。',
          wrong_model: '分子放空气中折射角正弦，分母放玻璃中入射角正弦。',
          tool_conversion_stuck: '代入 $\\theta_{\\text{空}} = \\alpha + \\beta, \\theta_{\\text{玻}} = \\alpha$。',
          calculation_slip: '核对选项字母为 A。',
        },
      },
    ],
    closingSummary: [
      '第一，光从玻璃射入空气时，折射率表达式 $n = \\frac{\\sin\\theta_{\\text{空}}}{\\sin\\theta_{\\text{玻}}}$ 恒大于 $1$。',
      '第二，垂直第一界面射入棱镜的光线，在第二界面的入射角恒等于棱镜顶角 $\\alpha$。',
      '第三，偏转角 $\\beta$ 是折射角与入射角之差，切忌直接把 $\\beta$ 代入正弦函数。',
    ],
    variantQuestion:
      '如果保持棱镜顶角 $\\alpha$ 不变，换用折射率更大的玻璃，出射光偏转角 $\\beta$ 会变大还是变小？',
  },
}
