/**
 * @file src/components/Physics/ProblemDiagrams/Gaokao2025HunanGuangdongDiagrams.tsx
 * @description 2025 年湖南卷（13 幅）与广东卷（12 幅）纯净题干态矢量示意图（不含任何解题受力分解/轨迹辅助线/答案标记）。
 * 严格遵守项目规范：零硬编码 hex 颜色、零手写 SVG marker 标签、零裸数字 style fontSize。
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
const FILL_SOFT = colors.neutral[100]
const TEXT_DARK = colors.neutral[800]
const TEXT_MUTED = colors.neutral[600]
const COLOR_VEL = PHYSICS_COLORS.velocity
const COLOR_FIELD = PHYSICS_COLORS.magneticField
const COLOR_FORCE = colors.danger[600]
const COLOR_ACC = colors.primary[600]

function DiagramFrame({
  width,
  height,
  title,
  maxWidth = 'max-w-[540px]',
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

function ArrowHead({
  x,
  y,
  angleDeg,
  color = STROKE_MAIN,
  size = 6,
}: {
  x: number
  y: number
  angleDeg: number
  color?: string
  size?: number
}) {
  return (
    <polygon
      points={`0,0 ${-size * 1.4},${-size * 0.6} ${-size * 1.4},${size * 0.6}`}
      fill={color}
      transform={`translate(${x},${y}) rotate(${angleDeg})`}
    />
  )
}

function GroundHatch({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  const ticks: number[] = []
  for (let x = x1; x <= x2 - 6; x += 8) ticks.push(x)
  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={STROKE_MAIN} strokeWidth={1.6} />
      {ticks.map((x) => (
        <line
          key={x}
          x1={x + 4}
          y1={y}
          x2={x}
          y2={y + 6}
          stroke={STROKE_SUB}
          strokeWidth={1.1}
        />
      ))}
    </g>
  )
}

function WallHatch({ x, y1, y2, side }: { x: number; y1: number; y2: number; side: 'left' | 'right' }) {
  const ticks: number[] = []
  for (let y = y1; y <= y2 - 6; y += 8) ticks.push(y)
  const dir = side === 'left' ? -1 : 1
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2} stroke={STROKE_MAIN} strokeWidth={1.6} />
      {ticks.map((y) => (
        <line
          key={y}
          x1={x}
          y1={y}
          x2={x + dir * 6}
          y2={y + 5}
          stroke={STROKE_SUB}
          strokeWidth={1.1}
        />
      ))}
    </g>
  )
}

function InductorCoil({ x, y1, y2, loops = 5, side = 'left' }: { x: number; y1: number; y2: number; loops?: number; side?: 'left' | 'right' }) {
  const h = (y2 - y1) / loops
  const dir = side === 'left' ? -1 : 1
  let d = `M ${x} ${y1}`
  for (let i = 0; i < loops; i++) {
    const yc1 = y1 + i * h + h * 0.25
    const yc2 = y1 + i * h + h * 0.75
    const ye = y1 + (i + 1) * h
    d += ` C ${x + dir * 10} ${yc1}, ${x + dir * 10} ${yc2}, ${x} ${ye}`
  }
  return <path d={d} fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
}

/* ──────────────────────── 2025 湖南卷（13 幅） ──────────────────────── */

/** 2025 湖南第 2 题：物块沿固定光滑斜面上滑及四个候选图像 */
export const Prob2025Hunan02Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={480} height={240} title="2025 湖南第 2 题题干示意图">
    {/* 斜面示意图 */}
    <g transform="translate(150, 12)">
      <line x1={25} y1={90} x2={155} y2={16} stroke={STROKE_MAIN} strokeWidth={2} />
      <GroundHatch x1={15} x2={165} y={90} />
      <g transform="translate(46, 68) rotate(-29.6)">
        <rect x={-12} y={-10} width={24} height={14} rx={2} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.4} />
      </g>
      <line x1={40} y1={52} x2={68} y2={36} stroke={COLOR_VEL} strokeWidth={1.8} />
      <ArrowHead x={71} y={34} angleDeg={-30} color={COLOR_VEL} size={4.5} />
    </g>
    {/* A: v_x - x 直线下降 */}
    <g transform="translate(20, 132)">
      <line x1={20} y1={72} x2={92} y2={72} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <ArrowHead x={95} y={72} angleDeg={0} size={3.5} />
      <line x1={20} y1={72} x2={20} y2={14} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <ArrowHead x={20} y={10} angleDeg={-90} size={3.5} />
      <line x1={20} y1={24} x2={80} y2={72} stroke={COLOR_VEL} strokeWidth={2} />
      <text x={24} y={18} fill={TEXT_DARK} fontSize={11} fontStyle="italic">vₓ</text>
      <text x={86} y={84} fill={TEXT_DARK} fontSize={11} fontStyle="italic">x</text>
      <text x={8} y={80} fill={TEXT_DARK} fontSize={11}>O</text>
      <text x={50} y={98} fill={TEXT_DARK} fontSize={12} fontWeight={600} textAnchor="middle">A</text>
    </g>
    {/* B: v_x - x 过原点上升直线 */}
    <g transform="translate(135, 132)">
      <line x1={20} y1={72} x2={92} y2={72} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <ArrowHead x={95} y={72} angleDeg={0} size={3.5} />
      <line x1={20} y1={72} x2={20} y2={14} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <ArrowHead x={20} y={10} angleDeg={-90} size={3.5} />
      <line x1={20} y1={72} x2={80} y2={24} stroke={COLOR_VEL} strokeWidth={2} />
      <text x={24} y={18} fill={TEXT_DARK} fontSize={11} fontStyle="italic">vₓ</text>
      <text x={86} y={84} fill={TEXT_DARK} fontSize={11} fontStyle="italic">x</text>
      <text x={8} y={80} fill={TEXT_DARK} fontSize={11}>O</text>
      <text x={50} y={98} fill={TEXT_DARK} fontSize={12} fontWeight={600} textAnchor="middle">B</text>
    </g>
    {/* C: v_y - y 上凸抛物线下降 */}
    <g transform="translate(250, 132)">
      <line x1={20} y1={72} x2={92} y2={72} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <ArrowHead x={95} y={72} angleDeg={0} size={3.5} />
      <line x1={20} y1={72} x2={20} y2={14} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <ArrowHead x={20} y={10} angleDeg={-90} size={3.5} />
      <path d="M 20 26 Q 68 28 78 72" fill="none" stroke={COLOR_VEL} strokeWidth={2} />
      <text x={24} y={18} fill={TEXT_DARK} fontSize={11} fontStyle="italic">vᵧ</text>
      <text x={86} y={84} fill={TEXT_DARK} fontSize={11} fontStyle="italic">y</text>
      <text x={8} y={80} fill={TEXT_DARK} fontSize={11}>O</text>
      <text x={50} y={98} fill={TEXT_DARK} fontSize={12} fontWeight={600} textAnchor="middle">C</text>
    </g>
    {/* D: v_y - y 直线下降 */}
    <g transform="translate(365, 132)">
      <line x1={20} y1={72} x2={92} y2={72} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <ArrowHead x={95} y={72} angleDeg={0} size={3.5} />
      <line x1={20} y1={72} x2={20} y2={14} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <ArrowHead x={20} y={10} angleDeg={-90} size={3.5} />
      <line x1={20} y1={24} x2={80} y2={72} stroke={COLOR_VEL} strokeWidth={2} />
      <text x={24} y={18} fill={TEXT_DARK} fontSize={11} fontStyle="italic">vᵧ</text>
      <text x={86} y={84} fill={TEXT_DARK} fontSize={11} fontStyle="italic">y</text>
      <text x={8} y={80} fill={TEXT_DARK} fontSize={11}>O</text>
      <text x={50} y={98} fill={TEXT_DARK} fontSize={12} fontWeight={600} textAnchor="middle">D</text>
    </g>
  </DiagramFrame>
)

/** 2025 湖南第 3 题：半圆柱体透明介质横截面 ABC */
export const Prob2025Hunan03Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={320} height={190} title="2025 湖南第 3 题题干示意图" maxWidth="max-w-[340px]">
    {/* 半圆 */}
    <path d="M 90 70 A 80 80 0 0 0 250 70 Z" fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.8} />
    {/* 法线 */}
    <line x1={90} y1={24} x2={90} y2={145} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    {/* 入射光线 */}
    <line x1={42} y1={36} x2={90} y2={70} stroke={COLOR_FORCE} strokeWidth={1.8} />
    <ArrowHead x={70} y={56} angleDeg={35} color={COLOR_FORCE} size={4.5} />
    {/* 角度 θ */}
    <path d="M 90 50 A 20 20 0 0 0 74 58" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={72} y={48} fill={TEXT_DARK} fontSize={12} fontStyle="italic">θ</text>
    {/* 标注 */}
    <text x={96} y={65} fill={TEXT_DARK} fontSize={13} fontStyle="italic">A</text>
    <text x={166} y={168} fill={TEXT_DARK} fontSize={13} fontStyle="italic">B</text>
    <text x={252} y={66} fill={TEXT_DARK} fontSize={13} fontStyle="italic">C</text>
    <text x={198} y={58} fill={TEXT_MUTED} fontSize={12}>真空</text>
    <text x={198} y={92} fill={TEXT_DARK} fontSize={12}>介质</text>
  </DiagramFrame>
)

