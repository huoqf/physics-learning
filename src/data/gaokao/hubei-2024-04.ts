import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2024_04: GaokaoProblem = {
  id: 'prob-2024-hubei-04',
  subject: 'physics',
  year: 2024,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 4,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '空间站径向喷气避碰变轨分析',
  topic: 'circular-gravitation',
  topicLabel: '天体运动与变轨',
  knowledgeIds: ['mechanics-6-5', 'mechanics-6-1', 'mechanics-6-2'],
  masterModelId: 'model-gravitational-orbit',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2024年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P3',
  diagramId: 'prob-2024-hubei-04',
  stem:
    '太空碎片会对航天器带来危害。设空间站在地球附近沿逆时针方向做匀速圆周运动，如图中实线所示。为了避开碎片，空间站在 $P$ 点向图中箭头所指径向方向极短时间喷射气体，使空间站获得一定的反冲速度，从而实现变轨。变轨后的轨道如图中虚线所示，其半长轴大于原轨道半径。则（ ）\n\nA. 空间站变轨前、后在 $P$ 点的加速度相同\nB. 空间站变轨后的运动周期比变轨前的小\nC. 空间站变轨后在 $P$ 点的速度比变轨前的小\nD. 空间站变轨前的速度比变轨后在近地点的大',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '2024 年湖北高考物理第 4 题，经文档页面渲染逐页核阅本地 2024 湖北卷解析卷 .docx（P3）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-orbit-transfer',
    presetParams: { showEllipse: 1, showGravity: 1 },
    presetDescription: '载入卫星变轨模型：观察椭圆半长轴与周期关系及近远地点速度对比',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '万有引力与牛顿第二定律',
          textbookModule: '必修二 · 万有引力与宇宙航行',
          coreIdea: '在空间任意位置，卫星的加速度仅由到地心的距离决定：$\\vec{a} = \\frac{GM}{r^2}$ 方向指向地心。',
          knowledgeId: 'mechanics-6-2',
        },
        {
          name: '开普勒第三定律与卫星变轨',
          textbookModule: '必修二 · 万有引力与宇宙航行',
          coreIdea: '围绕同一中心天体，$\\frac{a^3}{T^2} = k$，半长轴越大周期越大；径向反冲产生与原切向速度垂直的附加速度。',
          knowledgeId: 'mechanics-6-5',
          animId: 'anim-orbit-transfer',
          animParams: { showEllipse: 1, showGravity: 1 },
          animLabel: '打开卫星变轨动画',
        },
      ],
      stitchingPoints: [
        '将“径向短时喷气”这一反冲动作，分别连接到矢量合成求速度、万有引力求加速度以及半长轴定周期三个判定维度。',
      ],
      disguises: [
        '不同于教材常见的“切向点火变轨”，本题改为“沿径向箭头喷气”，容易让人误判 $P$ 点是新椭圆的近地点或远地点。',
      ],
    },
    conditionTable: [
      {
        signal: '变轨前、后均在 $P$ 点',
        triggeredModel: '万有引力加速度 $a = \\frac{GM}{r^2}$',
        hiddenTrap: '喷气瞬间完成后，加速度只与位置 $P$ 有关，与速度大小和方向无关',
        firstAction: '对比前后到地心距离 $r$ 不变且连线方向不变，锁定 A 正确',
      },
      {
        signal: '虚线椭圆半长轴大于原轨道半径',
        triggeredModel: '开普勒第三定律 $\\frac{a^3}{T^2} = k$',
        hiddenTrap: '误以为变轨轨道有一段跑到地球更近处就周期更小',
        firstAction: '直接比半长轴：$a_{\\text{新}} > R_{\\text{原}} \\Rightarrow T_{\\text{新}} > T_{\\text{原}}$',
      },
      {
        signal: '在 $P$ 点沿图中径向箭头喷气',
        triggeredModel: '反冲速度矢量合成',
        hiddenTrap: '注意喷气方向向外，空间站获得向内的径向反冲速度 $\\Delta v$',
        firstAction: '切向 $v_0$ 与径向 $\\Delta v$ 垂直，合速率 $v_P\' = \\sqrt{v_0^2 + (\\Delta v)^2} > v_0$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '判加速度与周期（A、B 项）',
        scorePoint: '2 分',
        derivation:
          'A．变轨前、后空间站在 $P$ 点距地心距离 $r$ 相同，所受万有引力相同，由 $a = \\frac{GM}{r^2}$ 可知加速度大小、方向均相同，A 正确。\nB．变轨后椭圆半长轴大于原圆轨道半径，由开普勒第三定律 $\\frac{a^3}{T^2} = k$ 可知，变轨后周期变大，B 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：径向反冲的矢量合成与近地点速度对比（C、D 项）',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '很多同学一听“往外喷气”就混淆了速度方向，忘记速度是矢量：原速度沿轨道切线方向，反冲速度沿径向指向地心，两者互相垂直，勾股定理一合，合速率必然变大！',
        derivation:
          'C．在 $P$ 点空间站原速度 $v_0$ 沿切线方向，径向向外喷气使空间站获得垂直于 $v_0$、指向地心的径向速度分量 $\\Delta v$，故变轨后在 $P$ 点的速率为：\n$$v_P\' = \\sqrt{v_0^2 + (\\Delta v)^2} > v_0$$\nC 错误。\nD．在变轨后的椭圆轨道上，从 $P$ 点向近地点运动时万有引力做正功，动能增大，因此 $v_{\\text{近}} > v_P\' > v_0$，即变轨前的速度比变轨后在近地点的小，D 错误。故选 A。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先看最稳妥的物理量：变轨前后空间站都在 $P$ 点，它受到的万有引力变了吗？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '椭圆轨道的周期只看什么几何量？题干直接告诉你“半长轴大于原轨道半径”了！',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '原速度沿着圆周切线方向，径向喷气给它叠加上来的反冲速度沿着什么方向？两个垂直矢量合成后模长变大还是变小？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '沿虚线椭圆从 $P$ 点运动到近地点，空间站离地球变近，速度是加快还是减慢？',
      },
    ],
    microVariant: {
      title: '微变式：改用向内径向喷气',
      statement: '如果空间站在 $P$ 点改为向地心方向极短时间喷气，变轨后瞬间 $P$ 点速度大小和加速度如何变化？',
      oralRequirement: '口述：速率和加速度相比原圆轨道分别怎么变？',
      referenceApproach:
        '向地心喷气使空间站获得背离地心的径向反冲速度，仍与切向速度 $v_0$ 垂直，合速率依然满足 $v_P\' = \\sqrt{v_0^2 + (\\Delta v)^2} > v_0$；$P$ 点位置不变，加速度大小方向仍不变。',
    },
  },
  coachScript: {
    openingMessage:
      '这道天体变轨题有个很巧妙的设计：不是常见的切向加速，而是在 $P$ 点径向向外喷气。我们先稳拿 A 和 B：喷气结束后，空间站变轨前后在 $P$ 点的加速度一样吗？为什么？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判断 $P$ 点加速度与周期',
        prompt: '在 $P$ 点万有引力只由什么决定？半长轴变大后，周期是变大还是变小？',
        expectedKeywords: ['相同', '不变', '变大', '增大', '距离'],
        successFeedback: '非常稳！$P$ 点到地心距离不变所以加速度相同；半长轴变大所以周期变大。',
        diagnostics: {
          missed_condition: '回看题目：变轨后半长轴“大于”原轨道半径，直接用开普勒第三定律判断。',
          wrong_model: '加速度由合外力（万有引力）决定，喷气结束后它不受推力，只受引力。',
          tool_conversion_stuck: '写出 $a = \\frac{GM}{r^2}$ 和 $\\frac{a^3}{T^2} = k$，对比前后量。',
          calculation_slip: '注意半长轴越大，周期越大，不是越小。',
        },
      },
      {
        id: 'cp-2',
        title: '判断径向反冲后的合速度',
        prompt: '径向喷气后，空间站在 $P$ 点的合速率相比 $v_0$ 变大还是变小？所以选哪个选项？',
        expectedKeywords: ['变大', '增大', '垂直', 'A'],
        successFeedback: '彻底搞懂了！垂直分量叠加只会让合速率变大，近地点速度只会更大，正确答案是 A。',
        diagnostics: {
          missed_condition: '注意原速度 $v_0$ 在水平切线方向，径向反冲速度与之垂直。',
          wrong_model: '两个互相垂直的矢量合成时，斜边一定大于任一直角边。',
          tool_conversion_stuck: '用勾股定理写出 $v_P\' = \\sqrt{v_0^2 + (\\Delta v)^2}$。',
          calculation_slip: '比较 $v_{\\text{近}} > v_P\' > v_0$，所以 D 项说反了。',
        },
      },
    ],
    closingSummary: [
      '同一点处的引力加速度仅由位置决定，与速度大小、方向和轨道形状无关。',
      '围绕同一天体，周期大小只看半长轴（开普勒第三定律）。',
      '径向喷气提供与原切向速度垂直的速度增量，合速率必然大于原圆周速度。',
    ],
    variantQuestion: '若把径向向外喷气改成向地心方向喷气，变轨瞬间 $P$ 点的速度大小会变大还是变小？',
  },
}
