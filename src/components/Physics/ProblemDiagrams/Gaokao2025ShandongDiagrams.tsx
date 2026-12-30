/**
 * @file src/components/Physics/ProblemDiagrams/Gaokao2025ShandongDiagrams.tsx
 * @description 2025 年山东卷 16 幅纯净题干态矢量示意图（零硬编码 hex、零 marker、零裸 style fontSize）。
 */

import React from 'react'
import { colors, PHYSICS_COLORS } from '@/theme'
import type { ProblemDiagramProps } from './GaokaoProblemDiagrams'

const STROKE = colors.neutral[700]
const SUB = colors.neutral[500]
const DASH = colors.neutral[400]
const CARD = colors.neutral[50]
const FILL_SOFT = colors.neutral[100]
const FILL_PLATE = colors.neutral[200]
const FILL_A = colors.primary[100]
const FILL_B = colors.accent[100]
const TEXT = colors.neutral[800]
const MUTED = colors.neutral[600]
const VEL = PHYSICS_COLORS.velocity
const FIELD = PHYSICS_COLORS.magneticField
const FORCE = colors.danger[600]
const ACC = colors.primary[600]

function Frame({
  w,
  h,
  title,
  maxW = 'max-w-[520px]',
  children,
}: {
  w: number
  h: number
  title: string
  maxW?: string
  children: React.ReactNode
}) {
  return (
    <svg role="img" aria-label={title} viewBox={`0 0 ${w} ${h}`} className={`mx-auto block w-full ${maxW} select-none`}>
      <title>{title}</title>
      {children}
    </svg>
  )
}

function Arrow({ x, y, deg, color = STROKE, s = 5 }: { x: number; y: number; deg: number; color?: string; s?: number }) {
  return (
    <polygon
      points={`0,0 ${-s * 1.4},${-s * 0.6} ${-s * 1.4},${s * 0.6}`}
      fill={color}
      transform={`translate(${x},${y}) rotate(${deg})`}
    />
  )
}

function Ground({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  const ticks: number[] = []
  for (let x = x1; x <= x2 - 6; x += 8) ticks.push(x)
  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={STROKE} strokeWidth={1.6} />
      {ticks.map((x) => (
        <line key={x} x1={x + 4} y1={y} x2={x} y2={y + 6} stroke={SUB} strokeWidth={1.1} />
      ))}
    </g>
  )
}

/** 2025 山东第 1 题：遏止电压与金属编号 */
export const Prob2025Shandong01Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={300} h={160} title="2025 山东第 1 题题干示意图" maxW="max-w-[320px]">
    <line x1={70} y1={40} x2={250} y2={40} stroke={STROKE} strokeWidth={1.5} />
    <Arrow x={254} y={40} deg={0} s={4} />
    <line x1={70} y1={140} x2={70} y2={20} stroke={STROKE} strokeWidth={1.5} />
    <Arrow x={70} y={16} deg={-90} s={4} />
    <text x={258} y={44} fill={TEXT} fontSize={11}>金属编号</text>
    <text x={32} y={96} fill={TEXT} fontSize={11}>遏止电压/V</text>
    <text x={58} y={44} fill={TEXT} fontSize={11}>0</text>
    <text x={48} y={84} fill={TEXT} fontSize={11}>−1</text>
    <text x={48} y={120} fill={TEXT} fontSize={11}>−2</text>
    {[1, 2, 3].map((i) => (
      <g key={i}>
        <line x1={70 + i * 44} y1={40} x2={70 + i * 44} y2={35} stroke={STROKE} strokeWidth={1.2} />
        <text x={70 + i * 44} y={29} fill={TEXT} fontSize={11} textAnchor="middle">{i}</text>
      </g>
    ))}
    <circle cx={114} cy={60} r={3.5} fill={ACC} />
    <circle cx={158} cy={116} r={3.5} fill={ACC} />
    <circle cx={202} cy={92} r={3.5} fill={ACC} />
  </Frame>
)

