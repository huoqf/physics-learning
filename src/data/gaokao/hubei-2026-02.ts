import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2026_02: GaokaoProblem = {
  id: 'prob-2026-hubei-02',
  subject: 'physics',
  year: 2026,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 2,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '光伏太阳能电池光电效应条件与能量转化辨析',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['modern-1-2', 'thermodynamics-3-3'],
  masterModelId: 'model-photoelectric',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2026/2026年高考湖北卷物理高考真题（网络 收集版）（原卷版）.docx',
  sourcePages: 'P1',
  stem:
    '光伏产业已发展成为我国新能源三大名片之一。太阳能电池发电时，材料原子中的电子被光子激发（这也是一种光电效应），激发后的电子向电池负极移动，形成一个持续的电动势。关于太阳能电池，下列说法正确的是（　　）\n\n' +
    'A. 任何频率的光均可使太阳能电池发电\n' +
    'B. 太阳光的能量可以全部转化为电池的电能\n' +
    'C. 太阳能电池在多云的白天，仍然可以发电\n' +
    'D. 太阳能电池发电的功率与太阳光的照射方向无关',
  officialAnswer: 'C. 太阳能电池在多云的白天，仍然可以发电',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖北原卷版 .docx（P1）与解析版 .docx（P1–P2）+ 公开原卷交叉核对 + 光电效应阈值条件与有效受光面积独立验算确认。',
  targetAnimation: {
    animId: 'anim-photoelectric',
    presetParams: { mode: 0, frequency: 6.0, intensity: 40, showPhotonModel: 1 },
    presetDescription:
      '载入光电效应光子微粒仿真，对比频率阈值与光强（多云减弱）对光电流的不同作用',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '光电效应的截止频率与光强作用',
          textbookModule: '选择性必修三 · 波粒二象性',
          coreIdea:
            '能否发生光电效应只取决于入射光频率是否不低于截止频率 $\\nu \\ge \\nu_0$；光照强弱（光强）只影响单位时间激发出的光电子数与发电功率。',
          knowledgeId: 'modern-1-2',
          animId: 'anim-photoelectric',
          animParams: { mode: 0, frequency: 6.0, intensity: 40, showPhotonModel: 1 },
          animLabel: '打开光电效应动画',
        },
        {
          name: '能量转化效率与有效受光功率',
          textbookModule: '必修三 · 能量守恒定律与能源',
          coreIdea:
            '实际光电转换存在反射、透射及内能损耗，转化效率小于 $100\\%$；电池板接收光功率随光线与板面法线夹角 $\\theta$ 按 $I = I_0\\cos\\theta$ 变化。',
          knowledgeId: 'thermodynamics-3-3',
        },
      ],
      stitchingPoints: [
        '把“光伏太阳能电池”这一能源情境拆回两个基本判断：光子频率决定“能不能发电”，光照强度与入射角度决定“发多少电”。',
      ],
      disguises: [
        '选项 C“多云的白天”容易让人凭生活直觉误以为“没太阳就不能发电”，其实散射光与穿透云层的太阳光中仍含满足频率条件的光子。',
      ],
    },
    conditionTable: [
      {
        signal: '电子被光子激发（这也是一种光电效应）',
        triggeredModel: '光电效应阈值条件 $\\nu \\ge \\nu_0$',
        hiddenTrap: '混淆“光强”与“频率”的作用：多云只是光强变弱，不是频率降为零',
        firstAction: '逐项检验频率是否达到阈值（判 A、C）',
      },
      {
        signal: '太阳光能量转化为电能 / 功率与照射方向关系',
        triggeredModel: '转化效率 $< 100\\%$ 与投影面积 $S_{\\perp} = S\\cos\\theta$',
        hiddenTrap: '切勿说“太阳能不能全部转化为电能是因为违背能量守恒”；真实原因是反射、透射及热损耗',
        firstAction: '写出接收光功率 $P_{\\text{入}} = I_0 S\\cos\\theta$ 判 B、D',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：分清“频率管有无、光强管大小”',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '看到光电效应概念题，第一时间把“能不能激发电子（看频率 $\\nu$）”和“激发多少电子（看光强与受光面积）”拆成两条线，A 和 C 立刻就能一并判完。',
        derivation:
          'A．发生光电效应需要入射光频率满足 $\\nu \\ge \\nu_0$（$\\nu_0$ 为材料的截止频率），并非任何频率的光都能发电，故 A 错误。\n' +
          'C．多云的白天虽光照减弱，但仍有透过云层与散射的太阳光照射到电池板，其中频率不低于截止频率的光子仍可激发电子产生电动势，发电功率变小但仍能发电，故 C 正确。',
      },
      {
        id: 'step-2',
        title: '能量损耗与照射方向核验（排除 B、D）',
        scorePoint: '选项核验',
        derivation:
          'B．太阳光照射到太阳能电池时，部分光会被反射或透射，被吸收的能量也会有一部分转化为内能等其他形式能量，光电转化效率小于 $100\\%$，不能全部转化为电能，故 B 错误。\n' +
          'D．设垂直于光传播方向的光强为 $I_0$，太阳光与电池板法线夹角为 $\\theta$，则单位面积接收的光功率为 $I = I_0\\cos\\theta$。照射方向不同，有效受光面积与接收光功率不同，发电功率随之变化，故 D 错误。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '题干括号特意提示“这也是一种光电效应”。回想一下：决定光电效应能否发生的唯一门坎是什么物理量？',
      },
      {
        level: 2,
        stage: '生活情境翻译',
        prompt: '多云的白天，天空中完全没有太阳光吗？云层改变的主要是光子的频率，还是到达电池板的光强？',
      },
      {
        level: 3,
        stage: '几何与能量核查',
        prompt: '想想太阳能电池板为什么要装“追日支架”？再结合反射与发热损耗，排除 B 和 D。',
      },
    ],
    microVariant: {
      title: '微变式：若仅增大单色紫光的照射强度（频率不变）',
      statement:
        '假设用频率已大于截止频率的单色紫光照射太阳能电池，保持照射方向不变、仅将光强增大为原来的 2 倍，判断能否发电以及输出光电流如何变化。',
      oralRequirement: '口述光强变化对“单光子能量”和“每秒激发电子数”的不同影响。',
      referenceApproach:
        '单光子能量 $h\\nu$ 不变，仍能发生光电效应；单位时间入射光子数加倍，每秒激发出的光电子数增多，短路光电流增大。',
    },
  },
  coachScript: {
    openingMessage:
      '题干提示太阳能电池发电“也是一种光电效应”。请你先抓核心规律：决定**能不能**发生光电效应的物理量是什么？A 选项对不对？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别频率门槛与多云发电',
        prompt: '结合截止频率条件和“多云主要削弱光强”，判断 A 和 C 哪个正确？',
        expectedKeywords: ['C', '频率'],
        successFeedback: '判断准确！只有 $\\nu \\ge \\nu_0$ 才能发电，多云光强变弱但仍有达标光子，C 正确。',
        diagnostics: {
          missed_condition: '别忘了多云的白天依然有太阳散射光，只是变弱了。',
          wrong_model: '光电效应是“一对一”光子吸收过程，低频光再强也打不出电子。',
          tool_conversion_stuck: '记住口诀：频率决定有无，光强决定多少。',
          calculation_slip: '核对选项字母：多云白天仍可发电对应 C。',
        },
      },
      {
        id: 'cp-2',
        title: '解释 B、D 错误原因',
        prompt: '为什么太阳光不能全部转化为电能，且发电功率与照射方向有关？',
        expectedKeywords: ['内能', '夹角'],
        successFeedback: '解释到位！有反射/透射和内能损耗，且接收光功率按 $I_0\\cos\\theta$ 随夹角变化，B、D 均错。',
        diagnostics: {
          missed_condition: '想一想现实中的电池板是不是总要斜对着太阳光？',
          wrong_model: '太阳光转化效率小于 $100\\%$ 是因为反射、透射及发热损耗，能量总量依然守恒。',
          tool_conversion_stuck: '光线与法线夹角为 $\\theta$ 时，有效接收功率为 $I = I_0\\cos\\theta$。',
          calculation_slip: '把关键物理原因（内能/热损耗、照射夹角 $\\theta$）再说一遍即可。',
        },
      },
    ],
    closingSummary: [
      '第一，光电效应分两条线看：频率管“能不能发生”（$\\nu \\ge \\nu_0$），光强管“每秒打多少电子”。',
      '第二，实际能量转化器件总存在反射、透射与内能损耗，效率一定小于 $100\\%$。',
      '第三，光束斜射时单位面积接收功率为 $I_0\\cos\\theta$，所以太阳能板需要最佳朝向。',
    ],
    variantQuestion:
      '如果保持达标紫光的频率和照射角度不变、把光强翻倍，口述单光子能量和光电流怎么变？',
  },
}