/** 2025 湖南第 5 题：两带电小球 A、B 平衡（轻绳 60°、连线与绳 30°、固定水平轻杆） */
export const Prob2025Hunan05Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={320} height={220} title="2025 湖南第 5 题题干示意图" maxWidth="max-w-[340px]">
    {/* 左右墙 */}
    <WallHatch x={70} y1={50} y2={200} side="left" />
    <WallHatch x={250} y1={24} y2={130} side="right" />
    {/* 轻绳与墙连接 */}
    <line x1={70} y1={145} x2={132} y2={109} stroke={STROKE_MAIN} strokeWidth={1.8} />
    {/* AB 连线虚线 */}
    <line x1={108} y1={150} x2={192} y2={38} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    {/* 水平轻杆 */}
    <line x1={165} y1={74} x2={250} y2={74} stroke={STROKE_MAIN} strokeWidth={3} />
    {/* 角度标注 */}
    <path d="M 70 120 A 25 25 0 0 1 92 132" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={78} y={114} fill={TEXT_DARK} fontSize={11}>60°</text>
    <path d="M 102 126 A 36 36 0 0 1 114 142" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={96} y={154} fill={TEXT_DARK} fontSize={11}>30°</text>
    {/* 小球 A, B */}
    <circle cx={136} cy={107} r={6} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={118} y={102} fill={TEXT_DARK} fontSize={12} fontWeight={600}>A</text>
    <circle cx={165} cy={74} r={6} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={174} y={92} fill={TEXT_DARK} fontSize={12} fontWeight={600}>B</text>
  </DiagramFrame>
)

/** 2025 湖南第 6 题：理想变压器原线圈串联档位电阻调光电路 */
export const Prob2025Hunan06Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={360} height={190} title="2025 湖南第 6 题题干示意图" maxWidth="max-w-[380px]">
    {/* 交流电源与开关 S */}
    <line x1={40} y1={52} x2={40} y2={112} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={40} cy={82} r={14} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <path d="M 32 82 Q 36 74 40 82 T 48 82" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
    <line x1={40} y1={52} x2={82} y2={52} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={82} y1={52} x2={82} y2={112} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={82} cy={72} r={2.5} fill={STROKE_MAIN} />
    <circle cx={82} cy={92} r={2.5} fill={STROKE_MAIN} />
    <line x1={82} y1={92} x2={72} y2={70} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={60} y={84} fill={TEXT_DARK} fontSize={12} fontStyle="italic">S</text>
    {/* 档位 a, b, c 与电阻 R */}
    <line x1={40} y1={112} x2={82} y2={112} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={82} y1={112} x2={132} y2={112} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* a */}
    <line x1={108} y1={34} x2={132} y2={34} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={112} y={28} fill={TEXT_DARK} fontSize={11} fontStyle="italic">a</text>
    {/* b */}
    <line x1={108} y1={84} x2={132} y2={84} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={112} y={78} fill={TEXT_DARK} fontSize={11} fontStyle="italic">b</text>
    {/* c */}
    <line x1={108} y1={138} x2={132} y2={138} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={112} y={132} fill={TEXT_DARK} fontSize={11} fontStyle="italic">c</text>
    {/* 竖直电阻串 */}
    <line x1={132} y1={34} x2={132} y2={138} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <rect x={126} y={44} width={12} height={28} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={144} y={62} fill={TEXT_DARK} fontSize={11} fontStyle="italic">R</text>
    <rect x={126} y={96} width={12} height={28} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={144} y={114} fill={TEXT_DARK} fontSize={11} fontStyle="italic">R</text>
    {/* 底部水平电阻 */}
    <line x1={132} y1={138} x2={228} y2={138} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <rect x={156} y={132} width={30} height={12} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={167} y={126} fill={TEXT_DARK} fontSize={11} fontStyle="italic">R</text>
    {/* 顶部至原线圈 */}
    <line x1={132} y1={34} x2={228} y2={34} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* 变压器铁芯与原副线圈 */}
    <InductorCoil x={228} y1={42} y2={130} loops={6} side="left" />
    <line x1={228} y1={34} x2={228} y2={42} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={228} y1={130} x2={228} y2={138} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={240} y1={40} x2={240} y2={132} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={246} y1={40} x2={246} y2={132} stroke={STROKE_MAIN} strokeWidth={2} />
    <InductorCoil x={258} y1={48} y2={124} loops={4} side="right" />
    <line x1={258} y1={34} x2={258} y2={48} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={258} y1={124} x2={258} y2={138} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* 副线圈接灯泡 L */}
    <line x1={258} y1={34} x2={312} y2={34} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={258} y1={138} x2={312} y2={138} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={312} y1={34} x2={312} y2={138} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={312} cy={86} r={12} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={304} y1={78} x2={320} y2={94} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <line x1={320} y1={78} x2={304} y2={94} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={328} y={90} fill={TEXT_DARK} fontSize={12}>L</text>
  </DiagramFrame>
)

/** 2025 湖南第 7 题：xy 平面双波源 A(0,0)、B(4,0) 与 C(0,3) */
export const Prob2025Hunan07Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={340} height={210} title="2025 湖南第 7 题题干示意图" maxWidth="max-w-[360px]">
    <line x1={55} y1={170} x2={295} y2={170} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <ArrowHead x={300} y={170} angleDeg={0} size={4.5} />
    <line x1={55} y1={170} x2={55} y2={24} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <ArrowHead x={55} y={18} angleDeg={-90} size={4.5} />
    <text x={286} y={190} fill={TEXT_DARK} fontSize={12} fontStyle="italic">x/m</text>
    <text x={64} y={28} fill={TEXT_DARK} fontSize={12} fontStyle="italic">y/m</text>
    <text x={42} y={185} fill={TEXT_DARK} fontSize={11}>0</text>
    {[1, 2, 3, 4, 5].map((x) => (
      <g key={`x-${x}`}>
        <line x1={55 + x * 42} y1={170} x2={55 + x * 42} y2={165} stroke={STROKE_MAIN} strokeWidth={1.2} />
        <text x={52 + x * 42} y={185} fill={TEXT_DARK} fontSize={11}>{x}</text>
      </g>
    ))}
    {[1, 2, 3, 4].map((y) => (
      <g key={`y-${y}`}>
        <line x1={55} y1={170 - y * 32} x2={60} y2={170 - y * 32} stroke={STROKE_MAIN} strokeWidth={1.2} />
        <text x={40} y={174 - y * 32} fill={TEXT_DARK} fontSize={11}>{y}</text>
      </g>
    ))}
    <line x1={55} y1={74} x2={223} y2={170} stroke={COLOR_ACC} strokeWidth={1.8} />
    <circle cx={55} cy={170} r={3.5} fill={colors.primary[600]} />
    <circle cx={223} cy={170} r={3.5} fill={colors.primary[600]} />
    <circle cx={55} cy={74} r={3.5} fill={colors.accent[600]} />
    <text x={62} y={162} fill={TEXT_DARK} fontSize={12} fontStyle="italic" fontWeight={600}>A</text>
    <text x={220} y={160} fill={TEXT_DARK} fontSize={12} fontStyle="italic" fontWeight={600}>B</text>
    <text x={64} y={72} fill={TEXT_DARK} fontSize={12} fontStyle="italic" fontWeight={600}>C</text>
  </DiagramFrame>
)