/** 2025 山东第 2 题：分子力 F-r 图像 */
export const Prob2025Shandong02Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={300} h={170} title="2025 山东第 2 题题干示意图" maxW="max-w-[320px]">
    <line x1={48} y1={84} x2={264} y2={84} stroke={STROKE} strokeWidth={1.5} />
    <Arrow x={268} y={84} deg={0} s={4} />
    <line x1={48} y1={152} x2={48} y2={22} stroke={STROKE} strokeWidth={1.5} />
    <Arrow x={48} y={18} deg={-90} s={4} />
    <path d="M 56 26 Q 68 124 96 124 Q 130 124 252 90" fill="none" stroke={ACC} strokeWidth={2} />
    <text x={56} y={26} fill={TEXT} fontSize={12} fontStyle="italic">F</text>
    <text x={260} y={100} fill={TEXT} fontSize={12} fontStyle="italic">r</text>
    <text x={36} y={88} fill={TEXT} fontSize={11} fontStyle="italic">O</text>
    <text x={70} y={98} fill={TEXT} fontSize={11} fontStyle="italic">r₀</text>
  </Frame>
)

/** 2025 山东第 3 题：双缝干涉加偏振片 P₁, P₂ */
export const Prob2025Shandong03Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={360} h={150} title="2025 山东第 3 题题干示意图" maxW="max-w-[380px]">
    {[42, 62, 82, 102].map((y) => (
      <g key={y}>
        <line x1={26} y1={y} x2={58} y2={y} stroke={FORCE} strokeWidth={1.4} />
        <Arrow x={60} y={y} deg={0} color={FORCE} s={3.2} />
      </g>
    ))}
    <line x1={74} y1={28} x2={74} y2={122} stroke={ACC} strokeWidth={2.4} />
    <text x={74} y={20} fill={TEXT} fontSize={11} textAnchor="middle">P₁</text>
    <line x1={128} y1={28} x2={128} y2={58} stroke={STROKE} strokeWidth={2.4} />
    <line x1={128} y1={66} x2={128} y2={84} stroke={STROKE} strokeWidth={2.4} />
    <line x1={128} y1={92} x2={128} y2={122} stroke={STROKE} strokeWidth={2.4} />
    <text x={112} y={64} fill={TEXT} fontSize={10} fontStyle="italic">S₁</text>
    <text x={112} y={94} fill={TEXT} fontSize={10} fontStyle="italic">S₂</text>
    <line x1={146} y1={28} x2={146} y2={122} stroke={ACC} strokeWidth={2.4} />
    <text x={146} y={20} fill={TEXT} fontSize={11} textAnchor="middle">P₂</text>
    <line x1={24} y1={75} x2={316} y2={75} stroke={DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <line x1={310} y1={20} x2={310} y2={132} stroke={STROKE} strokeWidth={2.2} />
    <text x={310} y={14} fill={TEXT} fontSize={11} textAnchor="middle">光屏</text>
    <text x={118} y={79} fill={TEXT} fontSize={10} fontStyle="italic">O</text>
    <text x={294} y={88} fill={TEXT} fontSize={10} fontStyle="italic">O&apos;</text>
  </Frame>
)

/** 2025 山东第 6 题：轨道舱与返回舱分离 */
export const Prob2025Shandong06Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={300} h={190} title="2025 山东第 6 题题干示意图" maxW="max-w-[320px]">
    <circle cx={166} cy={95} r={70} fill="none" stroke={STROKE} strokeWidth={1.6} />
    <circle cx={166} cy={95} r={24} fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.5} />
    <text x={166} y={99} fill={TEXT} fontSize={11} textAnchor="middle">行星</text>
    {/* 轨道舱在左侧 P 点 */}
    <rect x={88} y={86} width={16} height={18} rx={3} fill={FILL_A} stroke={STROKE} strokeWidth={1.4} />
    <text x={58} y={84} fill={TEXT} fontSize={11} textAnchor="middle">轨道舱</text>
    <text x={80} y={102} fill={TEXT} fontSize={11} fontStyle="italic">P</text>
    {/* 返回舱向前弹射 */}
    <polygon points="88,138 104,138 96,152" fill={FILL_B} stroke={STROKE} strokeWidth={1.3} />
    <text x={96} y={168} fill={TEXT} fontSize={11} textAnchor="middle">返回舱</text>
    <line x1={96} y1={106} x2={96} y2={132} stroke={VEL} strokeWidth={1.6} />
    <Arrow x={96} y={134} deg={90} color={VEL} s={3.8} />
  </Frame>
)

