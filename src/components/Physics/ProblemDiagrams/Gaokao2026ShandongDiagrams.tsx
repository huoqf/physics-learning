/**
 * @file src/components/Physics/ProblemDiagrams/Gaokao2026ShandongDiagrams.tsx
 * @description 2026 年山东卷 16 幅纯净题干态矢量示意图（不含解答辅助线/受力分解/答案高亮框）。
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

/** 2026 山东第 2 题：图甲行道树隧道 + 图乙 t-N 图像 */
export const Prob2026Shandong02Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={195} title="2026 山东第 2 题题干示意图">
    {/* 图甲：公路、树、汽车与隧道 */}
    <g transform="translate(18, 42)">
      <line x1={0} y1={96} x2={318} y2={96} stroke={STROKE_MAIN} strokeWidth={2} />
      {[12, 34, 56, 78, 100, 122, 144, 166, 188, 210, 232, 254, 276, 298].map((x) => (
        <line key={x} x1={x} y1={96} x2={x - 6} y2={106} stroke={STROKE_DASH} strokeWidth={1.1} />
      ))}
      {/* 树木 */}
      {[16, 60, 104, 246, 292].map((x) => (
        <g key={x}>
          <rect x={x - 2.5} y={76} width={5} height={20} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.2} />
          <circle cx={x} cy={66} r={12} fill={colors.success[100]} stroke={STROKE_MAIN} strokeWidth={1.3} />
        </g>
      ))}
      {/* 汽车 */}
      <rect x={28} y={84} width={28} height={9} rx={3} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <circle cx={34} cy={94} r={3} fill={TEXT_DARK} />
      <circle cx={50} cy={94} r={3} fill={TEXT_DARK} />
      {/* 隧道 */}
      <path d="M128,96 L128,60 Q174,40 220,60 L220,96 Z" fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <text x={160} y={82} fill={TEXT_DARK} fontSize={12}>隧道</text>
      <text x={144} y={128} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图甲</text>
    </g>

    {/* 图乙：t-N 曲线 */}
    <g transform="translate(372, 18)">
      <line x1={26} y1={134} x2={148} y2={134} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <polygon points="154,134 145,130 145,138" fill={STROKE_MAIN} />
      <line x1={26} y1={134} x2={26} y2={12} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <polygon points="26,6 22,15 30,15" fill={STROKE_MAIN} />
      <text x={14} y={16} fill={TEXT_DARK} fontSize={11} fontStyle="italic">t</text>
      <text x={148} y={146} fill={TEXT_DARK} fontSize={11} fontStyle="italic">N</text>
      <text x={16} y={146} fill={TEXT_DARK} fontSize={10}>0</text>
      {[3, 6, 9, 12, 15].map((n) => (
        <text key={n} x={22 + n * 7.2} y={146} fill={TEXT_DARK} fontSize={9.5}>{n}</text>
      ))}
      {/* 两段曲线（t1~t3 变陡，t4~t5 变缓） */}
      <path d="M26,126 Q66,118 91,92" fill="none" stroke={COLOR_VEL} strokeWidth={2} />
      <path d="M98,62 Q112,32 140,22" fill="none" stroke={COLOR_VEL} strokeWidth={2} />
      {/* t1~t5 虚线 */}
      {[
        { label: 't₁', x: 40, y: 122 },
        { label: 't₂', x: 69, y: 112 },
        { label: 't₃', x: 91, y: 92 },
        { label: 't₄', x: 98, y: 62 },
        { label: 't₅', x: 120, y: 31 },
      ].map((pt) => (
        <g key={pt.label}>
          <line x1={26} y1={pt.y} x2={pt.x} y2={pt.y} stroke={STROKE_DASH} strokeWidth={0.9} strokeDasharray="3 2" />
          <line x1={pt.x} y1={pt.y} x2={pt.x} y2={134} stroke={STROKE_DASH} strokeWidth={0.9} strokeDasharray="3 2" />
          <text x={8} y={pt.y + 4} fill={TEXT_DARK} fontSize={9.5}>{pt.label}</text>
        </g>
      ))}
      <text x={72} y={164} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图乙</text>
    </g>
  </DiagramFrame>
)

/** 2026 山东第 3 题：麦克斯韦分子速率分布曲线Ⅰ、Ⅱ */
export const Prob2026Shandong03Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={340} height={180} title="2026 山东第 3 题题干示意图" maxWidth="max-w-[350px]">
    <line x1={48} y1={146} x2={302} y2={146} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <polygon points="308,146 298,142 298,150" fill={STROKE_MAIN} />
    <line x1={48} y1={146} x2={48} y2={20} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <polygon points="48,14 44,24 52,24" fill={STROKE_MAIN} />
    <text x={58} y={24} fill={TEXT_DARK} fontSize={12}>f(v)</text>
    <text x={294} y={164} fill={TEXT_DARK} fontSize={12} fontStyle="italic">v</text>
    <text x={34} y={160} fill={TEXT_DARK} fontSize={11}>O</text>
    {/* 曲线Ⅰ（高瘦低温） */}
    <path d="M48,146 C76,120 96,38 118,38 C140,38 164,126 248,144" fill="none" stroke={COLOR_VEL} strokeWidth={2} />
    <text x={136} y={48} fill={COLOR_VEL} fontSize={12}>Ⅰ</text>
    {/* 曲线Ⅱ（矮胖高温） */}
    <path d="M48,146 C94,136 130,78 164,78 C198,78 232,126 290,142" fill="none" stroke={COLOR_ACCENT} strokeWidth={2} />
    <text x={188} y={76} fill={COLOR_ACCENT} fontSize={12}>Ⅱ</text>
    {/* v1, v2 虚线 */}
    <line x1={118} y1={38} x2={118} y2={146} stroke={STROKE_DASH} strokeWidth={1.1} strokeDasharray="4 3" />
    <text x={112} y={162} fill={TEXT_DARK} fontSize={11}>v₁</text>
    <line x1={164} y1={78} x2={164} y2={146} stroke={STROKE_DASH} strokeWidth={1.1} strokeDasharray="4 3" />
    <text x={158} y={162} fill={TEXT_DARK} fontSize={11}>v₂</text>
  </DiagramFrame>
)

