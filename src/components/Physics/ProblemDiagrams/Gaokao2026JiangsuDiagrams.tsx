/**
 * @file src/components/Physics/ProblemDiagrams/Gaokao2026JiangsuDiagrams.tsx
 * @description 2026 年江苏卷 12 幅纯净题干态矢量示意图（不含解答辅助线/受力分解/答案高亮框）。
 */

import React from 'react'
import { colors, PHYSICS_COLORS } from '@/theme'
import type { ProblemDiagramProps } from './GaokaoProblemDiagrams'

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
const COLOR_ACCENT = colors.danger[600]

function DiagramFrame({
  width,
  height,
  title,
  maxWidth = 'max-w-[560px]',
  children,
}: {
  width: number
  height: number
  title: string
  maxWidth?: string
  children: React.ReactNode
}) {
  return (
    <svg
      role="img"
      aria-label={title}
      viewBox={`0 0 ${width} ${height}`}
      className={`mx-auto block w-full ${maxWidth} select-none`}
    >
      <title>{title}</title>
      {children}
    </svg>
  )
}

/** 2026 江苏第 1 题：向外匀强磁场中电子四条候选轨迹 */
export const Prob2026Jiangsu01Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={320} height={190} title="2026 江苏第 1 题题干示意图" maxWidth="max-w-[320px]">
    {/* 磁场圆点 ⊙ */}
    {[80, 120, 160, 200, 240].map((x) =>
      [34, 72, 110, 148].map((y) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2.2} fill={COLOR_FIELD} />
      )),
    )}
    <text x={218} y={166} fill={COLOR_FIELD} fontSize={13} fontStyle="italic">B</text>
    {/* 入射速度 v */}
    <line x1={160} y1={164} x2={160} y2={112} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <polygon points="160,106 156,115 164,115" fill={STROKE_MAIN} />
    <text x={165} y={120} fill={TEXT_DARK} fontSize={12} fontStyle="italic">v</text>
    {/* 轨迹 ① 左偏标准圆弧 */}
    <path d="M160,164 A56,56 0 0 1 112,36" fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} strokeDasharray="4 3" />
    <text x={96} y={150} fill={TEXT_DARK} fontSize={13}>①</text>
    {/* 轨迹 ② 左偏非圆弧 */}
    <path d="M160,164 Q148,90 120,38" fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} strokeDasharray="4 3" />
    <text x={118} y={56} fill={TEXT_DARK} fontSize={13}>②</text>
    {/* 轨迹 ③ 直线 */}
    <line x1={160} y1={164} x2={160} y2={28} stroke={STROKE_MAIN} strokeWidth={1.6} strokeDasharray="4 3" />
    <text x={166} y={48} fill={TEXT_DARK} fontSize={13}>③</text>
    {/* 轨迹 ④ 右偏圆弧 */}
    <path d="M160,164 A56,56 0 0 0 208,36" fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} strokeDasharray="4 3" />
    <text x={198} y={56} fill={TEXT_DARK} fontSize={13}>④</text>
  </DiagramFrame>
)

