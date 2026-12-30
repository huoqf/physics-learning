/**
 * @file src/components/Physics/ProblemDiagrams/Gaokao2026HunanGuangdongDiagrams.tsx
 * @description 2026 年湖南卷与广东卷第 1–12 题纯净题干态矢量示意图（不含任何解题受力分解/轨迹辅助线/答案拟合线）。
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

function GroundSymbol({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={STROKE_MAIN} strokeWidth={1.6}>
      <line x1={x} y1={y} x2={x} y2={y + 10} />
      <line x1={x - 9} y1={y + 10} x2={x + 9} y2={y + 10} />
      <line x1={x - 6} y1={y + 14} x2={x + 6} y2={y + 14} />
      <line x1={x - 3} y1={y + 18} x2={x + 3} y2={y + 18} />
    </g>
  )
}

/* ──────────────────────── 2026 湖南卷（10 幅） ──────────────────────── */

/** 2026 湖南第 1 题：第 2 s 内 v-t 图像（(1, 30) → (2, 50)） */
export const Prob2026Hunan01Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={320} height={190} title="2026 湖南第 1 题题干示意图" maxWidth="max-w-[340px]">
    {/* 坐标轴 */}
    <line x1={70} y1={150} x2={270} y2={150} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <polygon points="274,150 264,146 264,154" fill={STROKE_MAIN} />
    <line x1={70} y1={150} x2={70} y2={30} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <polygon points="70,24 66,34 74,34" fill={STROKE_MAIN} />
    <text x={256} y={170} fill={TEXT_DARK} fontSize={12} fontStyle="italic">t/s</text>
    <text x={80} y={32} fill={TEXT_DARK} fontSize={12}>v/(m·s⁻¹)</text>
    <text x={56} y={166} fill={TEXT_DARK} fontSize={12}>0</text>
    <text x={141} y={168} fill={TEXT_DARK} fontSize={12}>1</text>
    <text x={216} y={168} fill={TEXT_DARK} fontSize={12}>2</text>
    <text x={44} y={96} fill={TEXT_DARK} fontSize={12}>30</text>
    <text x={44} y={56} fill={TEXT_DARK} fontSize={12}>50</text>
    {/* 虚线投影 */}
    <line x1={70} y1={52} x2={220} y2={52} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <line x1={70} y1={92} x2={145} y2={92} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <line x1={145} y1={92} x2={145} y2={150} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <line x1={220} y1={52} x2={220} y2={150} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    {/* 第 2 s 内图线 */}
    <line x1={145} y1={92} x2={220} y2={52} stroke={COLOR_VEL} strokeWidth={2.5} strokeLinecap="round" />
    <circle cx={145} cy={92} r={3} fill={COLOR_VEL} />
    <circle cx={220} cy={52} r={3} fill={COLOR_VEL} />
  </DiagramFrame>
)

/** 2026 湖南第 4 题：xy 平面点 A(4, 3) 与 B(4, 0) */
export const Prob2026Hunan04Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={340} height={200} title="2026 湖南第 4 题题干示意图" maxWidth="max-w-[360px]">
    {/* 坐标轴 */}
    <line x1={65} y1={160} x2={290} y2={160} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <polygon points="295,160 285,156 285,164" fill={STROKE_MAIN} />
    <line x1={65} y1={160} x2={65} y2={24} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <polygon points="65,18 61,28 69,28" fill={STROKE_MAIN} />
    <text x={275} y={180} fill={TEXT_DARK} fontSize={12}>x/m</text>
    <text x={74} y={28} fill={TEXT_DARK} fontSize={12}>y/m</text>
    <text x={52} y={176} fill={TEXT_DARK} fontSize={12}>0</text>
    {/* 刻度 */}
    {[1, 2, 3, 4].map((x) => (
      <g key={`x-${x}`}>
        <line x1={65 + x * 46} y1={160} x2={65 + x * 46} y2={155} stroke={STROKE_MAIN} strokeWidth={1.2} />
        <text x={61 + x * 46} y={176} fill={TEXT_DARK} fontSize={12}>{x}</text>
      </g>
    ))}
    {[1, 2, 3].map((y) => (
      <g key={`y-${y}`}>
        <line x1={65} y1={160 - y * 36} x2={70} y2={160 - y * 36} stroke={STROKE_MAIN} strokeWidth={1.2} />
        <text x={48} y={164 - y * 36} fill={TEXT_DARK} fontSize={12}>{y}</text>
      </g>
    ))}
    {/* 虚线框 */}
    <line x1={65} y1={52} x2={249} y2={52} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <line x1={249} y1={52} x2={249} y2={160} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    {/* 点 A、B */}
    <circle cx={249} cy={52} r={4} fill={colors.primary[600]} />
    <text x={225} y={42} fill={TEXT_DARK} fontSize={12} fontWeight={600}>A(4, 3)</text>
    <circle cx={249} cy={160} r={4} fill={colors.accent[600]} />
    <text x={256} y={150} fill={TEXT_DARK} fontSize={12} fontWeight={600}>B(4, 0)</text>
  </DiagramFrame>
)

/** 2026 湖南第 5 题：双电池组单接/串联电路 */
export const Prob2026Hunan05Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={380} height={190} title="2026 湖南第 5 题题干示意图" maxWidth="max-w-[400px]">
    {/* 上支路 d - R - A - e */}
    <polyline points="60,100 60,48 112,48" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <rect x={112} y={38} width={60} height={20} fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={136} y={76} fill={TEXT_DARK} fontSize={13} fontStyle="italic">R</text>
    <line x1={172} y1={48} x2={228} y2={48} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <circle cx={244} cy={48} r={16} fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={239} y={53} fill={TEXT_DARK} fontSize={14} fontWeight={600}>A</text>
    <polyline points="260,48 318,48 318,100" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <circle cx={60} cy={100} r={3} fill={STROKE_MAIN} />
    <text x={44} y={104} fill={TEXT_DARK} fontSize={13}>d</text>
    <circle cx={318} cy={100} r={3} fill={STROKE_MAIN} />
    <text x={326} y={104} fill={TEXT_DARK} fontSize={13}>e</text>

    {/* 下支路两电池组串联与接线端 a、b、c */}
    <polyline points="104,108 104,142 128,142" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={128} y1={130} x2={128} y2={154} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={135} y1={136} x2={135} y2={148} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={142} y1={130} x2={142} y2={154} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={149} y1={136} x2={149} y2={148} stroke={STROKE_MAIN} strokeWidth={2} />
    <polyline points="149,142 186,142 186,108" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />

    <polyline points="186,142 222,142" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={222} y1={130} x2={222} y2={154} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={229} y1={136} x2={229} y2={148} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={236} y1={130} x2={236} y2={154} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={243} y1={136} x2={243} y2={148} stroke={STROKE_MAIN} strokeWidth={2} />
    <polyline points="243,142 276,142 276,108" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />

    <circle cx={104} cy={108} r={3.2} fill={STROKE_MAIN} />
    <text x={99} y={96} fill={TEXT_DARK} fontSize={13}>a</text>
    <circle cx={186} cy={108} r={3.2} fill={STROKE_MAIN} />
    <text x={182} y={96} fill={TEXT_DARK} fontSize={13}>b</text>
    <circle cx={276} cy={108} r={3.2} fill={STROKE_MAIN} />
    <text x={271} y={96} fill={TEXT_DARK} fontSize={13}>c</text>

    <text x={122} y={176} fill={TEXT_MUTED} fontSize={12}>电池组</text>
    <text x={218} y={176} fill={TEXT_MUTED} fontSize={12}>电池组</text>
  </DiagramFrame>
)