/** 2026 山东第 5 题：半圆形玻璃砖与底部吸光等腰梯形 */
export const Prob2026Shandong05Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={360} height={175} title="2026 山东第 5 题题干示意图" maxWidth="max-w-[380px]">
    {/* 半圆形玻璃砖（R=104 px 对应 2√2 cm） */}
    <path d="M76,142 A104,104 0 0 1 284,142 Z" fill={colors.primary[50]} stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 底部吸光等腰梯形（下底 2√2 -> 104 px，上底 2 -> 73 px，高 1 -> 37 px） */}
    <polygon points="128,142 232,142 216,105 144,105" fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* 圆心 O 与 A, B */}
    <circle cx={180} cy={142} r={2.8} fill={TEXT_DARK} />
    <text x={68} y={160} fill={TEXT_DARK} fontSize={12}>A</text>
    <text x={175} y={160} fill={TEXT_DARK} fontSize={12}>O</text>
    <text x={278} y={160} fill={TEXT_DARK} fontSize={12}>B</text>
    {/* 入射点 C（与 AB 距 2 cm -> 73.5 px，位于圆弧左侧 45°） */}
    <circle cx={106.5} cy={68.5} r={3} fill={COLOR_ACCENT} />
    <text x={96} y={56} fill={TEXT_DARK} fontSize={12} fontStyle="italic">C</text>
    {/* 水平平行入射光 */}
    <line x1={38} y1={68.5} x2={104} y2={68.5} stroke={COLOR_ACCENT} strokeWidth={1.8} />
    <polygon points="106,68.5 96,64.5 96,72.5" fill={COLOR_ACCENT} />
  </DiagramFrame>
)

/** 2026 山东第 6 题：外骨骼机器人斜坡拉动物块 */
export const Prob2026Shandong06Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={340} height={150} title="2026 山东第 6 题题干示意图" maxWidth="max-w-[350px]">
    {/* 水平基线与斜坡 */}
    <line x1={38} y1={122} x2={300} y2={122} stroke={STROKE_MAIN} strokeWidth={1.8} />
    {[48, 70, 92, 114, 136, 158, 180, 202, 224, 246, 268, 290].map((x) => (
      <line key={x} x1={x} y1={122} x2={x - 7} y2={132} stroke={STROKE_DASH} strokeWidth={1.1} />
    ))}
    <line x1={60} y1={122} x2={266} y2={38} stroke={STROKE_MAIN} strokeWidth={2.2} />
    {/* 倾角 θ */}
    <path d="M104,122 A44,44 0 0 0 98,106" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={110} y={114} fill={TEXT_DARK} fontSize={12} fontStyle="italic">θ</text>
    {/* 物块与拉绳 */}
    <g transform="translate(132, 92) rotate(-22.2)">
      <rect x={-18} y={-28} width={36} height={28} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.8} />
      <line x1={18} y1={-14} x2={76} y2={-14} stroke={STROKE_MAIN} strokeWidth={1.5} />
    </g>
    {/* 简化人物 */}
    <g transform="translate(216, 48) rotate(-22.2)">
      <circle cx={4} cy={-26} r={6} fill={TEXT_DARK} />
      <path d="M4,-20 L0,0 M0,0 L-10,16 M0,0 L12,14 M2,-14 L-10,-8" fill="none" stroke={TEXT_DARK} strokeWidth={3.5} strokeLinecap="round" />
    </g>
  </DiagramFrame>
)