/** 2025 湖南第 8 题：xOy 平面匀强电场三点 O、A(d,0)、B(d, 3d/4) */
export const Prob2025Hunan08Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={320} height={190} title="2025 湖南第 8 题题干示意图" maxWidth="max-w-[340px]">
    <line x1={50} y1={150} x2={265} y2={150} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <ArrowHead x={270} y={150} angleDeg={0} size={4.5} />
    <line x1={70} y1={166} x2={70} y2={28} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <ArrowHead x={70} y={22} angleDeg={-90} size={4.5} />
    <text x={55} y={166} fill={TEXT_DARK} fontSize={12} fontStyle="italic">O</text>
    <text x={264} y={168} fill={TEXT_DARK} fontSize={12} fontStyle="italic">x</text>
    <text x={78} y={32} fill={TEXT_DARK} fontSize={12} fontStyle="italic">y</text>
    <line x1={70} y1={66} x2={182} y2={66} stroke={STROKE_DASH} strokeWidth={1.3} strokeDasharray="4 3" />
    <line x1={182} y1={66} x2={182} y2={150} stroke={STROKE_DASH} strokeWidth={1.3} strokeDasharray="4 3" />
    <circle cx={182} cy={150} r={3.5} fill={colors.primary[600]} />
    <circle cx={182} cy={66} r={3.5} fill={colors.primary[600]} />
    <text x={165} y={168} fill={TEXT_DARK} fontSize={12} fontStyle="italic">A(d, 0)</text>
    <text x={190} y={70} fill={TEXT_DARK} fontSize={12} fontStyle="italic">B(d, 3d/4)</text>
  </DiagramFrame>
)

/** 2025 湖南第 9 题：抛物线光滑导轨切割竖直向上匀强磁场 */
export const Prob2025Hunan09Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={340} height={210} title="2025 湖南第 9 题题干示意图" maxWidth="max-w-[360px]">
    {/* 磁场点 */}
    {[85, 130, 175, 220, 265].map((x) =>
      [42, 74, 106, 138, 170].map((y) => (
        <circle key={`d-${x}-${y}`} cx={x} cy={y} r={2} fill={COLOR_FIELD} />
      ))
    )}
    <text x={242} y={56} fill={COLOR_FIELD} fontSize={13} fontStyle="italic" fontWeight={600}>B</text>
    {/* 坐标轴 */}
    <line x1={55} y1={106} x2={290} y2={106} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <ArrowHead x={295} y={106} angleDeg={0} size={4.2} />
    <line x1={70} y1={190} x2={70} y2={24} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <ArrowHead x={70} y={18} angleDeg={-90} size={4.2} />
    <text x={55} y={118} fill={TEXT_DARK} fontSize={12} fontStyle="italic">O</text>
    <text x={286} y={122} fill={TEXT_DARK} fontSize={12} fontStyle="italic">x</text>
    <text x={78} y={28} fill={TEXT_DARK} fontSize={12} fontStyle="italic">y</text>
    {/* 抛物线导轨 */}
    <path d="M 272 52 Q 70 106 272 160" fill="none" stroke={STROKE_MAIN} strokeWidth={2.2} />
    {/* 初始金属杆与右侧某时刻金属杆 */}
    <rect x={67} y={32} width={6} height={148} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.3} />
    <rect x={162} y={32} width={6} height={148} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.3} />
    {/* 初速度 v0 */}
    <line x1={74} y1={94} x2={122} y2={94} stroke={COLOR_VEL} strokeWidth={1.8} />
    <ArrowHead x={125} y={94} angleDeg={0} color={COLOR_VEL} size={4.5} />
    <text x={96} y={88} fill={COLOR_VEL} fontSize={12} fontStyle="italic">v₀</text>
  </DiagramFrame>
)

/** 2025 湖南第 10 题：爆炸能量测量装置 */
export const Prob2025Hunan10Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={420} height={190} title="2025 湖南第 10 题题干示意图">
    {/* 装载台 */}
    <rect x={58} y={62} width={28} height={66} fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={72} y={84} fill={TEXT_DARK} fontSize={10} textAnchor="middle">装</text>
    <text x={72} y={98} fill={TEXT_DARK} fontSize={10} textAnchor="middle">载</text>
    <text x={72} y={112} fill={TEXT_DARK} fontSize={10} textAnchor="middle">台</text>
    {/* 圆筒与 A, B */}
    <rect x={50} y={40} width={44} height={22} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={72} y={55} fill={TEXT_DARK} fontSize={10} textAnchor="middle">圆筒</text>
    <rect x={36} y={41} width={14} height={20} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={30} y={36} fill={TEXT_DARK} fontSize={11} fontStyle="italic">A</text>
    <rect x={94} y={41} width={14} height={20} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={100} y={36} fill={TEXT_DARK} fontSize={11} fontStyle="italic">B</text>
    <line x1={43} y1={34} x2={22} y2={34} stroke={COLOR_VEL} strokeWidth={1.4} />
    <ArrowHead x={19} y={34} angleDeg={180} color={COLOR_VEL} size={3.5} />
    <line x1={101} y1={34} x2={122} y2={34} stroke={COLOR_VEL} strokeWidth={1.4} />
    <ArrowHead x={125} y={34} angleDeg={0} color={COLOR_VEL} size={3.5} />
    {/* 滑轨与 C(D) */}
    <rect x={124} y={62} width={172} height={10} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={208} y={88} fill={TEXT_DARK} fontSize={11}>滑轨</text>
    <rect x={136} y={41} width={28} height={21} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.4} strokeDasharray="3 2" />
    <text x={136} y={34} fill={TEXT_DARK} fontSize={11} fontStyle="italic">C(D)</text>
    {/* s1 标注 */}
    <line x1={150} y1={98} x2={282} y2={98} stroke={STROKE_SUB} strokeWidth={1.2} />
    <ArrowHead x={150} y={98} angleDeg={180} color={STROKE_SUB} size={3.5} />
    <ArrowHead x={282} y={98} angleDeg={0} color={STROKE_SUB} size={3.5} />
    <text x={216} y={114} fill={TEXT_DARK} fontSize={11} fontStyle="italic" textAnchor="middle">s₁</text>
    {/* 抛出虚线与落地 */}
    <line x1={296} y1={148} x2={296} y2={62} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="3 3" />
    <GroundHatch x1={18} x2={398} y={148} />
    <path d="M 284 52 Q 345 52 368 148" fill="none" stroke={COLOR_VEL} strokeWidth={1.6} strokeDasharray="4 3" />
    {/* h 标注 */}
    <line x1={304} y1={62} x2={304} y2={148} stroke={STROKE_SUB} strokeWidth={1.2} />
    <ArrowHead x={304} y={62} angleDeg={-90} color={STROKE_SUB} size={3.5} />
    <ArrowHead x={304} y={148} angleDeg={90} color={STROKE_SUB} size={3.5} />
    <text x={314} y={110} fill={TEXT_DARK} fontSize={11} fontStyle="italic">h</text>
    {/* s2 标注 */}
    <line x1={296} y1={164} x2={368} y2={164} stroke={STROKE_SUB} strokeWidth={1.2} />
    <ArrowHead x={296} y={164} angleDeg={180} color={STROKE_SUB} size={3.5} />
    <ArrowHead x={368} y={164} angleDeg={0} color={STROKE_SUB} size={3.5} />
    <text x={332} y={178} fill={TEXT_DARK} fontSize={11} fontStyle="italic" textAnchor="middle">s₂</text>
  </DiagramFrame>
)

/** 2025 湖南第 11 题：螺旋测微器（2.207 mm）与黏性液体频闪照片 */
export const Prob2025Hunan11Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={440} height={190} title="2025 湖南第 11 题题干示意图">
    {/* 图1 螺旋测微器读数示意图 */}
    <g transform="translate(24, 34)">
      <rect x={10} y={24} width={92} height={68} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <line x1={10} y1={58} x2={102} y2={58} stroke={STROKE_MAIN} strokeWidth={1.4} />
      {/* 0, 1, 2 mm 刻度 */}
      {[0, 1, 2].map((i) => (
        <line key={`m-${i}`} x1={24 + i * 24} y1={58} x2={24 + i * 24} y2={42} stroke={STROKE_MAIN} strokeWidth={1.3} />
      ))}
      <text x={24} y={38} fill={TEXT_DARK} fontSize={11} textAnchor="middle">0</text>
      {/* 半毫米刻度 0.5, 1.5 */}
      {[0.5, 1.5].map((i) => (
        <line key={`h-${i}`} x1={24 + i * 24} y1={58} x2={24 + i * 24} y2={70} stroke={STROKE_MAIN} strokeWidth={1.2} />
      ))}
      {/* 可动套筒 */}
      <rect x={102} y={10} width={70} height={96} rx={4} fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.6} />
      {[15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25].map((v) => {
        const y = 58 + (20.7 - v) * 6
        const isMajor = v % 5 === 0
        return (
          <g key={`k-${v}`}>
            <line x1={102} y1={y} x2={isMajor ? 128 : 118} y2={y} stroke={STROKE_MAIN} strokeWidth={1.2} />
            {isMajor && (
              <text x={134} y={y + 4} fill={TEXT_DARK} fontSize={11}>{v}</text>
            )}
          </g>
        )
      })}
      <text x={90} y={128} fill={TEXT_DARK} fontSize={12} fontWeight={600} textAnchor="middle">图 1</text>
    </g>
    {/* 图2 频闪位置 */}
    <g transform="translate(260, 14)">
      <rect x={16} y={12} width={136} height={138} rx={4} fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <text x={24} y={84} fill={TEXT_MUTED} fontSize={11}>黏性液体</text>
      {[
        { label: 'A', y: 28, val: '5.00' },
        { label: 'B', y: 54, val: '5.49' },
        { label: 'C', y: 80, val: '6.00' },
        { label: 'D', y: 106, val: '6.51' },
        { label: 'E', y: 132, val: '7.02' },
      ].map((pt) => (
        <g key={pt.label}>
          <text x={82} y={pt.y + 4} fill={TEXT_DARK} fontSize={11} fontStyle="italic">{pt.label}</text>
          <circle cx={98} cy={pt.y} r={3.5} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.2} />
          <line x1={102} y1={pt.y} x2={114} y2={pt.y} stroke={STROKE_SUB} strokeWidth={1} />
          <text x={118} y={pt.y + 4} fill={TEXT_DARK} fontSize={10}>{pt.val}</text>
        </g>
      ))}
      <text x={122} y={162} fill={TEXT_MUTED} fontSize={10} textAnchor="middle">单位：cm</text>
      <text x={68} y={166} fill={TEXT_DARK} fontSize={12} fontWeight={600} textAnchor="middle">图 2</text>
    </g>
  </DiagramFrame>
)