/** 2025 山东第 7 题：传送带周期性双磁场交流发电装置 */
export const Prob2025Shandong07Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={420} h={140} title="2025 山东第 7 题题干示意图">
    <line x1={68} y1={42} x2={326} y2={42} stroke={STROKE} strokeWidth={2.5} />
    <line x1={68} y1={98} x2={326} y2={98} stroke={STROKE} strokeWidth={2.5} />
    {/* 区域 I (L×L) */}
    <rect x={162} y={42} width={56} height={56} fill="none" stroke={DASH} strokeWidth={1.2} strokeDasharray="3 2" />
    {[174, 206].map((x) =>
      [54, 86].map((y) => <circle key={`d-${x}-${y}`} cx={x} cy={y} r={1.8} fill={FIELD} />)
    )}
    <text x={190} y={74} fill={TEXT} fontSize={11} textAnchor="middle">I</text>
    {/* 区域 II (L×0.5L) */}
    <rect x={218} y={70} width={56} height={28} fill="none" stroke={DASH} strokeWidth={1.2} strokeDasharray="3 2" />
    <text x={232} y={88} fill={FIELD} fontSize={11}>×</text>
    <text x={260} y={88} fill={FIELD} fontSize={11}>×</text>
    <text x={246} y={88} fill={TEXT} fontSize={10} textAnchor="middle">II</text>
    {/* 导体棒 */}
    <line x1={120} y1={38} x2={120} y2={102} stroke={ACC} strokeWidth={2.6} />
    <line x1={232} y1={38} x2={232} y2={102} stroke={ACC} strokeWidth={2.6} />
    <line x1={26} y1={70} x2={58} y2={70} stroke={VEL} strokeWidth={1.8} />
    <Arrow x={60} y={70} deg={0} color={VEL} s={4} />
    <text x={42} y={62} fill={VEL} fontSize={11} fontStyle="italic" textAnchor="middle">v</text>
    <text x={176} y={28} fill={TEXT} fontSize={11} fontStyle="italic" textAnchor="middle">2L</text>
    <text x={144} y={74} fill={TEXT} fontSize={11} fontStyle="italic">L</text>
    {/* 储能装置 */}
    <rect x={326} y={50} width={44} height={40} rx={4} fill={FILL_SOFT} stroke={STROKE} strokeWidth={1.5} />
    <text x={348} y={68} fill={TEXT} fontSize={10} textAnchor="middle">储能</text>
    <text x={348} y={82} fill={TEXT} fontSize={10} textAnchor="middle">装置</text>
  </Frame>
)

/** 2025 山东第 8 题：斜面挡板 MN 下滑示意图 */
export const Prob2025Shandong08Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={320} h={170} title="2025 山东第 8 题题干示意图" maxW="max-w-[340px]">
    <polygon points="48,142 152,32 252,32 212,142" fill={FILL_SOFT} stroke={STROKE} strokeWidth={1.6} />
    {/* 挡板 MN */}
    <line x1={152} y1={32} x2={212} y2={142} stroke={STROKE} strokeWidth={3} />
    <text x={148} y={24} fill={TEXT} fontSize={11} fontStyle="italic">M</text>
    <text x={216} y={154} fill={TEXT} fontSize={11} fontStyle="italic">N</text>
    <text x={36} y={148} fill={TEXT} fontSize={11} fontStyle="italic">P</text>
    <text x={256} y={32} fill={TEXT} fontSize={11} fontStyle="italic">Q</text>
    {/* 材料长方体 */}
    <g transform="translate(174, 88) rotate(61)">
      <rect x={-24} y={-10} width={48} height={14} rx={2} fill={FILL_B} stroke={STROKE} strokeWidth={1.4} />
    </g>
    <text x={200} y={116} fill={TEXT} fontSize={11} fontStyle="italic">θ</text>
    <text x={226} y={116} fill={TEXT} fontSize={11} fontStyle="italic">θ</text>
  </Frame>
)