/** 2026 山东第 7 题：图甲两半圆反向磁场与图乙四象限交替磁场 */
export const Prob2026Shandong07Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={460} height={195} title="2026 山东第 7 题题干示意图" maxWidth="max-w-[470px]">
    {/* 图甲 */}
    <g transform="translate(115, 86)">
      <line x1={-76} y1={0} x2={76} y2={0} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <polygon points="82,0 73,-3.5 73,3.5" fill={STROKE_MAIN} />
      <line x1={0} y1={76} x2={0} y2={-72} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <polygon points="0,-78 -3.5,-69 3.5,-69" fill={STROKE_MAIN} />
      <text x={78} y={14} fill={TEXT_DARK} fontSize={11} fontStyle="italic">x</text>
      <text x={8} y={-68} fill={TEXT_DARK} fontSize={11} fontStyle="italic">y</text>
      <circle cx={0} cy={0} r={54} fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} strokeDasharray="4 3" />
      {/* 上半圆 ⊙ */}
      {[-26, 26].map((x) => (
        <circle key={`d-${x}`} cx={x} cy={-24} r={2.8} fill={COLOR_FIELD} />
      ))}
      {/* 下半圆 × */}
      {[-26, 26].map((x) => (
        <g key={`x-${x}`} stroke={COLOR_FIELD} strokeWidth={1.5}>
          <line x1={x - 4} y1={20} x2={x + 4} y2={28} />
          <line x1={x - 4} y1={28} x2={x + 4} y2={20} />
        </g>
      ))}
      {/* 旋转金属棒 */}
      <line x1={0} y1={0} x2={-48} y2={-22} stroke={TEXT_DARK} strokeWidth={2.4} />
      <text x={-68} y={-36} fill={TEXT_DARK} fontSize={11}>B₁=B₀</text>
      <text x={-74} y={-10} fill={TEXT_DARK} fontSize={11} fontStyle="italic">ω</text>
      <text x={-12} y={14} fill={TEXT_DARK} fontSize={11} fontStyle="italic">O</text>
      <text x={-16} y={96} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图甲</text>
    </g>

    {/* 图乙 */}
    <g transform="translate(336, 86)">
      <line x1={-76} y1={0} x2={76} y2={0} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <polygon points="82,0 73,-3.5 73,3.5" fill={STROKE_MAIN} />
      <line x1={0} y1={76} x2={0} y2={-72} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <polygon points="0,-78 -3.5,-69 3.5,-69" fill={STROKE_MAIN} />
      <text x={78} y={14} fill={TEXT_DARK} fontSize={11} fontStyle="italic">x</text>
      <text x={8} y={-68} fill={TEXT_DARK} fontSize={11} fontStyle="italic">y</text>
      <circle cx={0} cy={0} r={54} fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} strokeDasharray="4 3" />
      {/* 二四象限 ⊙ */}
      <circle cx={-26} cy={-24} r={2.8} fill={COLOR_FIELD} />
      <circle cx={26} cy={24} r={2.8} fill={COLOR_FIELD} />
      {/* 一三象限 × */}
      <g stroke={COLOR_FIELD} strokeWidth={1.5}>
        <line x1={22} y1={-28} x2={30} y2={-20} />
        <line x1={22} y1={-20} x2={30} y2={-28} />
        <line x1={-30} y1={20} x2={-22} y2={28} />
        <line x1={-30} y1={28} x2={-22} y2={20} />
      </g>
      {/* 旋转金属棒 */}
      <line x1={0} y1={0} x2={-48} y2={-22} stroke={TEXT_DARK} strokeWidth={2.4} />
      <text x={-72} y={-36} fill={TEXT_DARK} fontSize={11}>B₂=4B₀</text>
      <text x={-76} y={-10} fill={TEXT_DARK} fontSize={11}>2ω</text>
      <text x={-12} y={14} fill={TEXT_DARK} fontSize={11} fontStyle="italic">O</text>
      <text x={-16} y={96} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图乙</text>
    </g>
  </DiagramFrame>
)

/** 2026 山东第 8 题：正四面体光滑刚性杆三球三弹簧 */
export const Prob2026Shandong08Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={300} height={190} title="2026 山东第 8 题题干示意图" maxWidth="max-w-[300px]">
    {/* 正四面体 6 条棱（底面后棱虚线） */}
    <line x1={52} y1={134} x2={248} y2={122} stroke={STROKE_DASH} strokeWidth={1.3} strokeDasharray="4 3" />
    <polyline points="148,22 52,134 196,170 248,122 148,22 196,170" fill="none" stroke={STROKE_MAIN} strokeWidth={1.7} />
    {/* 三条弹簧构成的水平正三角形 */}
    <line x1={104} y1={74} x2={194} y2={68} stroke={STROKE_SUB} strokeWidth={1.2} strokeDasharray="2 2" />
    <line x1={104} y1={74} x2={170} y2={90} stroke={COLOR_VEL} strokeWidth={2} />
    <line x1={170} y1={90} x2={194} y2={68} stroke={COLOR_VEL} strokeWidth={2} />
    {/* 三小球 */}
    <circle cx={104} cy={74} r={5.5} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <circle cx={170} cy={90} r={5.5} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <circle cx={194} cy={68} r={5.5} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.5} />
  </DiagramFrame>
)

/** 2026 山东第 9 题：简谐横波波形图（O, M, N, 5 m） */
export const Prob2026Shandong09Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={380} height={190} title="2026 山东第 9 题题干示意图" maxWidth="max-w-[390px]">
    <line x1={38} y1={92} x2={346} y2={92} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <polygon points="352,92 342,88 342,96" fill={STROKE_MAIN} />
    <line x1={62} y1={168} x2={62} y2={20} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <polygon points="62,14 58,24 66,24" fill={STROKE_MAIN} />
    <text x={48} y={24} fill={TEXT_DARK} fontSize={12} fontStyle="italic">y</text>
    <text x={346} y={110} fill={TEXT_DARK} fontSize={12} fontStyle="italic">x</text>
    <text x={46} y={102} fill={TEXT_DARK} fontSize={12} fontStyle="italic">O</text>
    {/* 正弦波形：λ = 112 px（半波 56 px） */}
    <path
      d="M62,92 C78,24 102,24 118,92 C134,160 158,160 174,92 C190,24 214,24 230,92 C246,160 270,160 286,92 C298,42 312,42 324,78"
      fill="none"
      stroke={COLOR_VEL}
      strokeWidth={2.2}
    />
    {/* M(118,92)、N(258,143) 间距 5λ/4 = 140 px */}
    <circle cx={118} cy={92} r={3.5} fill={TEXT_DARK} />
    <text x={122} y={84} fill={TEXT_DARK} fontSize={12} fontStyle="italic">M</text>
    <circle cx={258} cy={143} r={3.5} fill={TEXT_DARK} />
    <text x={264} y={136} fill={TEXT_DARK} fontSize={12} fontStyle="italic">N</text>
    <line x1={118} y1={92} x2={118} y2={166} stroke={STROKE_DASH} strokeWidth={1.1} strokeDasharray="3 3" />
    <line x1={258} y1={143} x2={258} y2={166} stroke={STROKE_DASH} strokeWidth={1.1} strokeDasharray="3 3" />
    <line x1={118} y1={160} x2={258} y2={160} stroke={STROKE_SUB} strokeWidth={1.2} />
    <polygon points="118,160 126,156 126,164" fill={STROKE_SUB} />
    <polygon points="258,160 250,156 250,164" fill={STROKE_SUB} />
    <text x={176} y={154} fill={TEXT_DARK} fontSize={12}>5 m</text>
  </DiagramFrame>
)