/** 2026 湖南第 6 题：三平行金属板 A、B、C（A、C 接地，d₁ < d₂） */
export const Prob2026Hunan06Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={380} height={210} title="2026 湖南第 6 题题干示意图" maxWidth="max-w-[390px]">
    {/* 板 A */}
    <rect x={80} y={30} width={190} height={7} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={58} y={38} fill={TEXT_DARK} fontSize={13} fontWeight={600}>A</text>
    <polyline points="270,33 308,33" fill="none" stroke={STROKE_MAIN} strokeWidth={1.5} />
    <GroundSymbol x={308} y={33} />

    {/* 板 B */}
    <rect x={80} y={82} width={190} height={7} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={58} y={90} fill={TEXT_DARK} fontSize={13} fontWeight={600}>B</text>

    {/* 板 C */}
    <rect x={80} y={168} width={190} height={7} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={58} y={176} fill={TEXT_DARK} fontSize={13} fontWeight={600}>C</text>
    <line x1={175} y1={175} x2={175} y2={182} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <GroundSymbol x={175} y={182} />

    {/* 间距 d₁、d₂ */}
    <line x1={108} y1={37} x2={108} y2={82} stroke={STROKE_SUB} strokeWidth={1.2} />
    <polygon points="108,37 104,45 112,45" fill={STROKE_SUB} />
    <polygon points="108,82 104,74 112,74" fill={STROKE_SUB} />
    <text x={90} y={64} fill={TEXT_DARK} fontSize={12}>d₁</text>

    <line x1={108} y1={89} x2={108} y2={168} stroke={STROKE_SUB} strokeWidth={1.2} />
    <polygon points="108,89 104,97 112,97" fill={STROKE_SUB} />
    <polygon points="108,168 104,160 112,160" fill={STROKE_SUB} />
    <text x={90} y={132} fill={TEXT_DARK} fontSize={12}>d₂</text>

    {/* 中点 a、b */}
    <circle cx={190} cy={59.5} r={3} fill={TEXT_DARK} />
    <text x={200} y={64} fill={TEXT_DARK} fontSize={13} fontStyle="italic">a</text>
    <circle cx={190} cy={128.5} r={3} fill={TEXT_DARK} />
    <text x={200} y={133} fill={TEXT_DARK} fontSize={13} fontStyle="italic">b</text>
  </DiagramFrame>
)

/** 2026 湖南第 7 题：定容心形气球内嵌弹性小气球 */
export const Prob2026Hunan07Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={280} height={210} title="2026 湖南第 7 题题干示意图" maxWidth="max-w-[280px]">
    {/* 外心形气球 */}
    <path
      d="M140,185 C100,150 52,115 52,74 C52,42 78,24 106,24 C124,24 134,36 140,48 C146,36 156,24 174,24 C202,24 228,42 228,74 C228,115 180,150 140,185 Z"
      fill={colors.neutral[50]}
      stroke={STROKE_MAIN}
      strokeWidth={2}
    />
    {/* 内部弹性小气球 */}
    <path
      d="M140,185 C115,162 84,138 84,110 C84,88 102,75 120,75 C131,75 136,83 140,91 C144,83 149,75 160,75 C178,75 196,88 196,110 C196,138 165,162 140,185 Z"
      fill={FILL_BLOCK}
      stroke={STROKE_SUB}
      strokeWidth={1.6}
      strokeDasharray="5 3"
    />
    <text x={94} y={58} fill={TEXT_DARK} fontSize={13}>外</text>
    <text x={170} y={58} fill={TEXT_DARK} fontSize={13}>部</text>
    <text x={126} y={132} fill={TEXT_DARK} fontSize={13} fontWeight={600}>内部</text>
    {/* 气嘴结 */}
    <ellipse cx={140} cy={188} rx={4} ry={3} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
  </DiagramFrame>
)

/** 2026 湖南第 8 题：高功率芯片均热板散热器剖面 */
export const Prob2026Hunan08Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={420} height={190} title="2026 湖南第 8 题题干示意图" maxWidth="max-w-[440px]">
    <text x={188} y={24} fill={TEXT_DARK} fontSize={13} fontWeight={600}>冷凝端</text>
    {/* 散热鳍片 */}
    {Array.from({ length: 17 }).map((_, i) => (
      <rect
        key={i}
        x={44 + i * 20}
        y={34}
        width={10}
        height={38}
        fill={FILL_PLATE}
        stroke={STROKE_MAIN}
        strokeWidth={1.3}
      />
    ))}
    {/* 均热板外壳 */}
    <rect x={36} y={72} width={348} height={68} rx={10} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 内部空腔 */}
    <rect x={48} y={84} width={324} height={44} rx={6} fill={FILL_SOFT} stroke={STROKE_SUB} strokeWidth={1.4} />
    <text x={224} y={110} fill={TEXT_DARK} fontSize={13}>空腔</text>
    {/* 蒸汽上升箭头 */}
    {[178, 190, 202].map((ax) => (
      <g key={ax}>
        <line x1={ax} y1={120} x2={ax} y2={98} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <polygon points={`${ax},92 ${ax - 3.5},100 ${ax + 3.5},100`} fill={STROKE_MAIN} />
      </g>
    ))}
    {/* 两侧回流箭头 */}
    <line x1={58} y1={94} x2={58} y2={114} stroke={STROKE_SUB} strokeWidth={1.4} />
    <polygon points="58,120 55,112 61,112" fill={STROKE_SUB} />
    <line x1={362} y1={94} x2={362} y2={114} stroke={STROKE_SUB} strokeWidth={1.4} />
    <polygon points="362,120 359,112 365,112" fill={STROKE_SUB} />
    <line x1={96} y1={120} x2={140} y2={120} stroke={STROKE_SUB} strokeWidth={1.3} />
    <polygon points="146,120 138,117 138,123" fill={STROKE_SUB} />
    <line x1={324} y1={120} x2={280} y2={120} stroke={STROKE_SUB} strokeWidth={1.3} />
    <polygon points="274,120 282,117 282,123" fill={STROKE_SUB} />
    {/* 顶部水平气流示意 */}
    <line x1={140} y1={92} x2={96} y2={92} stroke={STROKE_SUB} strokeWidth={1.3} />
    <polygon points="90,92 98,89 98,95" fill={STROKE_SUB} />
    <line x1={280} y1={92} x2={324} y2={92} stroke={STROKE_SUB} strokeWidth={1.3} />
    <polygon points="330,92 322,89 322,95" fill={STROKE_SUB} />
    {/* 芯片 */}
    <rect x={165} y={140} width={90} height={18} rx={2} fill={colors.neutral[700]} />
    <text x={196} y={176} fill={TEXT_DARK} fontSize={13} fontWeight={600}>芯片</text>
  </DiagramFrame>
)

/** 2026 湖南第 9 题：行人拉双氦气球水平运动 */
export const Prob2026Hunan09Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={340} height={200} title="2026 湖南第 9 题题干示意图" maxWidth="max-w-[350px]">
    {/* 地面椭圆 */}
    <ellipse cx={185} cy={176} rx={110} ry={14} fill={FILL_PLATE} stroke={STROKE_SUB} strokeWidth={1.2} />
    {/* 两只紧贴的氦气球 */}
    <circle cx={116} cy={46} r={22} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={96} cy={48} r={22} fill={colors.primary[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* 两根等长轻绳 */}
    <line x1={108} y1={66} x2={176} y2={132} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <line x1={126} y1={66} x2={176} y2={132} stroke={STROKE_MAIN} strokeWidth={1.4} />
    {/* 简化行人剪影 */}
    <circle cx={194} cy={112} r={8} fill={TEXT_DARK} />
    <path
      d="M192,120 L188,148 L174,174 M188,148 L206,174 M192,126 L176,132 M192,126 L208,136"
      fill="none"
      stroke={TEXT_DARK}
      strokeWidth={4.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* 水平参考与角 θ */}
    <line x1={134} y1={132} x2={176} y2={132} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <path d="M150,132 A26,26 0 0 1 158,113" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={136} y={120} fill={TEXT_DARK} fontSize={12} fontStyle="italic">θ</text>
  </DiagramFrame>
)

/** 2026 湖南第 10 题：环形通电线圈上方磁悬浮环形细管道 */
export const Prob2026Hunan10Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={360} height={230} title="2026 湖南第 10 题题干示意图" maxWidth="max-w-[370px]">
    {/* 中心竖直虚轴 */}
    <line x1={180} y1={18} x2={180} y2={198} stroke={STROKE_DASH} strokeWidth={1.3} strokeDasharray="5 3" />
    {/* 下方通电线圈 */}
    <ellipse cx={180} cy={176} rx={68} ry={20} fill="none" stroke={STROKE_MAIN} strokeWidth={2} />
    <polygon points="184,196 174,192 174,200" fill={STROKE_MAIN} />
    <text x={200} y={214} fill={TEXT_DARK} fontSize={13} fontStyle="italic">I</text>
    {/* 磁感线示意（两侧斜向上向外） */}
    <line x1={132} y1={154} x2={82} y2={58} stroke={COLOR_FIELD} strokeWidth={1.5} />
    <polygon points="79,52 80,62 88,58" fill={COLOR_FIELD} />
    <text x={66} y={64} fill={COLOR_FIELD} fontSize={13} fontStyle="italic">B</text>
    <line x1={228} y1={154} x2={278} y2={58} stroke={COLOR_FIELD} strokeWidth={1.5} />
    <polygon points="281,52 272,58 280,62" fill={COLOR_FIELD} />
    {/* 左侧竖直参考虚线与 45° */}
    <line x1={105} y1={102} x2={105} y2={48} stroke={STROKE_DASH} strokeWidth={1.1} strokeDasharray="3 3" />
    <path d="M105,64 A26,26 0 0 0 92,74" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={78} y={46} fill={TEXT_DARK} fontSize={12}>45°</text>
    {/* 上方环形细管道 */}
    <ellipse cx={180} cy={80} rx={86} ry={24} fill="none" stroke={FILL_PLATE} strokeWidth={12} />
    <ellipse cx={180} cy={80} rx={92} ry={28} fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
    <ellipse cx={180} cy={80} rx={80} ry={20} fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* 带正电小球 */}
    <circle cx={94} cy={80} r={7} fill={colors.primary[200]} stroke={colors.primary[700]} strokeWidth={1.8} />
    <text x={90} y={84} fill={colors.primary[800]} fontSize={11} fontWeight={700}>+</text>
    {/* 中心圆点 */}
    <circle cx={180} cy={80} r={3} fill={TEXT_DARK} />
    <circle cx={180} cy={176} r={3} fill={TEXT_DARK} />
  </DiagramFrame>
)

