/**
 * @file src/components/Physics/ProblemDiagrams/GaokaoProblemDiagrams.tsx
 * @description 2021–2023 湖北高考物理真题纯净题干态矢量示意图（共 19 幅保留精修手绘 SVG；2024–2026 卷已切换为 PDF 原图提取件）。
 * 严格遵守项目规范：零硬编码 hex 颜色、零手写 SVG marker 标签、零裸数字 style fontSize。
 */

import React from 'react'
import { colors, PHYSICS_COLORS } from '@/theme'

export interface ProblemDiagramProps {
  /** 预留给解析展开后叠加辅助线；当前题干一律传 false 保持纯净 */
  showAnalysis?: boolean
}

const STROKE_MAIN = colors.neutral[700]
const STROKE_SUB = colors.neutral[500]
const STROKE_DASH = colors.neutral[400]
const FILL_BLOCK = colors.primary[100]
const FILL_BLOCK_ALT = colors.accent[100]
const FILL_PLATE = colors.neutral[200]
const TEXT_DARK = colors.neutral[800]
const TEXT_MUTED = colors.neutral[600]
const COLOR_VEL = PHYSICS_COLORS.velocity
const COLOR_FIELD = PHYSICS_COLORS.magneticField

function DiagramFrame({
  width,
  height,
  title,
  children,
}: {
  width: number
  height: number
  title: string
  children: React.ReactNode
}) {
  return (
    <svg
      role="img"
      aria-label={title}
      viewBox={`0 0 ${width} ${height}`}
      className="mx-auto block w-full max-w-[560px] select-none"
    >
      <title>{title}</title>
      {children}
    </svg>
  )
}


/** 2023 湖北第 13 题：底部连通双汽缸（S 与 2S）与左侧轻质弹簧 */
export const Prob2023Hubei13Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={240} title="2023 湖北第 13 题题干示意图">
    {/* 水平桌面基线 */}
    <line x1={90} y1={205} x2={430} y2={205} stroke={STROKE_MAIN} strokeWidth={2.5} />
    {Array.from({ length: 21 }, (_, idx) => {
      const x = 100 + idx * 16
      return (
        <line
          key={`th-${idx}`}
          x1={x}
          y1={205}
          x2={x - 7}
          y2={216}
          stroke={STROKE_SUB}
          strokeWidth={1.2}
        />
      )
    })}

    {/* 左侧汽缸（宽 60, 表示 S）与右侧汽缸（宽 120, 表示 2S）及底部连通管 */}
    <rect x={140} y={120} width={56} height={82} fill={FILL_BLOCK} fillOpacity={0.3} />
    <rect x={260} y={120} width={116} height={82} fill={FILL_BLOCK} fillOpacity={0.3} />
    <rect x={196} y={192} width={64} height={10} fill={FILL_BLOCK} fillOpacity={0.3} />

    <polyline points="138,52 138,205 378,205 378,52" fill="none" stroke={STROKE_MAIN} strokeWidth={3} strokeLinejoin="round" />
    <polyline points="198,52 198,192 258,192 258,52" fill="none" stroke={STROKE_MAIN} strokeWidth={3} strokeLinejoin="round" />

    {/* 左侧活塞与弹簧 */}
    <rect x={139} y={108} width={58} height={12} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={2} />
    <polyline
      points="168,120 168,128 158,134 178,144 158,154 178,164 158,174 178,184 168,190 168,202"
      fill="none"
      stroke={STROKE_MAIN}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <text x={162} y={96} fill={TEXT_DARK} fontSize={13} fontWeight={600}>S</text>

    {/* 右侧活塞 */}
    <rect x={259} y={108} width={118} height={12} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={2} />
    <text x={310} y={96} fill={TEXT_DARK} fontSize={13} fontWeight={600}>2S</text>

    {/* 气柱高度 H 标注 */}
    <line x1={398} y1={120} x2={398} y2={203} stroke={STROKE_SUB} strokeWidth={1.2} />
    <polygon points="398,120 394,128 402,128" fill={STROKE_SUB} />
    <polygon points="398,203 394,195 402,195" fill={STROKE_SUB} />
    <text x={406} y={166} fill={TEXT_DARK} fontSize={13}>H</text>
  </DiagramFrame>
)

/** 2023 湖北第 14 题：水平半圆竖直挡板 + 竖直圆弧轨道 CDE */
export const Prob2023Hubei14Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={272} title="2023 湖北第 14 题题干示意图">
    {/* 左侧：水平桌面透视示意图与半圆挡板 A-B */}
    <polygon
      points="48,146 218,146 266,68 96,68"
      fill={colors.neutral[100]}
      stroke={STROKE_MAIN}
      strokeWidth={2}
    />
    {/* 桌面沿 */}
    <polyline points="48,146 48,186 218,186 218,146" fill="none" stroke={STROKE_SUB} strokeWidth={1.8} />
    {/* 半圆形竖直挡板内侧（A、B 落在桌面右缘，挡板向左凸入桌面内，B 切线水平向右） */}
    <path
      d="M 258 81 C 145 78, 118 140, 222 140"
      fill="none"
      stroke={STROKE_MAIN}
      strokeWidth={4}
      strokeLinecap="round"
    />
    <circle cx={258} cy={81} r={3.5} fill={colors.accent[600]} />
    <circle cx={222} cy={140} r={3.5} fill={STROKE_MAIN} />
    <text x={265} y={84} fill={TEXT_DARK} fontSize={13} fontWeight={600}>A</text>
    <text x={228} y={156} fill={TEXT_DARK} fontSize={13} fontWeight={600}>B</text>
    <line x1={240} y1={110} x2={162} y2={109} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={190} y={103} fill={TEXT_MUTED} fontSize={12}>2R</text>
    {/* B 与 D 等高参考虚线（H_BD = 0） */}
    <line x1={222} y1={140} x2={390} y2={140} stroke={STROKE_DASH} strokeWidth={1.1} strokeDasharray="4 3" />

    {/* 右侧：竖直平面光滑圆弧轨道 CDE（圆心 (390, 198), 半径 R=58，最高点 D 与 B 等高 y=140） */}
    <path
      d="M 340 227 A 58 58 0 1 0 346 160"
      fill="none"
      stroke={STROKE_MAIN}
      strokeWidth={3.2}
      strokeLinecap="round"
    />
    <circle cx={390} cy={198} r={2.5} fill={STROKE_MAIN} />
    <line x1={390} y1={198} x2={390} y2={140} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <line x1={390} y1={198} x2={390} y2={256} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <line x1={390} y1={198} x2={340} y2={227} stroke={STROKE_SUB} strokeWidth={1.3} />

    {/* 60° 夹角标注 */}
    <path d="M 390 224 A 26 26 0 0 1 368 211" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={364} y={234} fill={TEXT_MUTED} fontSize={11}>60°</text>

    <text x={396} y={170} fill={TEXT_MUTED} fontSize={12}>R</text>
    <text x={324} y={236} fill={TEXT_DARK} fontSize={13} fontWeight={600}>C</text>
    <text x={386} y={130} fill={TEXT_DARK} fontSize={13} fontWeight={600}>D</text>
    <text x={332} y={158} fill={TEXT_DARK} fontSize={13} fontWeight={600}>E</text>
  </DiagramFrame>
)