/** 2026 山东第 10 题：竖直椭圆轨道与 A 处压力传感器 */
export const Prob2026Shandong10Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={380} height={155} title="2026 山东第 10 题题干示意图" maxWidth="max-w-[390px]">
    <ellipse cx={180} cy={76} rx={116} ry={42} fill="none" stroke={STROKE_MAIN} strokeWidth={2.2} />
    <line x1={64} y1={76} x2={296} y2={76} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <line x1={180} y1={34} x2={180} y2={118} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <circle cx={290} cy={76} r={6} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <rect x={296} y={71} width={10} height={10} fill={COLOR_ACCENT} />
    <text x={308} y={102} fill={TEXT_DARK} fontSize={11}>压力传感器</text>
    <line x1={301} y1={81} x2={316} y2={92} stroke={STROKE_SUB} strokeWidth={1.1} />
    <text x={300} y={70} fill={TEXT_DARK} fontSize={12} fontStyle="italic">A</text>
    <text x={175} y={134} fill={TEXT_DARK} fontSize={12} fontStyle="italic">B</text>
    <text x={46} y={80} fill={TEXT_DARK} fontSize={12} fontStyle="italic">C</text>
    <text x={175} y={24} fill={TEXT_DARK} fontSize={12} fontStyle="italic">D</text>
    <text x={166} y={90} fill={TEXT_DARK} fontSize={12} fontStyle="italic">O</text>
  </DiagramFrame>
)

/** 2026 山东第 11 题：斜面双滑块 + A/B/C/D 四个 v-t 选项图（无答案高亮框） */
export const Prob2026Shandong11Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={210} title="2026 山东第 11 题题干示意图">
    {/* 顶部斜面示意图 */}
    <g transform="translate(174, 12)">
      <line x1={0} y1={62} x2={196} y2={62} stroke={STROKE_MAIN} strokeWidth={1.8} />
      <line x1={12} y1={62} x2={170} y2={8} stroke={STROKE_MAIN} strokeWidth={1.8} />
      <line x1={170} y1={8} x2={170} y2={62} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <path d="M52,62 A40,40 0 0 0 47,48" fill="none" stroke={STROKE_SUB} strokeWidth={1.1} />
      <text x={58} y={56} fill={TEXT_DARK} fontSize={11} fontStyle="italic">θ</text>
      <g transform="translate(116, 26) rotate(-18.9)">
        <rect x={-12} y={-16} width={24} height={16} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.4} />
      </g>
      <text x={96} y={14} fill={TEXT_DARK} fontSize={11}>M</text>
      <g transform="translate(152, 14) rotate(-18.9)">
        <rect x={-12} y={-16} width={24} height={16} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.4} />
      </g>
      <text x={134} y={4} fill={TEXT_DARK} fontSize={11}>N</text>
    </g>

    {/* A: v_M (t0, 3t0, 5t0 -> 0, v, 2v) */}
    <g transform="translate(22, 102)">
      <line x1={18} y1={72} x2={112} y2={72} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <line x1={18} y1={72} x2={18} y2={8} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={2} y={14} fill={TEXT_DARK} fontSize={10}>v_M</text>
      <text x={108} y={84} fill={TEXT_DARK} fontSize={10}>t</text>
      <polyline points="18,72 34,72 34,52 66,52 66,32 98,32" fill="none" stroke={COLOR_VEL} strokeWidth={1.8} />
      <text x={28} y={84} fill={TEXT_DARK} fontSize={9}>t₀</text>
      <text x={58} y={84} fill={TEXT_DARK} fontSize={9}>3t₀</text>
      <text x={88} y={84} fill={TEXT_DARK} fontSize={9}>5t₀</text>
      <text x={4} y={56} fill={TEXT_DARK} fontSize={9}>v</text>
      <text x={0} y={36} fill={TEXT_DARK} fontSize={9}>2v</text>
      <text x={56} y={100} fill={TEXT_DARK} fontSize={11} fontWeight={600}>A.</text>
    </g>

    {/* B: v_M (t0, 4t0, 5t0 -> 0, v, 3v) */}
    <g transform="translate(154, 102)">
      <line x1={18} y1={72} x2={112} y2={72} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <line x1={18} y1={72} x2={18} y2={8} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={2} y={14} fill={TEXT_DARK} fontSize={10}>v_M</text>
      <text x={108} y={84} fill={TEXT_DARK} fontSize={10}>t</text>
      <polyline points="18,72 34,72 34,52 80,52 80,16 98,16" fill="none" stroke={COLOR_VEL} strokeWidth={1.8} />
      <text x={28} y={84} fill={TEXT_DARK} fontSize={9}>t₀</text>
      <text x={72} y={84} fill={TEXT_DARK} fontSize={9}>4t₀</text>
      <text x={92} y={84} fill={TEXT_DARK} fontSize={9}>5t₀</text>
      <text x={4} y={56} fill={TEXT_DARK} fontSize={9}>v</text>
      <text x={0} y={20} fill={TEXT_DARK} fontSize={9}>3v</text>
      <text x={56} y={100} fill={TEXT_DARK} fontSize={11} fontWeight={600}>B.</text>
    </g>

    {/* C: v_N (t0, 4t0, 5t0) */}
    <g transform="translate(286, 102)">
      <line x1={18} y1={72} x2={112} y2={72} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <line x1={18} y1={72} x2={18} y2={8} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={2} y={14} fill={TEXT_DARK} fontSize={10}>v_N</text>
      <text x={108} y={84} fill={TEXT_DARK} fontSize={10}>t</text>
      <polyline points="18,72 34,52 34,72 80,16 80,52 98,32" fill="none" stroke={COLOR_VEL} strokeWidth={1.8} />
      <text x={28} y={84} fill={TEXT_DARK} fontSize={9}>t₀</text>
      <text x={72} y={84} fill={TEXT_DARK} fontSize={9}>4t₀</text>
      <text x={92} y={84} fill={TEXT_DARK} fontSize={9}>5t₀</text>
      <text x={4} y={56} fill={TEXT_DARK} fontSize={9}>v</text>
      <text x={0} y={20} fill={TEXT_DARK} fontSize={9}>3v</text>
      <text x={56} y={100} fill={TEXT_DARK} fontSize={11} fontWeight={600}>C.</text>
    </g>

    {/* D: v_N (t0, 3t0, 5t0) */}
    <g transform="translate(414, 102)">
      <line x1={18} y1={72} x2={112} y2={72} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <line x1={18} y1={72} x2={18} y2={8} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={2} y={14} fill={TEXT_DARK} fontSize={10}>v_N</text>
      <text x={108} y={84} fill={TEXT_DARK} fontSize={10}>t</text>
      <polyline points="18,72 34,52 34,72 66,32 66,52 98,16" fill="none" stroke={COLOR_VEL} strokeWidth={1.8} />
      <text x={28} y={84} fill={TEXT_DARK} fontSize={9}>t₀</text>
      <text x={58} y={84} fill={TEXT_DARK} fontSize={9}>3t₀</text>
      <text x={88} y={84} fill={TEXT_DARK} fontSize={9}>5t₀</text>
      <text x={4} y={56} fill={TEXT_DARK} fontSize={9}>v</text>
      <text x={0} y={36} fill={TEXT_DARK} fontSize={9}>2v</text>
      <text x={0} y={20} fill={TEXT_DARK} fontSize={9}>3v</text>
      <text x={56} y={100} fill={TEXT_DARK} fontSize={11} fontWeight={600}>D.</text>
    </g>
  </DiagramFrame>
)