/** 2026 江苏第 4 题：排球场平抛落于端线 A, B, C 三点 */
export const Prob2026Jiangsu04Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={440} height={175} title="2026 江苏第 4 题题干示意图" maxWidth="max-w-[450px]">
    {/* 球场边框透视 */}
    <polygon points="88,144 316,144 388,92 162,92" fill={colors.primary[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* 球网 */}
    <line x1={212} y1={144} x2={212} y2={58} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={264} y1={92} x2={264} y2={26} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={212} y1={58} x2={264} y2={26} stroke={STROKE_MAIN} strokeWidth={1.8} />
    {/* 球网网格 */}
    {[76, 94, 112].map((y) => (
      <line key={y} x1={212} y1={y} x2={264} y2={y - 32} stroke={STROKE_DASH} strokeWidth={0.9} />
    ))}
    {/* P 点发球 */}
    <circle cx={116} cy={42} r={6} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={108} y={28} fill={TEXT_DARK} fontSize={12} fontStyle="italic">P</text>
    <line x1={116} y1={48} x2={116} y2={132} stroke={STROKE_DASH} strokeWidth={1.1} strokeDasharray="3 3" />
    {/* 三条平抛轨迹到 A, B, C */}
    <path d="M122,42 Q268,42 384,92" fill="none" stroke={COLOR_VEL} strokeWidth={1.6} strokeDasharray="5 3" />
    <path d="M122,42 Q260,46 356,114" fill="none" stroke={COLOR_VEL} strokeWidth={1.6} strokeDasharray="5 3" />
    <path d="M122,42 Q248,54 326,136" fill="none" stroke={COLOR_VEL} strokeWidth={1.6} strokeDasharray="5 3" />
    <circle cx={384} cy={92} r={3} fill={TEXT_DARK} />
    <text x={392} y={96} fill={TEXT_DARK} fontSize={12} fontStyle="italic">A</text>
    <circle cx={356} cy={114} r={3} fill={TEXT_DARK} />
    <text x={364} y={118} fill={TEXT_DARK} fontSize={12} fontStyle="italic">B</text>
    <circle cx={326} cy={136} r={3} fill={TEXT_DARK} />
    <text x={334} y={140} fill={TEXT_DARK} fontSize={12} fontStyle="italic">C</text>
  </DiagramFrame>
)