/** 2023 湖北第 15 题：匀强磁场 xOy 平面内粒子甲从 P(2a,0) 沿 +y 射入 */
export const Prob2023Hubei15Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={240} title="2023 湖北第 15 题题干示意图">
    {/* 垂直纸面向里的匀强磁场 × 阵列 */}
    {[70, 140, 210, 280, 350, 420].map((cx) =>
      [42, 92, 142, 192].map((cy) => (
        <g key={`x-${cx}-${cy}`} stroke={COLOR_FIELD} strokeWidth={1.4} opacity={0.55}>
          <line x1={cx - 6} y1={cy - 6} x2={cx + 6} y2={cy + 6} />
          <line x1={cx + 6} y1={cy - 6} x2={cx - 6} y2={cy + 6} />
        </g>
      )),
    )}
    <text x={438} y={48} fill={COLOR_FIELD} fontSize={15} fontWeight={600}>B</text>

    {/* 坐标轴 x, y */}
    <line x1={60} y1={132} x2={460} y2={132} stroke={STROKE_MAIN} strokeWidth={2} />
    <polygon points="464,132 454,127 454,137" fill={STROKE_MAIN} />
    <text x={468} y={136} fill={TEXT_DARK} fontSize={14} fontWeight={600}>x</text>

    <line x1={220} y1={220} x2={220} y2={24} stroke={STROKE_MAIN} strokeWidth={2} />
    <polygon points="220,20 215,30 225,30" fill={STROKE_MAIN} />
    <text x={228} y={28} fill={TEXT_DARK} fontSize={14} fontWeight={600}>y</text>

    {/* 原点 O */}
    <circle cx={220} cy={132} r={3} fill={STROKE_MAIN} />
    <text x={202} y={150} fill={TEXT_DARK} fontSize={14} fontWeight={600}>O</text>

    {/* 点 P(2a,0) 及沿 +y 方向的初速度箭头 */}
    <circle cx={340} cy={132} r={4.5} fill={colors.primary[600]} />
    <text x={324} y={152} fill={TEXT_DARK} fontSize={13} fontWeight={600}>P(2a,0)</text>
    <line x1={340} y1={128} x2={340} y2={76} stroke={COLOR_VEL} strokeWidth={2.4} />
    <polygon points="340,70 335,81 345,81" fill={COLOR_VEL} />
    <text x={350} y={84} fill={TEXT_DARK} fontSize={12}>甲 (+q, m)</text>
  </DiagramFrame>
)

/** 2022 湖北第 14 题：海豚训练（平抛入水 + 水面折射，精确比例 d=216, 2d/3=144, H=32） */
export const Prob2022Hubei14Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={246} title="2022 湖北第 14 题题干示意图">
    {/* 水下填充与水平水面 */}
    <rect x={60} y={172} width={400} height={56} fill={FILL_BLOCK} fillOpacity={0.28} />
    <line x1={60} y1={172} x2={460} y2={172} stroke={COLOR_FIELD} strokeWidth={2.2} />
    <text x={72} y={164} fill={TEXT_MUTED} fontSize={12}>水面</text>

    {/* A(352,28) 与 B(136,204) 精确位置（水平 d=216, A 高 2d/3=144, B 深 H=4d/27=32） */}
    <line x1={352} y1={28} x2={352} y2={172} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <line x1={136} y1={172} x2={136} y2={204} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <circle cx={352} cy={28} r={4.5} fill={colors.accent[600]} />
    <text x={360} y={32} fill={TEXT_DARK} fontSize={13} fontWeight={600}>A</text>
    <circle cx={136} cy={204} r={4.5} fill={colors.primary[600]} />
    <text x={116} y={214} fill={TEXT_DARK} fontSize={13} fontWeight={600}>B</text>

    {/* 平抛虚线轨迹（精确二次贝塞尔，入水点 (136,172) 切线斜率精确为 -4/3） */}
    <path
      d="M 352 28 Q 244 28 136 172"
      fill="none"
      stroke={STROKE_SUB}
      strokeWidth={1.6}
      strokeDasharray="6 4"
    />
    <line x1={347} y1={28} x2={307} y2={28} stroke={COLOR_VEL} strokeWidth={2} />
    <polygon points="302,28 311,24 311,32" fill={COLOR_VEL} />

    {/* 折射光路：A(352,28) -> P(160,172) -> B(136,204)，α≈53.1° -> r≈36.9° 明显向法线偏折 */}
    <line x1={352} y1={28} x2={160} y2={172} stroke={COLOR_VEL} strokeWidth={1.8} />
    <line x1={160} y1={172} x2={136} y2={204} stroke={COLOR_VEL} strokeWidth={1.8} />
    <polygon points="248,106 256,95 260,101" fill={COLOR_VEL} />
    {/* 水面法线 x=160 */}
    <line x1={160} y1={132} x2={160} y2={216} stroke={STROKE_DASH} strokeWidth={1} strokeDasharray="3 3" />

    {/* 高度与水平距离标注 */}
    <line x1={368} y1={28} x2={368} y2={172} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={376} y={104} fill={TEXT_DARK} fontSize={12}>2d/3</text>
    <line x1={136} y1={222} x2={352} y2={222} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={240} y={236} fill={TEXT_DARK} fontSize={12}>d</text>
    <text x={118} y={165} fill={TEXT_MUTED} fontSize={12}>θ</text>
    <text x={135} y={187} fill={TEXT_MUTED} fontSize={12}>θ</text>
    <text x={112} y={194} fill={TEXT_MUTED} fontSize={12}>H</text>
  </DiagramFrame>
)

/** 2022 湖北第 15 题：斜向恒力拉动正方形线框斜向进入匀强磁场 */
export const Prob2022Hubei15Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={240} title="2022 湖北第 15 题题干示意图">
    {/* 磁场区域（下边界水平 y=132，左边界 x=120，右边界 x=390） */}
    <rect x={120} y={22} width={270} height={110} fill={FILL_BLOCK} fillOpacity={0.22} />
    <line x1={120} y1={22} x2={120} y2={200} stroke={STROKE_DASH} strokeWidth={1.5} strokeDasharray="5 4" />
    <line x1={390} y1={22} x2={390} y2={132} stroke={STROKE_DASH} strokeWidth={1.5} strokeDasharray="5 4" />
    <line x1={120} y1={132} x2={390} y2={132} stroke={STROKE_DASH} strokeWidth={1.5} strokeDasharray="5 4" />

    {[150, 200, 250, 300, 350].map((cx) =>
      [44, 78, 112].map((cy) => (
        <g key={`m15-${cx}-${cy}`} stroke={COLOR_FIELD} strokeWidth={1.4} opacity={0.6}>
          <line x1={cx - 5} y1={cy - 5} x2={cx + 5} y2={cy + 5} />
          <line x1={cx + 5} y1={cy - 5} x2={cx - 5} y2={cy + 5} />
        </g>
      )),
    )}
    <text x={398} y={48} fill={COLOR_FIELD} fontSize={14} fontWeight={600}>B</text>

    {/* 正方形线框 abcd（ad 齐左边界 x=120，ab 距下边界 y=132 为 L=36） */}
    <rect x={120} y={168} width={36} height={36} fill="none" stroke={STROKE_MAIN} strokeWidth={2.4} />
    <text x={106} y={172} fill={TEXT_DARK} fontSize={12} fontWeight={600}>a</text>
    <text x={160} y={172} fill={TEXT_DARK} fontSize={12} fontWeight={600}>b</text>
    <text x={160} y={210} fill={TEXT_DARK} fontSize={12} fontWeight={600}>c</text>
    <text x={106} y={210} fill={TEXT_DARK} fontSize={12} fontWeight={600}>d</text>

    {/* 竖直间距 L 标注 */}
    <line x1={102} y1={132} x2={102} y2={168} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={88} y={154} fill={TEXT_MUTED} fontSize={12}>L</text>

    {/* 斜向右上方 45° 的恒力 F */}
    <line x1={156} y1={168} x2={220} y2={168} stroke={STROKE_DASH} strokeWidth={1} strokeDasharray="3 3" />
    <line x1={156} y1={168} x2={208} y2={116} stroke={COLOR_VEL} strokeWidth={2.2} />
    <polygon points="212,112 201,116 208,123" fill={COLOR_VEL} />
    <text x={215} y={114} fill={TEXT_DARK} fontSize={13} fontWeight={600}>F</text>
    <path d="M 186 168 A 30 30 0 0 0 177 147" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={188} y={158} fill={TEXT_MUTED} fontSize={11}>45°</text>
  </DiagramFrame>
)

