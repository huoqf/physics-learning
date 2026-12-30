import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_01: GaokaoProblem = {
  id: 'prob-2025-shandong-01',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 1,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '光电效应三种金属遏止电压比较最大初动能',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['modern-1-2'],
  masterModelId: 'model-photoelectric',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P1',
  diagramId: 'prob-2025-shandong-01',
  stem:
    '在光电效应实验中，用频率和强度都相同的单色光分别照射编号为 $1$、$2$、$3$ 的金属，所得遏止电压如图所示，关于光电子最大初动能 $E_k$ 的大小关系正确的是（　　）\n\n' +
    'A. $E_{k1} > E_{k2} > E_{k3}$\n' +
    'B. $E_{k2} > E_{k3} > E_{k1}$\n' +
    'C. $E_{k3} > E_{k2} > E_{k1}$\n' +
    'D. $E_{k3} > E_{k1} > E_{k2}$',
  officialAnswer: 'B',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P1）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-photoelectric',
    presetParams: { frequency: 6.5, intensity: 60, voltage: 0, mode: 1, workFunction: 2.3 },
    presetDescription: '载入光电效应仿真，观察光电子最大初动能与反向遏止电压的正比关系 E_k = eU_c',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '遏止电压与最大初动能关系',
          textbookModule: '选择性必修三 · 光电效应',
          coreIdea: '光电子最大初动能与反向遏止电压大小成正比：$E_k = eU_c$。',
          knowledgeId: 'modern-1-2',
          animId: 'anim-photoelectric',
          animParams: { frequency: 6.5, intensity: 60, voltage: 0, mode: 1, workFunction: 2.3 },
          animLabel: '打开光电效应动画',
        },
      ],
      stitchingPoints: ['将纵轴负值的反向遏止电压转化为绝对值比较最大初动能。'],
      disguises: ['纵轴画在负半轴（约 $-0.5\\text{ V}, -2.0\\text{ V}, -1.3\\text{ V}$），诱骗学生直接按负数大小排序选错。'],
    },
    conditionTable: [
      {
        signal: '纵轴为负向遏止电压：1 约 $-0.5\\text{ V}$，2 约 $-2.0\\text{ V}$，3 约 $-1.3\\text{ V}$',
        triggeredModel: '动能定理 $eU_c = E_k$',
        hiddenTrap: '比较的是反向遏止电压的绝对值 $|U_c|$，不是带负号的有理数大小',
        firstAction: '排出 $|U_{c2}| > |U_{c3}| > |U_{c1}|$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：由 E_k = e|U_c| 比较绝对值大小',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation: '遏止电压是反向电压，越靠下说明需要更大的反向电场才能拦住光电子，最大初动能就越大！',
        derivation:
          '根据动能定理，光电子最大初动能与遏止电压大小的关系为 $E_k = e|U_c|$。\n' +
          '由图像读出遏止电压大小关系为 $|U_{c2}| > |U_{c3}| > |U_{c1}|$，故最大初动能关系为 $E_{k2} > E_{k3} > E_{k1}$。\n' +
          '故选 B。',
      },
    ],
    hintCards: [
      { level: 1, stage: '物理意义', prompt: '遏止电压越负，说明拦住光电子需要越大的反向电压，其最大初动能是更大还是更小？' },
      { level: 2, stage: '读图排序', prompt: '读出编号 1、2、3 对应的遏止电压绝对值并从大到小排序。' },
      { level: 3, stage: '锁定选项', prompt: '对照 $E_k = e|U_c|$ 选出正确字母。' },
    ],
    microVariant: {
      title: '微变式：比较三种金属的逸出功',
      statement: '根据本题条件（用同一频率的光照射），三种金属的逸出功 $W_1, W_2, W_3$ 大小关系如何？',
      oralRequirement: '口述排序与公式依据。',
      referenceApproach: '由 $E_k = h\\nu - W_0$ 知最大初动能越大逸出功越小，故 $W_1 > W_3 > W_2$。',
    },
  },
  coachScript: {
    openingMessage: '注意纵轴是负值反向遏止电压，千万别直接按负数大小排！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '按绝对值排序遏止电压',
        prompt: '编号 1、2、3 中哪个的遏止电压绝对值最大？从大到小怎么排？',
        expectedKeywords: ['2', '3', '1'],
        successFeedback: '精准！$|U_{c2}| > |U_{c3}| > |U_{c1}|$。',
        diagnostics: {
          missed_condition: '负号只表示反向电压的方向。',
          wrong_model: '越靠下表示反向电压越大，光电子越难拦住。',
          tool_conversion_stuck: '按离横轴的距离从远到近排。',
          calculation_slip: '顺序是 2、3、1。',
        },
      },
      {
        id: 'cp-2',
        title: '选出最大初动能顺序',
        prompt: '由 $E_k = e|U_c|$ 得出本题选哪个选项？',
        expectedKeywords: ['B'],
        successFeedback: '通关！选 B（$E_{k2} > E_{k3} > E_{k1}$）。',
        diagnostics: {
          missed_condition: '对照选项 B 的下标顺序。',
          wrong_model: '最大初动能正比于遏止电压大小。',
          tool_conversion_stuck: '2 > 3 > 1 对应 B。',
          calculation_slip: '核对选项字母为 B。',
        },
      },
    ],
    closingSummary: [
      '第一，遏止电压与最大初动能满足 $E_k = e|U_c|$，比较的是绝对值。',
      '第二，同一频率光照射下，最大初动能越大说明金属逸出功越小。',
      '第三，读负半轴图像时先确认物理量正负号代表的意义。',
    ],
    variantQuestion: '三种金属中哪一种的截止频率最高？',
  },
}