/** 2026 山东第 12 题：感生充电 + 双电容器驱动导体棒 MN */
export const Prob2026Shandong12Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={460} height={150} title="2026 山东第 12 题题干示意图" maxWidth="max-w-[470px]">
    {/* U 形导轨 */}
    <polyline points="390,34 62,34 62,116 390,116" fill="none" stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 区域分隔虚线 */}
    <line x1={144} y1={34} x2={144} y2={116} stroke={STROKE_SUB} strokeWidth={1.2} strokeDasharray="3 3" />
    <line x1={276} y1={34} x2={276} y2={116} stroke={STROKE_SUB} strokeWidth={1.2} strokeDasharray="3 3" />
    {/* 区域Ⅰ ⊙ */}
    <text x={98} y={80} fill={TEXT_DARK} fontSize={13}>Ⅰ</text>
    {[[78, 52], [126, 52], [78, 98], [126, 98]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={2.6} fill={COLOR_FIELD} />
    ))}
    {/* 区域Ⅱ S1, C1, S2, C2 */}
    <text x={156} y={50} fill={TEXT_DARK} fontSize={11}>S₁</text>
    <text x={208} y={50} fill={TEXT_DARK} fontSize={11}>S₂</text>
    <text x={212} y={80} fill={TEXT_DARK} fontSize={12}>Ⅱ</text>
    <line x1={184} y1={34} x2={184} y2={70} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <line x1={174} y1={70} x2={194} y2={70} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={174} y1={78} x2={194} y2={78} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={184} y1={78} x2={184} y2={116} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={160} y={96} fill={TEXT_DARK} fontSize={11}>C₁</text>
    <line x1={246} y1={34} x2={246} y2={70} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <line x1={236} y1={70} x2={256} y2={70} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={236} y1={78} x2={256} y2={78} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={246} y1={78} x2={246} y2={116} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={224} y={96} fill={TEXT_DARK} fontSize={11}>C₂</text>
    {/* 导体棒 MN */}
    <line x1={296} y1={34} x2={296} y2={116} stroke={COLOR_ACCENT} strokeWidth={3.2} />
    <text x={290} y={24} fill={TEXT_DARK} fontSize={12} fontStyle="italic">M</text>
    <text x={290} y={134} fill={TEXT_DARK} fontSize={12} fontStyle="italic">N</text>
    {/* 区域Ⅲ × */}
    <text x={332} y={80} fill={TEXT_DARK} fontSize={13}>Ⅲ</text>
    {[[316, 52], [362, 52], [316, 98], [362, 98]].map(([x, y], i) => (
      <g key={i} stroke={COLOR_FIELD} strokeWidth={1.5}>
        <line x1={x - 3.5} y1={y - 3.5} x2={x + 3.5} y2={y + 3.5} />
        <line x1={x - 3.5} y1={y + 3.5} x2={x + 3.5} y2={y - 3.5} />
      </g>
    ))}
  </DiagramFrame>
)