/** 2025 湖南第 12 题：导电水泥电阻率与报警电路（图1表盘/图3 ρ-F/图4报警电路） */
export const Prob2025Hunan12Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={480} height={190} title="2025 湖南第 12 题题干示意图">
    {/* 图1 欧姆表盘简图 */}
    <g transform="translate(18, 22)">
      <rect x={0} y={0} width={150} height={116} rx={8} fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <path d="M 18 82 A 64 64 0 0 1 132 82" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
      {[
        { label: '50', deg: -135 },
        { label: '20', deg: -108 },
        { label: '10', deg: -82 },
        { label: '5', deg: -58 },
        { label: '0', deg: -32 },
      ].map((t) => {
        const rad = (t.deg * Math.PI) / 180
        const x = 75 + 52 * Math.cos(rad)
        const y = 94 + 52 * Math.sin(rad)
        return <text key={t.label} x={x} y={y} fill={TEXT_DARK} fontSize={9} textAnchor="middle">{t.label}</text>
      })}
      {/* 指针指在 8 刻度 */}
      <line x1={75} y1={96} x2={86} y2={38} stroke={COLOR_FORCE} strokeWidth={1.8} />
      <text x={75} y={108} fill={TEXT_MUTED} fontSize={9} textAnchor="middle">Ω (×1k → 8kΩ)</text>
      <text x={75} y={136} fill={TEXT_DARK} fontSize={11} fontWeight={600} textAnchor="middle">图 1</text>
    </g>
    {/* 图3 ρ-F 图像 */}
    <g transform="translate(188, 22)">
      <line x1={22} y1={108} x2={122} y2={108} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <ArrowHead x={126} y={108} angleDeg={0} size={3.5} />
      <line x1={22} y1={108} x2={22} y2={16} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <ArrowHead x={22} y={12} angleDeg={-90} size={3.5} />
      <path d="M 22 28 Q 48 86 114 96" fill="none" stroke={COLOR_ACC} strokeWidth={2} />
      <text x={30} y={24} fill={TEXT_DARK} fontSize={11} fontStyle="italic">ρ</text>
      <text x={118} y={122} fill={TEXT_DARK} fontSize={11} fontStyle="italic">F</text>
      <text x={12} y={118} fill={TEXT_DARK} fontSize={10}>O</text>
      <text x={68} y={136} fill={TEXT_DARK} fontSize={11} fontWeight={600} textAnchor="middle">图 3</text>
    </g>
    {/* 图4 报警电路 */}
    <g transform="translate(328, 22)">
      <line x1={14} y1={28} x2={14} y2={98} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <line x1={14} y1={28} x2={52} y2={28} stroke={STROKE_MAIN} strokeWidth={1.4} />
      {/* 电源 */}
      <line x1={52} y1={18} x2={52} y2={38} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <line x1={58} y1={22} x2={58} y2={34} stroke={STROKE_MAIN} strokeWidth={2.4} />
      <text x={55} y={14} fill={TEXT_DARK} fontSize={10} textAnchor="middle">E</text>
      <line x1={58} y1={28} x2={132} y2={28} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <text x={94} y={22} fill={TEXT_DARK} fontSize={10} textAnchor="middle">S</text>
      <line x1={132} y1={28} x2={132} y2={98} stroke={STROKE_MAIN} strokeWidth={1.4} />
      {/* R1, R2 串联 */}
      <line x1={14} y1={98} x2={132} y2={98} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <rect x={28} y={92} width={30} height={12} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <text x={43} y={118} fill={TEXT_DARK} fontSize={10} textAnchor="middle">R₁</text>
      <rect x={78} y={92} width={30} height={12} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <text x={93} y={118} fill={TEXT_DARK} fontSize={10} textAnchor="middle">R₂</text>
      <line x1={93} y1={78} x2={93} y2={92} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <ArrowHead x={93} y={92} angleDeg={90} size={3} />
      <text x={72} y={136} fill={TEXT_DARK} fontSize={11} fontWeight={600} textAnchor="middle">图 4</text>
    </g>
  </DiagramFrame>
)

/** 2025 湖南第 13 题：细管液柱封闭空气柱竖直与水平放置 */
export const Prob2025Hunan13Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={380} height={210} title="2025 湖南第 13 题题干示意图">
    {/* 竖直放置 */}
    <rect x={68} y={24} width={22} height={158} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <rect x={69} y={56} width={20} height={44} fill={FILL_PLATE} />
    <text x={79} y={82} fill={TEXT_DARK} fontSize={11} fontStyle="italic" textAnchor="middle">h</text>
    <text x={79} y={145} fill={TEXT_MUTED} fontSize={11} fontStyle="italic" textAnchor="middle">L₁</text>
    <line x1={52} y1={56} x2={52} y2={100} stroke={STROKE_SUB} strokeWidth={1.2} />
    <ArrowHead x={52} y={56} angleDeg={-90} color={STROKE_SUB} size={3.5} />
    <ArrowHead x={52} y={100} angleDeg={90} color={STROKE_SUB} size={3.5} />
    <text x={42} y={82} fill={TEXT_DARK} fontSize={11} fontStyle="italic">h</text>
    {/* 水平放置 */}
    <rect x={165} y={158} width={170} height={22} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <rect x={258} y={159} width={44} height={20} fill={FILL_PLATE} />
    <text x={280} y={173} fill={TEXT_DARK} fontSize={11} fontStyle="italic" textAnchor="middle">h</text>
    <text x={212} y={173} fill={TEXT_MUTED} fontSize={11} fontStyle="italic" textAnchor="middle">L₂</text>
    <line x1={165} y1={142} x2={258} y2={142} stroke={STROKE_SUB} strokeWidth={1.2} />
    <ArrowHead x={165} y={142} angleDeg={180} color={STROKE_SUB} size={3.5} />
    <ArrowHead x={258} y={142} angleDeg={0} color={STROKE_SUB} size={3.5} />
    <text x={212} y={136} fill={TEXT_DARK} fontSize={11} fontStyle="italic" textAnchor="middle">L₂</text>
  </DiagramFrame>
)

