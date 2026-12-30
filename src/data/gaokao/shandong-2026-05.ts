import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_05: GaokaoProblem = {
  id: 'prob-2026-shandong-05',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 5,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '含吸光等腰梯形的半圆形玻璃砖折射率几何求解',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['optics-1-2'],
  masterModelId: 'model-optics-refraction',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P3–P4',
  diagramId: 'prob-2026-shandong-05',
  stem:
    '半径为 $2\\sqrt{2}\\text{ cm}$ 的半圆形玻璃砖横截面如图所示，底部等腰梯形区域充满不反射、不透光的吸光性材料。梯形下底中点与圆心 $O$ 重合，下底为 $2\\sqrt{2}\\text{ cm}$，上底为 $2\\text{ cm}$，高为 $1\\text{ cm}$。单色光线从左侧入射，方向始终平行于直径 $AB$。当入射点从 $A$ 点逐渐向上移动至 $C$ 点时，光线恰能从玻璃砖另一侧射出，$C$ 点与 $AB$ 的距离为 $2\\text{ cm}$，该玻璃的折射率为（　　）\n\n' +
    'A. $\\sqrt{2}$\n' +
    'B. $\\sqrt{5}$\n' +
    'C. $\\frac{\\sqrt{10}}{2}$\n' +
    'D. $\\frac{\\sqrt{5}}{2}$',
  officialAnswer: 'C. $\\frac{\\sqrt{10}}{2}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P3–P4）+ 公开原卷交叉核对 + 独立坐标几何与折射定律验算确认。',
  targetAnimation: {
    animId: 'anim-refraction',
    presetParams: { theta1: 45, n: 1.58, advancedMode: 0, glassThickness: 20 },
    presetDescription: '载入光的折射定律仿真（i=45°, n≈1.58），直观观察入射角与折射角的对应关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '光的折射定律',
          textbookModule: '选择性必修一 · 光的折射',
          coreIdea: '在左侧圆弧入射点 $C$ 处，法线即为半径 $OC$，满足 $n = \\frac{\\sin i}{\\sin r}$。',
          knowledgeId: 'optics-1-2',
          animId: 'anim-refraction',
          animParams: { theta1: 45, n: 1.58, advancedMode: 0, glassThickness: 20 },
          animLabel: '打开光的折射动画',
        },
        {
          name: '直角三角形与等腰直角坐标几何',
          textbookModule: '几何光学核心工具',
          coreIdea: '临界折射光线恰好擦过梯形右上角顶点 $D(1, 1)$；恰有 $OD \\perp OC$，使折射角正弦一眼可求！',
          knowledgeId: 'optics-1-2',
        },
      ],
      stitchingPoints: [
        '用吸光等腰梯形的右上角顶点 $D(1, 1)$ 锁定折射光线的精确方向，再借 $\\angle COD = 90^\\circ$ 把折射角 $r$ 放进直角三角形 $\\triangle COD$ 里。',
      ],
      disguises: [
        '梯形的“下底 $2\\sqrt{2}\\text{ cm}$”只是干扰项或轮廓信息，真正卡住临界光线的点是梯形上底右端点 $D(1, 1)$！',
      ],
    },
    conditionTable: [
      {
        signal: '半径 $R = 2\\sqrt{2}\\text{ cm}$，入射光平行 $AB$，$C$ 距 $AB$ 为 $2\\text{ cm}$',
        triggeredModel: '圆弧法线即半径 $OC$',
        hiddenTrap: '把水平入射光与直径夹角误当入射角',
        firstAction: '算 $\\sin i = \\frac{2}{2\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\implies i = 45^\\circ$',
      },
      {
        signal: '梯形上底 $2\\text{ cm}$、高 $1\\text{ cm}$，光线恰能从另一侧射出',
        triggeredModel: '擦过梯形右上顶点 $D(1, 1)$',
        hiddenTrap: '误以为光线擦过左上角顶点（事实上从左上斜向右下方时被右上角挡住）',
        firstAction: '算出 $OD = \\sqrt{1^2 + 1^2} = \\sqrt{2}\\text{ cm}$，发现 $OC \\perp OD$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '求入射角 i = 45°',
        scorePoint: '入射角',
        derivation:
          '过圆弧入射点 $C$ 作半径 $OC$（即该点法线）。入射光平行于直径 $AB$，故入射角 $i$ 等于 $OC$ 与 $AB$ 的夹角。\n' +
          '已知 $R = OC = 2\\sqrt{2}\\text{ cm}$，$C$ 点到 $AB$ 的距离为 $2\\text{ cm}$，故：\n' +
          '$$\\sin i = \\frac{2}{2\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\implies i = 45^\\circ$$',
      },
      {
        id: 'step-2',
        title: '胜负手：定位右上顶点 D(1, 1) 并发现 OD ⊥ OC 求折射角',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '光线向右下方折射进入玻璃砖后，最晚遮挡它的障碍点是梯形右上角 $D(1, 1)$。以 $O$ 为原点建系：$C$ 在 $(-2, 2)$、$D$ 在 $(1, 1)$，两向量点积为 $-2\\times 1 + 2\\times 1 = 0$，恰好垂直！折射角立刻就在 $\\text{Rt}\\triangle COD$ 里！',
        derivation:
          '以圆心 $O$ 为原点、$OB$ 为 $x$ 轴建立平面直角坐标系，则梯形上底右端点为 $D(1\\text{ cm},\\, 1\\text{ cm})$，故 $OD = \\sqrt{1^2 + 1^2}\\,\\text{cm} = \\sqrt{2}\\,\\text{cm}$，且 $OD$ 与 $OB$ 夹角为 $45^\\circ$。\n' +
          '又 $OC$ 与 $OA$ 夹角为 $45^\\circ$，故 $\\angle COD = 180^\\circ - 45^\\circ - 45^\\circ = 90^\\circ$，即 $OD \\perp OC$。\n' +
          '折射光线恰沿 $CD$ 方向传播，在直角三角形 $\\triangle COD$ 中：\n' +
          '$$CD = \\sqrt{OC^2 + OD^2} = \\sqrt{(2\\sqrt{2})^2 + (\\sqrt{2})^2}\\,\\text{cm} = \\sqrt{10}\\,\\text{cm}$$\n' +
          '$$\\sin r = \\frac{OD}{CD} = \\frac{\\sqrt{2}}{\\sqrt{10}} = \\frac{\\sqrt{5}}{5}$$\n' +
          '由折射定律得：\n' +
          '$$n = \\frac{\\sin i}{\\sin r} = \\frac{\\sqrt{2}/2}{\\sqrt{5}/5} = \\frac{\\sqrt{10}}{2}$$\n' +
          '故选 C。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '找法线',
        prompt: '在半圆形玻璃砖左侧圆弧入射点 $C$ 处，法线是什么线段？由此求出入射角 $i$。',
      },
      {
        level: 2,
        stage: '定位障碍点',
        prompt: '折射光线向右下方斜射，最终恰能射出时擦过梯形的哪个顶点？求它到圆心 $O$ 的距离和夹角。',
      },
      {
        level: 3,
        stage: '直角求 sin r',
        prompt: '$OC$ 与 $OA$ 成 $45^\\circ$，$OD$ 与 $OB$ 成 $45^\\circ$，说明 $\\angle COD$ 是多少度？在 $\\text{Rt}\\triangle COD$ 中算出 $\\sin r$ 和 $n$。',
      },
    ],
    microVariant: {
      title: '微变式：检查出射点是否会发生全反射',
      statement: '该临界光线沿 $CD$ 直线延长到达右侧圆弧时，能否直接射出玻璃砖而不发生全反射？',
      oralRequirement: '口述右侧圆弧入射角与左侧折射角 $r$ 的大小关系。',
      referenceApproach:
        '圆中弦 $CE$ 对两半径的夹角相等，故右侧圆弧内入射角仍等于 $r$；由光路可逆性，$n = \\frac{\\sin i}{\\sin r}$ 说明右侧必以折射角 $i = 45^\\circ$ 射出，不会发生全反射。',
    },
  },
  coachScript: {
    openingMessage:
      '这道几何光学题把梯形遮挡玩得很漂亮，一旦算出 $OC$ 和 $OD$ 的夹角，你会拍案叫绝！先求入射角 $i$。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求入射角 i',
        prompt: '半圆半径 $2\\sqrt{2}\\text{ cm}$，$C$ 点距直径 $AB$ 为 $2\\text{ cm}$，入射光平行 $AB$。入射角 $i$ 是多少度？',
        expectedKeywords: ['45'],
        successFeedback: '准确！$\\sin i = \\frac{2}{2\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$，故 $i = 45^\\circ$。',
        diagnostics: {
          missed_condition: '圆弧表面某点的法线就是过该点的半径 $OC$。',
          wrong_model: '平行线内错角/同位角使入射角等于 $OC$ 与 $AB$ 的夹角。',
          tool_conversion_stuck: '算 $\\sin i = \\frac{2}{2\\sqrt{2}}$。',
          calculation_slip: '$i = 45^\\circ$。',
        },
      },
      {
        id: 'cp-2',
        title: '求 sin r 与折射率 n',
        prompt: '梯形右上角 $D(1, 1)$ 满足 $OD = \\sqrt{2}\\text{ cm}$ 且 $OD \\perp OC$。算出 $\\sin r$ 与折射率 $n$，选哪一项？',
        expectedKeywords: ['√10', 'C'],
        successFeedback: '通关！$CD = \\sqrt{10}\\text{ cm}$，$\\sin r = \\frac{\\sqrt{2}}{\\sqrt{10}}$，$n = \\frac{\\sqrt{10}}{2}$，选 C！',
        diagnostics: {
          missed_condition: '临界光线擦过的是梯形右上角 $D(1, 1)$。',
          wrong_model: '在 $\\text{Rt}\\triangle COD$ 中 $\\sin r = \\frac{OD}{CD}$。',
          tool_conversion_stuck: '$n = \\frac{\\sin 45^\\circ}{\\sin r} = \\frac{\\sqrt{2}/2}{\\sqrt{2}/\\sqrt{10}} = \\frac{\\sqrt{10}}{2}$。',
          calculation_slip: '分母分子的 $\\sqrt{2}$ 约掉，结果是 $\\frac{\\sqrt{10}}{2}$，对应 C。',
        },
      },
    ],
    closingSummary: [
      '第一，圆弧界面的法线永远是半径，画图第一笔先连圆心 $O$ 与入射点 $C$。',
      '第二，遇到梯形等遮挡物求临界光线，立刻检查障碍顶点坐标与法线是否构成直角。',
      '第三，算出 $\\sin i$ 和 $\\sin r$ 后直接约分比值，避免中间小数误差。',
    ],
    variantQuestion:
      '这条光线擦过 $D$ 点继续射向右侧圆弧时，会不会发生全反射？口述理由。',
  },
}