/** 2026 山东第 13 题：智能小车测动摩擦因数（图甲 + 图乙 F-t 散点图） */
export const Prob2026Shandong13Diagram: React.FC<ProblemDiagramProps> = () => {
  const pts: Array<[number, number]> = [
    [0.2, 0], [0.6, 0], [1.0, 0], [1.4, 0], [1.8, 0], [2.2, 0],
    [2.4, 0.5], [2.6, 1.02], [2.8, 1.30], [3.0, 1.15], [3.4, 1.14],
    [3.8, 1.12], [4.0, 1.12], [4.4, 1.12], [4.8, 1.12], [5.2, 1.12], [5.6, 1.12], [6.0, 1.12],
  ]

  return (
    <DiagramFrame width={540} height={210} title="2026 山东第 13 题题干示意图">
      {/* 图甲 */}
      <g transform="translate(16, 58)">
        <rect x={10} y={40} width={220} height={8} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.5} />
        <rect x={44} y={48} width={8} height={36} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <rect x={176} y={48} width={8} height={36} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <rect x={128} y={34} width={96} height={6} fill={colors.neutral[700]} />
        <text x={208} y={24} fill={TEXT_DARK} fontSize={10}>橡胶板</text>
        <rect x={54} y={20} width={36} height={16} rx={3} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <circle cx={62} cy={38} r={3} fill={TEXT_DARK} />
        <circle cx={82} cy={38} r={3} fill={TEXT_DARK} />
        <text x={48} y={12} fill={TEXT_DARK} fontSize={10}>智能小车</text>
        <line x1={90} y1={28} x2={172} y2={28} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <rect x={172} y={18} width={26} height={16} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <text x={172} y={12} fill={TEXT_DARK} fontSize={10}>物块</text>
        <text x={104} y={114} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图甲</text>
      </g>

      {/* 图乙：F-t 散点图 */}
      <g transform="translate(296, 18)">
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`gx-${i}`} x1={i * 34} y1={0} x2={i * 34} y2={138} stroke={colors.neutral[300]} strokeWidth={0.9} />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`gy-${i}`} x1={0} y1={i * 23} x2={204} y2={i * 23} stroke={colors.neutral[300]} strokeWidth={0.9} />
        ))}
        <line x1={0} y1={138} x2={216} y2={138} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <polygon points="222,138 213,134 213,142" fill={STROKE_MAIN} />
        <line x1={0} y1={138} x2={0} y2={-8} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <polygon points="0,-14 -4,-5 4,-5" fill={STROKE_MAIN} />
        <text x={8} y={-4} fill={TEXT_DARK} fontSize={11}>F/N</text>
        <text x={210} y={154} fill={TEXT_DARK} fontSize={11}>t/s</text>
        {[0, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0].map((v, i) => (
          <text key={v} x={i * 34 - 8} y={152} fill={TEXT_DARK} fontSize={9}>{v.toFixed(1)}</text>
        ))}
        {[0, 0.25, 0.5, 0.75, 1.0, 1.25, 1.5].map((v, i) => (
          <text key={v} x={-26} y={141 - i * 23} fill={TEXT_DARK} fontSize={9}>{v}</text>
        ))}
        {pts.map(([t, f], idx) => (
          <circle key={idx} cx={t * 34} cy={138 - (f / 1.5) * 138} r={2.2} fill={TEXT_DARK} />
        ))}
        <text x={90} y={174} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图乙</text>
      </g>
    </DiagramFrame>
  )
}

/** 2026 山东第 14 题：双缝干涉光传感器（图甲刻度尺 + 图乙光强分布） */
export const Prob2026Shandong14Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={190} title="2026 山东第 14 题题干示意图">
    {/* 图甲：光具座三器件与放大刻度 */}
    <g transform="translate(18, 22)">
      <line x1={0} y1={116} x2={262} y2={116} stroke={STROKE_MAIN} strokeWidth={2.2} />
      <rect x={16} y={36} width={16} height={80} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <text x={4} y={24} fill={TEXT_DARK} fontSize={10}>激光光源</text>
      <rect x={86} y={36} width={10} height={80} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <text x={78} y={24} fill={TEXT_DARK} fontSize={10}>双缝</text>
      <rect x={210} y={36} width={14} height={80} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <text x={196} y={24} fill={TEXT_DARK} fontSize={10}>光传感器</text>
      {/* 三处放大刻度值 */}
      <rect x={4} y={64} width={52} height={24} fill={colors.neutral[50]} stroke={STROKE_SUB} strokeWidth={1} />
      <text x={12} y={80} fill={TEXT_DARK} fontSize={9.5}>0 cm</text>
      <rect x={68} y={64} width={56} height={24} fill={colors.neutral[50]} stroke={STROKE_SUB} strokeWidth={1} />
      <text x={74} y={80} fill={COLOR_ACCENT} fontSize={9.5}>12.00</text>
      <rect x={188} y={64} width={56} height={24} fill={colors.neutral[50]} stroke={STROKE_SUB} strokeWidth={1} />
      <text x={194} y={80} fill={COLOR_ACCENT} fontSize={9.5}>43.25</text>
      <text x={112} y={146} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图甲</text>
    </g>

    {/* 图乙：光强分布曲线（7 个亮峰 6 个间距） */}
    <g transform="translate(310, 22)">
      <line x1={0} y1={116} x2={212} y2={116} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <polygon points="218,116 209,112 209,120" fill={STROKE_MAIN} />
      <line x1={0} y1={116} x2={0} y2={14} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <polygon points="0,8 -4,17 4,17" fill={STROKE_MAIN} />
      <text x={8} y={18} fill={TEXT_DARK} fontSize={11}>光强</text>
      <text x={184} y={132} fill={TEXT_DARK} fontSize={10}>x/mm</text>
      {/* 7 条对称亮峰示意 */}
      <path
        d="M16,116 Q26,88 36,116 Q46,64 56,116 Q66,38 76,116 Q86,20 96,116 Q106,38 116,116 Q126,64 136,116 Q146,88 156,116"
        fill="none"
        stroke={COLOR_VEL}
        strokeWidth={1.8}
      />
      {/* A 区域标注（6 个间距） */}
      <line x1={26} y1={86} x2={26} y2={12} stroke={STROKE_DASH} strokeWidth={1} strokeDasharray="3 2" />
      <line x1={146} y1={86} x2={146} y2={12} stroke={STROKE_DASH} strokeWidth={1} strokeDasharray="3 2" />
      <line x1={26} y1={18} x2={146} y2={18} stroke={STROKE_SUB} strokeWidth={1.2} />
      <polygon points="26,18 34,15 34,21" fill={STROKE_SUB} />
      <polygon points="146,18 138,15 138,21" fill={STROKE_SUB} />
      <text x={82} y={12} fill={TEXT_DARK} fontSize={11} fontStyle="italic">A</text>
      <text x={86} y={146} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图乙</text>
    </g>
  </DiagramFrame>
)

