import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2025_13: GaokaoProblem = {
  id: 'prob-2025-hubei-13',
  subject: 'physics',
  year: 2025,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 13,
  totalScore: 9,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '等腰三棱镜与平面镜组合光路折射及全反射临界角',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['optics-1-1', 'optics-1-2', 'optics-1-3'],
  masterModelId: 'model-optics-refraction',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2025年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P14–P16',
  diagramId: 'prob-2025-hubei-13',
  stem:
    '如图所示，三角形 $ABC$ 是三棱镜的横截面，$AC = BC$，$\\angle C = 30^\\circ$，三棱镜放在平面镜上，$AC$ 边紧贴镜面。在纸面内，一光线入射到镜面 $O$ 点，入射角为 $\\alpha$，$O$ 点离 $A$ 点足够近。已知三棱镜的折射率为 $\\sqrt{2}$。\n' +
    '（1）当 $\\alpha = 45^\\circ$ 时，求光线从 $AB$ 边射入棱镜时折射角的正弦值；\n' +
    '（2）若光线从 $AB$ 边折射后直接到达 $BC$ 边，并在 $BC$ 边刚好发生全反射，求此时的 $\\alpha$ 值。',
  officialAnswer:
    '（1）$\\frac{\\sqrt{6}}{4}$；\n' +
    '（2）$60^\\circ$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖北卷解析版 .docx（P14–P16）+ 公开原卷交叉核对 + 独立几何光学验算确认。',
  targetAnimation: {
    animId: 'anim-total-reflection',
    presetParams: { mode: 0, theta1: 45, depth: 2, n: 1.42 },
    presetDescription:
      '载入全反射与临界角仿真（n=1.42 向上近似 √2，临界角约 44.8°，入射角 45° 刚好触发全反射）',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '光的反射定律与三角形几何导角',
          textbookModule: '选择性必修一 · 光的反射和折射',
          coreIdea:
            '平面镜反射后反射光线与镜面（$AC$ 边）的夹角为 $90^\\circ - \\alpha$，结合等腰 $\\triangle ABC$ 的底角 $\\angle BAC = 75^\\circ$ 建立 $AB$ 边入射角与 $\\alpha$ 的线性关系。',
          knowledgeId: 'optics-1-1',
        },
        {
          name: '光的折射定律（斯涅尔定律）',
          textbookModule: '选择性必修一 · 光的折射',
          coreIdea:
            '光线从空气斜射入折射率 $n = \\sqrt{2}$ 的棱镜时满足 $n = \\frac{\\sin i}{\\sin r}$，注意入射角与折射角均以法线为基准度量。',
          knowledgeId: 'optics-1-2',
          animId: 'anim-refraction',
          animParams: { theta1: 60, n: 1.41, advancedMode: 0, glassThickness: 20 },
          animLabel: '打开光的折射定律动画',
        },
        {
          name: '全反射临界角公式',
          textbookModule: '选择性必修一 · 全反射',
          coreIdea:
            '光线在 $BC$ 边从棱镜射向空气恰好发生全反射时，入射角等于临界角 $C\'$，满足 $\\sin C\' = \\frac{1}{n} = \\frac{\\sqrt{2}}{2} \\implies C\' = 45^\\circ$。',
          knowledgeId: 'optics-1-3',
          animId: 'anim-total-reflection',
          animParams: { mode: 0, theta1: 45, depth: 2, n: 1.42 },
          animLabel: '打开全反射临界角动画',
        },
      ],
      stitchingPoints: [
        '用等腰三角形底角 $\\angle BAC = \\angle ABC = 75^\\circ$ 把平面镜反射角、$AB$ 边入射/折射角与 $BC$ 边入射角串成一条闭合的导角链。',
        '第（2）问从终端条件“$BC$ 边刚好全反射（$i_{BC} = 45^\\circ$）”沿光路逆向倒推回入射角 $\\alpha$。',
      ],
      disguises: [
        '题干写“$O$ 点离 $A$ 点足够近”，实质是为了保证反射光线能直接打到 $AB$ 边而不从 $A$ 点右侧漏走。',
        '把三棱镜平放在平面镜上，让入射角 $\\alpha$ 是相对于平面镜法线的角而非 $AB$ 边法线的角，诱导学生把 $45^\\circ$ 直接代入折射定律。',
      ],
    },
    conditionTable: [
      {
        signal: '$AC = BC$，$\\angle C = 30^\\circ$',
        triggeredModel: '等腰三角形底角计算',
        hiddenTrap: '顶角是 $\\angle C = 30^\\circ$，底角 $\\angle BAC = \\angle ABC = 75^\\circ$，别误看成 $30^\\circ$ 或 $60^\\circ$',
        firstAction: '在图上标出 $\\angle BAC = \\angle ABC = \\frac{180^\\circ - 30^\\circ}{2} = 75^\\circ$',
      },
      {
        signal: '光线入射到镜面 $O$ 点，入射角为 $\\alpha$',
        triggeredModel: '光的反射定律 + 互余导角',
        hiddenTrap: '$\\alpha$ 是光线与镜面法线的夹角，反射光线与 $AC$ 边夹角为 $90^\\circ - \\alpha$，且不等于 $AB$ 边的入射角',
        firstAction: '画出 $O$ 点反射光线及 $AB$ 边法线，写出 $AB$ 边入射角 $i = 105^\\circ - \\alpha$',
      },
      {
        signal: '在 $BC$ 边刚好发生全反射，折射率 $n = \\sqrt{2}$',
        triggeredModel: '全反射临界角 + 逆向倒推',
        hiddenTrap: '别从未知的 $\\alpha$ 正向硬算三角方程；临界角 $C\' = 45^\\circ$ 已经直接锁死了 $BC$ 边入射角',
        firstAction: '先算 $\\sin C\' = \\frac{1}{\\sqrt{2}} \\implies C\' = 45^\\circ$，再倒推 $AB$ 边折射角 $r\'$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '建立棱镜几何与入射角线性关系（第 1 问胜负手）',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '光学计算题最容易在画图和找角时看错互余角。先把反射光线与 $AC$ 边的夹角算出来，再统一用 $AB$ 边法线把入射角 $i$ 写成 $\\alpha$ 的函数，两问都能直接套用。',
        derivation:
          '由等腰三角形 $AC = BC$、$\\angle C = 30^\\circ$，得两底角：\n' +
          '$$\\angle BAC = \\angle ABC = \\frac{180^\\circ - 30^\\circ}{2} = 75^\\circ$$\n' +
          '光线经平面镜在 $O$ 点反射后，反射光线与镜面（$AC$ 边）的夹角为 $90^\\circ - \\alpha$。在反射光线与 $A$ 点及 $AB$ 边入射点组成的三角形中，反射光线与 $AB$ 边的夹角 $\\angle 1$ 满足：\n' +
          '$$\\angle 1 = \\angle BAC - (90^\\circ - \\alpha) = \\alpha - 15^\\circ$$\n' +
          '因此光线在 $AB$ 边的入射角为：\n' +
          '$$i = 90^\\circ - \\angle 1 = 105^\\circ - \\alpha$$\n' +
          '当 $\\alpha = 45^\\circ$ 时，$i = 60^\\circ$。由光的折射定律 $n = \\frac{\\sin i}{\\sin r}$ 得：\n' +
          '$$\\sin r = \\frac{\\sin 60^\\circ}{\\sqrt{2}} = \\frac{\\sqrt{3}/2}{\\sqrt{2}} = \\frac{\\sqrt{6}}{4}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：从全反射临界角逆向倒推入射角 α',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '正向设 $\\alpha$ 再经过一次折射求 $BC$ 边入射角会出现复杂的反三角嵌套；改为从已知结果“$BC$ 边刚好全反射”往回推，每一步都是特殊角。',
        derivation:
          '光线在 $BC$ 边从棱镜（$n = \\sqrt{2}$）射向空气刚好发生全反射，临界角 $C\'$ 满足：\n' +
          '$$\\sin C\' = \\frac{1}{n} = \\frac{\\sqrt{2}}{2} \\implies C\' = 45^\\circ$$\n' +
          '在棱镜内，折射光线与 $B$ 点及 $AB$、$BC$ 两边入射点组成三角形。$BC$ 边入射角为 $45^\\circ$，故折射光线与 $BC$ 边夹角为 $90^\\circ - 45^\\circ = 45^\\circ$。结合顶角 $\\angle ABC = 75^\\circ$，折射光线与 $AB$ 边夹角为：\n' +
          '$$180^\\circ - 75^\\circ - 45^\\circ = 60^\\circ$$\n' +
          '于是 $AB$ 边的折射角为：\n' +
          '$$r\' = 90^\\circ - 60^\\circ = 30^\\circ$$\n' +
          '由折射定律 $\\sin i\' = n\\sin r\' = \\sqrt{2}\\sin 30^\\circ = \\frac{\\sqrt{2}}{2}$，得 $i\' = 45^\\circ$。\n' +
          '代入第（1）问关系 $i\' = 105^\\circ - \\alpha\'$，解得：\n' +
          '$$\\alpha\' = 105^\\circ - 45^\\circ = 60^\\circ$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '几何读图',
        prompt: '先算出等腰 $\\triangle ABC$ 的两个底角 $\\angle BAC$ 与 $\\angle ABC$，再看 $O$ 点反射光线与 $AC$ 边的夹角是多少。',
      },
      {
        level: 2,
        stage: '角的关系',
        prompt: '用三角形外角定理求出反射光线与 $AB$ 边的夹角 $\\angle 1$，再用 $90^\\circ - \\angle 1$ 得到 $AB$ 边入射角 $i$。',
      },
      {
        level: 3,
        stage: '逆向切入',
        prompt: '第（2）问别急着设 $\\alpha$！先用 $\\sin C\' = \\frac{1}{n}$ 求出 $BC$ 边的临界角，再在含顶点 $B$ 的三角形里倒推 $AB$ 边的折射角。',
      },
    ],
    microVariant: {
      title: '把棱镜换成顶角 60° 的等边三棱镜',
      statement:
        '其他条件不变，将三棱镜改为等边三角形（$\\angle A = \\angle B = \\angle C = 60^\\circ$），折射率仍为 $\\sqrt{2}$。',
      oralRequirement:
        '请口述：此时 $AB$ 边入射角 $i$ 与 $\\alpha$ 的关系怎么变？若仍要求在 $BC$ 边刚好全反射，$AB$ 边折射角 $r\'$ 变成多少度？',
      referenceApproach:
        '底角改为 $60^\\circ$，故 $\\angle 1 = \\alpha - 30^\\circ$、$i = 120^\\circ - \\alpha$；临界角仍为 $45^\\circ$，折射光线与 $BC$ 边夹角 $45^\\circ$，在顶角为 $60^\\circ$ 的三角形中与 $AB$ 边夹角为 $75^\\circ$，故 $r\' = 15^\\circ$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2025 湖北光学题考的是三棱镜配平面镜的折反射光路，核心就是“画准法线 + 倒推临界角”。我们一步步把角标清楚。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求等腰棱镜底角与 AB 边入射角',
        prompt: '等腰 $\\triangle ABC$ 顶角 $\\angle C = 30^\\circ$，底角是多少？当 $\\alpha = 45^\\circ$ 时，反射光线射到 $AB$ 边的入射角是多少？',
        expectedKeywords: ['75', '60'],
        successFeedback: '非常稳！底角 $75^\\circ$，反射光线与 $AC$ 边夹角 $45^\\circ$，与 $AB$ 边夹角 $30^\\circ$，所以入射角是 $60^\\circ$。',
        diagnostics: {
          missed_condition: '注意 $\\angle C = 30^\\circ$ 是顶角，且 $AC = BC$，先算出底角 $\\angle BAC$。',
          wrong_model: '光的入射角定义是光线与**法线**的夹角，不是与镜面或棱镜边的夹角。',
          tool_conversion_stuck: '反射光线与 $AC$ 边夹角为 $90^\\circ - \\alpha$，在含 $A$ 的三角形里用外角定理求与 $AB$ 边的夹角。',
          calculation_slip: '再核对一下：$75^\\circ - 45^\\circ = 30^\\circ$，入射角是 $90^\\circ - 30^\\circ = 60^\\circ$。',
        },
      },
      {
        id: 'cp-2',
        title: '第（1）问折射角正弦值',
        prompt: '现在 $AB$ 边入射角 $i = 60^\\circ$、折射率 $n = \\sqrt{2}$，用折射定律算出 $\\sin r$。',
        expectedKeywords: ['√6/4', 'sqrt{6}/4', '四分之根号六', '根号6/4'],
        successFeedback: '正确！$\\sin r = \\frac{\\sqrt{3}/2}{\\sqrt{2}} = \\frac{\\sqrt{6}}{4}$，第（1）问稳稳拿到。',
        diagnostics: {
          missed_condition: '别忘了折射率是 $n = \\sqrt{2}$，光线从空气进入玻璃，折射角小于入射角。',
          wrong_model: '应该写 $n = \\frac{\\sin i}{\\sin r}$，而不是 $\\sin r = n\\sin i$。',
          tool_conversion_stuck: '先把 $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$ 除以 $\\sqrt{2}$，再分母有理化。',
          calculation_slip: '检查分母有理化：$\\frac{\\sqrt{3}}{2\\sqrt{2}} = \\frac{\\sqrt{6}}{4}$。',
        },
      },
      {
        id: 'cp-3',
        title: '第（2）问全反射倒推',
        prompt: '光线在 $BC$ 边刚好全反射，先算临界角 $C\'$，再倒推 $AB$ 边的折射角 $r\'$ 和最终的 $\\alpha$。',
        expectedKeywords: ['45', '30', '60'],
        successFeedback: '满分通关！临界角 $45^\\circ \\to$ 折射角 $30^\\circ \\to AB$ 边入射角 $45^\\circ \\to \\alpha = 60^\\circ$，倒推极其丝滑。',
        diagnostics: {
          missed_condition: '第（2）问是“刚好在 $BC$ 边发生全反射”，说明 $BC$ 边入射角等于临界角 $C\'$。',
          wrong_model: '全反射临界角公式是 $\\sin C\' = \\frac{1}{n}$，由此得 $C\' = 45^\\circ$。',
          tool_conversion_stuck: '在含顶点 $B$（$75^\\circ$）的三角形中，光线与 $BC$ 边夹角为 $45^\\circ$，就能求出与 $AB$ 边的夹角 $60^\\circ$。',
          calculation_slip: '再核对最后一步：$r\' = 30^\\circ \\Rightarrow i\' = 45^\\circ \\Rightarrow \\alpha = 105^\\circ - 45^\\circ = 60^\\circ$。',
        },
      },
    ],
    closingSummary: [
      '几何光学第一动作永远是“标出顶角底角、画准法线”，切勿把镜面入射角直接当成棱镜入射角。',
      '涉及刚好全反射的设问，优先从临界角 $\\sin C\' = 1/n$ 沿光路逆向倒推，比正向硬解三角方程省力得多。',
      '每次写完角度都检查一遍物理直觉：光从空气入玻璃角变小，从玻璃入空气角变大。',
    ],
    variantQuestion:
      '如果将三棱镜折射率增大到 $n = 2$，要在 $BC$ 边仍刚好发生全反射，入射角 $\\alpha$ 会比 $60^\\circ$ 变大还是变小？请口述判断链路。',
  },
}