/** 2026 湖南第 11 题：单摆 v-t 图像 + 刻度尺测量摆长图 */
export const Prob2026Hunan11Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={195} title="2026 湖南第 11 题题干示意图">
    {/* 图 1：正弦 v-t 图像 */}
    <g transform="translate(18, 12)">
      <line x1={30} y1={80} x2={252} y2={80} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <polygon points="256,80 247,76 247,84" fill={STROKE_MAIN} />
      <line x1={30} y1={144} x2={30} y2={16} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <polygon points="30,10 26,19 34,19" fill={STROKE_MAIN} />
      <text x={38} y={20} fill={TEXT_DARK} fontSize={12} fontStyle="italic">v</text>
      <text x={242} y={98} fill={TEXT_DARK} fontSize={12}>t/s</text>
      <text x={16} y={84} fill={TEXT_DARK} fontSize={12}>0</text>
      <path
        d="M30,80 C44,18 68,18 82,80 C96,142 120,142 134,80 C148,18 172,18 186,80 C200,142 224,142 238,80"
        fill="none"
        stroke={COLOR_VEL}
        strokeWidth={2.2}
      />
      <text x={66} y={96} fill={TEXT_DARK} fontSize={11}>0.3π</text>
      <text x={118} y={96} fill={TEXT_DARK} fontSize={11}>0.6π</text>
      <text x={170} y={96} fill={TEXT_DARK} fontSize={11}>0.9π</text>
      <text x={218} y={96} fill={TEXT_DARK} fontSize={11}>1.2π</text>
      <text x={122} y={172} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 1</text>
    </g>

    {/* 图 2：放大镜中的摆球与刻度尺 */}
    <g transform="translate(320, 12)">
      <circle cx={96} cy={78} r={66} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
      {/* 左侧刻度尺 */}
      <line x1={62} y1={22} x2={62} y2={134} stroke={STROKE_MAIN} strokeWidth={1.5} />
      {Array.from({ length: 21 }).map((_, i) => (
        <line
          key={i}
          x1={62}
          y1={28 + i * 5}
          x2={i % 5 === 0 ? 48 : 54}
          y2={28 + i * 5}
          stroke={STROKE_MAIN}
          strokeWidth={i % 5 === 0 ? 1.4 : 0.9}
        />
      ))}
      {/* 摆线与摆球 */}
      <line x1={96} y1={12} x2={96} y2={58} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <circle cx={96} cy={78} r={20} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.8} />
      {/* a、b、c 虚线标记 */}
      <line x1={96} y1={58} x2={148} y2={58} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={152} y={62} fill={TEXT_DARK} fontSize={12} fontStyle="italic">a</text>
      <line x1={96} y1={78} x2={148} y2={78} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={152} y={82} fill={TEXT_DARK} fontSize={12} fontStyle="italic">b</text>
      <line x1={96} y1={98} x2={148} y2={98} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={152} y={102} fill={TEXT_DARK} fontSize={12} fontStyle="italic">c</text>
      <text x={82} y={172} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 2</text>
    </g>
  </DiagramFrame>
)