/** 2022 湖北第 16 题：双定滑轮打桩机模型（虚线精确 60°: 80√3 ≈ 138.6 -> y=181） */
export const Prob2022Hubei16Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={254} title="2022 湖北第 16 题题干示意图">
    {/* 地面 */}
    <line x1={120} y1={228} x2={400} y2={228} stroke={STROKE_MAIN} strokeWidth={2.2} />
    {/* 等高双定滑轮（x=180 与 x=340, y=42） */}
    <circle cx={180} cy={42} r={8} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={2} />
    <circle cx={340} cy={42} r={8} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={2} />

    {/* 实线轻绳（C 与滑轮等高在 (260,42)）与垂挂 A、B */}
    <line x1={180} y1={34} x2={340} y2={34} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={172} y1={42} x2={172} y2={132} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={348} y1={42} x2={348} y2={132} stroke={STROKE_MAIN} strokeWidth={1.8} />

    {/* 重物 A, B */}
    <rect x={160} y={132} width={24} height={22} rx={2} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={2} />
    <text x={167} y={147} fill={TEXT_DARK} fontSize={12} fontWeight={600}>A</text>
    <rect x={336} y={132} width={24} height={22} rx={2} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={2} />
    <text x={343} y={147} fill={TEXT_DARK} fontSize={12} fontWeight={600}>B</text>

    {/* 实线初始位置 C */}
    <rect x={248} y={24} width={24} height={20} rx={2} fill={FILL_BLOCK_ALT} stroke={colors.accent[700]} strokeWidth={2} />
    <text x={255} y={38} fill={TEXT_DARK} fontSize={12} fontWeight={600}>C</text>
    <text x={214} y={26} fill={TEXT_MUTED} fontSize={12}>L</text>
    <text x={296} y={26} fill={TEXT_MUTED} fontSize={12}>L</text>

    {/* 虚线静止平衡位置（精确 60°: 42 + 80√3 ≈ 181） */}
    <line x1={180} y1={42} x2={260} y2={181} stroke={STROKE_DASH} strokeWidth={1.4} strokeDasharray="5 4" />
    <line x1={340} y1={42} x2={260} y2={181} stroke={STROKE_DASH} strokeWidth={1.4} strokeDasharray="5 4" />
    <rect x={248} y={171} width={24} height={20} rx={2} fill="none" stroke={STROKE_DASH} strokeWidth={1.5} strokeDasharray="4 3" />
    <text x={198} y={64} fill={TEXT_MUTED} fontSize={11}>60°</text>
    <text x={302} y={64} fill={TEXT_MUTED} fontSize={11}>60°</text>

    {/* 桩 D */}
    <polygon points="252,202 268,202 268,228 260,242 252,228" fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={274} y={220} fill={TEXT_DARK} fontSize={12} fontWeight={600}>D</text>
  </DiagramFrame>
)

/** 2021 湖北第 14 题：薄壁导热气缸三种姿态（倒立/悬挂/水平） */
export const Prob2021Hubei14Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={210} title="2021 湖北第 14 题题干示意图">
    {/* 图 (a) 竖直倒立，活塞杆支在地面上 */}
    <line x1={34} y1={170} x2={150} y2={170} stroke={STROKE_MAIN} strokeWidth={2.2} />
    <polyline points="56,118 56,42 128,42 128,118" fill="none" stroke={STROKE_MAIN} strokeWidth={2.8} strokeLinejoin="round" />
    <rect x={58} y={44} width={68} height={54} fill={FILL_BLOCK} fillOpacity={0.32} />
    <rect x={57} y={98} width={70} height={10} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <rect x={87} y={108} width={10} height={62} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={74} y={194} fill={TEXT_DARK} fontSize={13}>图(a)</text>

    {/* 图 (b) 竖直悬挂，活塞杆挂在天花板上 */}
    <line x1={212} y1={28} x2={328} y2={28} stroke={STROKE_MAIN} strokeWidth={2.2} />
    <polyline points="234,82 234,158 306,158 306,82" fill="none" stroke={STROKE_MAIN} strokeWidth={2.8} strokeLinejoin="round" />
    <rect x={236} y={102} width={68} height={54} fill={FILL_BLOCK} fillOpacity={0.32} />
    <rect x={235} y={92} width={70} height={10} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <rect x={265} y={28} width={10} height={64} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={252} y={194} fill={TEXT_DARK} fontSize={13}>图(b)</text>

    {/* 图 (c) 水平放置 */}
    <line x1={380} y1={146} x2={504} y2={146} stroke={STROKE_MAIN} strokeWidth={2.2} />
    <polyline points="410,80 486,80 486,144 410,144" fill="none" stroke={STROKE_MAIN} strokeWidth={2.8} strokeLinejoin="round" />
    <rect x={432} y={82} width={52} height={60} fill={FILL_BLOCK} fillOpacity={0.32} />
    <rect x={422} y={81} width={10} height={62} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <rect x={378} y={107} width={44} height={10} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={424} y={194} fill={TEXT_DARK} fontSize={13}>图(c)</text>
  </DiagramFrame>
)

/** 2021 湖北第 15 题：等质量正碰后双物块滑上光滑竖直半圆弧轨道 */
export const Prob2021Hubei15Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={220} title="2021 湖北第 15 题题干示意图">
    {/* 光滑水平面 */}
    <line x1={50} y1={186} x2={340} y2={186} stroke={STROKE_MAIN} strokeWidth={2.5} />
    {/* 光滑竖直半圆弧轨道（圆心 O=(290,112), R=74, 相切于 Q=(290,186), C=(364,112)） */}
    <path
      d="M 290 186 A 74 74 0 0 0 290 38"
      fill="none"
      stroke={STROKE_MAIN}
      strokeWidth={3}
      strokeLinecap="round"
    />
    <circle cx={290} cy={112} r={2.8} fill={STROKE_MAIN} />
    <line x1={290} y1={186} x2={290} y2={38} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <line x1={290} y1={112} x2={364} y2={112} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    {/* OD 与 OQ 夹角 θ=42° */}
    <line x1={290} y1={112} x2={340} y2={167} stroke={STROKE_SUB} strokeWidth={1.4} />
    <path d="M 290 144 A 32 32 0 0 0 312 135" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={298} y={155} fill={TEXT_MUTED} fontSize={12}>θ</text>
    <text x={274} y={116} fill={TEXT_DARK} fontSize={13} fontWeight={600}>O</text>
    <text x={282} y={205} fill={TEXT_DARK} fontSize={13} fontWeight={600}>Q</text>
    <text x={372} y={116} fill={TEXT_DARK} fontSize={13} fontWeight={600}>C</text>
    <text x={346} y={175} fill={TEXT_DARK} fontSize={13} fontWeight={600}>D</text>
    <text x={298} y={76} fill={TEXT_MUTED} fontSize={12}>R</text>

    {/* 滑块 A 与向右箭头 + 滑块 B */}
    <rect x={100} y={162} width={28} height={22} rx={3} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={2} />
    <text x={109} y={178} fill={TEXT_DARK} fontSize={12} fontWeight={600}>A</text>
    <line x1={132} y1={172} x2={164} y2={172} stroke={COLOR_VEL} strokeWidth={2.2} />
    <polygon points="169,172 160,168 160,176" fill={COLOR_VEL} />

    <rect x={196} y={162} width={28} height={22} rx={3} fill={FILL_BLOCK_ALT} stroke={colors.accent[700]} strokeWidth={2} />
    <text x={205} y={178} fill={TEXT_DARK} fontSize={12} fontWeight={600}>B</text>
  </DiagramFrame>
)