/** 2025 山东第 9 题：两列反向简谐横波 */
export const Prob2025Shandong09Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={380} h={170} title="2025 山东第 9 题题干示意图" maxW="max-w-[400px]">
    <line x1={30} y1={86} x2={346} y2={86} stroke={STROKE} strokeWidth={1.5} />
    <Arrow x={350} y={86} deg={0} s={4} />
    <line x1={190} y1={152} x2={190} y2={22} stroke={STROKE} strokeWidth={1.5} />
    <Arrow x={190} y={18} deg={-90} s={4} />
    <text x={338} y={102} fill={TEXT} fontSize={11}>x/m</text>
    <text x={198} y={24} fill={TEXT} fontSize={11}>y/cm</text>
    <text x={178} y={100} fill={TEXT} fontSize={10}>0</text>
    {/* 甲波 x in [-6, -2] */}
    <path d="M 52 72 Q 75 26 98 86 Q 121 146 144 86" fill="none" stroke={ACC} strokeWidth={2} />
    <text x={96} y={32} fill={ACC} fontSize={11}>甲 ←</text>
    <text x={44} y={70} fill={TEXT} fontSize={10} fontStyle="italic">M</text>
    {/* 乙波 x in [2, 6] */}
    <path d="M 236 72 Q 268 144 294 144 Q 320 144 332 72" fill="none" stroke={FORCE} strokeWidth={2} />
    <text x={282} y={32} fill={FORCE} fontSize={11}>乙 →</text>
    <text x={336} y={70} fill={TEXT} fontSize={10} fontStyle="italic">N</text>
    <line x1={52} y1={72} x2={332} y2={72} stroke={DASH} strokeWidth={1} strokeDasharray="3 3" />
    <text x={182} y={76} fill={TEXT} fontSize={9} textAnchor="end">1</text>
    <text x={182} y={48} fill={TEXT} fontSize={9} textAnchor="end">2</text>
    <text x={182} y={136} fill={TEXT} fontSize={9} textAnchor="end">−2</text>
    {[-6, -4, -2, 2, 4, 6].map((xv) => (
      <text key={xv} x={190 + xv * 23} y={100} fill={TEXT} fontSize={9} textAnchor="middle">{xv}</text>
    ))}
  </Frame>
)

/** 2025 山东第 10 题：无人机圆周定点投放 */
export const Prob2025Shandong10Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={300} h={210} title="2025 山东第 10 题题干示意图" maxW="max-w-[320px]">
    {/* 上发射圆 R2 */}
    <ellipse cx={150} cy={46} rx={48} ry={14} fill="none" stroke={STROKE} strokeWidth={1.6} />
    <circle cx={150} cy={46} r={2.5} fill={STROKE} />
    <line x1={150} y1={46} x2={150} y2={156} stroke={DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <text x={156} y={48} fill={TEXT} fontSize={11} fontStyle="italic">O&apos;</text>
    <text x={156} y={106} fill={TEXT} fontSize={11} fontStyle="italic">H</text>
    <text x={122} y={40} fill={TEXT} fontSize={10} fontStyle="italic">R₂</text>
    <line x1={102} y1={46} x2={150} y2={46} stroke={STROKE} strokeWidth={1.1} strokeDasharray="3 2" />
    <circle cx={102} cy={46} r={3} fill={ACC} />
    <text x={90} y={48} fill={TEXT} fontSize={11} fontStyle="italic">B</text>
    <circle cx={166} cy={34} r={3} fill={FORCE} />
    <text x={170} y={28} fill={TEXT} fontSize={11} fontStyle="italic">A</text>
    {/* 下目标圆 R1 */}
    <ellipse cx={150} cy={156} rx={82} ry={24} fill={FILL_SOFT} stroke={STROKE} strokeWidth={1.6} />
    <circle cx={150} cy={156} r={2.5} fill={STROKE} />
    <line x1={68} y1={156} x2={150} y2={156} stroke={STROKE} strokeWidth={1.2} strokeDasharray="3 2" />
    <text x={108} y={150} fill={TEXT} fontSize={10} fontStyle="italic">R₁</text>
    <text x={156} y={168} fill={TEXT} fontSize={11} fontStyle="italic">O</text>
  </Frame>
)