/** 2026 江苏第 5 题：半衰期 m-t 四个选项图（无答案高亮框） */
export const Prob2026Jiangsu05Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={135} title="2026 江苏第 5 题题干示意图">
    {/* A: 指数曲线，过 (23, m0/2)，a 在 13 */}
    <g transform="translate(18, 12)">
      <line x1={20} y1={84} x2={104} y2={84} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <line x1={20} y1={84} x2={20} y2={8} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <path d="M20,18 Q48,60 94,76" fill="none" stroke={COLOR_VEL} strokeWidth={1.8} />
      <circle cx={42} cy={45} r={2.4} fill={TEXT_DARK} />
      <text x={46} y={42} fill={TEXT_DARK} fontSize={9.5}>a</text>
      <line x1={42} y1={45} x2={42} y2={84} stroke={STROKE_DASH} strokeWidth={0.9} strokeDasharray="3 2" />
      <line x1={20} y1={56} x2={56} y2={56} stroke={STROKE_DASH} strokeWidth={0.9} strokeDasharray="3 2" />
      <line x1={56} y1={56} x2={56} y2={84} stroke={STROKE_DASH} strokeWidth={0.9} strokeDasharray="3 2" />
      <text x={34} y={96} fill={TEXT_DARK} fontSize={8.5}>13</text>
      <text x={50} y={96} fill={TEXT_DARK} fontSize={8.5}>23</text>
      <text x={4} y={22} fill={TEXT_DARK} fontSize={8.5}>m₀</text>
      <text x={0} y={60} fill={TEXT_DARK} fontSize={8}>m₀/2</text>
      <text x={54} y={114} fill={TEXT_DARK} fontSize={11} fontWeight={600}>A.</text>
    </g>

    {/* B: 直线，过 (23, m0/2)，a 在 13 */}
    <g transform="translate(148, 12)">
      <line x1={20} y1={84} x2={104} y2={84} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <line x1={20} y1={84} x2={20} y2={8} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <line x1={20} y1={18} x2={86} y2={84} stroke={COLOR_VEL} strokeWidth={1.8} />
      <circle cx={42} cy={40} r={2.4} fill={TEXT_DARK} />
      <text x={46} y={38} fill={TEXT_DARK} fontSize={9.5}>a</text>
      <line x1={42} y1={40} x2={42} y2={84} stroke={STROKE_DASH} strokeWidth={0.9} strokeDasharray="3 2" />
      <line x1={20} y1={54} x2={56} y2={54} stroke={STROKE_DASH} strokeWidth={0.9} strokeDasharray="3 2" />
      <line x1={56} y1={54} x2={56} y2={84} stroke={STROKE_DASH} strokeWidth={0.9} strokeDasharray="3 2" />
      <text x={34} y={96} fill={TEXT_DARK} fontSize={8.5}>13</text>
      <text x={50} y={96} fill={TEXT_DARK} fontSize={8.5}>23</text>
      <text x={4} y={22} fill={TEXT_DARK} fontSize={8.5}>m₀</text>
      <text x={0} y={58} fill={TEXT_DARK} fontSize={8}>m₀/2</text>
      <text x={54} y={114} fill={TEXT_DARK} fontSize={11} fontWeight={600}>B.</text>
    </g>

    {/* C: 指数曲线，过 (13, m0/2)，a 在 23 */}
    <g transform="translate(278, 12)">
      <line x1={20} y1={84} x2={104} y2={84} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <line x1={20} y1={84} x2={20} y2={8} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <path d="M20,18 Q48,60 94,76" fill="none" stroke={COLOR_VEL} strokeWidth={1.8} />
      <circle cx={58} cy={58} r={2.4} fill={TEXT_DARK} />
      <text x={62} y={54} fill={TEXT_DARK} fontSize={9.5}>a</text>
      <line x1={20} y1={46} x2={42} y2={46} stroke={STROKE_DASH} strokeWidth={0.9} strokeDasharray="3 2" />
      <line x1={42} y1={46} x2={42} y2={84} stroke={STROKE_DASH} strokeWidth={0.9} strokeDasharray="3 2" />
      <line x1={58} y1={58} x2={58} y2={84} stroke={STROKE_DASH} strokeWidth={0.9} strokeDasharray="3 2" />
      <text x={34} y={96} fill={TEXT_DARK} fontSize={8.5}>13</text>
      <text x={50} y={96} fill={TEXT_DARK} fontSize={8.5}>23</text>
      <text x={4} y={22} fill={TEXT_DARK} fontSize={8.5}>m₀</text>
      <text x={0} y={50} fill={TEXT_DARK} fontSize={8}>m₀/2</text>
      <text x={54} y={114} fill={TEXT_DARK} fontSize={11} fontWeight={600}>C.</text>
    </g>

    {/* D: 直线，过 (13, m0/2)，a 在 23 */}
    <g transform="translate(404, 12)">
      <line x1={20} y1={84} x2={104} y2={84} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <line x1={20} y1={84} x2={20} y2={8} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <line x1={20} y1={18} x2={86} y2={84} stroke={COLOR_VEL} strokeWidth={1.8} />
      <circle cx={58} cy={56} r={2.4} fill={TEXT_DARK} />
      <text x={62} y={52} fill={TEXT_DARK} fontSize={9.5}>a</text>
      <line x1={20} y1={40} x2={42} y2={40} stroke={STROKE_DASH} strokeWidth={0.9} strokeDasharray="3 2" />
      <line x1={42} y1={40} x2={42} y2={84} stroke={STROKE_DASH} strokeWidth={0.9} strokeDasharray="3 2" />
      <line x1={58} y1={56} x2={58} y2={84} stroke={STROKE_DASH} strokeWidth={0.9} strokeDasharray="3 2" />
      <text x={34} y={96} fill={TEXT_DARK} fontSize={8.5}>13</text>
      <text x={50} y={96} fill={TEXT_DARK} fontSize={8.5}>23</text>
      <text x={4} y={22} fill={TEXT_DARK} fontSize={8.5}>m₀</text>
      <text x={0} y={44} fill={TEXT_DARK} fontSize={8}>m₀/2</text>
      <text x={54} y={114} fill={TEXT_DARK} fontSize={11} fontWeight={600}>D.</text>
    </g>
  </DiagramFrame>
)