/** 2021 湖北第 16 题：竖直导轨单杆串联非线性元件 Z 与开关 S + U-I 曲线 */
export const Prob2021Hubei16Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={230} title="2021 湖北第 16 题题干示意图">
    {/* 左图(a)：竖直导轨与向里磁场 */}
    {[100, 140, 180, 220].map((cx) =>
      [66, 108, 150].map((cy) => (
        <g key={`m16-${cx}-${cy}`} stroke={COLOR_FIELD} strokeWidth={1.3} opacity={0.55}>
          <line x1={cx - 5} y1={cy - 5} x2={cx + 5} y2={cy + 5} />
          <line x1={cx + 5} y1={cy - 5} x2={cx - 5} y2={cy + 5} />
        </g>
      )),
    )}
    <text x={156} y={128} fill={COLOR_FIELD} fontSize={13} fontWeight={600}>B</text>
    {/* 两根竖直导轨与顶横线 */}
    <polyline points="86,184 86,44 106,44" fill="none" stroke={STROKE_MAIN} strokeWidth={2.2} />
    <line x1={146} y1={44} x2={176} y2={44} stroke={STROKE_MAIN} strokeWidth={2.2} />
    <polyline points="216,44 236,44 236,184" fill="none" stroke={STROKE_MAIN} strokeWidth={2.2} />
    {/* 元件 Z 与并联开关 S */}
    <rect x={106} y={35} width={40} height={18} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={121} y={48} fill={TEXT_DARK} fontSize={12} fontWeight={600}>Z</text>
    <polyline points="98,44 98,20 116,20" fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={116} y1={20} x2={136} y2={12} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <polyline points="136,20 154,20 154,44" fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={122} y={14} fill={TEXT_DARK} fontSize={11}>S</text>
    {/* 电阻 R */}
    <rect x={176} y={35} width={40} height={18} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={191} y={48} fill={TEXT_DARK} fontSize={12} fontWeight={600}>R</text>
    {/* 金属棒 ab */}
    <line x1={82} y1={144} x2={240} y2={144} stroke={STROKE_MAIN} strokeWidth={4} strokeLinecap="round" />
    <text x={68} y={148} fill={TEXT_DARK} fontSize={12} fontWeight={600}>a</text>
    <text x={244} y={148} fill={TEXT_DARK} fontSize={12} fontWeight={600}>b</text>
    <text x={156} y={168} fill={TEXT_MUTED} fontSize={12}>L</text>
    <text x={144} y={212} fill={TEXT_DARK} fontSize={13}>图(a)</text>

    {/* 右图(b)：元件 Z 的 U-I 特性曲线 */}
    <line x1={328} y1={174} x2={488} y2={174} stroke={STROKE_MAIN} strokeWidth={2} />
    <polygon points="492,174 482,169 482,179" fill={STROKE_MAIN} />
    <text x={470} y={192} fill={TEXT_DARK} fontSize={12}>I/A</text>
    <line x1={328} y1={174} x2={328} y2={38} stroke={STROKE_MAIN} strokeWidth={2} />
    <polygon points="328,34 323,44 333,44" fill={STROKE_MAIN} />
    <text x={338} y={46} fill={TEXT_DARK} fontSize={12}>U/V</text>
    <text x={314} y={188} fill={TEXT_DARK} fontSize={12}>O</text>

    <path d="M 328 174 Q 340 84 396 84 L 474 84" fill="none" stroke={COLOR_VEL} strokeWidth={2.4} />
    <line x1={328} y1={84} x2={396} y2={84} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <line x1={396} y1={84} x2={396} y2={174} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <text x={300} y={88} fill={TEXT_DARK} fontSize={12}>Uₘ</text>
    <text x={390} y={192} fill={TEXT_DARK} fontSize={12}>I₀</text>
    <text x={390} y={212} fill={TEXT_DARK} fontSize={13}>图(b)</text>
  </DiagramFrame>
)


/** 2023 湖北第 1 题：氢原子能级图（n=1..4, ∞） */
export const Prob2023Hubei01Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={360} height={210} title="2023 湖北第 1 题题干示意图">
    <text x={72} y={24} fill={TEXT_DARK} fontSize={12} fontStyle="italic">n</text>
    <text x={246} y={24} fill={TEXT_DARK} fontSize={12}>E/eV</text>

    {/* n = ∞ */}
    <text x={72} y={48} fill={TEXT_DARK} fontSize={12}>∞</text>
    <line x1={96} y1={44} x2={228} y2={44} stroke={colors.primary[500]} strokeWidth={1.4} strokeDasharray="5 3" />
    <text x={246} y={48} fill={TEXT_DARK} fontSize={12}>0</text>

    {/* n = 4 */}
    <text x={72} y={76} fill={TEXT_DARK} fontSize={12}>4</text>
    <line x1={96} y1={72} x2={228} y2={72} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={246} y={76} fill={TEXT_DARK} fontSize={12}>−0.85</text>

    {/* n = 3 */}
    <text x={72} y={96} fill={TEXT_DARK} fontSize={12}>3</text>
    <line x1={96} y1={92} x2={228} y2={92} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={246} y={96} fill={TEXT_DARK} fontSize={12}>−1.51</text>

    {/* n = 2 */}
    <text x={72} y={120} fill={TEXT_DARK} fontSize={12}>2</text>
    <line x1={96} y1={116} x2={228} y2={116} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={246} y={120} fill={TEXT_DARK} fontSize={12}>−3.40</text>

    {/* n = 1 */}
    <text x={72} y={182} fill={TEXT_DARK} fontSize={12}>1</text>
    <line x1={96} y1={178} x2={228} y2={178} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={246} y={182} fill={TEXT_DARK} fontSize={12}>−13.6</text>
  </DiagramFrame>
)

/** 2023 湖北第 2 题：火星冲日（太阳-地球-火星共线同向圆周运动） */
export const Prob2023Hubei02Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={320} height={220} title="2023 湖北第 2 题题干示意图">
    {/* 火星外轨 (r=81) 与地球内轨 (r=54)，严格 3:2 */}
    <circle cx={152} cy={110} r={81} fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={152} cy={110} r={54} fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />

    {/* 太阳 */}
    <circle cx={152} cy={110} r={7} fill={colors.warning[400]} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={152} y={132} fill={TEXT_DARK} fontSize={12} textAnchor="middle">太阳</text>

    {/* 共线虚线 */}
    <line x1={159} y1={110} x2={233} y2={110} stroke={STROKE_SUB} strokeWidth={1.2} strokeDasharray="4 3" />

    {/* 地球 */}
    <circle cx={206} cy={110} r={3.5} fill={colors.primary[600]} />
    <text x={182} y={102} fill={TEXT_DARK} fontSize={12}>地球</text>

    {/* 火星 */}
    <circle cx={233} cy={110} r={3.5} fill={colors.danger[500]} />
    <text x={241} y={114} fill={TEXT_DARK} fontSize={12}>火星</text>

    {/* 逆时针方向箭头 */}
    <path d="M 164 40 A 71 71 0 0 0 110 56" fill="none" stroke={STROKE_SUB} strokeWidth={1.4} />
    <polygon points="106,59 115,58 111,51" fill={STROKE_SUB} />
    <path d="M 150 65 A 45 45 0 0 0 118 82" fill="none" stroke={STROKE_SUB} strokeWidth={1.4} />
    <polygon points="115,86 123,83 118,77" fill={STROKE_SUB} />
  </DiagramFrame>
)

