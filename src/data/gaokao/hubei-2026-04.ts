import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2026_04: GaokaoProblem = {
  id: 'prob-2026-hubei-04',
  subject: 'physics',
  year: 2026,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 4,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '静电力下带正电粒子三段 v-t 图像与电势、场强、电势能综合判别',
  topic: 'electrostatics-circuits',
  topicLabel: '电场与电路',
  knowledgeIds: ['electricity-1-6', 'electricity-1-3', 'mechanics-1-4'],
  masterModelId: 'model-alternating-field',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2026/2026年高考湖北卷物理高考真题（网络 收集版）（原卷版）.docx',
  sourcePages: 'P2',
  diagramId: 'prob-2026-hubei-04',
  stem:
    '一带正电粒子仅受静电力作用，从静止开始沿直线运动，$0 \\sim 4t_0$ 时间内，其速度 $v$ 随时间 $t$ 的变化图像是如图所示的三条线段。$t_0$ 时刻、$1.5t_0$ 时刻、$3.5t_0$ 时刻粒子所在位置分别为 $a$ 点、$b$ 点、$c$ 点。下列说法正确的是（　　）\n\n' +
    'A. $b$ 点的电势比 $a$ 点的高\n' +
    'B. $b$ 点的电场强度比 $a$ 点的大\n' +
    'C. 粒子在 $a$、$c$ 两点的电势能相等\n' +
    'D. 粒子在 $a$、$c$ 两点受到的电场力大小相等',
  officialAnswer: 'C. 粒子在 $a$、$c$ 两点的电势能相等',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖北原卷版 .docx（P2）与解析版 .docx（P3–P4）+ 公开原卷交叉核对 + 分段斜率与动能—电势能守恒独立验算确认（注：本地网络版 PDF 文字解析曾误判 a、b 斜率不同，本库以原卷图像及严格解析为准）。',
  targetAnimation: {
    animId: 'anim-electric-potential',
    presetParams: { baseEField: 150, qProbe: 1.0, zeroRef: 0, drawMode: 0 },
    presetDescription:
      '载入电势与电势差仿真，直观理解正电荷沿电场方向加速时电势降低、电势能转化为动能',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: 'v-t 图像斜率与加速度',
          textbookModule: '必修一 · 运动的描述',
          coreIdea:
            '$v\\text{-}t$ 图线斜率 $k = a$；仅受静电力时 $a = \\frac{qE}{m}$，所以斜率直接映射电场力与电场强度的大小和方向。',
          knowledgeId: 'mechanics-1-4',
        },
        {
          name: '静电力做功、电势与电势能',
          textbookModule: '必修三 · 静电场',
          coreIdea:
            '仅受静电力作用时动能与电势能之和守恒：$E_k + E_p = \\text{常量}$；对正电荷，沿电场线方向加速时电势降低。',
          knowledgeId: 'electricity-1-6',
          animId: 'anim-electric-potential',
          animParams: { baseEField: 150, qProbe: 1.0, zeroRef: 0, drawMode: 0 },
          animLabel: '打开电势与电势差动画',
        },
      ],
      stitchingPoints: [
        '通过“仅受静电力”建立两座桥梁：① 斜率 $\\leftrightarrow$ 加速度 $\\leftrightarrow$ 场强与电场力（判 B、D）；② 纵坐标速度 $\\leftrightarrow$ 动能 $\\leftrightarrow$ 电势能与电势（判 A、C）。',
      ],
      disguises: [
        '把 $a$（$t_0$）和 $b$（$1.5t_0$）故意都放在同一条斜线段上，考学生是否真看准时刻坐标；再把 $c$（$3.5t_0$）放在更陡的减速段中点，制造“速率相同但受力不同”的对照。',
      ],
    },
    conditionTable: [
      {
        signal: '带正电粒子，仅受静电力作用',
        triggeredModel: '$F = qE = ma$ 与 $E_k + E_p = \\text{恒量}$',
        hiddenTrap: '先确认电荷正负（本题为正电），不要把“加速电势能降低”错推成“电势升高”',
        firstAction: '分别写出三段加速度 $a_1 = \\frac{v_0}{2t_0}$、$a_2 = 0$、$a_3 = -\\frac{v_0}{t_0}$',
      },
      {
        signal: '$t_0$、$1.5t_0$、$3.5t_0$ 分别对应 $a$、$b$、$c$',
        triggeredModel: '图像读取斜率与瞬时速度',
        hiddenTrap: '$a$、$b$ 都在 $0 \\sim 2t_0$ 同一直线段上，斜率完全相同',
        firstAction: '逐点读出 $v_a = \\frac{v_0}{2}$、$v_b = \\frac{3v_0}{4}$、$v_c = \\frac{v_0}{2}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '分段读斜率：锁定电场强度与电场力大小关系',
        scorePoint: '图像翻译',
        derivation:
          '由 $v\\text{-}t$ 图像可知三段均为匀变速/匀速运动，斜率即加速度：\n' +
          '$0 \\sim 2t_0$ 内，$a_1 = \\frac{v_0}{2t_0} > 0$；$2t_0 \\sim 3t_0$ 内，$a_2 = 0$；$3t_0 \\sim 4t_0$ 内，$a_3 = -\\frac{v_0}{t_0}$。\n' +
          '因为 $a$（$t_0$）与 $b$（$1.5t_0$）处于同一线段，故 $a_a = a_b$，从而 $E_a = E_b$，B 错误。\n' +
          '因为 $|a_c| = \\frac{v_0}{t_0} = 2|a_a|$，由 $F = ma$ 得 $|F_c| = 2|F_a|$，故 D 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：读出三点速度，用能量守恒秒判电势与电势能',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '仅受静电力时，不用知道场强分布形状，直接盯住 $v\\text{-}t$ 图的纵坐标！速度变大说明静电力做正功、电势能变小；两点速率一样，电势能立刻就一样。',
        derivation:
          '在 $0 \\sim 2t_0$ 内，带正电粒子沿正方向匀加速，说明静电力与运动方向相同，即电场方向沿运动方向；沿电场线方向电势降低，故 $\\varphi_b < \\varphi_a$，A 错误。\n' +
          '由线性关系得 $t_0$ 时刻 $v_a = \\frac{v_0}{2}$；在 $3t_0 \\sim 4t_0$ 减速段中点 $3.5t_0$ 时刻，$v_c = v_0 + a_3(0.5t_0) = \\frac{v_0}{2} = v_a$。\n' +
          '仅静电力做功时动能与电势能之和守恒，因 $E_{ka} = E_{kc}$，故 $E_{pa} = E_{pc}$，C 正确。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先在图中标出 $t_0$、$1.5t_0$、$3.5t_0$ 三个时刻，看看 $a$ 和 $b$ 是不是在同一条斜线段上？',
      },
      {
        level: 2,
        stage: '斜率转化',
        prompt: '对比 $0 \\sim 2t_0$ 加速段和 $3t_0 \\sim 4t_0$ 减速段的斜率绝对值，哪一段场强更大？',
      },
      {
        level: 3,
        stage: '纵坐标能量判据',
        prompt: '分别读出 $a$、$c$ 两点的瞬时速度，再用“仅受静电力时动能加电势能守恒”判断选项 C。',
      },
    ],
    microVariant: {
      title: '微变式：若粒子改为带负电',
      statement:
        '保持 $v\\text{-}t$ 图像完全不变，若粒子改为带负电（仅受静电力作用），四个选项中哪几项会变为正确？',
      oralRequirement: '口述电势高低是否反转、以及电势能相等结论是否改变。',
      referenceApproach:
        '负电荷在 $0 \\sim 2t_0$ 加速说明电场方向与运动方向相反，沿运动方向电势升高，故 $\\varphi_b > \\varphi_a$（A 变正确）；速率相等仍推得 $E_{pa} = E_{pc}$（C 仍正确）。',
    },
  },
  coachScript: {
    openingMessage:
      '粒子仅受静电力作用，这张 $v\\text{-}t$ 图其实直接给出了“场强”和“电势能”两套信息。你先算一下：$0 \\sim 2t_0$ 和 $3t_0 \\sim 4t_0$ 这两段的斜率（加速度）哪个更大？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '用斜率判别场强与电场力',
        prompt: '$a(t_0)$、$b(1.5t_0)$ 在第一段，$c(3.5t_0)$ 在第三段。比较 $E_a$ 与 $E_b$、$F_a$ 与 $F_c$ 的大小关系。',
        expectedKeywords: ['相等', '2'],
        successFeedback: '精准！$a$、$b$ 同段场强相等（排 B），而 $c$ 点加速度与电场力都是 $a$ 点的 2 倍（排 D）。',
        diagnostics: {
          missed_condition: '看清横轴时刻：$t_0$ 和 $1.5t_0$ 都在 $0 \\sim 2t_0$ 同一条直线上。',
          wrong_model: '仅受静电力时 $a = \\frac{qE}{m}$，斜率相同场强就相同，斜率越陡场强越大。',
          tool_conversion_stuck: '第一段斜率 $\\frac{v_0}{2t_0}$，第三段斜率大小 $\\frac{v_0}{t_0}$。',
          calculation_slip: '比一下大小：$\\frac{v_0/t_0}{v_0/(2t_0)} = 2$。',
        },
      },
      {
        id: 'cp-2',
        title: '用能量守恒与电势判断锁定 C',
        prompt: '正电荷加速时电势怎么变？$a$、$c$ 两点的瞬时速度各是多少？据此选哪个选项？',
        expectedKeywords: ['C', '降低'],
        successFeedback: '完全通关！正电荷加速沿电场线走，电势降低（排 A）；$v_a = v_c = \\frac{v_0}{2}$，电势能相等（选 C）。',
        diagnostics: {
          missed_condition: '题干明确是“带正电粒子”，沿电场线方向电势降低。',
          wrong_model: '仅受静电力做功时动能与电势能之和守恒，速度相等则动能相等、电势能相等。',
          tool_conversion_stuck: '$t_0$ 是 $0 \\sim 2t_0$ 中点，$3.5t_0$ 是 $3t_0 \\sim 4t_0$ 中点，两点速度都是 $\\frac{v_0}{2}$。',
          calculation_slip: '再核对选项字母：电势能相等对应 C。',
        },
      },
    ],
    closingSummary: [
      '第一，仅受静电力的 $v\\text{-}t$ 图，斜率就是场强/电场力的刻度尺。',
      '第二，纵坐标速率决定动能，进而由能量守恒直接锁定电势能。',
      '第三，判电势高低之前先盯一眼电荷正负：正电荷加速则电势降低，负电荷加速则电势升高。',
    ],
    variantQuestion:
      '如果粒子改成带负电、$v\\text{-}t$ 图不变，口述 A 和 C 的正误会怎么变化？',
  },
}