/** 2025 山东第 11 题：光滑半球碗内两带电球甲、乙 */
export const Prob2025Shandong11Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={320} h={210} title="2025 山东第 11 题题干示意图" maxW="max-w-[340px]">
    <path d="M 70 100 A 90 90 0 0 0 250 100" fill="none" stroke={STROKE} strokeWidth={2} />
    <circle cx={160} cy={100} r={2.5} fill={STROKE} />
    <text x={162} y={92} fill={TEXT} fontSize={11} fontStyle="italic">O</text>
    {/* A(-45°), B(+75°) */}
    <line x1={160} y1={100} x2={96} y2={164} stroke={DASH} strokeWidth={1.2} strokeDasharray="3 2" />
    <line x1={160} y1={100} x2={247} y2={123} stroke={DASH} strokeWidth={1.2} strokeDasharray="3 2" />
    <line x1={160} y1={100} x2={160} y2={190} stroke={DASH} strokeWidth={1.2} strokeDasharray="3 2" />
    <line x1={160} y1={100} x2={183} y2={187} stroke={DASH} strokeWidth={1.2} strokeDasharray="3 2" />
    {/* AB 连线及 E, F */}
    <line x1={96} y1={164} x2={247} y2={123} stroke={SUB} strokeWidth={1.2} strokeDasharray="3 2" />
    <circle cx={146} cy={150} r={2.2} fill={STROKE} />
    <circle cx={196} cy={137} r={2.2} fill={STROKE} />
    <text x={144} y={165} fill={TEXT} fontSize={10} fontStyle="italic">E</text>
    <text x={198} y={152} fill={TEXT} fontSize={10} fontStyle="italic">F</text>
    {/* 甲 A, 乙 B */}
    <circle cx={96} cy={164} r={5.5} fill={FILL_A} stroke={STROKE} strokeWidth={1.4} />
    <circle cx={247} cy={123} r={5.5} fill={FILL_B} stroke={STROKE} strokeWidth={1.4} />
    <text x={78} y={156} fill={TEXT} fontSize={11}>甲</text>
    <text x={256} y={118} fill={TEXT} fontSize={11}>乙</text>
    <text x={88} y={180} fill={TEXT} fontSize={10} fontStyle="italic">A</text>
    <text x={252} y={138} fill={TEXT} fontSize={10} fontStyle="italic">B</text>
    <text x={160} y={204} fill={TEXT} fontSize={11} fontStyle="italic" textAnchor="middle">C</text>
    <text x={188} y={200} fill={TEXT} fontSize={11} fontStyle="italic">D</text>
  </Frame>
)

/** 2025 山东第 12 题：类平抛甲图与正弦 y-t 乙图 */
export const Prob2025Shandong12Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={440} h={170} title="2025 山东第 12 题题干示意图">
    {/* 图甲 */}
    <g transform="translate(24, 18)">
      <line x1={26} y1={110} x2={176} y2={110} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={180} y={110} deg={0} s={3.5} />
      <line x1={38} y1={122} x2={38} y2={18} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={38} y={14} deg={-90} s={3.5} />
      <line x1={110} y1={24} x2={110} y2={122} stroke={DASH} strokeWidth={1.3} strokeDasharray="4 3" />
      <path d="M 38 110 Q 74 110 110 56" fill="none" stroke={ACC} strokeWidth={2} />
      <line x1={38} y1={56} x2={110} y2={56} stroke={DASH} strokeWidth={1} strokeDasharray="3 2" />
      <text x={22} y={60} fill={TEXT} fontSize={10}>2L</text>
      <text x={108} y={124} fill={TEXT} fontSize={10} textAnchor="middle">3L</text>
      <text x={74} y={36} fill={MUTED} fontSize={10} textAnchor="middle">区域I</text>
      <text x={144} y={36} fill={MUTED} fontSize={10} textAnchor="middle">区域II</text>
      <text x={102} y={142} fill={TEXT} fontSize={11} fontWeight={600} textAnchor="middle">图甲</text>
    </g>
    {/* 图乙 */}
    <g transform="translate(242, 18)">
      <line x1={20} y1={72} x2={170} y2={72} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={174} y={72} deg={0} s={3.5} />
      <line x1={28} y1={124} x2={28} y2={18} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={28} y={14} deg={-90} s={3.5} />
      <path d="M 38 44 Q 52 16 68 44 T 118 116 Q 134 128 152 100" fill="none" stroke={VEL} strokeWidth={2} />
      <text x={6} y={30} fill={TEXT} fontSize={9}>10L/3</text>
      <text x={10} y={48} fill={TEXT} fontSize={9}>2L</text>
      <text x={2} y={118} fill={TEXT} fontSize={9}>−10L/3</text>
      <text x={38} y={84} fill={TEXT} fontSize={9}>t₀</text>
      <text x={96} y={142} fill={TEXT} fontSize={11} fontWeight={600} textAnchor="middle">图乙</text>
    </g>
  </Frame>
)