/** 2023 湖北第 5 题：3 匝正方形 NFC 平面线圈天线 */
export const Prob2023Hubei05Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={260} height={210} title="2023 湖北第 5 题题干示意图">
    <text x={130} y={24} fill={TEXT_DARK} fontSize={13} textAnchor="middle">天线</text>

    {/* 三匝同心正方形螺旋天线（连续路径无短接） */}
    <path
      d="M 122 126 L 122 162 L 178 162 L 178 66 L 82 66 L 82 176 L 192 176 L 192 52 L 68 52 L 68 190 L 206 190 L 206 38 L 54 38 L 54 190 L 138 190"
      fill="none"
      stroke={STROKE_MAIN}
      strokeWidth={1.9}
      strokeLinejoin="round"
    />
    {/* 绝缘跨接引线连接到芯片 */}
    <line x1={138} y1={126} x2={138} y2={190} stroke={colors.danger[500]} strokeWidth={1.6} strokeDasharray="3 2" />

    {/* 芯片 */}
    <rect x={112} y={96} width={36} height={32} rx={2} fill={colors.warning[200]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={130} y={88} fill={TEXT_DARK} fontSize={12} textAnchor="middle">芯片</text>
  </DiagramFrame>
)

/** 2023 湖北第 6 题：楔形玻璃截面 POQ 与垂直光线 SN */
export const Prob2023Hubei06Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={380} height={210} title="2023 湖北第 6 题题干示意图">
    {/* 楔形玻璃截面（顶角 30°，O=(54,162)） */}
    <polygon points="54,162 320,162 284,29" fill={colors.primary[100]} fillOpacity={0.28} stroke="none" />
    <line x1={54} y1={162} x2={326} y2={162} stroke={STROKE_MAIN} strokeWidth={2.0} />
    <line x1={54} y1={162} x2={290} y2={26} stroke={STROKE_MAIN} strokeWidth={2.0} />

    {/* 顶点与顶角 30° */}
    <text x={38} y={168} fill={TEXT_DARK} fontSize={13} fontStyle="italic">O</text>
    <text x={332} y={168} fill={TEXT_DARK} fontSize={13} fontStyle="italic">P</text>
    <text x={294} y={24} fill={TEXT_DARK} fontSize={13} fontStyle="italic">Q</text>
    <path d="M 102 162 A 48 48 0 0 0 95.6 138" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={110} y={154} fill={TEXT_DARK} fontSize={12}>30°</text>

    {/* 点光源 S(194,162) 到 N(194,81.2) */}
    <circle cx={194} cy={162} r={3} fill={TEXT_DARK} />
    <text x={190} y={180} fill={TEXT_DARK} fontSize={13} fontStyle="italic">S</text>
    <text x={204} y={88} fill={TEXT_DARK} fontSize={13} fontStyle="italic">N</text>
    <line x1={194} y1={162} x2={194} y2={81} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <polygon points="194,116 190,125 198,125" fill={STROKE_MAIN} />

    {/* 垂直符号 */}
    <polyline points="186,162 186,154 194,154" fill="none" stroke={STROKE_SUB} strokeWidth={1.1} />

    {/* 法线虚线（与 OQ 垂直，方向角 -120°/60°） */}
    <line x1={166} y1={32} x2={220} y2={126} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />

    {/* 折射光线（玻璃→空气，入射角30°在法线右侧，折射角45°远离法线偏向右上方，相对竖直方向偏右15°） */}
    <line x1={194} y1={81} x2={211} y2={18} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <polygon points="204,44 200,54 208,54" fill={STROKE_MAIN} />
    <path d="M 178 53 A 32 32 0 0 1 202 50" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={188} y={42} fill={TEXT_DARK} fontSize={12}>45°</text>
  </DiagramFrame>
)

/** 2023 湖北第 7 题：四个 y-t 振动图像选项（2×2 布局） */
export const Prob2023Hubei07Diagram: React.FC<ProblemDiagramProps> = () => {
  const renderPanel = (
    ox: number,
    oy: number,
    label: string,
    phaseRad: number,
  ) => {
    const pts: string[] = []
    for (let i = 0; i <= 48; i++) {
      const u = i / 48
      const px = ox + u * 124
      const py = oy - 36 * Math.sin(phaseRad + u * 2.15 * Math.PI)
      pts.push(`${px.toFixed(1)},${py.toFixed(1)}`)
    }
    return (
      <g key={label}>
        <text x={ox - 34} y={oy + 4} fill={TEXT_DARK} fontSize={13} fontWeight={600}>{label}.</text>
        {/* 虚线基准 y=±8, y=4 */}
        <line x1={ox} y1={oy - 36} x2={ox + 124} y2={oy - 36} stroke={colors.primary[400]} strokeWidth={1} strokeDasharray="3 3" />
        <line x1={ox} y1={oy + 36} x2={ox + 124} y2={oy + 36} stroke={colors.primary[400]} strokeWidth={1} strokeDasharray="3 3" />
        <line x1={ox} y1={oy - 18} x2={ox + 124} y2={oy - 18} stroke={colors.neutral[300]} strokeWidth={0.9} strokeDasharray="2 2" />
        {/* 坐标轴 */}
        <line x1={ox} y1={oy} x2={ox + 134} y2={oy} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <polygon points={`${ox + 138},${oy} ${ox + 131},${oy - 3} ${ox + 131},${oy + 3}`} fill={STROKE_MAIN} />
        <text x={ox + 141} y={oy + 4} fill={TEXT_DARK} fontSize={11} fontStyle="italic">t</text>
        <line x1={ox} y1={oy + 46} x2={ox} y2={oy - 48} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <polygon points={`${ox},${oy - 52} ${ox - 3},${oy - 45} ${ox + 3},${oy - 45}`} fill={STROKE_MAIN} />
        <text x={ox + 5} y={oy - 46} fill={TEXT_DARK} fontSize={10}>y/cm</text>
        {/* 刻度 */}
        <text x={ox - 5} y={oy - 33} fill={TEXT_MUTED} fontSize={9.5} textAnchor="end">8</text>
        <text x={ox - 5} y={oy - 15} fill={TEXT_MUTED} fontSize={9.5} textAnchor="end">4</text>
        <text x={ox - 5} y={oy + 4} fill={TEXT_MUTED} fontSize={9.5} textAnchor="end">0</text>
        <text x={ox - 5} y={oy + 21} fill={TEXT_MUTED} fontSize={9.5} textAnchor="end">−4</text>
        <text x={ox - 5} y={oy + 39} fill={TEXT_MUTED} fontSize={9.5} textAnchor="end">−8</text>
        {/* 振动曲线 */}
        <polyline points={pts.join(' ')} fill="none" stroke={colors.danger[500]} strokeWidth={1.7} />
      </g>
    )
  }

  return (
    <DiagramFrame width={480} height={246} title="2023 湖北第 7 题题干选项示意图">
      {renderPanel(62, 62, 'A', (5 * Math.PI) / 6)}
      {renderPanel(292, 62, 'B', Math.PI / 6)}
      {renderPanel(62, 184, 'C', (11 * Math.PI) / 6)}
      {renderPanel(292, 184, 'D', (7 * Math.PI) / 6)}
    </DiagramFrame>
  )
}