/** 2026 山东第 15 题：竖直透明管圆柱物块密封气体 */
export const Prob2026Shandong15Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={300} height={180} title="2026 山东第 15 题题干示意图" maxWidth="max-w-[300px]">
    {/* 图甲：物块刚置于管口 */}
    <g transform="translate(64, 18)">
      <rect x={24} y={0} width={22} height={18} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <polyline points="24,18 24,126 46,126 46,18" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
      <text x={-6} y={14} fill={TEXT_DARK} fontSize={10}>l/9</text>
      <text x={8} y={76} fill={TEXT_DARK} fontSize={12} fontStyle="italic">l</text>
      <text x={18} y={148} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图甲</text>
    </g>
    {/* 图乙：物块上表面与管口齐平 */}
    <g transform="translate(184, 18)">
      <polyline points="24,18 24,126 46,126 46,18" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
      <rect x={24} y={18} width={22} height={18} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <text x={18} y={148} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图乙</text>
    </g>
  </DiagramFrame>
)

/** 2026 山东第 16 题：磁场平行倾斜导轨双电源切换 */
export const Prob2026Shandong16Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={420} height={190} title="2026 山东第 16 题题干示意图" maxWidth="max-w-[430px]">
    {/* 斜轨两平行线 */}
    <line x1={62} y1={34} x2={342} y2={132} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={38} y1={72} x2={318} y2={170} stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 电源 S1 与 S2 支路 */}
    <polyline points="62,34 38,72" fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={52} y={24} fill={TEXT_DARK} fontSize={11}>S₁</text>
    <text x={16} y={62} fill={TEXT_DARK} fontSize={11}>E, r</text>
    <polyline points="118,54 94,92" fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={108} y={44} fill={TEXT_DARK} fontSize={11}>S₂</text>
    <text x={80} y={110} fill={TEXT_DARK} fontSize={11}>E, r</text>
    {/* 滑动变阻器 R_P */}
    <rect x={160} y={62} width={34} height={14} transform="rotate(19.3, 177, 69)" fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={164} y={54} fill={TEXT_DARK} fontSize={11}>R_P</text>
    {/* 金属杆 cd */}
    <line x1={238} y1={96} x2={214} y2={134} stroke={COLOR_ACCENT} strokeWidth={3} />
    <text x={242} y={88} fill={TEXT_DARK} fontSize={12} fontStyle="italic">c</text>
    <text x={200} y={148} fill={TEXT_DARK} fontSize={12} fontStyle="italic">d</text>
    {/* 平行导轨向下的磁场 B */}
    <line x1={244} y1={116} x2={318} y2={142} stroke={COLOR_FIELD} strokeWidth={1.8} />
    <polygon points="324,144 314,137 312,145" fill={COLOR_FIELD} />
    <text x={282} y={124} fill={COLOR_FIELD} fontSize={12} fontStyle="italic">B</text>
  </DiagramFrame>
)