/** 2026 江苏第 6 题：偏心等差等势面 15V, 10V, 5V, 0 与直线 AB */
export const Prob2026Jiangsu06Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={380} height={175} title="2026 江苏第 6 题题干示意图" maxWidth="max-w-[390px]">
    <ellipse cx={180} cy={88} rx={128} ry={66} fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
    <ellipse cx={198} cy={88} rx={98} ry={52} fill="none" stroke={STROKE_MAIN} strokeWidth={1.5} />
    <ellipse cx={216} cy={88} rx={68} ry={36} fill="none" stroke={STROKE_MAIN} strokeWidth={1.5} />
    <ellipse cx={234} cy={88} rx={36} ry={18} fill="none" stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={68} y={84} fill={TEXT_DARK} fontSize={11}>15V</text>
    <text x={112} y={84} fill={TEXT_DARK} fontSize={11}>10V</text>
    <text x={158} y={84} fill={TEXT_DARK} fontSize={11}>5V</text>
    <text x={226} y={84} fill={TEXT_DARK} fontSize={11}>0</text>
    {/* A 到 B 虚直线 */}
    <line x1={300} y1={66} x2={64} y2={116} stroke={COLOR_VEL} strokeWidth={1.7} strokeDasharray="5 3" />
    <polygon points="62,116 71,111 72,119" fill={COLOR_VEL} />
    <circle cx={300} cy={66} r={3.2} fill={COLOR_ACCENT} />
    <text x={306} y={64} fill={TEXT_DARK} fontSize={12} fontStyle="italic">A</text>
    <circle cx={64} cy={116} r={3.2} fill={COLOR_ACCENT} />
    <text x={48} y={128} fill={TEXT_DARK} fontSize={12} fontStyle="italic">B</text>
  </DiagramFrame>
)

/** 2026 江苏第 7 题：地月远距离逆行轨道与 M, N 点 */
export const Prob2026Jiangsu07Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={340} height={185} title="2026 江苏第 7 题题干示意图" maxWidth="max-w-[350px]">
    <line x1={44} y1={94} x2={296} y2={94} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    {/* 地球、月球 */}
    <circle cx={114} cy={94} r={7} fill={colors.primary[500]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={82} y={114} fill={TEXT_DARK} fontSize={11}>地球</text>
    <circle cx={216} cy={94} r={5} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={208} y={114} fill={TEXT_DARK} fontSize={11}>月球</text>
    {/* 外侧肾形逆行轨道与内侧绕月轨道 */}
    <path d="M126,94 C132,74 108,34 156,24 C236,12 268,54 268,94 C268,134 236,176 156,164 C108,154 132,114 126,94 Z" fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
    <ellipse cx={212} cy={94} rx={22} ry={34} fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* M、N 点 */}
    <circle cx={126} cy={94} r={3} fill={COLOR_ACCENT} />
    <text x={128} y={84} fill={TEXT_DARK} fontSize={12} fontStyle="italic">M</text>
    <circle cx={190} cy={94} r={3} fill={COLOR_ACCENT} />
    <text x={176} y={108} fill={TEXT_DARK} fontSize={12} fontStyle="italic">N</text>
  </DiagramFrame>
)

/** 2026 江苏第 8 题：肥皂泡顶部同心彩色环纹 */
export const Prob2026Jiangsu08Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={320} height={150} title="2026 江苏第 8 题题干示意图" maxWidth="max-w-[330px]">
    {/* 半球冠轮廓 */}
    <path d="M40,126 A120,104 0 0 1 280,126" fill={colors.neutral[100]} stroke={STROKE_SUB} strokeWidth={1.6} />
    {/* 顶部同心干涉环纹 */}
    <ellipse cx={160} cy={38} rx={36} ry={14} fill="none" stroke={colors.primary[400]} strokeWidth={2} />
    <ellipse cx={160} cy={38} rx={26} ry={10} fill="none" stroke={colors.success[500]} strokeWidth={2} />
    <ellipse cx={160} cy={38} rx={16} ry={6.5} fill="none" stroke={colors.accent[500]} strokeWidth={2} />
    <ellipse cx={160} cy={38} rx={7} ry={3} fill="none" stroke={COLOR_ACCENT} strokeWidth={1.8} />
    <line x1={186} y1={32} x2={220} y2={18} stroke={STROKE_MAIN} strokeWidth={1.3} />
    <text x={224} y={22} fill={TEXT_DARK} fontSize={12}>环纹</text>
  </DiagramFrame>
)