/** 2026 湖南第 12 题：霍尔元件微小位移实验（图 1~图 5 纯净题干态，图 5 不画第 4、5 点和答案拟合直线） */
export const Prob2026Hunan12Diagram: React.FC<ProblemDiagramProps> = () => {
  // 仅预绘除第 4、5 组外的 8 个数据点（U: 0..100 -> x: 0..160; z: 10..15 -> y: 120..0）
  const presetPts: Array<[number, number]> = [
    [9, 11.67],
    [16, 11.96],
    [25, 12.302],
    [48, 13.27],
    [57, 13.594],
    [67, 13.93],
    [74, 14.246],
    [81, 14.585],
  ]

  return (
    <DiagramFrame width={560} height={360} title="2026 湖南第 12 题题干示意图">
      {/* 图 1：同极相对磁体 + 铜杆 + 霍尔元件 */}
      <g transform="translate(24, 8)">
        <line x1={54} y1={14} x2={54} y2={132} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <polygon points="54,8 50,16 58,16" fill={STROKE_MAIN} />
        <text x={60} y={18} fill={TEXT_DARK} fontSize={12} fontStyle="italic">z</text>
        {/* 上磁体 N / S */}
        <rect x={36} y={24} width={36} height={20} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={49} y={39} fill={TEXT_DARK} fontSize={11} fontWeight={600}>N</text>
        <rect x={36} y={44} width={36} height={18} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={50} y={58} fill={TEXT_DARK} fontSize={11} fontWeight={600}>S</text>
        {/* 霍尔元件 */}
        <polygon points="36,76 72,76 64,84 28,84" fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={14} y={84} fill={TEXT_DARK} fontSize={10}>霍尔</text>
        <text x={14} y={96} fill={TEXT_DARK} fontSize={10}>元件</text>
        {/* 铜杆与测微器 */}
        <rect x={72} y={77} width={22} height={6} fill={colors.accent[100]} stroke={STROKE_MAIN} strokeWidth={1.1} />
        <rect x={94} y={40} width={14} height={74} fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <text x={78} y={128} fill={TEXT_MUTED} fontSize={11}>铜杆</text>
        {/* 下磁体 S / N */}
        <rect x={36} y={96} width={36} height={18} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={50} y={110} fill={TEXT_DARK} fontSize={11} fontWeight={600}>S</text>
        <rect x={36} y={114} width={36} height={20} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={49} y={129} fill={TEXT_DARK} fontSize={11} fontWeight={600}>N</text>
        <text x={44} y={154} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 1</text>
      </g>

      {/* 图 2：霍尔元件电路图 */}
      <g transform="translate(185, 10)">
        {/* 顶部 mV 表（悬空待接） */}
        <circle cx={115} cy={22} r={14} fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={104} y={26} fill={TEXT_DARK} fontSize={11}>mV</text>
        <line x1={65} y1={22} x2={101} y2={22} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <line x1={129} y1={22} x2={165} y2={22} stroke={STROKE_MAIN} strokeWidth={1.3} />
        {/* 霍尔元件长方体 */}
        <polygon points="82,68 148,68 134,82 68,82" fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <rect x={68} y={82} width={66} height={8} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={88} y={102} fill={TEXT_DARK} fontSize={11}>霍尔元件</text>
        <circle cx={60} cy={76} r={2.5} fill={STROKE_MAIN} />
        <text x={50} y={70} fill={TEXT_DARK} fontSize={11}>a</text>
        <circle cx={154} cy={76} r={2.5} fill={STROKE_MAIN} />
        <text x={156} y={70} fill={TEXT_DARK} fontSize={11}>b</text>
        <circle cx={126} cy={62} r={2.5} fill={STROKE_MAIN} />
        <text x={130} y={60} fill={TEXT_DARK} fontSize={11}>c</text>
        <circle cx={90} cy={88} r={2.5} fill={STROKE_MAIN} />
        <text x={80} y={96} fill={TEXT_DARK} fontSize={11}>d</text>
        {/* 工作回路 */}
        <polyline points="60,76 34,76 34,126 54,126" fill="none" stroke={STROKE_MAIN} strokeWidth={1.3} />
        <circle cx={66} cy={126} r={12} fill="none" stroke={STROKE_MAIN} strokeWidth={1.3} />
        <text x={57} y={130} fill={TEXT_DARK} fontSize={10}>mA</text>
        <line x1={78} y1={126} x2={92} y2={126} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <rect x={92} y={118} width={36} height={16} fill="none" stroke={STROKE_MAIN} strokeWidth={1.3} />
        <text x={98} y={130} fill={TEXT_DARK} fontSize={10}>电源</text>
        <line x1={128} y1={126} x2={148} y2={126} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <line x1={148} y1={126} x2={164} y2={116} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={150} y={116} fill={TEXT_DARK} fontSize={10}>S</text>
        <polyline points="164,126 190,126 190,76 154,76" fill="none" stroke={STROKE_MAIN} strokeWidth={1.3} />
        <text x={102} y={152} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 2</text>
      </g>

      {/* 图 3：mV 毫伏表（指针正指 50） */}
      <g transform="translate(410, 14)">
        <path d="M12,64 A66,66 0 0 1 124,64" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        {[0, 20, 40, 60, 80, 100].map((v) => {
          const ang = ((150 - v * 1.2) * Math.PI) / 180
          const x1 = 68 + 56 * Math.cos(ang)
          const y1 = 84 - 56 * Math.sin(ang)
          const x2 = 68 + 64 * Math.cos(ang)
          const y2 = 84 - 64 * Math.sin(ang)
          const tx = 68 + 44 * Math.cos(ang)
          const ty = 84 - 44 * Math.sin(ang)
          return (
            <g key={v}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={STROKE_MAIN} strokeWidth={1.4} />
              <text x={tx - 6} y={ty + 4} fill={TEXT_DARK} fontSize={9}>{v}</text>
            </g>
          )
        })}
        {/* 指针指 50 */}
        <line x1={68} y1={84} x2={68} y2={20} stroke={COLOR_FORCE} strokeWidth={1.8} />
        <text x={58} y={66} fill={TEXT_DARK} fontSize={11}>mV</text>
        <text x={54} y={102} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 3</text>
      </g>

      {/* 图 4：螺旋测微器（11.350 mm） */}
      <g transform="translate(390, 128)">
        <rect x={16} y={24} width={92} height={46} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <line x1={16} y1={47} x2={108} y2={47} stroke={STROKE_MAIN} strokeWidth={1.3} />
        {/* 固定刻度 0..11 */}
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={i}
            x1={22 + i * 7}
            y1={47}
            x2={22 + i * 7}
            y2={i % 5 === 0 ? 35 : 41}
            stroke={STROKE_MAIN}
            strokeWidth={i % 5 === 0 ? 1.3 : 1}
          />
        ))}
        {/* 下方半毫米刻线（到 10.5，不露 11.5） */}
        {Array.from({ length: 11 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1={25.5 + i * 7}
            y1={47}
            x2={25.5 + i * 7}
            y2={53}
            stroke={STROKE_MAIN}
            strokeWidth={1}
          />
        ))}
        <text x={19} y={64} fill={TEXT_DARK} fontSize={10}>0</text>
        <text x={54} y={64} fill={TEXT_DARK} fontSize={10}>5</text>
        <text x={86} y={64} fill={TEXT_DARK} fontSize={10}>10</text>
        {/* 可动套筒 */}
        <rect x={108} y={14} width={44} height={66} fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.4} />
        {[30, 35, 40].map((v) => {
          const yy = 47 + (35 - v) * 3.2
          return (
            <g key={v}>
              <line x1={108} y1={yy} x2={122} y2={yy} stroke={STROKE_MAIN} strokeWidth={1.3} />
              <text x={125} y={yy + 4} fill={TEXT_DARK} fontSize={10}>{v}</text>
            </g>
          )
        })}
        <text x={68} y={98} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 4</text>
      </g>

      {/* 图 5：z-U 坐标网格（仅预绘 8 个点，不画第 4、5 点和答案拟合直线） */}
      <g transform="translate(86, 198)">
        {/* 网格 */}
        {Array.from({ length: 11 }).map((_, i) => (
          <line
            key={`gx-${i}`}
            x1={i * 22}
            y1={0}
            x2={i * 22}
            y2={120}
            stroke={colors.neutral[300]}
            strokeWidth={i % 2 === 0 ? 1 : 0.6}
          />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={`gy-${i}`}
            x1={0}
            y1={i * 24}
            x2={220}
            y2={i * 24}
            stroke={colors.neutral[300]}
            strokeWidth={1}
          />
        ))}
        {/* 坐标轴 */}
        <line x1={0} y1={120} x2={236} y2={120} stroke={STROKE_MAIN} strokeWidth={1.5} />
        <polygon points="242,120 233,116 233,124" fill={STROKE_MAIN} />
        <line x1={0} y1={120} x2={0} y2={-12} stroke={STROKE_MAIN} strokeWidth={1.5} />
        <polygon points="0,-18 -4,-9 4,-9" fill={STROKE_MAIN} />
        <text x={8} y={-8} fill={TEXT_DARK} fontSize={11}>z/mm</text>
        <text x={244} y={124} fill={TEXT_DARK} fontSize={11}>U/mV</text>
        {[0, 20, 40, 60, 80, 100].map((u, i) => (
          <text key={u} x={i * 44 - 6} y={134} fill={TEXT_DARK} fontSize={10}>{u}</text>
        ))}
        {[10, 11, 12, 13, 14, 15].map((z, i) => (
          <text key={z} x={-20} y={124 - i * 24} fill={TEXT_DARK} fontSize={10}>{z}</text>
        ))}
        {/* 预绘 8 个 × 点 */}
        {presetPts.map(([u, z], idx) => {
          const px = u * 2.2
          const py = (15 - z) * 24
          return (
            <g key={idx} stroke={TEXT_DARK} strokeWidth={1.4}>
              <line x1={px - 3.5} y1={py - 3.5} x2={px + 3.5} y2={py + 3.5} />
              <line x1={px - 3.5} y1={py + 3.5} x2={px + 3.5} y2={py - 3.5} />
            </g>
          )
        })}
        <text x={96} y={152} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 5</text>
      </g>
    </DiagramFrame>
  )
}

/* ──────────────────────── 2026 广东卷（10 幅） ──────────────────────── */

/** 2026 广东第 2 题：双极型静电卡盘吸附晶片 */
export const Prob2026Guangdong02Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={380} height={180} title="2026 广东第 2 题题干示意图" maxWidth="max-w-[390px]">
    {/* 静电卡盘本体 */}
    <rect x={60} y={24} width={200} height={74} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={274} y={38} fill={TEXT_DARK} fontSize={12}>静电卡盘</text>
    {/* 高压电源 */}
    <polyline points="116,74 116,42 156,42" fill="none" stroke={STROKE_MAIN} strokeWidth={1.5} />
    <line x1={156} y1={34} x2={156} y2={50} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={164} y1={28} x2={164} y2={56} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <polyline points="164,42 204,42 204,74" fill="none" stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={134} y={64} fill={TEXT_DARK} fontSize={11}>高压电源</text>
    {/* 双电极（左负右正） */}
    <rect x={76} y={74} width={80} height={14} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={82} y={85} fill={TEXT_DARK} fontSize={12}>− − − − −</text>
    <rect x={164} y={74} width={80} height={14} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={169} y={85} fill={TEXT_DARK} fontSize={12}>+ + + + +</text>
    <text x={274} y={80} fill={TEXT_DARK} fontSize={12}>双电极</text>
    {/* 晶片（左正右负感应电荷） */}
    <rect x={60} y={118} width={200} height={28} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={78} y={135} fill={colors.primary[800]} fontSize={12}>+ + + + +</text>
    <text x={172} y={135} fill={colors.primary[800]} fontSize={12}>− − − − −</text>
    <text x={274} y={136} fill={TEXT_DARK} fontSize={12}>晶片</text>
    {/* 指向引线 */}
    <line x1={260} y1={34} x2={270} y2={34} stroke={STROKE_SUB} strokeWidth={1.1} />
    <line x1={244} y1={78} x2={270} y2={76} stroke={STROKE_SUB} strokeWidth={1.1} />
    <line x1={260} y1={132} x2={270} y2={132} stroke={STROKE_SUB} strokeWidth={1.1} />
  </DiagramFrame>
)