/** 2025 山东第 13 题：验证牛顿第二定律与 a-F 图 */
export const Prob2025Shandong13Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={440} h={160} title="2025 山东第 13 题题干示意图">
    <g transform="translate(24, 24)">
      <line x1={12} y1={94} x2={188} y2={76} stroke={STROKE} strokeWidth={3} />
      <rect x={118} y={62} width={34} height={16} fill={FILL_A} stroke={STROKE} strokeWidth={1.4} transform="rotate(-6 135 70)" />
      <rect x={68} y={66} width={6} height={22} fill={CARD} stroke={STROKE} strokeWidth={1.2} />
      <rect x={102} y={62} width={6} height={22} fill={CARD} stroke={STROKE} strokeWidth={1.2} />
      <circle cx={14} cy={88} r={5} fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.3} />
      <line x1={9} y1={88} x2={9} y2={108} stroke={STROKE} strokeWidth={1.2} />
      <rect x={4} y={108} width={10} height={10} fill={FILL_B} stroke={STROKE} strokeWidth={1.2} />
      <text x={100} y={132} fill={TEXT} fontSize={11} fontWeight={600} textAnchor="middle">图甲</text>
    </g>
    <g transform="translate(254, 18)">
      <line x1={26} y1={112} x2={156} y2={112} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={160} y={112} deg={0} s={3.5} />
      <line x1={26} y1={112} x2={26} y2={16} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={26} y={12} deg={-90} s={3.5} />
      <line x1={48} y1={112} x2={140} y2={26} stroke={ACC} strokeWidth={2} />
      <text x={34} y={20} fill={TEXT} fontSize={10}>a/(m·s⁻²)</text>
      <text x={148} y={126} fill={TEXT} fontSize={10}>F/N</text>
      <text x={66} y={124} fill={TEXT} fontSize={9} textAnchor="middle">0.10</text>
      <text x={108} y={124} fill={TEXT} fontSize={9} textAnchor="middle">0.20</text>
      <text x={92} y={140} fill={TEXT} fontSize={11} fontWeight={600} textAnchor="middle">图乙</text>
    </g>
  </Frame>
)

/** 2025 山东第 14 题：低压与高压输电模拟实验 */
export const Prob2025Shandong14Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={440} h={145} title="2025 山东第 14 题题干示意图">
    {/* 低压图甲 */}
    <g transform="translate(20, 20)">
      <rect x={10} y={32} width={28} height={44} fill={FILL_SOFT} stroke={STROKE} strokeWidth={1.4} />
      <text x={24} y={58} fill={TEXT} fontSize={10} textAnchor="middle">12V</text>
      <line x1={38} y1={38} x2={152} y2={38} stroke={STROKE} strokeWidth={1.4} />
      <line x1={38} y1={70} x2={152} y2={70} stroke={STROKE} strokeWidth={1.4} />
      <rect x={70} y={32} width={28} height={12} fill={CARD} stroke={STROKE} strokeWidth={1.3} />
      <text x={84} y={26} fill={TEXT} fontSize={10} textAnchor="middle">R</text>
      <circle cx={120} cy={38} r={8} fill={CARD} stroke={STROKE} strokeWidth={1.3} />
      <text x={120} y={42} fill={TEXT} fontSize={9} textAnchor="middle">A₁</text>
      <circle cx={152} cy={54} r={10} fill={CARD} stroke={STROKE} strokeWidth={1.3} />
      <text x={152} y={58} fill={TEXT} fontSize={9} textAnchor="middle">L</text>
      <text x={86} y={108} fill={TEXT} fontSize={11} fontWeight={600} textAnchor="middle">图甲（低压）</text>
    </g>
    {/* 高压图丙 */}
    <g transform="translate(216, 20)">
      <rect x={8} y={32} width={28} height={44} fill={FILL_SOFT} stroke={STROKE} strokeWidth={1.4} />
      <text x={22} y={58} fill={TEXT} fontSize={10} textAnchor="middle">12V</text>
      <rect x={54} y={28} width={20} height={52} fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.4} />
      <text x={64} y={20} fill={TEXT} fontSize={10} textAnchor="middle">T₁</text>
      <line x1={36} y1={38} x2={54} y2={38} stroke={STROKE} strokeWidth={1.4} />
      <line x1={36} y1={70} x2={54} y2={70} stroke={STROKE} strokeWidth={1.4} />
      <line x1={74} y1={38} x2={136} y2={38} stroke={STROKE} strokeWidth={1.4} />
      <line x1={74} y1={70} x2={136} y2={70} stroke={STROKE} strokeWidth={1.4} />
      <rect x={92} y={32} width={26} height={12} fill={CARD} stroke={STROKE} strokeWidth={1.3} />
      <text x={105} y={26} fill={TEXT} fontSize={10} textAnchor="middle">R</text>
      <rect x={136} y={28} width={20} height={52} fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.4} />
      <text x={146} y={20} fill={TEXT} fontSize={10} textAnchor="middle">T₂</text>
      <line x1={156} y1={38} x2={186} y2={38} stroke={STROKE} strokeWidth={1.4} />
      <line x1={156} y1={70} x2={186} y2={70} stroke={STROKE} strokeWidth={1.4} />
      <circle cx={186} cy={54} r={10} fill={CARD} stroke={STROKE} strokeWidth={1.3} />
      <text x={186} y={58} fill={TEXT} fontSize={9} textAnchor="middle">L</text>
      <text x={100} y={108} fill={TEXT} fontSize={11} fontWeight={600} textAnchor="middle">图丙（高压）</text>
    </g>
  </Frame>
)

