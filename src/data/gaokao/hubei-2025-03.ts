import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2025_03: GaokaoProblem = {
  id: 'prob-2025-hubei-03',
  subject: 'physics',
  year: 2025,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 3,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '绝热汽缸电热丝加热压缩理想气体的状态变化与内能',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-2-2', 'thermodynamics-3-1'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2025年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P2–P3',
  diagramId: 'prob-2025-hubei-03',
  stem:
    '如图所示，内壁光滑的汽缸内用活塞密封一定量理想气体，汽缸和活塞均绝热。用电热丝对密封气体加热，并在活塞上施加一外力 $F$，使气体的热力学温度缓慢增大到初态的 $2$ 倍，同时其体积缓慢减小。关于此过程，下列说法正确的是（　　）\n\n' +
    'A. 外力 $F$ 保持不变\n' +
    'B. 密封气体内能增加\n' +
    'C. 密封气体对外做功\n' +
    'D. 密封气体的末态压强是初态的 $2$ 倍',
  officialAnswer: 'B',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025年高考物理试卷（湖北）（解析卷）.docx（P2–P3）+ 公开原卷交叉核对 + 理想气体状态方程与热力学第一定律独立验算确认。',
  targetAnimation: {
    animId: 'anim-first-law',
    presetParams: { mode: 0, adiabatic: 0, T: 300 },
    presetDescription:
      '载入热力学第一定律仿真，对比压缩做功与电热丝加热共同使理想气体温度与内能增加的过程',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '理想气体状态方程与内能特征',
          textbookModule: '选择性必修三 · 气体、固体和液体',
          coreIdea:
            '一定质量的理想气体满足 $\\frac{pV}{T} = C$，且其内能仅由温度 $T$ 决定，$T$ 升高则内能 $\\Delta U > 0$。',
          knowledgeId: 'thermodynamics-2-2',
        },
        {
          name: '热力学第一定律与做功正负判定',
          textbookModule: '选择性必修三 · 热力学定律',
          coreIdea:
            '体积减小说明外界对气体做功（$W > 0$），电热丝加热说明气体吸热（$Q > 0$），两者共同使 $\\Delta U = W + Q > 0$。',
          knowledgeId: 'thermodynamics-3-1',
          animId: 'anim-first-law',
          animParams: { mode: 0, adiabatic: 0, T: 300 },
          animLabel: '打开热力学第一定律仿真',
        },
      ],
      stitchingPoints: [
        '通过“活塞缓慢移动”保证每一时刻都近似处于力学平衡状态，从而用 $pS = p_0 S + mg + F$ 把气体压强 $p$ 的变化直接翻译为外力 $F$ 的变化。',
      ],
      disguises: [
        '题干特意写“汽缸和活塞均绝热”，容易让人误以为气体不吸热；实际上缸内有电热丝在给气体加热。同时选项 D 给出“2 倍”迷惑只看温度翻倍而忽略体积减小的同学。',
      ],
    },
    conditionTable: [
      {
        signal: '理想气体热力学温度缓慢增大到初态的 $2$ 倍',
        triggeredModel: '理想气体内能判据 + $\\frac{pV}{T} = C$',
        hiddenTrap: '务必先看清体积也在**减小**，不能直接说压强变成 $2$ 倍',
        firstAction: '立刻判定 $\\Delta U > 0$，并写出 $\\frac{p_2 V_2}{2T_1} = \\frac{p_1 V_1}{T_1}$',
      },
      {
        signal: '同时其体积缓慢减小',
        triggeredModel: '做功方向判定 + 活塞平衡方程',
        hiddenTrap: '体积减小是外界对气体做功，不是气体对外做功',
        firstAction: '由 $p_2 = 2p_1\\frac{V_1}{V_2} > 2p_1$ 推出外力 $F$ 必须增大',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由理想气体状态方程判断压强与外力 F',
        scorePoint: '选项 A、D',
        derivation:
          '由理想气体状态方程 $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$，已知 $T_2 = 2T_1$ 且 $V_2 < V_1$，故：\n' +
          '$$p_2 = 2p_1\\frac{V_1}{V_2} > 2p_1$$\n' +
          '密封气体的末态压强**大于**初态的 $2$ 倍，选项 D 错误。\n' +
          '对缓慢下压的活塞做竖直平衡分析（设活塞质量为 $m$、横截面积为 $S$）：$pS = p_0 S + mg + F$，随着气体压强 $p$ 增大，外力 $F$ 随之增大，选项 A 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：锁定理想气体内能只看温度 T',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '不管过程多复杂、汽缸是否绝热、有没有电热丝，只要看到“一定量理想气体”且温度升高，内能就一定增加！体积减小则必是外界对气体做功。',
        derivation:
          '一定量理想气体的内能仅由温度决定，因气体温度升高到初态的 $2$ 倍，故其内能一定增加，选项 B 正确。\n' +
          '气体体积缓慢减小，是外界对气体做功（$W > 0$），而非气体对外做功，选项 C 错误。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '一定量理想气体的内能由什么唯一决定？本题温度怎么变？',
      },
      {
        level: 2,
        stage: '做功方向',
        prompt: '气体体积在“缓慢减小”，这是外界对气体做功，还是气体对外做功？',
      },
      {
        level: 3,
        stage: '压强倍率防坑',
        prompt: '把 $T_2 = 2T_1$ 和 $V_2 < V_1$ 代入 $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$，看看 $p_2$ 是等于 $2p_1$ 还是大于 $2p_1$？',
      },
    ],
    microVariant: {
      title: '微变式：若体积变为初态的 1/2',
      statement: '若温度升为初态的 $2$ 倍的同时，气体体积缓慢减小为初态的 $\\frac{1}{2}$，末态压强是初态的几倍？',
      oralRequirement: '口述状态方程代入过程与压强倍率。',
      referenceApproach:
        '由 $\\frac{p_2 (V_1/2)}{2T_1} = \\frac{p_1 V_1}{T_1}$ 得 $p_2 = 4p_1$，即初态的 $4$ 倍。',
    },
  },
  coachScript: {
    openingMessage:
      '这道热学题把绝热汽缸、电热丝和缓慢下压放在一起，但抓手非常直接。先说：气体温度变成 $2$ 倍、体积变小，它的内能怎么变？是谁对谁做功？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '内能与做功判定',
        prompt: '一定量理想气体温度升高到 $2$ 倍、体积减小，内能是增加还是减小？外界对气体做功还是气体对外做功？',
        expectedKeywords: ['增加', '外界对气体'],
        successFeedback: '非常准确！内能只看温度升高所以增加（B 正确），体积减小是外界对气体做功（排除 C）。',
        diagnostics: {
          missed_condition: '题干明确说“理想气体”，忽略分子势能，内能只取决于温度。',
          wrong_model: '体积减小表示活塞向下挤压气体，外界对气体做功。',
          tool_conversion_stuck: '记牢两条判据：$\\Delta U \\propto \\Delta T$，压缩 $\\Rightarrow W > 0$。',
          calculation_slip: '检查表述方向：气体内能“增加”，外界对气体做功。',
        },
      },
      {
        id: 'cp-2',
        title: '核验压强倍率与外力',
        prompt: '结合 $\\frac{pV}{T} = C$，当 $T$ 变 $2$ 倍且 $V$ 减小时，末态压强比初态的 $2$ 倍大还是小？最终选哪项？',
        expectedKeywords: ['大', 'B'],
        successFeedback: '通关！$p_2 > 2p_1$ 且外力 $F$ 增大（排除 A、D），答案选 B。',
        diagnostics: {
          missed_condition: '别忘了体积 $V$ 在减小，它在方程分子上。',
          wrong_model: '由 $p_2 = 2p_1\\frac{V_1}{V_2}$，因为 $\\frac{V_1}{V_2} > 1$，所以 $p_2 > 2p_1$。',
          tool_conversion_stuck: '活塞受力平衡 $pS = p_0 S + mg + F$，$p$ 变大则 $F$ 变大。',
          calculation_slip: '核对选项字母：密封气体内能增加对应 B。',
        },
      },
    ],
    closingSummary: [
      '第一，一定量理想气体内能只由温度决定，升温必增内能。',
      '第二，压缩（体积减小）是外界对气体做功，膨胀（体积增大）才是气体对外做功。',
      '第三，判断压强变化必须把 $T$ 和 $V$ 同时代进 $\\frac{pV}{T} = C$，不要只看其中一个量。',
    ],
    variantQuestion: '如果温度升为 $2$ 倍的同时体积减为初态的 $\\frac{1}{2}$，口述末态压强是初态的几倍？',
  },
}