/** 2026 广东第 3 题：非正弦交流输出 U-t 图像 */
export const Prob2026Guangdong03Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={360} height={190} title="2026 广东第 3 题题干示意图" maxWidth="max-w-[370px]">
    {/* 坐标轴 */}
    <line x1={68} y1={96} x2={310} y2={96} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <polygon points="315,96 305,92 305,100" fill={STROKE_MAIN} />
    <line x1={68} y1={164} x2={68} y2={26} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <polygon points="68,20 64,30 72,30" fill={STROKE_MAIN} />
    <text x={78} y={32} fill={TEXT_DARK} fontSize={12}>U/V</text>
    <text x={294} y={114} fill={TEXT_DARK} fontSize={12}>t/s</text>
    <text x={54} y={100} fill={TEXT_DARK} fontSize={12}>0</text>
    <text x={36} y={44} fill={TEXT_DARK} fontSize={11}>200</text>
    <text x={36} y={72} fill={TEXT_DARK} fontSize={11}>100</text>
    <text x={30} y={126} fill={TEXT_DARK} fontSize={11}>−100</text>
    <text x={30} y={154} fill={TEXT_DARK} fontSize={11}>−200</text>
    {/* 时间刻度 */}
    <text x={110} y={112} fill={TEXT_DARK} fontSize={11}>0.01</text>
    <text x={164} y={112} fill={TEXT_DARK} fontSize={11}>0.02</text>
    <text x={216} y={112} fill={TEXT_DARK} fontSize={11}>0.03</text>
    <text x={264} y={112} fill={TEXT_DARK} fontSize={11}>0.04</text>
    {/* 尖峰非正弦波形 */}
    <path
      d="M68,150 Q88,120 120,40 Q152,120 172,150 Q192,120 224,40 Q256,120 276,150 Q284,132 292,110"
      fill="none"
      stroke={COLOR_VEL}
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
    {/* 虚线参考 */}
    <line x1={68} y1={40} x2={224} y2={40} stroke={STROKE_DASH} strokeWidth={1.1} strokeDasharray="4 3" />
    <line x1={120} y1={40} x2={120} y2={96} stroke={STROKE_DASH} strokeWidth={1.1} strokeDasharray="4 3" />
    <line x1={224} y1={40} x2={224} y2={96} stroke={STROKE_DASH} strokeWidth={1.1} strokeDasharray="4 3" />
  </DiagramFrame>
)

/** 2026 广东第 5 题：月球圆柱形阴影坑平抛着陆 */
export const Prob2026Guangdong05Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={420} height={210} title="2026 广东第 5 题题干示意图" maxWidth="max-w-[430px]">
    {/* 月面与阴影坑轮廓 */}
    <polyline
      points="40,90 156,90 156,170 296,170 296,90 368,90"
      fill="none"
      stroke={STROKE_MAIN}
      strokeWidth={2.2}
    />
    {/* 阴影排线 */}
    {[56, 78, 100, 122, 144, 308, 330, 352].map((x) => (
      <line key={x} x1={x} y1={90} x2={x - 8} y2={102} stroke={STROKE_DASH} strokeWidth={1.2} />
    ))}
    {[172, 194, 216, 238, 260, 282].map((x) => (
      <line key={`b-${x}`} x1={x} y1={170} x2={x - 8} y2={182} stroke={STROKE_DASH} strokeWidth={1.2} />
    ))}
    {/* P 点与飞行器 */}
    <circle cx={96} cy={90} r={3} fill={STROKE_MAIN} />
    <text x={90} y={114} fill={TEXT_DARK} fontSize={12} fontStyle="italic">P</text>
    <circle cx={96} cy={38} r={5} fill={colors.primary[600]} />
    <text x={70} y={24} fill={TEXT_DARK} fontSize={12}>飞行器</text>
    <line x1={102} y1={38} x2={138} y2={38} stroke={COLOR_VEL} strokeWidth={2} />
    <polygon points="144,38 135,34 135,42" fill={COLOR_VEL} />
    <text x={148} y={42} fill={COLOR_VEL} fontSize={12} fontStyle="italic">v₀</text>
    {/* 尺寸标注 H、l、d、h */}
    <line x1={82} y1={38} x2={82} y2={90} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={64} y={68} fill={TEXT_DARK} fontSize={12} fontStyle="italic">H</text>
    <line x1={96} y1={74} x2={156} y2={74} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={124} y={68} fill={TEXT_DARK} fontSize={12} fontStyle="italic">l</text>
    <line x1={156} y1={192} x2={296} y2={192} stroke={STROKE_SUB} strokeWidth={1.2} />
    <polygon points="156,192 164,188 164,196" fill={STROKE_SUB} />
    <polygon points="296,192 288,188 288,196" fill={STROKE_SUB} />
    <text x={221} y={188} fill={TEXT_DARK} fontSize={12} fontStyle="italic">d</text>
    <line x1={322} y1={90} x2={322} y2={170} stroke={STROKE_SUB} strokeWidth={1.2} />
    <polygon points="322,90 318,98 326,98" fill={STROKE_SUB} />
    <polygon points="322,170 318,162 326,162" fill={STROKE_SUB} />
    <text x={330} y={134} fill={TEXT_DARK} fontSize={12} fontStyle="italic">h</text>
    {/* 着陆线 */}
    <text x={208} y={156} fill={TEXT_DARK} fontSize={12}>着陆线</text>
  </DiagramFrame>
)

/** 2026 广东第 6 题：行星对卫星的潮汐引力差值 */
export const Prob2026Guangdong06Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={420} height={175} title="2026 广东第 6 题题干示意图" maxWidth="max-w-[430px]">
    {/* 行星 M */}
    <circle cx={96} cy={86} r={54} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <circle cx={96} cy={86} r={3} fill={TEXT_DARK} />
    <text x={90} y={64} fill={TEXT_DARK} fontSize={13} fontStyle="italic">M</text>
    <text x={82} y={48} fill={TEXT_DARK} fontSize={12}>行星</text>
    {/* 卫星 R */}
    <circle cx={292} cy={86} r={28} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <circle cx={292} cy={86} r={3} fill={TEXT_DARK} />
    <text x={278} y={50} fill={TEXT_DARK} fontSize={12}>卫星</text>
    {/* 中心连线 r */}
    <line x1={96} y1={86} x2={292} y2={86} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={198} y={80} fill={TEXT_DARK} fontSize={13} fontStyle="italic">r</text>
    {/* 半径 R */}
    <line x1={292} y1={86} x2={312} y2={66} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={294} y={70} fill={TEXT_DARK} fontSize={12} fontStyle="italic">R</text>
    {/* 最近点、最远点 */}
    <circle cx={264} cy={86} r={3} fill={colors.accent[600]} />
    <text x={218} y={142} fill={TEXT_DARK} fontSize={12}>最近点</text>
    <line x1={264} y1={89} x2={240} y2={126} stroke={STROKE_SUB} strokeWidth={1.1} />
    <circle cx={320} cy={86} r={3} fill={colors.accent[600]} />
    <text x={306} y={142} fill={TEXT_DARK} fontSize={12}>最远点</text>
    <line x1={320} y1={89} x2={326} y2={126} stroke={STROKE_SUB} strokeWidth={1.1} />
  </DiagramFrame>
)