/** 2025 山东第 15 题：双圆弧光学器件 */
export const Prob2025Shandong15Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={340} h={190} title="2025 山东第 15 题题干示意图" maxW="max-w-[360px]">
    {/* OO' 中线 */}
    <line x1={40} y1={96} x2={300} y2={96} stroke={DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    {/* 上下圆弧 */}
    <path d="M 86 42 A 96 96 0 0 1 254 42 L 254 150 A 96 96 0 0 1 86 150 Z" fill={FILL_SOFT} stroke={STROKE} strokeWidth={1.8} />
    <circle cx={136} cy={96} r={2.5} fill={STROKE} />
    <circle cx={204} cy={96} r={2.5} fill={STROKE} />
    <text x={132} y={112} fill={TEXT} fontSize={11} fontStyle="italic">O</text>
    <text x={200} y={112} fill={TEXT} fontSize={11} fontStyle="italic">O&apos;</text>
    <text x={72} y={48} fill={TEXT} fontSize={10} fontStyle="italic">A</text>
    <text x={72} y={152} fill={TEXT} fontSize={10} fontStyle="italic">F</text>
    <text x={260} y={48} fill={TEXT} fontSize={10} fontStyle="italic">C</text>
    <text x={260} y={152} fill={TEXT} fontSize={10} fontStyle="italic">H</text>
    <circle cx={96} cy={138} r={2.5} fill={FORCE} />
    <text x={80} y={136} fill={TEXT} fontSize={10} fontStyle="italic">B</text>
    <line x1={42} y1={138} x2={96} y2={138} stroke={FORCE} strokeWidth={1.6} />
    <Arrow x={76} y={138} deg={0} color={FORCE} s={3.5} />
  </Frame>
)

/** 2025 山东第 16 题：带滑动摩擦轻质活塞竖直玻璃管 */
export const Prob2025Shandong16Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={260} h={190} title="2025 山东第 16 题题干示意图" maxW="max-w-[280px]">
    <rect x={76} y={24} width={108} height={144} fill={FILL_SOFT} stroke={STROKE} strokeWidth={1.6} />
    <polyline points="104,26 104,154 156,154 156,26" fill="none" stroke={STROKE} strokeWidth={2} />
    <rect x={105} y={84} width={50} height={12} fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.4} />
    <text x={130} y={130} fill={MUTED} fontSize={11} textAnchor="middle">理想气体</text>
    <line x1={164} y1={96} x2={164} y2={154} stroke={SUB} strokeWidth={1.1} />
    <Arrow x={164} y={96} deg={-90} color={SUB} s={3} />
    <Arrow x={164} y={154} deg={90} color={SUB} s={3} />
    <text x={170} y={128} fill={TEXT} fontSize={11} fontStyle="italic">h₁</text>
    <text x={130} y={182} fill={TEXT} fontSize={10} textAnchor="middle">调温装置</text>
  </Frame>
)