/** 2026 江苏第 9 题：汽车挡风玻璃反光对比甲/乙 */
export const Prob2026Jiangsu09Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={380} height={140} title="2026 江苏第 9 题题干示意图" maxWidth="max-w-[390px]">
    {/* 甲：强反光 */}
    <g transform="translate(24, 16)">
      <rect x={0} y={0} width={140} height={90} rx={8} fill={colors.neutral[200]} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <polygon points="18,62 34,20 106,20 122,62" fill={colors.primary[100]} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <line x1={26} y1={58} x2={100} y2={24} stroke={colors.neutral[50]} strokeWidth={8} opacity={0.8} />
      <line x1={58} y1={60} x2={116} y2={30} stroke={colors.neutral[50]} strokeWidth={6} opacity={0.7} />
      <text x={32} y={78} fill={TEXT_MUTED} fontSize={10}>玻璃强反光</text>
      <text x={62} y={110} fill={TEXT_DARK} fontSize={12} fontWeight={600}>甲</text>
    </g>
    {/* 乙：消除眩光看清车内 */}
    <g transform="translate(216, 16)">
      <rect x={0} y={0} width={140} height={90} rx={8} fill={colors.neutral[200]} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <polygon points="18,62 34,20 106,20 122,62" fill={colors.neutral[700]} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <rect x={44} y={36} width={24} height={18} rx={3} fill={colors.neutral[400]} />
      <circle cx={90} cy={40} r={8} fill={colors.neutral[400]} />
      <text x={36} y={78} fill={TEXT_MUTED} fontSize={10}>车内清晰</text>
      <text x={62} y={110} fill={TEXT_DARK} fontSize={12} fontWeight={600}>乙</text>
    </g>
  </DiagramFrame>
)

/** 2026 江苏第 11 题：圆内接正方形 abcd 与外切正方形 efgh */
export const Prob2026Jiangsu11Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={260} height={220} title="2026 江苏第 11 题题干示意图" maxWidth="max-w-[260px]">
    {/* 圆 */}
    <circle cx={130} cy={110} r={62} fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <circle cx={130} cy={110} r={2.8} fill={TEXT_DARK} />
    {/* 外切菱形/正方形 efgh（顶点在上下左右 87.7 px） */}
    <polygon points="130,22 218,110 130,198 42,110" fill="none" stroke={STROKE_MAIN} strokeWidth={1.5} strokeDasharray="4 3" />
    {/* 内接正方形 abcd */}
    <rect x={86} y={66} width={88} height={88} fill="none" stroke={COLOR_VEL} strokeWidth={1.7} strokeDasharray="5 3" />
    <polygon points="134,66 125,62 125,70" fill={COLOR_VEL} />
    {/* 顶点标注 */}
    <text x={72} y={64} fill={TEXT_DARK} fontSize={12} fontStyle="italic">a</text>
    <text x={178} y={64} fill={TEXT_DARK} fontSize={12} fontStyle="italic">b</text>
    <text x={178} y={162} fill={TEXT_DARK} fontSize={12} fontStyle="italic">c</text>
    <text x={72} y={162} fill={TEXT_DARK} fontSize={12} fontStyle="italic">d</text>
    <text x={28} y={114} fill={TEXT_DARK} fontSize={12} fontStyle="italic">e</text>
    <text x={126} y={14} fill={TEXT_DARK} fontSize={12} fontStyle="italic">f</text>
    <text x={224} y={114} fill={TEXT_DARK} fontSize={12} fontStyle="italic">g</text>
    <text x={126} y={214} fill={TEXT_DARK} fontSize={12} fontStyle="italic">h</text>
  </DiagramFrame>
)