/** 2025 湖南第 14 题：分压电路+水平平行板电容器+右侧匀强磁场 */
export const Prob2025Hunan14Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={460} height={210} title="2025 湖南第 14 题题干示意图">
    {/* 左侧电源与滑动变阻器 */}
    <line x1={38} y1={62} x2={38} y2={162} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={38} y1={62} x2={98} y2={62} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={38} y1={162} x2={98} y2={162} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* 电源 E0, r0 */}
    <line x1={52} y1={154} x2={52} y2={170} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={58} y1={157} x2={58} y2={167} stroke={STROKE_MAIN} strokeWidth={2.5} />
    <text x={55} y={188} fill={TEXT_DARK} fontSize={11} textAnchor="middle">E₀, r₀</text>
    {/* 开关 S */}
    <text x={48} y={114} fill={TEXT_DARK} fontSize={11} fontStyle="italic">S</text>
    {/* 滑阻 R */}
    <rect x={92} y={84} width={12} height={54} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={98} y1={62} x2={98} y2={84} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={98} y1={138} x2={98} y2={162} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={78} y={114} fill={TEXT_DARK} fontSize={11} fontStyle="italic">R</text>
    {/* 滑片接上极板 */}
    <line x1={124} y1={111} x2={104} y2={111} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <ArrowHead x={104} y={111} angleDeg={180} size={3.8} />
    <line x1={124} y1={111} x2={124} y2={76} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <line x1={124} y1={76} x2={182} y2={76} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <line x1={98} y1={146} x2={182} y2={146} stroke={STROKE_MAIN} strokeWidth={1.5} />
    {/* 平行板电容器 */}
    <line x1={182} y1={76} x2={302} y2={76} stroke={STROKE_MAIN} strokeWidth={2.8} />
    <line x1={182} y1={146} x2={302} y2={146} stroke={STROKE_MAIN} strokeWidth={2.8} />
    <circle cx={182} cy={111} r={3.5} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.2} />
    <line x1={186} y1={111} x2={218} y2={111} stroke={COLOR_VEL} strokeWidth={1.8} />
    <ArrowHead x={221} y={111} angleDeg={0} color={COLOR_VEL} size={4.2} />
    <text x={170} y={108} fill={TEXT_DARK} fontSize={11} fontStyle="italic">a</text>
    <text x={200} y={103} fill={COLOR_VEL} fontSize={11} fontStyle="italic">v₀</text>
    <text x={290} y={70} fill={TEXT_DARK} fontSize={11} fontStyle="italic">c</text>
    <text x={290} y={160} fill={TEXT_DARK} fontSize={11} fontStyle="italic">b</text>
    {/* 板距 d 与板长 √3d */}
    <line x1={164} y1={76} x2={164} y2={146} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={152} y={114} fill={TEXT_DARK} fontSize={11} fontStyle="italic">d</text>
    <line x1={182} y1={174} x2={302} y2={174} stroke={STROKE_SUB} strokeWidth={1.2} />
    <ArrowHead x={182} y={174} angleDeg={180} color={STROKE_SUB} size={3.5} />
    <ArrowHead x={302} y={174} angleDeg={0} color={STROKE_SUB} size={3.5} />
    <text x={242} y={190} fill={TEXT_DARK} fontSize={11} textAnchor="middle">√3d</text>
    {/* 右侧匀强磁场 × */}
    <line x1={306} y1={24} x2={306} y2={192} stroke={STROKE_DASH} strokeWidth={1.3} strokeDasharray="4 3" />
    {[330, 366, 402, 434].map((x) =>
      [42, 76, 110, 144, 178].map((y) => (
        <text key={`x-${x}-${y}`} x={x} y={y} fill={COLOR_FIELD} fontSize={13} textAnchor="middle">×</text>
      ))
    )}
    <text x={384} y={58} fill={COLOR_FIELD} fontSize={13} fontStyle="italic" fontWeight={600}>B</text>
  </DiagramFrame>
)

/** 2025 湖南第 15 题：机器人杂技表演（滑杆、轻绳 L、悬崖 A 点、AB = 1.2L） */
export const Prob2025Hunan15Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={420} height={240} title="2025 湖南第 15 题题干示意图">
    {/* 山体悬崖 */}
    <path d="M 272 44 L 306 24 L 352 28 L 384 18 L 392 214 L 280 214 L 284 128 L 270 116 Z" fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* 轨道 a, b */}
    <line x1={62} y1={116} x2={278} y2={116} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={62} y1={126} x2={278} y2={126} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={72} y={110} fill={TEXT_DARK} fontSize={11} fontStyle="italic">a</text>
    <text x={72} y={142} fill={TEXT_DARK} fontSize={11} fontStyle="italic">b</text>
    {/* 滑杆 M */}
    <line x1={128} y1={108} x2={120} y2={134} stroke={STROKE_MAIN} strokeWidth={4} />
    <text x={130} y={102} fill={TEXT_DARK} fontSize={12} fontStyle="italic" fontWeight={600}>M</text>
    {/* 轻绳 L */}
    <line x1={124} y1={121} x2={270} y2={121} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={196} y={144} fill={TEXT_DARK} fontSize={11} fontStyle="italic" textAnchor="middle">L</text>
    {/* 竖直虚线 AB = 1.2L */}
    <line x1={272} y1={44} x2={272} y2={121} stroke={STROKE_DASH} strokeWidth={1.3} strokeDasharray="4 3" />
    <line x1={250} y1={44} x2={250} y2={121} stroke={STROKE_SUB} strokeWidth={1.1} />
    <ArrowHead x={250} y={44} angleDeg={-90} color={STROKE_SUB} size={3.2} />
    <ArrowHead x={250} y={121} angleDeg={90} color={STROKE_SUB} size={3.2} />
    <text x={222} y={86} fill={TEXT_DARK} fontSize={11} fontStyle="italic">1.2L</text>
    {/* A, B 与机器人 m */}
    <circle cx={272} cy={44} r={3.5} fill={colors.primary[600]} />
    <text x={256} y={42} fill={TEXT_DARK} fontSize={12} fontStyle="italic" fontWeight={600}>A</text>
    <circle cx={272} cy={121} r={5} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={282} y={114} fill={TEXT_DARK} fontSize={11} fontStyle="italic">B (m)</text>
    {/* 初速度 v 竖直向下 */}
    <line x1={272} y1={126} x2={272} y2={164} stroke={COLOR_VEL} strokeWidth={1.8} />
    <ArrowHead x={272} y={167} angleDeg={90} color={COLOR_VEL} size={4.2} />
    <text x={258} y={162} fill={COLOR_VEL} fontSize={12} fontStyle="italic">v</text>
  </DiagramFrame>
)

/* ──────────────────────── 2025 广东卷（12 幅） ──────────────────────── */

/** 2025 广东第 2 题：光伏电站升压远距离输电示意图 */
export const Prob2025Guangdong02Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={380} height={150} title="2025 广东第 2 题题干示意图">
    {/* 光伏电站 */}
    <rect x={28} y={42} width={38} height={74} fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={47} y={62} fill={TEXT_DARK} fontSize={11} textAnchor="middle">光</text>
    <text x={47} y={76} fill={TEXT_DARK} fontSize={11} textAnchor="middle">伏</text>
    <text x={47} y={90} fill={TEXT_DARK} fontSize={11} textAnchor="middle">电</text>
    <text x={47} y={104} fill={TEXT_DARK} fontSize={11} textAnchor="middle">站</text>
    {/* 变压器 */}
    <line x1={66} y1={48} x2={132} y2={48} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <line x1={66} y1={110} x2={132} y2={110} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <InductorCoil x={132} y1={48} y2={110} loops={3} side="left" />
    <line x1={142} y1={44} x2={142} y2={114} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={148} y1={44} x2={148} y2={114} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <InductorCoil x={158} y1={48} y2={110} loops={6} side="right" />
    <text x={145} y={32} fill={TEXT_DARK} fontSize={11} textAnchor="middle">变压器</text>
    {/* 输电线与 R */}
    <line x1={158} y1={48} x2={304} y2={48} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <line x1={158} y1={110} x2={304} y2={110} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={232} y={32} fill={TEXT_DARK} fontSize={11} textAnchor="middle">输电线</text>
    <rect x={214} y={104} width={34} height={12} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={231} y={98} fill={TEXT_DARK} fontSize={11} fontStyle="italic" textAnchor="middle">R</text>
    {/* 变电站 */}
    <rect x={304} y={42} width={38} height={74} fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={323} y={66} fill={TEXT_DARK} fontSize={11} textAnchor="middle">变</text>
    <text x={323} y={84} fill={TEXT_DARK} fontSize={11} textAnchor="middle">电</text>
    <text x={323} y={102} fill={TEXT_DARK} fontSize={11} textAnchor="middle">站</text>
  </DiagramFrame>
)

/** 2025 广东第 4 题：单色光垂直射入顶角 α 的玻璃棱镜 */
export const Prob2025Guangdong04Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={320} height={210} title="2025 广东第 4 题题干示意图" maxWidth="max-w-[340px]">
    {/* 棱镜 */}
    <polygon points="118,22 118,186 206,186" fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={126} y={60} fill={TEXT_DARK} fontSize={12} fontStyle="italic">α</text>
    {/* 入射光与延长线 */}
    <line x1={38} y1={96} x2={158} y2={96} stroke={COLOR_FORCE} strokeWidth={1.8} />
    <ArrowHead x={82} y={96} angleDeg={0} color={COLOR_FORCE} size={4.5} />
    <text x={68} y={86} fill={TEXT_DARK} fontSize={11}>入射光</text>
    {/* 垂直符号 */}
    <polyline points="110,96 110,88 118,88" fill="none" stroke={STROKE_MAIN} strokeWidth={1.1} />
    <line x1={158} y1={96} x2={256} y2={96} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    {/* 出射光 */}
    <line x1={158} y1={96} x2={236} y2={158} stroke={COLOR_FORCE} strokeWidth={1.8} />
    <ArrowHead x={206} y={134} angleDeg={38} color={COLOR_FORCE} size={4.5} />
    <text x={228} y={142} fill={TEXT_DARK} fontSize={11}>出射光</text>
    {/* 偏转角 β */}
    <path d="M 192 96 A 34 34 0 0 1 184 117" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={198} y={114} fill={TEXT_DARK} fontSize={12} fontStyle="italic">β</text>
  </DiagramFrame>
)