/** 2026 山东第 17 题：竖直圆筒三叶片旋转门 + 顶面圆轨反冲 */
export const Prob2026Shandong17Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={480} height={210} title="2026 山东第 17 题题干示意图">
    {/* 图甲：立体圆筒与顶面圆轨 */}
    <g transform="translate(64, 14)">
      <ellipse cx={82} cy={46} rx={48} ry={16} fill={colors.primary[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <ellipse cx={82} cy={156} rx={48} ry={16} fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={34} y1={46} x2={34} y2={156} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <line x1={130} y1={46} x2={130} y2={156} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <line x1={82} y1={46} x2={82} y2={156} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="3 3" />
      {/* 顶面圆轨道 O-M */}
      <ellipse cx={116} cy={30} rx={48} ry={16} fill="none" stroke={COLOR_VEL} strokeWidth={1.8} />
      <circle cx={82} cy={46} r={3} fill={TEXT_DARK} />
      <text x={68} y={56} fill={TEXT_DARK} fontSize={11} fontStyle="italic">O</text>
      <circle cx={148} cy={16} r={3} fill={TEXT_DARK} />
      <text x={156} y={14} fill={TEXT_DARK} fontSize={11} fontStyle="italic">M</text>
      <text x={136} y={52} fill={TEXT_DARK} fontSize={11} fontStyle="italic">N</text>
      <text x={68} y={186} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图甲</text>
    </g>

    {/* 图乙：俯视图 */}
    <g transform="translate(340, 108)">
      {/* 圆筒俯视 */}
      <circle cx={0} cy={0} r={42} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
      {/* 顶面圆轨道俯视 */}
      <circle cx={0} cy={-46} r={46} fill="none" stroke={COLOR_VEL} strokeWidth={1.6} />
      {/* 三叶片 S1(0° -> +ON), S2(-120°), S3(+120°) */}
      <line x1={0} y1={0} x2={42} y2={0} stroke={STROKE_MAIN} strokeWidth={2} />
      <text x={48} y={4} fill={TEXT_DARK} fontSize={11} fontStyle="italic">N</text>
      <text x={22} y={14} fill={TEXT_DARK} fontSize={10}>S₁</text>
      <line x1={0} y1={0} x2={-21} y2={-36} stroke={STROKE_MAIN} strokeWidth={2} />
      <text x={-36} y={-20} fill={TEXT_DARK} fontSize={10}>S₂</text>
      <line x1={0} y1={0} x2={-21} y2={36} stroke={STROKE_MAIN} strokeWidth={2} />
      <text x={-36} y={24} fill={TEXT_DARK} fontSize={10}>S₃</text>
      <text x={-14} y={14} fill={TEXT_DARK} fontSize={11} fontStyle="italic">O</text>
      <text x={-6} y={-98} fill={TEXT_DARK} fontSize={11} fontStyle="italic">M</text>
      {/* 顺时针箭头 ω */}
      <path d="M16,32 A36,36 0 0 1 -14,34" fill="none" stroke={COLOR_ACCENT} strokeWidth={1.4} />
      <polygon points="-20,31 -11,30 -13,38" fill={COLOR_ACCENT} />
      <text x={-4} y={54} fill={COLOR_ACCENT} fontSize={11} fontStyle="italic">ω</text>
      <text x={-14} y={84} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图乙</text>
    </g>
  </DiagramFrame>
)

/** 2026 山东第 18 题：速度选择器 + 三区拼接磁场 */
export const Prob2026Shandong18Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={500} height={225} title="2026 山东第 18 题题干示意图">
    {/* 坐标轴 */}
    <line x1={120} y1={134} x2={470} y2={134} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <polygon points="476,134 466,130 466,138" fill={STROKE_MAIN} />
    <line x1={296} y1={210} x2={296} y2={20} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <polygon points="296,14 292,24 300,24" fill={STROKE_MAIN} />
    <text x={464} y={150} fill={TEXT_DARK} fontSize={12} fontStyle="italic">x</text>
    <text x={282} y={24} fill={TEXT_DARK} fontSize={12} fontStyle="italic">y</text>
    <text x={282} y={148} fill={TEXT_DARK} fontSize={11} fontStyle="italic">O</text>
    {/* 粒子发生器与速度选择器 */}
    <rect x={36} y={40} width={44} height={94} fill={FILL_SOFT} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={44} y={76} fill={TEXT_DARK} fontSize={10}>发生</text>
    <text x={44} y={92} fill={TEXT_DARK} fontSize={10}>器</text>
    <rect x={92} y={40} width={48} height={94} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={98} y={76} fill={TEXT_DARK} fontSize={10}>速度</text>
    <text x={98} y={92} fill={TEXT_DARK} fontSize={10}>选择器</text>
    {/* 边界 y = -x (x ≤ 0) */}
    <line x1={296} y1={134} x2={196} y2={34} stroke={STROKE_MAIN} strokeWidth={1.4} strokeDasharray="5 3" />
    {/* 区域Ⅰ、Ⅱ、Ⅲ 标记 */}
    <text x={242} y={56} fill={TEXT_DARK} fontSize={12}>区域Ⅰ</text>
    <circle cx={272} cy={76} r={2.5} fill={COLOR_FIELD} />
    <circle cx={256} cy={92} r={2.5} fill={COLOR_FIELD} />
    <text x={282} y={184} fill={TEXT_DARK} fontSize={12}>区域Ⅱ</text>
    <text x={358} y={56} fill={TEXT_DARK} fontSize={12}>区域Ⅲ</text>
    {[[340, 88], [396, 88], [340, 166], [396, 166], [234, 166]].map(([x, y], i) => (
      <g key={i} stroke={COLOR_FIELD} strokeWidth={1.4}>
        <line x1={x - 3.5} y1={y - 3.5} x2={x + 3.5} y2={y + 3.5} />
        <line x1={x - 3.5} y1={y + 3.5} x2={x + 3.5} y2={y - 3.5} />
      </g>
    ))}
    {/* (-h, h) 坐标 */}
    <line x1={236} y1={74} x2={296} y2={74} stroke={STROKE_DASH} strokeWidth={1} strokeDasharray="3 2" />
    <line x1={236} y1={74} x2={236} y2={134} stroke={STROKE_DASH} strokeWidth={1} strokeDasharray="3 2" />
    <text x={302} y={78} fill={TEXT_DARK} fontSize={11} fontStyle="italic">h</text>
    <text x={224} y={148} fill={TEXT_DARK} fontSize={11}>−h</text>
  </DiagramFrame>
)