/** 2026 江苏第 12 题：电容器充电实验（图 1~图 4） */
export const Prob2026Jiangsu12Diagram: React.FC<ProblemDiagramProps> = () => {
  const dots: Array<[number, number]> = [
    [6, 10], [10, 72], [14, 48], [18, 56], [22, 52],
    [28, 56], [34, 59], [42, 62], [52, 66], [62, 70], [72, 74], [84, 78], [96, 82], [108, 86],
  ]

  return (
    <DiagramFrame width={540} height={225} title="2026 江苏第 12 题题干示意图">
      {/* 图 1：RC 充放电双掷开关电路 */}
      <g transform="translate(18, 18)">
        <polyline points="0,84 0,14 48,14" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        <circle cx={62} cy={14} r={12} fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={57} y={18} fill={TEXT_DARK} fontSize={12}>A</text>
        <polyline points="74,14 148,14 148,38" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        <rect x={142} y={38} width={12} height={26} fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={158} y={55} fill={TEXT_DARK} fontSize={11}>R₀</text>
        <polyline points="148,64 148,84 106,84" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        {/* 电阻箱 R */}
        <rect x={-6} y={38} width={12} height={26} fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        <line x1={-10} y1={62} x2={10} y2={38} stroke={STROKE_MAIN} strokeWidth={1.2} />
        <text x={10} y={55} fill={TEXT_DARK} fontSize={11} fontStyle="italic">R</text>
        {/* 电容 C 与开关 S */}
        <line x1={96} y1={14} x2={96} y2={36} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <line x1={84} y1={36} x2={108} y2={36} stroke={STROKE_MAIN} strokeWidth={1.8} />
        <line x1={84} y1={43} x2={108} y2={43} stroke={STROKE_MAIN} strokeWidth={1.8} />
        <text x={70} y={44} fill={TEXT_DARK} fontSize={11} fontStyle="italic">C</text>
        <line x1={96} y1={43} x2={96} y2={62} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <line x1={96} y1={62} x2={96} y2={80} stroke={STROKE_MAIN} strokeWidth={1.5} />
        <text x={102} y={66} fill={TEXT_DARK} fontSize={10}>S</text>
        <text x={80} y={84} fill={TEXT_DARK} fontSize={10}>1</text>
        <text x={108} y={84} fill={TEXT_DARK} fontSize={10}>2</text>
        {/* 电源 E */}
        <line x1={0} y1={84} x2={44} y2={84} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <line x1={44} y1={74} x2={44} y2={94} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <line x1={50} y1={79} x2={50} y2={89} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <text x={42} y={68} fill={TEXT_DARK} fontSize={11} fontStyle="italic">E</text>
        <line x1={50} y1={84} x2={86} y2={84} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={64} y={114} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 1</text>
      </g>

      {/* 图 2：电解电容器铭牌 */}
      <g transform="translate(216, 28)">
        <rect x={0} y={16} width={96} height={42} rx={8} fill={colors.neutral[700]} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={8} y={42} fill={colors.neutral[50]} fontSize={11} fontWeight={600}>10V 1000μF</text>
        <line x1={96} y1={28} x2={122} y2={28} stroke={STROKE_SUB} strokeWidth={2.2} />
        <line x1={96} y1={46} x2={116} y2={46} stroke={STROKE_SUB} strokeWidth={2.2} />
        <text x={42} y={98} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 2</text>
      </g>

      {/* 图 3：单刀双掷开关接线柱示意图 */}
      <g transform="translate(366, 26)">
        <rect x={8} y={48} width={120} height={26} rx={4} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <circle cx={32} cy={61} r={5} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.5} />
        <text x={28} y={42} fill={TEXT_DARK} fontSize={12} fontStyle="italic">b</text>
        <circle cx={68} cy={61} r={5} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.5} />
        <text x={64} y={42} fill={TEXT_DARK} fontSize={12} fontStyle="italic">c</text>
        <circle cx={104} cy={61} r={5} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.5} />
        <text x={100} y={42} fill={TEXT_DARK} fontSize={12} fontStyle="italic">d</text>
        {/* 悬空导线 a */}
        <path d="M18,16 Q42,10 62,28" fill="none" stroke={COLOR_ACCENT} strokeWidth={1.8} />
        <circle cx={62} cy={28} r={2.5} fill={COLOR_ACCENT} />
        <text x={68} y={24} fill={COLOR_ACCENT} fontSize={12} fontStyle="italic">a</text>
        <text x={52} y={102} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 3</text>
      </g>

      {/* 图 4：i-t 散点图 */}
      <g transform="translate(184, 108)">
        <line x1={0} y1={96} x2={132} y2={96} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <polygon points="138,96 129,92 129,100" fill={STROKE_MAIN} />
        <line x1={0} y1={96} x2={0} y2={2} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <polygon points="0,-4 -4,5 4,5" fill={STROKE_MAIN} />
        <text x={-12} y={10} fill={TEXT_DARK} fontSize={12} fontStyle="italic">i</text>
        <text x={128} y={108} fill={TEXT_DARK} fontSize={12} fontStyle="italic">t</text>
        <text x={-12} y={106} fill={TEXT_DARK} fontSize={10}>O</text>
        <line x1={28} y1={56} x2={28} y2={96} stroke={STROKE_DASH} strokeWidth={1} strokeDasharray="3 2" />
        <text x={22} y={108} fill={TEXT_DARK} fontSize={10}>t₀</text>
        {dots.map(([x, y], idx) => (
          <circle key={idx} cx={x} cy={y} r={2} fill={TEXT_DARK} />
        ))}
        <text x={162} y={88} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 4</text>
      </g>
    </DiagramFrame>
  )
}