/** 2026 广东第 7 题：梳齿状可变电容器（图 a、图 b 及 A/B/C/D 选项图，无高亮答案框） */
export const Prob2026Guangdong07Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={240} title="2026 广东第 7 题题干示意图">
    {/* 图 a：梳齿状可变电容器 */}
    <g transform="translate(86, 12)">
      <rect x={0} y={0} width={104} height={10} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
      {[8, 28, 48, 68, 88].map((x) => (
        <rect key={`t-${x}`} x={x} y={10} width={6} height={42} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.2} />
      ))}
      <rect x={0} y={56} width={104} height={10} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.4} />
      {[18, 38, 58, 78].map((x) => (
        <rect key={`b-${x}`} x={x} y={24} width={6} height={32} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.2} />
      ))}
      <text x={112} y={26} fill={TEXT_DARK} fontSize={11}>固定极板</text>
      <text x={112} y={58} fill={TEXT_DARK} fontSize={11}>动极板</text>
      <text x={112} y={72} fill={TEXT_MUTED} fontSize={10}>上下运动</text>
      <text x={42} y={90} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 a</text>
    </g>

    {/* 图 b：充放电切换电路 */}
    <g transform="translate(306, 14)">
      {/* 左侧电源 E */}
      <polyline points="20,44 20,76 74,76" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
      <line x1={12} y1={40} x2={28} y2={40} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <line x1={15} y1={44} x2={25} y2={44} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <text x={2} y={48} fill={TEXT_DARK} fontSize={11} fontStyle="italic">E</text>
      <polyline points="20,40 20,16 54,16" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
      {/* 开关 S（a/b/c） */}
      <circle cx={58} cy={16} r={2.5} fill={STROKE_MAIN} />
      <text x={48} y={10} fill={TEXT_DARK} fontSize={11} fontStyle="italic">a</text>
      <circle cx={74} cy={6} r={2.5} fill={STROKE_MAIN} />
      <text x={71} y={0} fill={TEXT_DARK} fontSize={11} fontStyle="italic">b</text>
      <circle cx={90} cy={16} r={2.5} fill={STROKE_MAIN} />
      <text x={94} y={10} fill={TEXT_DARK} fontSize={11} fontStyle="italic">c</text>
      <line x1={74} y1={28} x2={74} y2={8} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <text x={80} y={28} fill={TEXT_DARK} fontSize={11}>S</text>
      {/* 可变电容 C */}
      <line x1={74} y1={28} x2={74} y2={46} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <line x1={62} y1={46} x2={86} y2={46} stroke={STROKE_MAIN} strokeWidth={1.8} />
      <line x1={62} y1={54} x2={86} y2={54} stroke={STROKE_MAIN} strokeWidth={1.8} />
      <line x1={64} y1={62} x2={84} y2={38} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <line x1={74} y1={54} x2={74} y2={76} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <text x={90} y={54} fill={TEXT_DARK} fontSize={11} fontStyle="italic">C</text>
      {/* 右侧电阻 R */}
      <polyline points="94,16 124,16 124,38" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
      <rect x={118} y={38} width={12} height={24} fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
      <text x={102} y={54} fill={TEXT_DARK} fontSize={11} fontStyle="italic">R</text>
      <polyline points="124,62 124,76 74,76" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
      <text x={60} y={90} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 b</text>
    </g>

    {/* 四个选项图（A/B/C/D，纯净无答案框） */}
    {/* A */}
    <g transform="translate(26, 128)">
      <line x1={18} y1={72} x2={100} y2={72} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <polygon points="104,72 96,69 96,75" fill={STROKE_MAIN} />
      <line x1={18} y1={72} x2={18} y2={8} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <polygon points="18,4 15,12 21,12" fill={STROKE_MAIN} />
      <text x={4} y={16} fill={TEXT_DARK} fontSize={11} fontStyle="italic">Q</text>
      <text x={102} y={76} fill={TEXT_DARK} fontSize={11} fontStyle="italic">U</text>
      <text x={6} y={78} fill={TEXT_DARK} fontSize={10}>O</text>
      <polyline points="18,72 52,20 88,20 18,72" fill="none" stroke={COLOR_VEL} strokeWidth={1.8} />
      <text x={24} y={40} fill={TEXT_DARK} fontSize={10}>①</text>
      <text x={64} y={16} fill={TEXT_DARK} fontSize={10}>②</text>
      <text x={58} y={54} fill={TEXT_DARK} fontSize={10}>③</text>
      <text x={50} y={94} fill={TEXT_DARK} fontSize={12} fontWeight={600}>A.</text>
    </g>

    {/* B */}
    <g transform="translate(158, 128)">
      <line x1={18} y1={72} x2={100} y2={72} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <polygon points="104,72 96,69 96,75" fill={STROKE_MAIN} />
      <line x1={18} y1={72} x2={18} y2={8} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <polygon points="18,4 15,12 21,12" fill={STROKE_MAIN} />
      <text x={4} y={16} fill={TEXT_DARK} fontSize={11} fontStyle="italic">Q</text>
      <text x={102} y={76} fill={TEXT_DARK} fontSize={11} fontStyle="italic">U</text>
      <text x={6} y={78} fill={TEXT_DARK} fontSize={10}>O</text>
      <polyline points="18,72 52,20 52,50 18,72" fill="none" stroke={COLOR_VEL} strokeWidth={1.8} />
      <text x={24} y={40} fill={TEXT_DARK} fontSize={10}>①</text>
      <text x={56} y={38} fill={TEXT_DARK} fontSize={10}>②</text>
      <text x={40} y={66} fill={TEXT_DARK} fontSize={10}>③</text>
      <text x={50} y={94} fill={TEXT_DARK} fontSize={12} fontWeight={600}>B.</text>
    </g>

    {/* C */}
    <g transform="translate(290, 128)">
      <line x1={18} y1={72} x2={100} y2={72} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <polygon points="104,72 96,69 96,75" fill={STROKE_MAIN} />
      <line x1={18} y1={72} x2={18} y2={8} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <polygon points="18,4 15,12 21,12" fill={STROKE_MAIN} />
      <text x={4} y={16} fill={TEXT_DARK} fontSize={11} fontStyle="italic">U</text>
      <text x={102} y={76} fill={TEXT_DARK} fontSize={11} fontStyle="italic">C</text>
      <text x={6} y={78} fill={TEXT_DARK} fontSize={10}>O</text>
      <polyline points="38,72 38,20 78,44 78,72" fill="none" stroke={COLOR_VEL} strokeWidth={1.8} />
      <text x={26} y={48} fill={TEXT_DARK} fontSize={10}>①</text>
      <text x={58} y={28} fill={TEXT_DARK} fontSize={10}>②</text>
      <text x={81} y={60} fill={TEXT_DARK} fontSize={10}>③</text>
      <text x={50} y={94} fill={TEXT_DARK} fontSize={12} fontWeight={600}>C.</text>
    </g>

    {/* D */}
    <g transform="translate(418, 128)">
      <line x1={18} y1={72} x2={100} y2={72} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <polygon points="104,72 96,69 96,75" fill={STROKE_MAIN} />
      <line x1={18} y1={72} x2={18} y2={8} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <polygon points="18,4 15,12 21,12" fill={STROKE_MAIN} />
      <text x={4} y={16} fill={TEXT_DARK} fontSize={11} fontStyle="italic">U</text>
      <text x={102} y={76} fill={TEXT_DARK} fontSize={11} fontStyle="italic">C</text>
      <text x={6} y={78} fill={TEXT_DARK} fontSize={10}>O</text>
      <polyline points="80,72 80,44 38,20 38,72" fill="none" stroke={COLOR_VEL} strokeWidth={1.8} />
      <text x={84} y={56} fill={TEXT_DARK} fontSize={10}>①</text>
      <text x={56} y={28} fill={TEXT_DARK} fontSize={10}>②</text>
      <text x={26} y={56} fill={TEXT_DARK} fontSize={10}>③</text>
      <text x={50} y={94} fill={TEXT_DARK} fontSize={12} fontWeight={600}>D.</text>
    </g>
  </DiagramFrame>
)

/** 2026 广东第 8 题：十字交叉双轻绳四球匀速圆周运动 */
export const Prob2026Guangdong08Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={380} height={130} title="2026 广东第 8 题题干示意图" maxWidth="max-w-[390px]">
    {/* 两根垂直交叉轻绳 */}
    <line x1={52} y1={66} x2={328} y2={66} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={190} y1={22} x2={190} y2={110} stroke={STROKE_MAIN} strokeWidth={1.8} />
    {/* 中心点 O */}
    <circle cx={190} cy={66} r={3} fill={TEXT_DARK} />
    <text x={174} y={82} fill={TEXT_DARK} fontSize={13} fontStyle="italic">O</text>
    {/* 四球 P、Q、M、N */}
    <circle cx={52} cy={66} r={5.5} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={46} y={50} fill={TEXT_DARK} fontSize={13} fontStyle="italic">P</text>
    <circle cx={328} cy={66} r={5.5} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={320} y={50} fill={TEXT_DARK} fontSize={13} fontStyle="italic">Q</text>
    <circle cx={190} cy={22} r={5.5} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={200} y={24} fill={TEXT_DARK} fontSize={13} fontStyle="italic">M</text>
    <circle cx={190} cy={110} r={5.5} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={200} y={118} fill={TEXT_DARK} fontSize={13} fontStyle="italic">N</text>
    {/* 角速度转向箭头 ω */}
    <path d="M132,56 A32,26 0 0 1 158,34" fill="none" stroke={COLOR_VEL} strokeWidth={1.4} />
    <polygon points="163,31 154,31 158,39" fill={COLOR_VEL} />
    <path d="M244,74 A32,26 0 0 1 222,98" fill="none" stroke={COLOR_VEL} strokeWidth={1.4} />
    <polygon points="217,101 226,101 222,93" fill={COLOR_VEL} />
    <text x={232} y={102} fill={COLOR_VEL} fontSize={13} fontStyle="italic">ω</text>
  </DiagramFrame>
)