/** 2025 广东第 6 题：同步加速器简化模型 */
export const Prob2025Guangdong06Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={320} height={220} title="2025 广东第 6 题题干示意图" maxWidth="max-w-[340px]">
    {/* 三角圆角跑道 */}
    <path
      d="M 122 174 L 198 174 A 34 34 0 0 0 227 122 L 190 58 A 34 34 0 0 0 130 58 L 93 122 A 34 34 0 0 0 122 174 Z"
      fill="none"
      stroke={STROKE_MAIN}
      strokeWidth={14}
    />
    <path
      d="M 122 174 L 198 174 A 34 34 0 0 0 227 122 L 190 58 A 34 34 0 0 0 130 58 L 93 122 A 34 34 0 0 0 122 174 Z"
      fill="none"
      stroke={colors.neutral[50]}
      strokeWidth={11}
    />
    {/* 内部轨道虚线 */}
    <path
      d="M 122 174 L 198 174 A 34 34 0 0 0 227 122 L 190 58 A 34 34 0 0 0 130 58 L 93 122 A 34 34 0 0 0 122 174 Z"
      fill="none"
      stroke={STROKE_DASH}
      strokeWidth={1.1}
      strokeDasharray="4 3"
    />
    {/* 加速通道 P-Q */}
    <text x={188} y={160} fill={TEXT_DARK} fontSize={11} fontStyle="italic">P</text>
    <text x={132} y={160} fill={TEXT_DARK} fontSize={11} fontStyle="italic">Q</text>
    <line x1={182} y1={174} x2={140} y2={174} stroke={COLOR_VEL} strokeWidth={1.6} />
    <ArrowHead x={138} y={174} angleDeg={180} color={COLOR_VEL} size={3.8} />
    <text x={160} y={198} fill={TEXT_DARK} fontSize={12} fontStyle="italic" textAnchor="middle">U</text>
    <text x={160} y={170} fill={COLOR_VEL} fontSize={10} fontStyle="italic" textAnchor="middle">v₀</text>
    {/* B 与 R */}
    <text x={160} y={24} fill={COLOR_FIELD} fontSize={12} fontStyle="italic" textAnchor="middle">B</text>
    <text x={72} y={156} fill={COLOR_FIELD} fontSize={12} fontStyle="italic">B</text>
    <text x={244} y={156} fill={COLOR_FIELD} fontSize={12} fontStyle="italic">B</text>
    <line x1={118} y1={140} x2={96} y2={126} stroke={STROKE_SUB} strokeWidth={1.2} />
    <ArrowHead x={94} y={124} angleDeg={-148} color={STROKE_SUB} size={3.5} />
    <text x={110} y={124} fill={TEXT_DARK} fontSize={11} fontStyle="italic">R</text>
  </DiagramFrame>
)

/** 2025 广东第 7 题：等大反向恒力下 M, N 相向正碰 */
export const Prob2025Guangdong07Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={340} height={96} title="2025 广东第 7 题题干示意图" maxWidth="max-w-[360px]">
    <GroundHatch x1={40} x2={300} y={66} />
    <circle cx={96} cy={56} r={9} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={244} cy={56} r={9} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={96} y={40} fill={TEXT_DARK} fontSize={12} fontStyle="italic" textAnchor="middle">M</text>
    <text x={244} y={40} fill={TEXT_DARK} fontSize={12} fontStyle="italic" textAnchor="middle">N</text>
    <line x1={106} y1={56} x2={148} y2={56} stroke={COLOR_FORCE} strokeWidth={1.8} />
    <ArrowHead x={151} y={56} angleDeg={0} color={COLOR_FORCE} size={4.2} />
    <text x={128} y={46} fill={COLOR_FORCE} fontSize={11} fontStyle="italic" textAnchor="middle">F₁</text>
    <line x1={234} y1={56} x2={192} y2={56} stroke={COLOR_FORCE} strokeWidth={1.8} />
    <ArrowHead x={189} y={56} angleDeg={180} color={COLOR_FORCE} size={4.2} />
    <text x={212} y={46} fill={COLOR_FORCE} fontSize={11} fontStyle="italic" textAnchor="middle">F₂</text>
  </DiagramFrame>
)

/** 2025 广东第 8 题：光滑冰坑内壁水平面圆周运动 */
export const Prob2025Guangdong08Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={360} height={150} title="2025 广东第 8 题题干示意图">
    {/* 冰坑轮廓 */}
    <path d="M 38 42 L 66 42 Q 180 148 294 42 L 322 42" fill="none" stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 水平面虚线与轨道椭圆 */}
    <ellipse cx={180} cy={68} rx={78} ry={16} fill="none" stroke={STROKE_DASH} strokeWidth={1.3} strokeDasharray="4 3" />
    <line x1={102} y1={68} x2={180} y2={68} stroke={STROKE_MAIN} strokeWidth={1.3} />
    <circle cx={180} cy={68} r={2.5} fill={STROKE_MAIN} />
    <text x={144} y={62} fill={TEXT_DARK} fontSize={11} fontStyle="italic">R</text>
    <text x={208} y={52} fill={TEXT_MUTED} fontSize={11}>水平面</text>
    {/* 切线与 θ */}
    <line x1={82} y1={48} x2={122} y2={88} stroke={STROKE_SUB} strokeWidth={1.3} strokeDasharray="3 2" />
    <line x1={62} y1={68} x2={102} y2={68} stroke={STROKE_SUB} strokeWidth={1.1} strokeDasharray="3 2" />
    <text x={72} y={64} fill={TEXT_DARK} fontSize={11} fontStyle="italic">θ</text>
    {/* 小球 */}
    <circle cx={102} cy={68} r={5.5} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={100} y={102} fill={TEXT_MUTED} fontSize={10}>切面</text>
  </DiagramFrame>
)

/** 2025 广东第 9 题：基布尔秤两步测量原理示意图 */
export const Prob2025Guangdong09Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={380} height={175} title="2025 广东第 9 题题干示意图">
    {/* 步骤① */}
    <g transform="translate(36, 20)">
      <path d="M 30 22 A 30 14 0 0 0 90 22 Z" fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <rect x={54} y={10} width={12} height={12} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <text x={60} y={6} fill={TEXT_DARK} fontSize={11} fontStyle="italic" textAnchor="middle">m</text>
      <line x1={60} y1={36} x2={60} y2={52} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <rect x={28} y={52} width={64} height={48} fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
      {/* 磁场 × */}
      {[18, 42, 66, 90, 114].map((x) =>
        [72, 92, 112].map((y) => (
          <text key={`b1-${x}-${y}`} x={x} y={y} fill={COLOR_FIELD} fontSize={11} textAnchor="middle">×</text>
        ))
      )}
      <text x={44} y={76} fill={COLOR_FORCE} fontSize={11} fontStyle="italic">I</text>
      <text x={60} y={138} fill={TEXT_DARK} fontSize={12} textAnchor="middle">步骤①</text>
    </g>
    {/* 步骤② */}
    <g transform="translate(216, 20)">
      <path d="M 30 22 A 30 14 0 0 0 90 22 Z" fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <line x1={60} y1={36} x2={60} y2={52} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <rect x={28} y={52} width={64} height={48} fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
      {[18, 42, 66, 90, 114].map((x) =>
        [72, 92, 112].map((y) => (
          <text key={`b2-${x}-${y}`} x={x} y={y} fill={COLOR_FIELD} fontSize={11} textAnchor="middle">×</text>
        ))
      )}
      <text x={42} y={78} fill={COLOR_ACC} fontSize={11} fontStyle="italic">E</text>
      <line x1={124} y1={70} x2={124} y2={106} stroke={COLOR_VEL} strokeWidth={1.6} />
      <ArrowHead x={124} y={109} angleDeg={90} color={COLOR_VEL} size={3.8} />
      <text x={132} y={92} fill={COLOR_VEL} fontSize={11} fontStyle="italic">v</text>
      <text x={60} y={138} fill={TEXT_DARK} fontSize={12} textAnchor="middle">步骤②</text>
    </g>
  </DiagramFrame>
)