/** 2023 湖北第 8 题：正弦 a-t 图像（周期 2t₀） */
export const Prob2023Hubei08Diagram: React.FC<ProblemDiagramProps> = () => {
  const pts: string[] = []
  for (let i = 0; i <= 72; i++) {
    const u = i / 72
    const x = 68 + u * 290
    const y = 96 - 52 * Math.sin(u * 3 * Math.PI)
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return (
    <DiagramFrame width={420} height={175} title="2023 湖北第 8 题题干示意图">
      <line x1={68} y1={96} x2={382} y2={96} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <polygon points="388,96 380,92 380,100" fill={STROKE_MAIN} />
      <text x={393} y={100} fill={TEXT_DARK} fontSize={13} fontStyle="italic">t</text>

      <line x1={68} y1={156} x2={68} y2={26} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <polygon points="68,20 64,28 72,28" fill={STROKE_MAIN} />
      <text x={55} y={24} fill={TEXT_DARK} fontSize={13} fontStyle="italic">a</text>

      <text x={52} y={102} fill={TEXT_DARK} fontSize={12} fontStyle="italic">O</text>
      <text x={165} y={114} fill={TEXT_DARK} fontSize={12} textAnchor="middle">t₀</text>
      <text x={261} y={114} fill={TEXT_DARK} fontSize={12} textAnchor="middle">2t₀</text>
      <text x={358} y={114} fill={TEXT_DARK} fontSize={12} textAnchor="middle">3t₀</text>

      <polyline points={pts.join(' ')} fill="none" stroke={colors.danger[500]} strokeWidth={2.0} />
    </DiagramFrame>
  )
}

/** 2023 湖北第 9 题：竖直粗糙杆 + 固定点 O 轻质弹簧 + 小球 */
export const Prob2023Hubei09Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={280} height={235} title="2023 湖北第 9 题题干示意图">
    {/* 左侧墙面 */}
    <line x1={82} y1={52} x2={82} y2={172} stroke={STROKE_MAIN} strokeWidth={2} />
    {Array.from({ length: 10 }, (_, i) => (
      <line
        key={`wall-${i}`}
        x1={82}
        y1={60 + i * 12}
        x2={70}
        y2={70 + i * 12}
        stroke={STROKE_DASH}
        strokeWidth={1.2}
      />
    ))}
    <circle cx={82} cy={112} r={2.8} fill={STROKE_MAIN} />
    <text x={58} y={116} fill={TEXT_DARK} fontSize={13} fontStyle="italic">O</text>

    {/* 竖直粗糙杆 */}
    <line x1={154} y1={22} x2={154} y2={212} stroke={STROKE_MAIN} strokeWidth={2.6} />

    {/* M、P、N 点 */}
    <circle cx={154} cy={46} r={3} fill={STROKE_MAIN} />
    <text x={165} y={50} fill={TEXT_DARK} fontSize={13} fontStyle="italic">M</text>

    <circle cx={154} cy={178} r={3} fill={STROKE_MAIN} />
    <text x={165} y={182} fill={TEXT_DARK} fontSize={13} fontStyle="italic">N</text>

    {/* 水平弹簧 OP */}
    <polyline
      points="82,112 94,112 99,103 105,121 111,103 117,121 123,103 129,121 135,103 140,112 146,112"
      fill="none"
      stroke={STROKE_MAIN}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />

    {/* P 点小球 */}
    <circle cx={154} cy={112} r={8} fill={colors.primary[100]} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={168} y={116} fill={TEXT_DARK} fontSize={13} fontStyle="italic">P</text>
  </DiagramFrame>
)

/** 2023 湖北第 10 题：斜射入水平平行板电容器的带正电微粒 */
export const Prob2023Hubei10Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={420} height={210} title="2023 湖北第 10 题题干示意图">
    {/* 上下极板（间距 2d=120px，y=38 和 y=158，左端 x=98，右端 x=308，2L=140px，L=70px） */}
    <rect x={98} y={32} width={210} height={6} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <rect x={98} y={158} width={210} height={6} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.5} />

    {/* 水平中心线与最高点竖直虚线 */}
    <line x1={62} y1={98} x2={316} y2={98} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <line x1={238} y1={38} x2={238} y2={182} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />

    {/* 轨迹（下板左端 (98,158) -> 最高点 (238,98) -> 出射 (308,113) -> 延伸） */}
    <path
      d="M 98 158 Q 168 98 238 98 Q 273 98 326 122"
      fill="none"
      stroke={colors.primary[600]}
      strokeWidth={1.8}
      strokeDasharray="5 3"
    />
    {/* 射入点与 45° 初速度箭头 */}
    <circle cx={98} cy={158} r={3.5} fill={TEXT_DARK} />
    <line x1={98} y1={158} x2={132} y2={124} stroke={COLOR_VEL} strokeWidth={1.8} />
    <polygon points="135,121 127,124 132,129" fill={COLOR_VEL} />
    <path d="M 124 158 A 26 26 0 0 0 116 140" fill="none" stroke={STROKE_SUB} strokeWidth={1.1} />
    <text x={128} y={148} fill={TEXT_DARK} fontSize={11}>45°</text>

    {/* 出射箭头 */}
    <polygon points="332,125 322,116 320,124" fill={colors.primary[600]} />

    {/* 左侧 d, d 标注 */}
    <line x1={62} y1={38} x2={98} y2={38} stroke={STROKE_SUB} strokeWidth={1.1} />
    <line x1={62} y1={158} x2={98} y2={158} stroke={STROKE_SUB} strokeWidth={1.1} />
    <line x1={74} y1={38} x2={74} y2={98} stroke={STROKE_SUB} strokeWidth={1.1} />
    <polygon points="74,38 71,45 77,45" fill={STROKE_SUB} />
    <polygon points="74,98 71,91 77,91" fill={STROKE_SUB} />
    <text x={58} y={72} fill={TEXT_DARK} fontSize={12} fontStyle="italic">d</text>
    <line x1={74} y1={98} x2={74} y2={158} stroke={STROKE_SUB} strokeWidth={1.1} />
    <polygon points="74,98 71,105 77,105" fill={STROKE_SUB} />
    <polygon points="74,158 71,151 77,151" fill={STROKE_SUB} />
    <text x={58} y={132} fill={TEXT_DARK} fontSize={12} fontStyle="italic">d</text>

    {/* 底部 2L, L 标注 */}
    <line x1={98} y1={164} x2={98} y2={182} stroke={STROKE_SUB} strokeWidth={1.1} />
    <line x1={308} y1={164} x2={308} y2={182} stroke={STROKE_SUB} strokeWidth={1.1} />
    <line x1={98} y1={174} x2={238} y2={174} stroke={STROKE_SUB} strokeWidth={1.1} />
    <polygon points="98,174 105,171 105,177" fill={STROKE_SUB} />
    <polygon points="238,174 231,171 231,177" fill={STROKE_SUB} />
    <text x={168} y={190} fill={TEXT_DARK} fontSize={12} textAnchor="middle">2L</text>

    <line x1={238} y1={174} x2={308} y2={174} stroke={STROKE_SUB} strokeWidth={1.1} />
    <polygon points="238,174 245,171 245,177" fill={STROKE_SUB} />
    <polygon points="308,174 301,171 301,177" fill={STROKE_SUB} />
    <text x={273} y={190} fill={TEXT_DARK} fontSize={12} textAnchor="middle">L</text>
  </DiagramFrame>
)