/** 2025 山东第 17 题：可动弯曲轨道与锁定弹簧双滑块 */
export const Prob2025Shandong17Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={420} h={180} title="2025 山东第 17 题题干示意图">
    <Ground x1={20} x2={400} y={150} />
    {/* 弹簧双滑块 a, b */}
    <rect x={58} y={128} width={22} height={22} fill={FILL_A} stroke={STROKE} strokeWidth={1.4} />
    <text x={69} y={143} fill={TEXT} fontSize={11} fontStyle="italic" textAnchor="middle">b</text>
    <polyline points="80,139 88,133 96,145 104,133 112,145 120,133 128,139" fill="none" stroke={STROKE} strokeWidth={1.4} />
    <rect x={128} y={128} width={22} height={22} fill={FILL_B} stroke={STROKE} strokeWidth={1.4} />
    <text x={139} y={143} fill={TEXT} fontSize={11} fontStyle="italic" textAnchor="middle">a</text>
    {/* 可动方形物体内含弯曲光滑槽 */}
    <path d="M 244 82 L 336 82 L 336 148 L 244 148 Z" fill={FILL_SOFT} stroke={STROKE} strokeWidth={1.6} />
    <path d="M 244 92 Q 290 156 326 82" fill="none" stroke={STROKE} strokeWidth={2.2} />
    <text x={240} y={76} fill={TEXT} fontSize={11} fontStyle="italic">P</text>
    <text x={324} y={76} fill={TEXT} fontSize={11} fontStyle="italic">Q</text>
    <text x={290} y={142} fill={MUTED} fontSize={11} fontStyle="italic" textAnchor="middle">M</text>
    {/* 下落小球 m */}
    <circle cx={326} cy={30} r={5.5} fill={ACC} stroke={STROKE} strokeWidth={1.2} />
    <line x1={326} y1={36} x2={326} y2={80} stroke={DASH} strokeWidth={1.2} strokeDasharray="3 2" />
    <text x={340} y={58} fill={TEXT} fontSize={11} fontStyle="italic">h</text>
    <text x={312} y={32} fill={TEXT} fontSize={11} fontStyle="italic">m</text>
  </Frame>
)

/** 2025 山东第 18 题：斜面双磁场区域 I、II 线框下滑 */
export const Prob2025Shandong18Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={380} h={210} title="2025 山东第 18 题题干示意图" maxW="max-w-[400px]">
    {/* 倾斜平行轨道 */}
    <line x1={62} y1={32} x2={288} y2={170} stroke={STROKE} strokeWidth={2} />
    <line x1={120} y1={14} x2={346} y2={152} stroke={STROKE} strokeWidth={2} />
    <line x1={30} y1={170} x2={360} y2={170} stroke={DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <text x={262} y={164} fill={TEXT} fontSize={11} fontStyle="italic">α</text>
    {/* 区域 I */}
    <polygon points="108,60 166,42 204,65 146,83" fill={FILL_A} fillOpacity={0.45} stroke={DASH} strokeWidth={1.2} strokeDasharray="3 2" />
    <text x={156} y={66} fill={FIELD} fontSize={11} textAnchor="middle">I (B↑)</text>
    {/* 区域 II */}
    <polygon points="184,106 242,88 308,128 250,146" fill={FILL_B} fillOpacity={0.45} stroke={DASH} strokeWidth={1.2} strokeDasharray="3 2" />
    <text x={246} y={120} fill={FIELD} fontSize={11} textAnchor="middle">II (B₁)</text>
    {/* 正方形金属框 */}
    <polygon points="74,39 132,21 156,36 98,54" fill="none" stroke={ACC} strokeWidth={2.2} />
    <text x={66} y={32} fill={TEXT} fontSize={10} fontStyle="italic">e</text>
    <text x={134} y={16} fill={TEXT} fontSize={10} fontStyle="italic">f</text>
    <text x={92} y={66} fill={TEXT} fontSize={10} fontStyle="italic">p</text>
    <text x={160} y={42} fill={TEXT} fontSize={10} fontStyle="italic">q</text>
    <text x={200} y={102} fill={TEXT} fontSize={10} fontStyle="italic">O</text>
  </Frame>
)