/** 2025 广东第 10 题：无人机空中作业受斜向左下方拉力 F（与水平面成 30°） */
export const Prob2025Guangdong10Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={340} height={150} title="2025 广东第 10 题题干示意图" maxWidth="max-w-[360px]">
    {/* 简化无人机轮廓 */}
    <rect x={148} y={48} width={64} height={20} rx={6} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={108} y1={42} x2={156} y2={52} stroke={STROKE_MAIN} strokeWidth={2.4} />
    <line x1={252} y1={42} x2={204} y2={52} stroke={STROKE_MAIN} strokeWidth={2.4} />
    <line x1={86} y1={34} x2={132} y2={34} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={228} y1={34} x2={274} y2={34} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={164} y1={68} x2={158} y2={82} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <line x1={196} y1={68} x2={202} y2={82} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <line x1={150} y1={82} x2={210} y2={82} stroke={STROKE_MAIN} strokeWidth={1.8} />
    {/* 水平参考线 */}
    <line x1={108} y1={82} x2={180} y2={82} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    {/* 拉力 F 斜向左下方成 30° */}
    <line x1={180} y1={82} x2={122} y2={116} stroke={COLOR_FORCE} strokeWidth={2} />
    <ArrowHead x={119} y={118} angleDeg={150} color={COLOR_FORCE} size={4.5} />
    <path d="M 148 82 A 32 32 0 0 0 153 98" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={136} y={96} fill={TEXT_DARK} fontSize={11}>30°</text>
    <text x={122} y={134} fill={COLOR_FORCE} fontSize={12} fontStyle="italic" fontWeight={600}>F</text>
  </DiagramFrame>
)

/** 2025 广东第 11 题：螺旋测微器（8.260 mm）与双车碰撞轨道 */
export const Prob2025Guangdong11Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={480} height={160} title="2025 广东第 11 题题干示意图">
    {/* 图 a 螺旋测微器 */}
    <g transform="translate(14, 24)">
      <rect x={8} y={20} width={76} height={60} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <line x1={8} y1={50} x2={84} y2={50} stroke={STROKE_MAIN} strokeWidth={1.3} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <line key={`g-${i}`} x1={14 + i * 8} y1={50} x2={14 + i * 8} y2={i % 5 === 0 ? 36 : 42} stroke={STROKE_MAIN} strokeWidth={1.1} />
      ))}
      <text x={14} y={64} fill={TEXT_DARK} fontSize={9} textAnchor="middle">0</text>
      <text x={54} y={64} fill={TEXT_DARK} fontSize={9} textAnchor="middle">5</text>
      <rect x={84} y={10} width={54} height={80} rx={4} fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.5} />
      {[20, 25, 30].map((v) => {
        const y = 50 + (26 - v) * 5
        return (
          <g key={`kv-${v}`}>
            <line x1={84} y1={y} x2={104} y2={y} stroke={STROKE_MAIN} strokeWidth={1.2} />
            <text x={110} y={y + 3} fill={TEXT_DARK} fontSize={9}>{v}</text>
          </g>
        )
      })}
      <text x={70} y={114} fill={TEXT_DARK} fontSize={11} fontWeight={600} textAnchor="middle">图 a</text>
    </g>
    {/* 图 b 双车碰撞轨道 */}
    <g transform="translate(178, 22)">
      {/* 轨道甲、乙 */}
      <line x1={12} y1={72} x2={148} y2={72} stroke={STROKE_MAIN} strokeWidth={4} />
      <line x1={148} y1={72} x2={278} y2={42} stroke={STROKE_MAIN} strokeWidth={4} />
      <text x={24} y={62} fill={TEXT_DARK} fontSize={10}>轨道甲</text>
      <text x={252} y={32} fill={TEXT_DARK} fontSize={10}>轨道乙</text>
      {/* 螺母支撑 */}
      <rect x={144} y={76} width={10} height={24} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={149} y={114} fill={TEXT_DARK} fontSize={10} textAnchor="middle">螺母</text>
      {/* 光电门 B, A */}
      <rect x={54} y={44} width={6} height={28} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={54} y={38} fill={TEXT_DARK} fontSize={9} textAnchor="middle">光电门B</text>
      <rect x={122} y={44} width={6} height={28} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={122} y={38} fill={TEXT_DARK} fontSize={9} textAnchor="middle">光电门A</text>
      {/* 小车1（静置） */}
      <rect x={78} y={56} width={24} height={14} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.2} strokeDasharray="3 2" />
      <text x={90} y={50} fill={TEXT_DARK} fontSize={9} textAnchor="middle">小车1</text>
      {/* 小车2（轨道乙） */}
      <g transform="translate(226, 44) rotate(-13)">
        <rect x={-12} y={-8} width={24} height={12} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.2} />
      </g>
      <text x={220} y={28} fill={TEXT_DARK} fontSize={9} textAnchor="middle">小车2</text>
      <text x={232} y={68} fill={TEXT_DARK} fontSize={10} fontStyle="italic">M</text>
      <text x={142} y={128} fill={TEXT_DARK} fontSize={11} fontWeight={600} textAnchor="middle">图 b</text>
    </g>
  </DiagramFrame>
)

/** 2025 广东第 12 题：电磁铁电路图 a、电流表图 c 与 B-I 图线 d */
export const Prob2025Guangdong12Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={480} height={175} title="2025 广东第 12 题题干示意图">
    {/* 图 a 原理图 */}
    <g transform="translate(18, 22)">
      <line x1={18} y1={28} x2={128} y2={28} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <line x1={18} y1={28} x2={18} y2={100} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <line x1={18} y1={100} x2={128} y2={100} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <rect x={12} y={48} width={12} height={30} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <text x={2} y={66} fill={TEXT_DARK} fontSize={10}>R₀</text>
      <rect x={36} y={22} width={38} height={12} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <text x={55} y={46} fill={TEXT_DARK} fontSize={10} textAnchor="middle">Rₚ (a–b)</text>
      <circle cx={102} cy={28} r={10} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <text x={102} y={32} fill={TEXT_DARK} fontSize={10} textAnchor="middle">A</text>
      <rect x={128} y={38} width={22} height={52} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <text x={139} y={68} fill={TEXT_DARK} fontSize={9} textAnchor="middle">磁</text>
      <text x={72} y={114} fill={TEXT_DARK} fontSize={10} textAnchor="middle">E, S</text>
      <text x={80} y={136} fill={TEXT_DARK} fontSize={11} fontWeight={600} textAnchor="middle">图 a</text>
    </g>
    {/* 图 c 电流表读数 (0.48 A) */}
    <g transform="translate(200, 28)">
      <path d="M 10 80 A 56 56 0 0 1 118 80" fill="none" stroke={STROKE_MAIN} strokeWidth={1.5} />
      <text x={16} y={76} fill={TEXT_DARK} fontSize={9}>0</text>
      <text x={44} y={42} fill={TEXT_DARK} fontSize={9}>0.2</text>
      <text x={80} y={42} fill={TEXT_DARK} fontSize={9}>0.4</text>
      <text x={104} y={76} fill={TEXT_DARK} fontSize={9}>0.6</text>
      {/* 0.48 指向 0.4 后第 4 格（约占 80%） */}
      <line x1={64} y1={86} x2={98} y2={46} stroke={COLOR_FORCE} strokeWidth={1.8} />
      <text x={64} y={96} fill={TEXT_DARK} fontSize={10} textAnchor="middle">A (0.6 A 挡)</text>
      <text x={64} y={130} fill={TEXT_DARK} fontSize={11} fontWeight={600} textAnchor="middle">图 c</text>
    </g>
    {/* 图 d B-I 图线 */}
    <g transform="translate(342, 16)">
      <line x1={26} y1={116} x2={116} y2={116} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <ArrowHead x={120} y={116} angleDeg={0} size={3.2} />
      <line x1={26} y1={116} x2={26} y2={16} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <ArrowHead x={26} y={12} angleDeg={-90} size={3.2} />
      <line x1={38} y1={104} x2={104} y2={24} stroke={COLOR_ACC} strokeWidth={2} />
      <circle cx={42} cy={99} r={2.2} fill={TEXT_DARK} />
      <circle cx={68} cy={68} r={2.2} fill={TEXT_DARK} />
      <circle cx={96} cy={34} r={2.2} fill={TEXT_DARK} />
      <text x={6} y={24} fill={TEXT_DARK} fontSize={9}>18</text>
      <text x={10} y={118} fill={TEXT_DARK} fontSize={9}>4</text>
      <text x={24} y={128} fill={TEXT_DARK} fontSize={9}>0.1</text>
      <text x={104} y={128} fill={TEXT_DARK} fontSize={9}>0.6</text>
      <text x={34} y={18} fill={TEXT_DARK} fontSize={9}>B/mT</text>
      <text x={118} y={112} fill={TEXT_DARK} fontSize={9}>I/A</text>
      <text x={72} y={142} fill={TEXT_DARK} fontSize={11} fontWeight={600} textAnchor="middle">图 d</text>
    </g>
  </DiagramFrame>
)