/** 2026 江苏第 14 题：拱形桥最高点汽车 */
export const Prob2026Jiangsu14Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={420} height={100} title="2026 江苏第 14 题题干示意图" maxWidth="max-w-[430px]">
    {/* 拱桥外弧 */}
    <path d="M24,78 Q210,16 396,78" fill="none" stroke={STROKE_MAIN} strokeWidth={2.2} />
    <path d="M36,78 Q210,28 384,78" fill="none" stroke={STROKE_SUB} strokeWidth={1.4} />
    <line x1={20} y1={78} x2={60} y2={78} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={360} y1={78} x2={400} y2={78} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* 拱桥桁架斜撑 */}
    {[70, 98, 126, 154, 182, 210, 238, 266, 294, 322, 350].map((x) => (
      <line key={x} x1={x} y1={72 - Math.abs(x - 210) * 0.14} x2={x - 10} y2={78} stroke={STROKE_DASH} strokeWidth={1.1} />
    ))}
    {/* 最高点汽车 */}
    <rect x={192} y={36} width={36} height={10} rx={3} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <path d="M198,36 L203,28 L217,28 L222,36 Z" fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.2} />
    <circle cx={200} cy={47} r={3.5} fill={TEXT_DARK} />
    <circle cx={220} cy={47} r={3.5} fill={TEXT_DARK} />
  </DiagramFrame>
)