/** 2023 湖北第 11 题：电子秤测动摩擦因数（图 a 装置 + 图 b m-n 图像） */
export const Prob2023Hubei11Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={560} height={240} title="2023 湖北第 11 题题干示意图">
    {/* 图(a) 桌面与装置 */}
    <line x1={20} y1={194} x2={278} y2={194} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {Array.from({ length: 18 }, (_, i) => (
      <line
        key={`g11-${i}`}
        x1={26 + i * 14}
        y1={194}
        x2={18 + i * 14}
        y2={204}
        stroke={STROKE_DASH}
        strokeWidth={1.1}
      />
    ))}
    {/* 桌子 */}
    <rect x={34} y={128} width={166} height={10} fill={colors.warning[200]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <rect x={48} y={138} width={12} height={56} fill={colors.warning[200]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <rect x={166} y={138} width={12} height={56} fill={colors.warning[200]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    {/* 木板 */}
    <rect x={28} y={118} width={144} height={10} fill={colors.warning[100]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={32} y={112} fill={TEXT_DARK} fontSize={10}>木板</text>
    {/* 木块 A 与砝码 */}
    <rect x={80} y={96} width={34} height={22} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={97} y={111} fill={TEXT_DARK} fontSize={11} textAnchor="middle">A</text>
    <text x={66} y={92} fill={TEXT_DARK} fontSize={10}>木块</text>
    <rect x={91} y={84} width={12} height={12} fill={colors.neutral[300]} stroke={STROKE_MAIN} strokeWidth={1.2} />
    <circle cx={97} cy={81} r={3} fill={colors.neutral[300]} stroke={STROKE_MAIN} strokeWidth={1.1} />
    <text x={97} y={73} fill={TEXT_DARK} fontSize={10} textAnchor="middle">砝码</text>

    {/* 定滑轮支架与滑轮 */}
    <line x1={194} y1={128} x2={212} y2={111} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={216} cy={112} r={8} fill={colors.neutral[100]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={198} y={98} fill={TEXT_DARK} fontSize={10}>滑轮</text>

    {/* 轻绳 */}
    <line x1={114} y1={104} x2={216} y2={104} stroke={STROKE_MAIN} strokeWidth={1.3} />
    <line x1={224} y1={112} x2={224} y2={166} stroke={STROKE_MAIN} strokeWidth={1.3} />

    {/* 电子秤与重物 B */}
    <rect x={196} y={185} width={56} height={9} rx={2} fill={colors.neutral[300]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <rect x={208} y={166} width={32} height={19} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={224} y={180} fill={TEXT_DARK} fontSize={11} textAnchor="middle">B</text>
    <text x={256} y={176} fill={TEXT_DARK} fontSize={10}>重物</text>
    <text x={255} y={192} fill={TEXT_DARK} fontSize={10}>电子秤</text>
    <text x={144} y={224} fill={TEXT_DARK} fontSize={12} textAnchor="middle">图(a)</text>

    {/* 图(b)：m-n 图像（原点 336,192 对应 n=0, m=10；n: 0..5 每 1=32px；m: 10..60 每 10=32px） */}
    {Array.from({ length: 6 }, (_, i) => {
      const gx = 336 + i * 32
      return (
        <g key={`mn-x-${i}`}>
          <line x1={gx} y1={32} x2={gx} y2={192} stroke={colors.neutral[200]} strokeWidth={i === 0 ? 1.5 : 1} />
          <text x={gx} y={206} fill={TEXT_MUTED} fontSize={10} textAnchor="middle">{i}</text>
        </g>
      )
    })}
    {Array.from({ length: 6 }, (_, j) => {
      const gy = 192 - j * 32
      return (
        <g key={`mn-y-${j}`}>
          <line x1={336} y1={gy} x2={496} y2={gy} stroke={colors.neutral[200]} strokeWidth={j === 0 ? 1.5 : 1} />
          <text x={328} y={gy + 4} fill={TEXT_MUTED} fontSize={10} textAnchor="end">{10 + j * 10}</text>
        </g>
      )
    })}
    <line x1={336} y1={192} x2={514} y2={192} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <polygon points="518,192 511,188 511,196" fill={STROKE_MAIN} />
    <text x={522} y={196} fill={TEXT_DARK} fontSize={11} fontStyle="italic">n</text>
    <line x1={336} y1={192} x2={336} y2={20} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <polygon points="336,14 332,22 340,22" fill={STROKE_MAIN} />
    <text x={342} y={18} fill={TEXT_DARK} fontSize={11}>m/g</text>

    {/* 拟合直线 (0, 59) -> (5, 19) */}
    <line x1={336} y1={192 - (59 - 10) * 3.2} x2={496} y2={192 - (19 - 10) * 3.2} stroke={colors.danger[500]} strokeWidth={1.9} />
    {[
      [0, 59],
      [1, 51],
      [2, 43],
      [3, 35],
      [4, 27],
      [5, 19],
    ].map(([nv, mv], idx) => (
      <circle key={`mn-pt-${idx}`} cx={336 + nv * 32} cy={192 - (mv - 10) * 3.2} r={2.6} fill={TEXT_DARK} />
    ))}
    <text x={416} y={224} fill={TEXT_DARK} fontSize={12} textAnchor="middle">图(b)</text>
  </DiagramFrame>
)

/** 2023 湖北第 12 题：测干电池电动势与内阻（图 a 原理 + 图 b 实物 + 图 c U-I + 图 d 1/I-R） */
export const Prob2023Hubei12Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={560} height={385} title="2023 湖北第 12 题题干示意图">
    {/* ── 图(a) 原理图 ── */}
    <polyline points="86,120 86,44 210,44 210,120" fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={86} y1={120} x2={122} y2={120} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={134} y1={120} x2={166} y2={120} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={184} y1={120} x2={210} y2={120} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* 电源 E, r（左短粗负极、右长细正极，与原卷及图(b)一致） */}
    <line x1={122} y1={114} x2={122} y2={126} stroke={STROKE_MAIN} strokeWidth={2.6} />
    <line x1={134} y1={108} x2={134} y2={132} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={128} y={102} fill={TEXT_DARK} fontSize={11} textAnchor="middle">E, r</text>
    {/* 开关 S */}
    <circle cx={166} cy={120} r={2.4} fill={colors.neutral[100]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <circle cx={184} cy={120} r={2.4} fill={colors.neutral[100]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <line x1={168} y1={119} x2={182} y2={110} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={175} y={136} fill={TEXT_DARK} fontSize={11} textAnchor="middle">S</text>
    {/* 电阻箱 R */}
    <rect x={126} y={36} width={38} height={16} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <line x1={128} y1={56} x2={162} y2={30} stroke={STROKE_MAIN} strokeWidth={1.3} />
    <polygon points="164,28 157,30 161,35" fill={STROKE_MAIN} />
    <text x={145} y={66} fill={TEXT_DARK} fontSize={11} textAnchor="middle">R</text>
    {/* 电流表 A */}
    <circle cx={210} cy={66} r={10} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={210} y={70} fill={TEXT_DARK} fontSize={11} textAnchor="middle">A</text>
    {/* 电压表 V */}
    <polyline points="86,86 210,86" fill="none" stroke={STROKE_MAIN} strokeWidth={1.5} />
    <circle cx={148} cy={86} r={10} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={148} y={90} fill={TEXT_DARK} fontSize={11} textAnchor="middle">V</text>
    <circle cx={86} cy={86} r={2.4} fill={STROKE_MAIN} />
    <circle cx={210} cy={86} r={2.4} fill={STROKE_MAIN} />
    <text x={148} y={156} fill={TEXT_DARK} fontSize={12} textAnchor="middle">图(a)</text>

    {/* ── 图(b) 实物图（纯题干态，仅含 4 条已有黑线） ── */}
    {/* 电阻箱 */}
    <rect x={306} y={24} width={44} height={26} rx={2} fill={colors.primary[200]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <circle cx={312} cy={44} r={2.5} fill={TEXT_DARK} />
    <circle cx={344} cy={44} r={2.5} fill={TEXT_DARK} />
    <text x={328} y={40} fill={TEXT_DARK} fontSize={9.5} textAnchor="middle">电阻箱</text>
    {/* 电流表 */}
    <rect x={442} y={24} width={38} height={32} rx={2} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={461} y={39} fill={TEXT_DARK} fontSize={10} textAnchor="middle">A</text>
    <text x={449} y={52} fill={TEXT_DARK} fontSize={9}>−</text>
    <text x={470} y={52} fill={TEXT_DARK} fontSize={9}>+</text>
    {/* 电压表 */}
    <rect x={346} y={76} width={38} height={32} rx={2} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={365} y={91} fill={TEXT_DARK} fontSize={10} textAnchor="middle">V</text>
    <text x={353} y={104} fill={TEXT_DARK} fontSize={9}>−</text>
    <text x={374} y={104} fill={TEXT_DARK} fontSize={9}>+</text>
    {/* 干电池 */}
    <rect x={340} y={124} width={50} height={18} rx={2} fill={colors.neutral[300]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={331} y={136} fill={TEXT_DARK} fontSize={10}>−</text>
    <text x={395} y={136} fill={TEXT_DARK} fontSize={10}>+</text>
    {/* 开关 */}
    <rect x={436} y={100} width={38} height={14} rx={2} fill={colors.primary[100]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <circle cx={444} cy={107} r={2.2} fill={TEXT_DARK} />
    <circle cx={466} cy={107} r={2.2} fill={TEXT_DARK} />
    <line x1={466} y1={107} x2={450} y2={92} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* 4 条已有导线 */}
    <path d="M 340 133 C 296 133 292 60 312 44" fill="none" stroke={STROKE_MAIN} strokeWidth={1.3} />
    <path d="M 340 133 C 330 116 336 106 353 102" fill="none" stroke={STROKE_MAIN} strokeWidth={1.3} />
    <path d="M 390 133 C 446 138 476 124 466 107" fill="none" stroke={STROKE_MAIN} strokeWidth={1.3} />
    <path d="M 444 107 C 460 88 476 74 470 52" fill="none" stroke={STROKE_MAIN} strokeWidth={1.3} />
    <text x={402} y={156} fill={TEXT_DARK} fontSize={12} textAnchor="middle">图(b)</text>

    {/* ── 图(c)：U-I 图像（原点 62,340 对应 I=0, U=1.35；I: 0..0.35 每 0.1=48px；U: 1.35..1.60 每 0.05=28px） ── */}
    {Array.from({ length: 8 }, (_, i) => {
      const gx = 62 + i * 24
      return (
        <g key={`ui-x-${i}`}>
          <line x1={gx} y1={200} x2={gx} y2={340} stroke={colors.neutral[200]} strokeWidth={i % 2 === 0 ? 1.2 : 0.7} />
          {i % 2 === 0 && (
            <text x={gx} y={354} fill={TEXT_MUTED} fontSize={9.5} textAnchor="middle">
              {(i * 0.05).toFixed(2)}
            </text>
          )}
        </g>
      )
    })}
    {Array.from({ length: 6 }, (_, j) => {
      const gy = 340 - j * 28
      return (
        <g key={`ui-y-${j}`}>
          <line x1={62} y1={gy} x2={230} y2={gy} stroke={colors.neutral[200]} strokeWidth={1.1} />
          <text x={56} y={gy + 3} fill={TEXT_MUTED} fontSize={9.5} textAnchor="end">
            {(1.35 + j * 0.05).toFixed(2)}
          </text>
        </g>
      )
    })}
    <line x1={62} y1={340} x2={244} y2={340} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <polygon points="248,340 241,336 241,344" fill={STROKE_MAIN} />
    <text x={251} y={344} fill={TEXT_DARK} fontSize={10.5}>I/A</text>
    <line x1={62} y1={340} x2={62} y2={190} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <polygon points="62,184 58,192 66,192" fill={STROKE_MAIN} />
    <text x={68} y={190} fill={TEXT_DARK} fontSize={10.5}>U/V</text>
    <line
      x1={62}
      y1={340 - (1.58 - 1.35) * 560}
      x2={62 + 0.36 * 480}
      y2={340 - (1.35 - 1.35) * 560}
      stroke={colors.danger[500]}
      strokeWidth={1.8}
    />
    {[
      [0.05, 1.548],
      [0.08, 1.529],
      [0.15, 1.484],
      [0.22, 1.44],
      [0.33, 1.37],
    ].map(([iv, uv], idx) => (
      <circle key={`ui-pt-${idx}`} cx={62 + iv * 480} cy={340 - (uv - 1.35) * 560} r={2.3} fill={TEXT_DARK} />
    ))}
    <text x={150} y={372} fill={TEXT_DARK} fontSize={12} textAnchor="middle">图(c)</text>

    {/* ── 图(d)：1/I-R 图像（原点 320,340；R: 0..35 每 5=24px；1/I: 0..25 每 5=28px） ── */}
    {Array.from({ length: 8 }, (_, i) => {
      const gx = 320 + i * 24
      return (
        <g key={`ir-x-${i}`}>
          <line x1={gx} y1={200} x2={gx} y2={340} stroke={colors.neutral[200]} strokeWidth={1.1} />
          <text x={gx} y={354} fill={TEXT_MUTED} fontSize={9.5} textAnchor="middle">{i * 5}</text>
        </g>
      )
    })}
    {Array.from({ length: 6 }, (_, j) => {
      const gy = 340 - j * 28
      return (
        <g key={`ir-y-${j}`}>
          <line x1={320} y1={gy} x2={488} y2={gy} stroke={colors.neutral[200]} strokeWidth={1.1} />
          <text x={314} y={gy + 3} fill={TEXT_MUTED} fontSize={9.5} textAnchor="end">{j * 5}</text>
        </g>
      )
    })}
    <line x1={320} y1={340} x2={504} y2={340} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <polygon points="508,340 501,336 501,344" fill={STROKE_MAIN} />
    <text x={512} y={344} fill={TEXT_DARK} fontSize={10.5}>R/Ω</text>
    <line x1={320} y1={340} x2={320} y2={190} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <polygon points="320,184 316,192 324,192" fill={STROKE_MAIN} />
    <text x={327} y={190} fill={TEXT_DARK} fontSize={10.5}>(1/I)/A⁻¹</text>
    <line
      x1={320}
      y1={340 - 2.0 * 5.6}
      x2={320 + 35 * 4.8}
      y2={340 - 24.15 * 5.6}
      stroke={colors.danger[500]}
      strokeWidth={1.8}
    />
    {[
      [2.5, 3.6],
      [4.5, 4.85],
      [8.5, 7.4],
      [16.5, 12.4],
      [31.5, 21.9],
    ].map(([rv, yv], idx) => (
      <circle key={`ir-pt-${idx}`} cx={320 + rv * 4.8} cy={340 - yv * 5.6} r={2.3} fill={TEXT_DARK} />
    ))}
    <text x={408} y={372} fill={TEXT_DARK} fontSize={12} textAnchor="middle">图(d)</text>
  </DiagramFrame>
)