/** 2025 广东第 13 题：铸造气室与铸型室（严格按原卷修正：上方 h₁、下方 h₂） */
export const Prob2025Guangdong13Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={340} height={220} title="2025 广东第 13 题题干示意图" maxWidth="max-w-[360px]">
    {/* 铸型室 */}
    <rect x={118} y={32} width={84} height={54} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={154} y1={32} x2={166} y2={32} stroke={colors.neutral[50]} strokeWidth={3} />
    <text x={160} y={20} fill={TEXT_DARK} fontSize={11} textAnchor="middle">排气孔</text>
    <text x={160} y={64} fill={TEXT_DARK} fontSize={12} textAnchor="middle">铸型室</text>
    {/* h1 标注（铸型室高度） */}
    <line x1={214} y1={32} x2={214} y2={86} stroke={STROKE_SUB} strokeWidth={1.2} />
    <ArrowHead x={214} y={32} angleDeg={-90} color={STROKE_SUB} size={3.2} />
    <ArrowHead x={214} y={86} angleDeg={90} color={STROKE_SUB} size={3.2} />
    <text x={224} y={62} fill={TEXT_DARK} fontSize={11} fontStyle="italic">h₁</text>
    {/* 气室 */}
    <rect x={80} y={108} width={160} height={82} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.8} />
    {/* 进气阀 */}
    <line x1={52} y1={122} x2={80} y2={122} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={44} y={116} fill={TEXT_DARK} fontSize={10} textAnchor="middle">进气阀</text>
    {/* 金属液 */}
    <rect x={81} y={136} width={158} height={53} fill={FILL_PLATE} />
    {/* 升液管 */}
    <rect x={154} y={86} width={12} height={88} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={122} y={128} fill={TEXT_DARK} fontSize={11} textAnchor="middle">气室</text>
    <text x={188} y={172} fill={TEXT_DARK} fontSize={11} textAnchor="middle">金属液</text>
    {/* H 与 h2 标注（严格修正为上方 H、下方液面下降 h₂） */}
    <line x1={254} y1={86} x2={254} y2={136} stroke={STROKE_SUB} strokeWidth={1.2} />
    <ArrowHead x={254} y={86} angleDeg={-90} color={STROKE_SUB} size={3.2} />
    <ArrowHead x={254} y={136} angleDeg={90} color={STROKE_SUB} size={3.2} />
    <text x={264} y={114} fill={TEXT_DARK} fontSize={11} fontStyle="italic">H</text>
    <line x1={254} y1={136} x2={254} y2={160} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="3 2" />
    <text x={264} y={154} fill={TEXT_DARK} fontSize={11} fontStyle="italic">h₂</text>
  </DiagramFrame>
)

/** 2025 广东第 14 题：开瓶器齿轮啮合匀加速拔软木塞简图 */
export const Prob2025Guangdong14Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={320} height={210} title="2025 广东第 14 题题干示意图" maxWidth="max-w-[340px]">
    {/* 瓶颈与瓶肩 */}
    <path d="M 102 192 Q 112 162 134 152 L 134 94 L 186 94 L 186 152 Q 208 162 218 192" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    {/* 软木塞 */}
    <rect x={138} y={96} width={44} height={62} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={160} y={132} fill={TEXT_DARK} fontSize={10} textAnchor="middle">软木塞</text>
    {/* 拔塞钻螺杆 */}
    <rect x={156} y={40} width={8} height={80} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <circle cx={160} cy={30} r={10} fill="none" stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 两侧齿轮与把手 */}
    <circle cx={136} cy={66} r={12} fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <circle cx={184} cy={66} r={12} fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <line x1={126} y1={58} x2={72} y2={28} stroke={STROKE_MAIN} strokeWidth={2.5} />
    <line x1={194} y1={58} x2={248} y2={28} stroke={STROKE_MAIN} strokeWidth={2.5} />
    {/* 参数标注 a, h, x, S */}
    <line x1={126} y1={158} x2={126} y2={96} stroke={STROKE_SUB} strokeWidth={1.2} />
    <ArrowHead x={126} y={96} angleDeg={-90} color={STROKE_SUB} size={3.2} />
    <ArrowHead x={126} y={158} angleDeg={90} color={STROKE_SUB} size={3.2} />
    <text x={112} y={130} fill={TEXT_DARK} fontSize={11} fontStyle="italic">h</text>
    <line x1={160} y1={92} x2={160} y2={62} stroke={COLOR_ACC} strokeWidth={1.8} />
    <ArrowHead x={160} y={59} angleDeg={-90} color={COLOR_ACC} size={3.5} />
    <text x={170} y={76} fill={COLOR_ACC} fontSize={11} fontStyle="italic">a</text>
    <text x={160} y={178} fill={TEXT_DARK} fontSize={11} fontStyle="italic" textAnchor="middle">底面积 S</text>
    <text x={202} y={114} fill={TEXT_DARK} fontSize={11} fontStyle="italic">r</text>
  </DiagramFrame>
)

/** 2025 广东第 15 题：颗粒碰撞荷电特性装置 */
export const Prob2025Guangdong15Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={340} height={220} title="2025 广东第 15 题题干示意图" maxWidth="max-w-[360px]">
    {/* 左右竖直金属板 */}
    <rect x={92} y={36} width={8} height={140} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <rect x={232} y={36} width={8} height={140} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* 上下水平绝缘板 */}
    <line x1={100} y1={36} x2={232} y2={36} stroke={STROKE_MAIN} strokeWidth={3} />
    <line x1={100} y1={176} x2={232} y2={176} stroke={STROKE_MAIN} strokeWidth={3} />
    {/* 电源接线 */}
    <line x1={52} y1={106} x2={92} y2={106} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <circle cx={48} cy={106} r={3} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={36} y={110} fill={COLOR_FORCE} fontSize={12}>+</text>
    <line x1={240} y1={106} x2={280} y2={106} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <circle cx={284} cy={106} r={3} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={294} y={110} fill={COLOR_FIELD} fontSize={12}>−</text>
    {/* A 到 B 虚线轨迹 */}
    <line x1={102} y1={38} x2={156} y2={174} stroke={STROKE_DASH} strokeWidth={1.5} strokeDasharray="4 3" />
    <circle cx={102} cy={40} r={3.5} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.2} />
    <text x={110} y={54} fill={TEXT_DARK} fontSize={12} fontStyle="italic">A</text>
    <text x={156} y={168} fill={TEXT_DARK} fontSize={12} fontStyle="italic" textAnchor="middle">B</text>
    {/* d, h, l 尺寸标注 */}
    <line x1={100} y1={18} x2={232} y2={18} stroke={STROKE_SUB} strokeWidth={1.2} />
    <ArrowHead x={100} y={18} angleDeg={180} color={STROKE_SUB} size={3.2} />
    <ArrowHead x={232} y={18} angleDeg={0} color={STROKE_SUB} size={3.2} />
    <text x={166} y={14} fill={TEXT_DARK} fontSize={11} fontStyle="italic" textAnchor="middle">d</text>
    <line x1={220} y1={36} x2={220} y2={176} stroke={STROKE_SUB} strokeWidth={1.2} />
    <ArrowHead x={220} y={36} angleDeg={-90} color={STROKE_SUB} size={3.2} />
    <ArrowHead x={220} y={176} angleDeg={90} color={STROKE_SUB} size={3.2} />
    <text x={208} y={108} fill={TEXT_DARK} fontSize={11} fontStyle="italic">h</text>
    <line x1={100} y1={194} x2={156} y2={194} stroke={STROKE_SUB} strokeWidth={1.2} />
    <ArrowHead x={100} y={194} angleDeg={180} color={STROKE_SUB} size={3.2} />
    <ArrowHead x={156} y={194} angleDeg={0} color={STROKE_SUB} size={3.2} />
    <text x={128} y={208} fill={TEXT_DARK} fontSize={11} fontStyle="italic" textAnchor="middle">l</text>
    <text x={204} y={196} fill={TEXT_MUTED} fontSize={10}>绝缘平板</text>
    <text x={248} y={88} fill={TEXT_MUTED} fontSize={10}>金属平板</text>
  </DiagramFrame>
)