/** 2026 广东第 9 题：顶角 90° 锥形直光纤气泡传感器 */
export const Prob2026Guangdong09Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={380} height={210} title="2026 广东第 9 题题干示意图" maxWidth="max-w-[390px]">
    {/* 流动液体区域 */}
    <rect x={44} y={116} width={280} height={74} fill={colors.primary[50]} stroke="none" />
    {[130, 148, 166, 182].map((y) => (
      <line key={y} x1={48} y1={y} x2={318} y2={y} stroke={STROKE_DASH} strokeWidth={1} strokeDasharray="5 4" />
    ))}
    <text x={282} y={154} fill={TEXT_DARK} fontSize={12}>流动</text>
    <text x={282} y={170} fill={TEXT_DARK} fontSize={12}>液体</text>
    <line x1={284} y1={178} x2={308} y2={178} stroke={STROKE_MAIN} strokeWidth={1.3} />
    <polygon points="314,178 306,175 306,181" fill={STROKE_MAIN} />
    {/* 直光纤本体 + 底端 90° 锥形 */}
    <polygon
      points="126,38 234,38 234,132 180,186 126,132"
      fill={colors.neutral[50]}
      stroke={STROKE_MAIN}
      strokeWidth={1.8}
    />
    <ellipse cx={180} cy={38} rx={54} ry={12} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.5} />
    {/* 轴线 */}
    <line x1={180} y1={16} x2={180} y2={194} stroke={STROKE_DASH} strokeWidth={1.1} strokeDasharray="4 3" />
    <text x={186} y={24} fill={TEXT_DARK} fontSize={12}>轴线</text>
    {/* 入射光与探测光 */}
    <line x1={152} y1={18} x2={152} y2={152} stroke={COLOR_FORCE} strokeWidth={1.6} />
    <polygon points="152,158 148,149 156,149" fill={COLOR_FORCE} />
    <text x={118} y={24} fill={TEXT_DARK} fontSize={12}>入射光</text>
    <line x1={208} y1={158} x2={208} y2={58} stroke={COLOR_FORCE} strokeWidth={1.6} />
    <polygon points="208,52 204,61 212,61" fill={COLOR_FORCE} />
    <line x1={152} y1={158} x2={208} y2={158} stroke={COLOR_FORCE} strokeWidth={1.6} />
    <text x={242} y={84} fill={TEXT_DARK} fontSize={12}>探测器</text>
    <line x1={234} y1={80} x2={240} y2={80} stroke={STROKE_SUB} strokeWidth={1.1} />
    <text x={72} y={96} fill={TEXT_DARK} fontSize={12}>光纤</text>
    <line x1={100} y1={94} x2={126} y2={106} stroke={STROKE_SUB} strokeWidth={1.1} />
    {/* 气泡 */}
    <ellipse cx={102} cy={156} rx={22} ry={12} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.3} strokeDasharray="3 2" />
    <text x={88} y={160} fill={TEXT_DARK} fontSize={11}>气泡</text>
  </DiagramFrame>
)

/** 2026 广东第 10 题：长方体电子磁谱仪 */
export const Prob2026Guangdong10Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={440} height={210} title="2026 广东第 10 题题干示意图" maxWidth="max-w-[460px]">
    {/* 长方体底面与顶框透视 */}
    <polygon points="116,160 326,160 374,98 164,98" fill={colors.primary[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <polygon points="116,130 326,130 374,68 164,68" fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={116} y1={130} x2={116} y2={160} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={326} y1={130} x2={326} y2={160} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={374} y1={68} x2={374} y2={98} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={164} y1={68} x2={164} y2={98} stroke={STROKE_SUB} strokeWidth={1.3} strokeDasharray="4 3" />
    {/* 准直器与电子束 */}
    <rect x={80} y={148} width={36} height={14} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={24} y={160} fill={TEXT_DARK} fontSize={12}>电子束</text>
    <line x1={62} y1={155} x2={80} y2={155} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <polygon points="82,155 74,152 74,158" fill={STROKE_MAIN} />
    <text x={74} y={140} fill={TEXT_DARK} fontSize={12}>准直器</text>
    {/* 磁场 B 竖直向上 */}
    <line x1={236} y1={142} x2={236} y2={92} stroke={COLOR_FIELD} strokeWidth={1.8} />
    <polygon points="236,86 232,95 240,95" fill={COLOR_FIELD} />
    <text x={244} y={120} fill={COLOR_FIELD} fontSize={13} fontStyle="italic">B</text>
    {/* 三条电子偏转轨迹 */}
    <path d="M116,158 Q182,158 148,118" fill="none" stroke={COLOR_FORCE} strokeWidth={1.8} />
    <text x={172} y={138} fill={TEXT_DARK} fontSize={11}>电子 1</text>
    <path d="M116,158 Q232,158 266,98" fill="none" stroke={COLOR_VEL} strokeWidth={1.8} />
    <text x={264} y={128} fill={TEXT_DARK} fontSize={11}>电子 2</text>
    <path d="M116,158 Q250,158 354,124" fill="none" stroke={colors.accent[700]} strokeWidth={1.8} />
    <text x={264} y={154} fill={TEXT_DARK} fontSize={11}>电子 3</text>
    {/* 尺寸 a、b、x₁、x₂、x₃ */}
    <line x1={116} y1={182} x2={326} y2={182} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={218} y={196} fill={TEXT_DARK} fontSize={12} fontStyle="italic">a</text>
    <line x1={108} y1={126} x2={156} y2={64} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={116} y={92} fill={TEXT_DARK} fontSize={12} fontStyle="italic">b</text>
    <text x={136} y={114} fill={TEXT_DARK} fontSize={11}>x₁</text>
    <line x1={164} y1={52} x2={266} y2={52} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={212} y={46} fill={TEXT_DARK} fontSize={11}>x₂</text>
    <text x={358} y={142} fill={TEXT_DARK} fontSize={11}>x₃</text>
  </DiagramFrame>
)

/** 2026 广东第 11 题：薄膜压缩时间实验（图 a + 图 b + 图 c） */
export const Prob2026Guangdong11Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={560} height={240} title="2026 广东第 11 题题干示意图">
    {/* 图 a：装置示意图 */}
    <g transform="translate(12, 12)">
      <rect x={16} y={16} width={144} height={10} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <rect x={24} y={26} width={8} height={140} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <rect x={144} y={26} width={8} height={140} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <rect x={76} y={26} width={18} height={12} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={98} y={36} fill={TEXT_DARK} fontSize={10}>电磁铁</text>
      <circle cx={85} cy={44} r={4.5} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={52} y={50} fill={TEXT_DARK} fontSize={10}>小球</text>
      {/* 竖直刻度尺 */}
      <rect x={100} y={44} width={10} height={92} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.1} />
      <text x={112} y={84} fill={TEXT_DARK} fontSize={10}>刻度尺</text>
      {/* 薄膜与光谱仪 */}
      <rect x={54} y={120} width={44} height={10} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={44} y={114} fill={TEXT_DARK} fontSize={10}>薄膜</text>
      <rect x={36} y={130} width={104} height={24} fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <rect x={114} y={160} width={46} height={18} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={120} y={173} fill={TEXT_DARK} fontSize={10}>光谱仪</text>
      <text x={72} y={204} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 a</text>
    </g>

    {/* 图 b：连续 3 个时刻位置及放大刻度尺 */}
    <g transform="translate(186, 12)">
      <circle cx={38} cy={44} r={8} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <text x={33} y={28} fill={TEXT_DARK} fontSize={11} fontStyle="italic">A</text>
      <circle cx={38} cy={96} r={8} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <text x={33} y={80} fill={TEXT_DARK} fontSize={11} fontStyle="italic">B</text>
      <circle cx={38} cy={150} r={8} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <text x={33} y={136} fill={TEXT_DARK} fontSize={11} fontStyle="italic">C</text>
      <text x={2} y={166} fill={TEXT_DARK} fontSize={10}>薄膜</text>
      <line x1={18} y1={158} x2={66} y2={158} stroke={STROKE_MAIN} strokeWidth={1.6} />
      {/* s₁、s₂ */}
      <line x1={18} y1={44} x2={18} y2={96} stroke={STROKE_SUB} strokeWidth={1.1} />
      <text x={2} y={74} fill={TEXT_DARK} fontSize={11}>s₁</text>
      <line x1={18} y1={96} x2={18} y2={150} stroke={STROKE_SUB} strokeWidth={1.1} />
      <text x={2} y={128} fill={TEXT_DARK} fontSize={11}>s₂</text>
      {/* 竖直刻度尺 */}
      <rect x={54} y={28} width={10} height={130} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.1} />
      {/* 两个放大圆（A: 26.26 cm，B: 20.00 cm） */}
      <ellipse cx={128} cy={46} rx={42} ry={30} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.3} strokeDasharray="3 2" />
      <line x1={116} y1={18} x2={116} y2={74} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <line x1={116} y1={40} x2={132} y2={40} stroke={COLOR_FORCE} strokeWidth={1.2} />
      <text x={134} y={34} fill={TEXT_DARK} fontSize={10}>27</text>
      <text x={134} y={60} fill={TEXT_DARK} fontSize={10}>26</text>
      <text x={92} y={44} fill={COLOR_FORCE} fontSize={8}>26.26</text>
      <ellipse cx={128} cy={126} rx={42} ry={30} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.3} strokeDasharray="3 2" />
      <line x1={116} y1={98} x2={116} y2={154} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <line x1={116} y1={134} x2={132} y2={134} stroke={COLOR_FORCE} strokeWidth={1.2} />
      <text x={134} y={114} fill={TEXT_DARK} fontSize={10}>21</text>
      <text x={134} y={138} fill={TEXT_DARK} fontSize={10}>20</text>
      <text x={92} y={138} fill={COLOR_FORCE} fontSize={8}>20.00</text>
      <text x={66} y={204} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 b</text>
    </g>

    {/* 图 c：F - Iₚ 关系图像 */}
    <g transform="translate(384, 24)">
      {/* 网格 (140..180, 90..120) */}
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={`x-${i}`} x1={i * 34} y1={0} x2={i * 34} y2={120} stroke={colors.neutral[300]} strokeWidth={1} />
      ))}
      {Array.from({ length: 4 }).map((_, i) => (
        <line key={`y-${i}`} x1={0} y1={i * 40} x2={136} y2={i * 40} stroke={colors.neutral[300]} strokeWidth={1} />
      ))}
      <line x1={0} y1={120} x2={146} y2={120} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <polygon points="152,120 143,116 143,124" fill={STROKE_MAIN} />
      <line x1={0} y1={120} x2={0} y2={-10} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <polygon points="0,-16 -4,-7 4,-7" fill={STROKE_MAIN} />
      <text x={-26} y={-4} fill={TEXT_DARK} fontSize={11}>F/N</text>
      <text x={128} y={140} fill={TEXT_DARK} fontSize={10}>Iₚ/a.u.</text>
      {[140, 150, 160, 170, 180].map((v, i) => (
        <text key={v} x={i * 34 - 10} y={134} fill={TEXT_DARK} fontSize={9}>{v}</text>
      ))}
      {[90, 100, 110, 120].map((v, i) => (
        <text key={v} x={-22} y={124 - i * 40} fill={TEXT_DARK} fontSize={9}>{v}</text>
      ))}
      {/* 过 (140, 91) -> (158, 100) -> (180, 111) 的直线 */}
      <line x1={0} y1={116} x2={136} y2={36} stroke={COLOR_VEL} strokeWidth={2} />
      <text x={54} y={192} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 c</text>
    </g>
  </DiagramFrame>
)

