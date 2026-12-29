import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2024_10: GaokaoProblem = {
  id: 'prob-2024-hubei-10',
  subject: 'physics',
  year: 2024,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 10,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '变阻力子弹打木块模型木块最大速度极值',
  topic: 'energy-momentum',
  topicLabel: '动量守恒与子弹打木块极值',
  knowledgeIds: ['mechanics-8-7', 'mechanics-8-4', 'mechanics-7-3'],
  masterModelId: 'model-momentum-collision',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2024年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P8–P10',
  diagramId: 'prob-2024-hubei-10',
  stem:
    '如图所示，在光滑水平面上静止放置一质量为 $M$、长为 $L$ 的木块，质量为 $m$ 的子弹水平射入木块。设子弹在木块内运动过程中受到的阻力不变，其大小 $f$ 与射入初速度大小 $v_0$ 成正比，即 $f = kv_0$（$k$ 为已知常数）。改变子弹的初速度大小 $v_0$，若木块获得的速度最大，则（ ）\n\nA. 子弹的初速度大小为 $\\frac{2kL(m + M)}{mM}$\nB. 子弹在木块中运动的时间为 $\\frac{2mM}{k(m + M)}$\nC. 木块和子弹损失的总动能为 $\\frac{k^2 L^2 (m + M)}{mM}$\nD. 木块在加速过程中运动的距离为 $\\frac{mL}{m + M}$',
  officialAnswer: 'AD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '2024 年湖北高考物理第 10 题，经文档页面渲染逐页核阅本地 2024 湖北卷解析卷 .docx（P8–P10）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-bullet-block',
    presetParams: { m: 0.1, M: 0.4, v0: 30, f: 10, L: 0.5, showDeltaX: 1 },
    presetDescription: '载入子弹打木块模型：对比未穿出共速与穿出时的相对位移和木块位移',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '子弹打木块模型与临界穿出',
          textbookModule: '选择性必修一 · 动量守恒定律',
          coreIdea: '系统水平方向动量守恒，摩擦生热等于阻力与相对位移乘积 $f \\cdot s_{\\text{相对}} = \\Delta E_k$。',
          knowledgeId: 'mechanics-8-7',
          animId: 'anim-bullet-block',
          animParams: { m: 0.1, M: 0.4, v0: 30, f: 10, L: 0.5, showDeltaX: 1 },
          animLabel: '打开子弹打木块动画',
        },
        {
          name: '分段函数单调性与分子有理化',
          textbookModule: '数学工具 · 物理极值判定',
          coreIdea: '以恰好穿出初速度 $v_c$ 分段：未穿出时 $v_{\\text{木}} \\propto v_0$ 递增；穿出时利用分子有理化证明 $v_{\\text{木}}$ 随 $v_0$ 严格递减。',
          knowledgeId: 'mechanics-8-4',
        },
      ],
      stitchingPoints: [
        '把“阻力 $f = kv_0$”这一非传统设定嵌入子弹打木块，迫使学生重新判定穿出阶段木块速度与 $v_0$ 的单调关系。',
      ],
      disguises: [
        'B、C 选项均仅相差一个系数 $2$，专坑“临门一脚把 $v_c$ 错算或漏乘 $2$”的考生。',
      ],
    },
    conditionTable: [
      {
        signal: '阻力大小 $f = kv_0$（随射入初速度成正比）',
        triggeredModel: '先求“刚好未穿出共速”的临界初速度 $v_c$',
        hiddenTrap: '不同于阻力恒定情况，$f$ 随 $v_0$ 线性增大时，初速越快阻力越大但相对位移被锁死在 $L$，穿出时木块速度反而变小',
        firstAction: '由 $\\frac{1}{2}\\frac{mM}{m+M}v_c^2 = kv_c L$ 直接约掉一个 $v_c$ 得临界值',
      },
      {
        signal: '木块获得的速度最大',
        triggeredModel: '分段讨论：$v_0 \\le v_c$ vs $v_0 > v_c$',
        hiddenTrap: '必须验证穿出阶段 $v_{\\text{木}}$ 确实随 $v_0$ 递减，才能确认最大值恰在 $v_0 = v_c$',
        firstAction: '分子有理化证明 $v_{\\text{木}}$ 随 $v_0$ 递减后，直接把 $v_0 = v_c$ 代回算 $t$、$\\Delta E_k$、$x_{\\text{木}}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '求刚好穿出临界初速度 $v_c$ 与未穿出阶段',
        scorePoint: '1 分',
        derivation:
          '当子弹未穿出木块（$v_0 \\le v_c$）时，最终两者共速，由动量守恒：\n$$mv_0 = (m + M)v_{\\text{共}} \\implies v_{\\text{木}} = \\frac{m}{m + M}v_0$$\n可见在 $v_0 \\le v_c$ 范围内，$v_{\\text{木}}$ 随 $v_0$ 线性增大。\n在刚好不穿出（共速且相对位移为 $L$）的临界状态下，由能量守恒：\n$$\\frac{1}{2}mv_c^2 - \\frac{1}{2}(m + M)v_{\\text{共}}^2 = fL = kv_c L$$\n化简得 $\\frac{1}{2}\\frac{mM}{m + M}v_c^2 = kv_c L$，约去非零 $v_c$ 解得：\n$$v_c = \\frac{2kL(m + M)}{mM}$$',
      },
      {
        id: 'step-2',
        title: '胜负手：用分子有理化证明穿出阶段 $v_{\\text{木}}$ 随 $v_0$ 严格递减',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '直接看根式差 $v_0 - \\sqrt{v_0^2 - v_c v_0}$ 看不出增减性——两个数都在变大！但只要像中学做题那样“分子有理化”把根号搬到分母上，立刻一眼看清分母越大、木块速度越小！',
        derivation:
          '当子弹穿出木块（$v_0 > v_c$）时，设出射瞬间子弹和木块速度分别为 $v_1$、$v_2$。\n由动量守恒和能量守恒：\n$$mv_0 = mv_1 + Mv_2$$\n$$\\frac{1}{2}mv_0^2 - \\frac{1}{2}mv_1^2 - \\frac{1}{2}Mv_2^2 = kv_0 L$$\n消去 $v_1$ 整理得（其中 $v_c = \\frac{2kL(m + M)}{mM}$）：\n$$v_2 = \\frac{m}{m + M}\\left(v_0 - \\sqrt{v_0^2 - v_c v_0}\\right)$$\n对括号内进行分子有理化：\n$$v_2 = \\frac{m}{m + M} \\cdot \\frac{v_c v_0}{v_0 + \\sqrt{v_0^2 - v_c v_0}} = \\frac{m v_c}{(m + M)\\left(1 + \\sqrt{1 - \\frac{v_c}{v_0}}\\right)}$$\n当 $v_0 > v_c$ 增大时，$\\frac{v_c}{v_0}$ 减小，$\\sqrt{1 - \\frac{v_c}{v_0}}$ 增大，分母变大，故 $v_2$ 严格单调递减！\n因此木块最大速度恰好出现在刚好未穿出临界点 $v_0 = v_c = \\frac{2kL(m + M)}{mM}$。A 正确。',
      },
      {
        id: 'step-3',
        title: '代回临界态核验 B、C、D 选项',
        scorePoint: '1 分',
        derivation:
          '临界态下 $f = kv_c$，木块加速度 $a_2 = \\frac{f}{M} = \\frac{kv_c}{M}$，木块末速度 $v_2 = \\frac{mv_c}{m + M}$。\n- **B 项**：运动时间 $t = \\frac{v_2}{a_2} = \\frac{mM}{k(m + M)}$（注意选项多了系数 $2$）。B 错误。\n- **C 项**：损失总动能 $\\Delta E_k = fL = kv_c L = \\frac{2k^2 L^2(m + M)}{mM}$（选项少了系数 $2$）。C 错误。\n- **D 项**：木块加速位移 $x_2 = \\frac{0 + v_2}{2}t = \\frac{1}{2}\\frac{mv_c}{m+M}\\cdot\\frac{mM}{k(m+M)} = \\frac{mL}{m + M}$。也可由加速度之比 $a_2 : a_{\\text{相对}} = \\frac{f}{M} : \\left(\\frac{f}{m}+\\frac{f}{M}\\right) = m : (m+M)$ 直接得 $x_2 = \\frac{mL}{m + M}$。D 正确。故选 AD。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先别急着求导：当子弹没穿出木块时，木块最终速度和 $v_0$ 是什么关系？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '算出刚好穿出木块（相对位移恰好为 $L$ 且末态共速）时的临界初速度 $v_c$。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '当 $v_0 > v_c$ 穿出时，得到 $v_2 \\propto v_0 - \\sqrt{v_0^2 - v_c v_0}$。怎么一眼判断它随 $v_0$ 增大是递增还是递减？试试分子有理化！',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '锁定最大值就是临界态 $v_0 = v_c$ 后，逐一核对 $t$、$fL$ 和 $x_2$ 的系数 $2$，别被坑！',
      },
    ],
    microVariant: {
      title: '微变式：若阻力 $f$ 改为恒力（与 $v_0$ 无关）',
      statement: '如果把 $f = kv_0$ 改回教材常见的恒定阻力 $f$，穿出木块后，增大 $v_0$ 会让木块获得的最终速度变大还是变小？',
      oralRequirement: '口述：从冲量 $I = ft$ 角度说明原因。',
      referenceApproach:
        '变小。因为阻力 $f$ 恒定，子弹初速度越大、穿过木块的时间 $t$ 越短，木块受到的冲量 $I = ft$ 越小，最终速度越小。本题 $f = kv_0$ 时，木块受到的冲量 $I = ft = k(v_0 t)$；穿出时由相对位移 $L = \\frac{v_0 + v_{\\text{相对}}}{2}t$ 得 $v_0 t = \\frac{2L}{1 + v_{\\text{相对}}/v_0} = \\frac{2L}{1 + \\sqrt{1 - v_c/v_0}}$，随 $v_0$ 增大而严格减小，故冲量与木块末速度均在恰好穿出点 $v_0 = v_c$ 处取最大值。',
    },
  },
  coachScript: {
    openingMessage:
      '这道多选压轴题把经典的“子弹打木块”升级成了变阻力 $f = kv_0$。我们先抓最有把握的一半：在子弹**没穿出**木块之前，增大 $v_0$ 会让木块速度怎么变？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '确定临界初速度 $v_c$',
        prompt: '未穿出时 $v_{\\text{木}} = \\frac{m}{m+M}v_0$ 递增。请列能量守恒求出刚好不穿出时的临界初速 $v_c$。',
        expectedKeywords: ['2kL', 'mM', 'A', 'm+M'],
        successFeedback: '非常稳！由 $\\frac{1}{2}\\frac{mM}{m+M}v_c^2 = kv_c L$ 得 $v_c = \\frac{2kL(m+M)}{mM}$，而且分子有理化可知穿出后反而递减，A 正确！',
        diagnostics: {
          missed_condition: '临界条件是“末态恰好共速且相对位移等于木块长度 $L$”。',
          wrong_model: '系统损失的动能等于阻力乘以相对位移 $fL = kv_c L$。',
          tool_conversion_stuck: '写出 $\\frac{1}{2}\\frac{mM}{m+M}v_c^2 = kv_c L$，两边约掉一个 $v_c$。',
          calculation_slip: '别忘了动能公式前面的 $\\frac{1}{2}$，挪到右边会变成 $2kL$。',
        },
      },
      {
        id: 'cp-2',
        title: '核对时间、损能与木块位移',
        prompt: '在临界态 $v_0 = v_c$ 下，检查 B（时间）、C（损能 $fL$）、D（木块位移），还有哪一项正确？',
        expectedKeywords: ['D', 'AD', 'mL', 'm+M'],
        successFeedback: '太棒了！B 多了个 2、C 少了个 2，唯有 D 的木块位移 $x_2 = \\frac{mL}{m+M}$ 完全正确，满分选 AD。',
        diagnostics: {
          missed_condition: '损失总动能直接等于 $fL = kv_c L$，不用再绕回动能差去算。',
          wrong_model: '临界态下从静止匀加速到共速 $v_2$，用 $t = \\frac{v_2}{a_2}$ 最快。',
          tool_conversion_stuck: '木块和相对位移时间相同，直接按加速度比例算：$x_2 = \\frac{a_2}{a_1+a_2}L$。',
          calculation_slip: '注意 B 项正确结果是 $\\frac{mM}{k(m+M)}$，C 项正确结果是 $\\frac{2k^2L^2(m+M)}{mM}$。',
        },
      },
    ],
    closingSummary: [
      '子弹打木块求木块速度极值，核心永远是分“未穿出”和“穿出”两段，锁定临界初速 $v_c$。',
      '遇到 $v_0 - \\sqrt{v_0^2 - v_c v_0}$ 这类单调性判定，用“分子有理化”把变量压到分母上最为直观。',
      '只要系统刚好共速且相对位移为 $L$，木块位移必满足反比分配 $x_{\\text{木}} = \\frac{m}{m+M}L$。',
    ],
    variantQuestion: '如果把阻力改成恒定不变的 $f$（与 $v_0$ 无关），子弹打穿木块后的速度变化规律和本题一样吗？',
  },
}