/** 2026 江苏第 15 题：高压输电线巡检机器人（悬浮线圈 + 驱动线圈） */
export const Prob2026Jiangsu15Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={420} height={180} title="2026 江苏第 15 题题干示意图" maxWidth="max-w-[430px]">
    {/* 磁场区域 × */}
    <rect x={54} y={34} width={286} height={114} fill={colors.primary[50]} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    {[78, 118, 158, 198, 238, 278, 318].map((x) =>
      [54, 92, 130].map((y) => (
        <g key={`${x}-${y}`} stroke={COLOR_FIELD} strokeWidth={1.1}>
          <line x1={x - 3} y1={y - 3} x2={x + 3} y2={y + 3} />
          <line x1={x - 3} y1={y + 3} x2={x + 3} y2={y - 3} />
        </g>
      )),
    )}
    {/* 悬浮线圈 abcd */}
    <rect x={86} y={76} width={72} height={46} fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <rect x={82} y={116} width={80} height={10} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.3} />
    <text x={80} y={24} fill={TEXT_DARK} fontSize={11}>悬浮线圈</text>
    <text x={72} y={124} fill={TEXT_DARK} fontSize={10}>a</text>
    <text x={162} y={124} fill={TEXT_DARK} fontSize={10}>b</text>
    <text x={162} y={74} fill={TEXT_DARK} fontSize={10}>c</text>
    <text x={72} y={74} fill={TEXT_DARK} fontSize={10}>d</text>
    <text x={20} y={114} fill={TEXT_DARK} fontSize={10}>铁芯</text>
    <line x1={44} y1={112} x2={82} y2={120} stroke={STROKE_SUB} strokeWidth={1} />
    {/* 驱动线圈 a'b'c'd' */}
    <rect x={232} y={76} width={72} height={46} fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <rect x={298} y={72} width={10} height={54} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.3} />
    <text x={236} y={24} fill={TEXT_DARK} fontSize={11}>驱动线圈</text>
    <text x={312} y={124} fill={TEXT_DARK} fontSize={10}>a′</text>
    <text x={312} y={76} fill={TEXT_DARK} fontSize={10}>b′</text>
    <text x={218} y={76} fill={TEXT_DARK} fontSize={10}>c′</text>
    <text x={218} y={124} fill={TEXT_DARK} fontSize={10}>d′</text>
    <text x={346} y={56} fill={TEXT_DARK} fontSize={10}>铁芯</text>
    <line x1={344} y1={54} x2={308} y2={78} stroke={STROKE_SUB} strokeWidth={1} />
    {/* 机器人运动方向箭头 */}
    <line x1={346} y1={98} x2={394} y2={98} stroke={COLOR_VEL} strokeWidth={1.8} />
    <polygon points="400,98 391,94 391,102" fill={COLOR_VEL} />
    <text x={346} y={114} fill={TEXT_DARK} fontSize={10}>运动方向</text>
    {/* 高压长直导线 A */}
    <line x1={32} y1={156} x2={360} y2={156} stroke={STROKE_MAIN} strokeWidth={2.5} strokeDasharray="6 3" />
    <text x={148} y={174} fill={TEXT_DARK} fontSize={11}>高压长直导线 A</text>
  </DiagramFrame>
)

/** 2026 江苏第 16 题：双平行细杆双弹簧三球与入射球 B */
export const Prob2026Jiangsu16Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={380} height={160} title="2026 江苏第 16 题题干示意图" maxWidth="max-w-[390px]">
    {/* 两平行光滑细杆 */}
    <line x1={36} y1={34} x2={344} y2={34} stroke={STROKE_MAIN} strokeWidth={2.4} />
    <line x1={36} y1={126} x2={344} y2={126} stroke={STROKE_MAIN} strokeWidth={2.4} />
    {/* 上下两弹簧 */}
    <path d="M214,34 L208,42 L220,48 L208,54 L220,60 L208,66 L214,72" fill="none" stroke={STROKE_MAIN} strokeWidth={1.5} />
    <path d="M214,88 L208,94 L220,100 L208,106 L220,112 L208,118 L214,126" fill="none" stroke={STROKE_MAIN} strokeWidth={1.5} />
    {/* A1, A2, A */}
    <circle cx={214} cy={34} r={7.5} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={208} y={20} fill={TEXT_DARK} fontSize={12}>A₁</text>
    <circle cx={214} cy={126} r={7.5} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={208} y={150} fill={TEXT_DARK} fontSize={12}>A₂</text>
    <circle cx={214} cy={80} r={8.5} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={228} y={84} fill={TEXT_DARK} fontSize={12} fontStyle="italic">A</text>
    {/* 入射球 B 与 v₀ */}
    <circle cx={102} cy={80} r={9.5} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={97} y={106} fill={TEXT_DARK} fontSize={12} fontStyle="italic">B</text>
    <line x1={114} y1={80} x2={156} y2={80} stroke={COLOR_VEL} strokeWidth={2} />
    <polygon points="162,80 153,76 153,84" fill={COLOR_VEL} />
    <text x={132} y={70} fill={COLOR_VEL} fontSize={12} fontStyle="italic">v₀</text>
  </DiagramFrame>
)