/** 2026 广东第 12 题：棉花回潮率测试装置（图 a + 图 b + 图 c + 图 d 六旋钮电阻箱） */
export const Prob2026Guangdong12Diagram: React.FC<ProblemDiagramProps> = () => {
  const dials: Array<{ label: string; value: number }> = [
    { label: '×10000', value: 2 },
    { label: '×1000', value: 9 },
    { label: '×100', value: 0 },
    { label: '×10', value: 0 },
    { label: '×1', value: 0 },
    { label: '×0.1', value: 0 },
  ]

  return (
    <DiagramFrame width={560} height={240} title="2026 广东第 12 题题干示意图">
      {/* 图 a：装置 */}
      <g transform="translate(18, 18)">
        <rect x={22} y={16} width={88} height={116} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <rect x={14} y={132} width={104} height={8} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
        {/* 螺杆 */}
        <line x1={66} y1={0} x2={66} y2={36} stroke={STROKE_MAIN} strokeWidth={2} />
        {/* 弹簧 */}
        <path d="M66,36 L58,42 L74,48 L58,54 L74,60 L58,66 L66,72" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={0} y={54} fill={TEXT_DARK} fontSize={10}>弹簧</text>
        {/* 刻度尺 */}
        <rect x={82} y={34} width={7} height={44} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1} />
        <text x={96} y={58} fill={TEXT_DARK} fontSize={10}>刻度尺</text>
        {/* 绝缘压板与环形电极 */}
        <rect x={24} y={76} width={84} height={8} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.2} />
        <text x={0} y={84} fill={TEXT_DARK} fontSize={10}>电极</text>
        {/* 棉花 */}
        <rect x={26} y={86} width={80} height={44} fill={FILL_SOFT} stroke={STROKE_DASH} strokeWidth={1} />
        <text x={52} y={112} fill={TEXT_MUTED} fontSize={11}>棉花</text>
        <text x={50} y={164} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 a</text>
      </g>

      {/* 图 b：等效替代测电阻电路 */}
      <g transform="translate(154, 42)">
        <polyline points="0,48 0,16 14,16" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        {/* R */}
        <rect x={14} y={8} width={28} height={16} fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        <line x1={16} y1={28} x2={40} y2={4} stroke={STROKE_MAIN} strokeWidth={1.2} />
        <text x={24} y={40} fill={TEXT_DARK} fontSize={11} fontStyle="italic">R</text>
        <line x1={42} y1={16} x2={56} y2={16} stroke={STROKE_MAIN} strokeWidth={1.4} />
        {/* R₀ */}
        <rect x={56} y={8} width={28} height={16} fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={63} y={40} fill={TEXT_DARK} fontSize={11}>R₀</text>
        <line x1={84} y1={16} x2={98} y2={16} stroke={STROKE_MAIN} strokeWidth={1.4} />
        {/* R_c 并联 S₂ */}
        <rect x={98} y={8} width={28} height={16} fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={105} y={40} fill={TEXT_DARK} fontSize={11}>R_c</text>
        <polyline points="92,16 92,-12 104,-12" fill="none" stroke={STROKE_MAIN} strokeWidth={1.2} />
        <line x1={104} y1={-12} x2={120} y2={-22} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <text x={106} y={-24} fill={TEXT_DARK} fontSize={10}>S₂</text>
        <polyline points="120,-12 132,-12 132,16" fill="none" stroke={STROKE_MAIN} strokeWidth={1.2} />
        {/* 右侧微安表 μA */}
        <polyline points="126,16 146,16 146,34" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        <circle cx={146} cy={48} r={14} fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={136} y={52} fill={TEXT_DARK} fontSize={11}>μA</text>
        {/* 底边 E 和 S₁ */}
        <polyline points="146,62 146,84 82,84" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        <line x1={82} y1={84} x2={68} y2={74} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={70} y={100} fill={TEXT_DARK} fontSize={10}>S₁</text>
        <line x1={68} y1={84} x2={44} y2={84} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <line x1={44} y1={74} x2={44} y2={94} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <line x1={38} y1={79} x2={38} y2={89} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <text x={36} y={110} fill={TEXT_DARK} fontSize={11} fontStyle="italic">E</text>
        <polyline points="38,84 0,84 0,48" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={60} y={140} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 b</text>
      </g>

      {/* 图 c：测弹簧劲度系数 */}
      <g transform="translate(324, 52)">
        <line x1={0} y1={74} x2={72} y2={74} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <rect x={14} y={66} width={44} height={8} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.2} />
        <path d="M36,66 L29,58 L43,50 L29,42 L43,34 L36,26" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
        <rect x={24} y={14} width={24} height={12} fill="none" stroke={STROKE_MAIN} strokeWidth={1.2} strokeDasharray="3 2" />
        <text x={-4} y={24} fill={TEXT_DARK} fontSize={10}>砝码</text>
        <rect x={52} y={22} width={7} height={44} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.1} />
        <text x={24} y={130} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 c</text>
      </g>

      {/* 图 d：六旋钮电阻箱（29000 Ω） */}
      <g transform="translate(410, 26)">
        <rect x={0} y={0} width={136} height={126} rx={6} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.5} />
        {dials.map((d, idx) => {
          const col = idx % 3
          const row = Math.floor(idx / 3)
          const cx = 24 + col * 44
          const cy = 28 + row * 58
          return (
            <g key={d.label}>
              <circle cx={cx} cy={cy} r={16} fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.3} />
              <text x={cx - 4} y={cy + 5} fill={COLOR_FORCE} fontSize={13} fontWeight={700}>{d.value}</text>
              <polygon points={`${cx},${cy + 18} ${cx - 3.5},${cy + 23} ${cx + 3.5},${cy + 23}`} fill={STROKE_MAIN} />
              <text x={cx - 18} y={cy + 34} fill={TEXT_DARK} fontSize={8.5}>{d.label}</text>
            </g>
          )
        })}
        <text x={52} y={156} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图 d</text>
      </g>
    </DiagramFrame>
  )
}
