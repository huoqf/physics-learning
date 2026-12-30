/**
 * @file src/components/Physics/ProblemDiagrams/GaokaoProblemDiagrams.tsx
 * @description 高考物理真题纯净题干态矢量示意图（不含任何解题受力分解/轨迹辅助线）。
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

/** 2026 湖北第 15 题：双 30° 光滑倾斜轨道 + 水平轨道弹性正碰（严格 30° 倾角，tan30° ≈ 75/130） */
export const Prob2026Hubei15Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={210} title="2026 湖北第 15 题题干示意图">
    {/* 地面基线 */}
    <line x1={26} y1={170} x2={494} y2={170} stroke={STROKE_DASH} strokeWidth={1.5} strokeDasharray="6 4" />
    {/* 轨道折线：左斜面 (40,87)->(170,162) 严格 30°，水平段 AB，右斜面 (350,162)->(480,87) 严格 30° */}
    <polyline
      points="40,87 170,162 350,162 480,87"
      fill="none"
      stroke={STROKE_MAIN}
      strokeWidth={3}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    {/* 左侧斜面倾角 30° */}
    <path d="M 134 162 A 36 36 0 0 0 139 144" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={112} y={156} fill={TEXT_MUTED} fontSize={12}>30°</text>
    {/* 右侧斜面倾角 30° */}
    <path d="M 386 162 A 36 36 0 0 1 381 144" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={388} y={156} fill={TEXT_MUTED} fontSize={12}>30°</text>

    {/* 物块甲（左侧高 h 处，严格沿 30° 斜面旋转） */}
    <g transform="translate(80, 110) rotate(30)">
      <rect x={-12} y={-18} width={24} height={18} rx={3} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={2} />
    </g>
    <text x={66} y={80} fill={TEXT_DARK} fontSize={13} fontWeight={600}>甲 (m)</text>
    {/* 高度 h 标注 */}
    <line x1={38} y1={110} x2={80} y2={110} stroke={STROKE_DASH} strokeWidth={1} strokeDasharray="4 3" />
    <line x1={38} y1={110} x2={38} y2={162} stroke={STROKE_SUB} strokeWidth={1.2} />
    <polygon points="38,110 34,118 42,118" fill={STROKE_SUB} />
    <polygon points="38,162 34,154 42,154" fill={STROKE_SUB} />
    <text x={24} y={140} fill={TEXT_MUTED} fontSize={13}>h</text>

    {/* 物块乙（水平中点） */}
    <rect x={246} y={140} width={28} height={22} rx={3} fill={FILL_BLOCK_ALT} stroke={colors.accent[600]} strokeWidth={2} />
    <text x={238} y={132} fill={TEXT_DARK} fontSize={13} fontWeight={600}>乙 (km)</text>

    {/* A、B 连接点 */}
    <circle cx={170} cy={162} r={3} fill={STROKE_MAIN} />
    <circle cx={350} cy={162} r={3} fill={STROKE_MAIN} />
    <text x={165} y={188} fill={TEXT_DARK} fontSize={13} fontWeight={600}>A</text>
    <text x={346} y={188} fill={TEXT_DARK} fontSize={13} fontWeight={600}>B</text>

    {/* 间距 h 标注 */}
    <line x1={170} y1={194} x2={258} y2={194} stroke={STROKE_SUB} strokeWidth={1.2} />
    <line x1={262} y1={194} x2={350} y2={194} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={210} y={206} fill={TEXT_MUTED} fontSize={12}>h</text>
    <text x={302} y={206} fill={TEXT_MUTED} fontSize={12}>h</text>
  </DiagramFrame>
)

/** 2025 湖北第 15 题：长木板 + 3n 个等间距滑块 */
export const Prob2025Hubei15Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={170} title="2025 湖北第 15 题题干示意图">
    {/* 地面 */}
    <line x1={24} y1={126} x2={516} y2={126} stroke={STROKE_MAIN} strokeWidth={2.5} />
    {Array.from({ length: 18 }).map((_, i) => (
      <line
        key={i}
        x1={32 + i * 28}
        y1={126}
        x2={22 + i * 28}
        y2={138}
        stroke={STROKE_DASH}
        strokeWidth={1.2}
      />
    ))}
    {/* 长木板 */}
    <rect x={58} y={96} width={424} height={30} rx={3} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={2} />
    <text x={242} y={116} fill={TEXT_DARK} fontSize={13} fontWeight={600}>木板 (nm)</text>
    <text x={428} y={148} fill={TEXT_MUTED} fontSize={12}>地面 μ</text>

    {/* 滑块 1、2、3、...、3n */}
    {[
      { x: 86, label: '1' },
      { x: 162, label: '2' },
      { x: 238, label: '3' },
      { x: 408, label: '3n' },
    ].map((b) => (
      <g key={b.label}>
        <rect x={b.x} y={64} width={32} height={32} rx={3} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={2} />
        <text x={b.x + (b.label.length > 1 ? 8 : 12)} y={85} fill={TEXT_DARK} fontSize={13} fontWeight={600}>
          {b.label}
        </text>
      </g>
    ))}
    {/* 省略号 */}
    <circle cx={322} cy={80} r={2.5} fill={STROKE_SUB} />
    <circle cx={340} cy={80} r={2.5} fill={STROKE_SUB} />
    <circle cx={358} cy={80} r={2.5} fill={STROKE_SUB} />

    {/* 初速度 v0 箭头 */}
    <line x1={88} y1={42} x2={132} y2={42} stroke={COLOR_VEL} strokeWidth={2.5} strokeLinecap="round" />
    <polygon points="136,42 126,37 126,47" fill={COLOR_VEL} />
    <text x={102} y={32} fill={COLOR_VEL} fontSize={13} fontWeight={600}>v₀</text>

    {/* 间距 L 标注 */}
    <line x1={118} y1={52} x2={162} y2={52} stroke={STROKE_SUB} strokeWidth={1.2} />
    <polygon points="118,52 125,49 125,55" fill={STROKE_SUB} />
    <polygon points="162,52 155,49 155,55" fill={STROKE_SUB} />
    <text x={136} y={48} fill={TEXT_MUTED} fontSize={12}>L</text>
    <text x={378} y={54} fill={TEXT_MUTED} fontSize={12}>滑块与木板间 2μ</text>
  </DiagramFrame>
)

/** 2025 湖北第 14 题：平行虚线边界双磁场 B / 无场区 / 2B（不标无场区宽度，保持原卷隐含条件） */
export const Prob2025Hubei14Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={240} title="2025 湖北第 14 题题干示意图">
    {/* 左场区 B（向外，稀疏圆点） */}
    <rect x={28} y={28} width={172} height={180} fill={colors.primary[50]} opacity={0.45} />
    {[56, 98, 140, 182].map((cx) =>
      [54, 96, 138, 180].map((cy) => (
        <circle key={`l-${cx}-${cy}`} cx={cx} cy={cy} r={2.2} fill={COLOR_FIELD} />
      )),
    )}
    <text x={50} y={22} fill={COLOR_FIELD} fontSize={13} fontWeight={600}>B（向外）</text>

    {/* 右场区 2B（向外，较密圆点） */}
    <rect x={290} y={28} width={202} height={180} fill={colors.secondary[50]} opacity={0.55} />
    {[314, 344, 374, 404, 434, 464].map((cx) =>
      [50, 82, 114, 146, 178].map((cy) => (
        <circle key={`r-${cx}-${cy}`} cx={cx} cy={cy} r={2.2} fill={COLOR_FIELD} />
      )),
    )}
    <text x={356} y={22} fill={COLOR_FIELD} fontSize={13} fontWeight={600}>2B（向外）</text>
    <text x={218} y={120} fill={TEXT_MUTED} fontSize={12}>无磁场区</text>

    {/* 平行虚线边界 MN、PQ */}
    <line x1={200} y1={24} x2={200} y2={212} stroke={STROKE_MAIN} strokeWidth={2.2} strokeDasharray="6 4" />
    <line x1={290} y1={24} x2={290} y2={212} stroke={STROKE_MAIN} strokeWidth={2.2} strokeDasharray="6 4" />
    <text x={188} y={229} fill={TEXT_DARK} fontSize={13} fontWeight={600}>MN</text>
    <text x={280} y={229} fill={TEXT_DARK} fontSize={13} fontWeight={600}>PQ</text>

    {/* 发射点 O 及速度 v0 */}
    <circle cx={98} cy={138} r={4.5} fill={colors.accent[600]} />
    <text x={78} y={154} fill={TEXT_DARK} fontSize={13} fontWeight={600}>O</text>
    <line x1={98} y1={134} x2={98} y2={88} stroke={COLOR_VEL} strokeWidth={2.5} strokeLinecap="round" />
    <polygon points="98,84 93,94 103,94" fill={COLOR_VEL} />
    <text x={106} y={96} fill={COLOR_VEL} fontSize={13} fontWeight={600}>v₀</text>

    {/* O 到 MN 距离 d 标注 */}
    <line x1={102} y1={154} x2={198} y2={154} stroke={STROKE_SUB} strokeWidth={1.2} strokeDasharray="4 3" />
    <polygon points="102,154 109,150 109,158" fill={STROKE_SUB} />
    <polygon points="198,154 191,150 191,158" fill={STROKE_SUB} />
    <text x={146} y={169} fill={TEXT_MUTED} fontSize={13}>d</text>
  </DiagramFrame>
)

/** 2024 湖北第 15 题：1/4 圆弧导轨金属棒 + 磁场中的金属圆环（俯视与斜侧示意） */
export const Prob2024Hubei15Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={220} title="2024 湖北第 15 题题干示意图">
    {/* 右侧磁场区（竖直向下，用叉号） */}
    <rect x={165} y={32} width={345} height={154} fill={colors.primary[50]} opacity={0.4} />
    {[195, 245, 295, 345, 395, 445, 490].map((cx) =>
      [56, 106, 156].map((cy) => (
        <g key={`x-${cx}-${cy}`} stroke={COLOR_FIELD} strokeWidth={1.2}>
          <line x1={cx - 4} y1={cy - 4} x2={cx + 4} y2={cy + 4} />
          <line x1={cx - 4} y1={cy + 4} x2={cx + 4} y2={cy - 4} />
        </g>
      )),
    )}
    <text x={432} y={24} fill={COLOR_FIELD} fontSize={13} fontWeight={600}>B（竖直向下）</text>

    {/* 平行直导轨 MN / PQ */}
    <line x1={165} y1={72} x2={500} y2={72} stroke={STROKE_MAIN} strokeWidth={3} />
    <line x1={165} y1={148} x2={500} y2={148} stroke={STROKE_MAIN} strokeWidth={3} />
    {/* MP 分界虚线 */}
    <line x1={165} y1={32} x2={165} y2={186} stroke={STROKE_DASH} strokeWidth={1.5} strokeDasharray="5 4" />
    <text x={156} y={64} fill={TEXT_DARK} fontSize={13} fontWeight={600}>P</text>
    <text x={155} y={166} fill={TEXT_DARK} fontSize={13} fontWeight={600}>M</text>
    <text x={488} y={64} fill={TEXT_DARK} fontSize={13} fontWeight={600}>Q</text>
    <text x={488} y={166} fill={TEXT_DARK} fontSize={13} fontWeight={600}>N</text>

    {/* 左侧 1/4 圆弧导轨示意 */}
    <path d="M 80 42 Q 100 72 165 72" fill="none" stroke={STROKE_MAIN} strokeWidth={3} />
    <path d="M 80 118 Q 100 148 165 148" fill="none" stroke={STROKE_MAIN} strokeWidth={3} />

    {/* 最高点金属棒 ab */}
    <line x1={80} y1={42} x2={80} y2={118} stroke={colors.accent[600]} strokeWidth={6} strokeLinecap="round" />
    <text x={66} y={38} fill={TEXT_DARK} fontSize={13} fontWeight={600}>b</text>
    <text x={66} y={134} fill={TEXT_DARK} fontSize={13} fontWeight={600}>a</text>
    <text x={32} y={84} fill={TEXT_MUTED} fontSize={12}>m, R, L</text>

    {/* 导轨上的金属圆环（半径 L > L/2，居中） */}
    <circle cx={340} cy={110} r={76} fill="none" stroke={colors.accent[700]} strokeWidth={4} />
    <circle cx={340} cy={110} r={3} fill={TEXT_DARK} />
    <text x={346} y={114} fill={TEXT_MUTED} fontSize={12}>O</text>
    <text x={312} y={205} fill={TEXT_DARK} fontSize={12}>金属环 (2m, 6R, 半径 L)</text>

    {/* 间距 L 标注 */}
    <line x1={226} y1={74} x2={226} y2={146} stroke={STROKE_SUB} strokeWidth={1.2} />
    <polygon points="226,74 222,82 230,82" fill={STROKE_SUB} />
    <polygon points="226,146 222,138 230,138" fill={STROKE_SUB} />
    <text x={212} y={114} fill={TEXT_MUTED} fontSize={13}>L</text>
  </DiagramFrame>
)

/** 2026 广东第 15 题：并排图 (a) 侧视平行金属板 + 图 (b) 正视双绳悬摆 */
export const Prob2026Guangdong15Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={220} title="2026 广东第 15 题题干示意图">
    {/* 图 (a)：两竖直金属板 M, N */}
    <g>
      <rect x={68} y={40} width={10} height={140} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={2} />
      <rect x={178} y={40} width={10} height={140} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={2} />
      <text x={52} y={36} fill={TEXT_DARK} fontSize={13} fontWeight={600}>M (+)</text>
      <text x={172} y={36} fill={TEXT_DARK} fontSize={13} fontWeight={600}>N (−)</text>
      {/* 横杆截面点与轻绳 */}
      <circle cx={128} cy={46} r={4} fill={STROKE_MAIN} />
      <text x={115} y={34} fill={TEXT_MUTED} fontSize={12}>横杆</text>
      <line x1={128} y1={46} x2={128} y2={132} stroke={STROKE_MAIN} strokeWidth={1.8} strokeDasharray="4 3" />
      <circle cx={128} cy={138} r={7} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={2} />
      <text x={139} y={142} fill={TEXT_DARK} fontSize={12}>+q, m</text>
      {/* 间距 d */}
      <line x1={78} y1={174} x2={178} y2={174} stroke={STROKE_SUB} strokeWidth={1.2} />
      <polygon points="78,174 86,170 86,178" fill={STROKE_SUB} />
      <polygon points="178,174 170,170 170,178" fill={STROKE_SUB} />
      <text x={124} y={190} fill={TEXT_MUTED} fontSize={13}>d</text>
      <text x={108} y={208} fill={TEXT_DARK} fontSize={13} fontWeight={600}>图 (a)</text>
    </g>

    {/* 分隔虚线 */}
    <line x1={250} y1={24} x2={250} y2={204} stroke={colors.neutral[200]} strokeWidth={1.5} strokeDasharray="5 5" />

    {/* 图 (b)：正视双绳夹角严格 90°（等腰直角三角形：半间距 = 垂距 = 84） */}
    <g>
      <line x1={288} y1={48} x2={492} y2={48} stroke={STROKE_MAIN} strokeWidth={5} strokeLinecap="round" />
      <text x={364} y={36} fill={TEXT_MUTED} fontSize={12}>水平绝缘横杆</text>
      {/* 两根夹角严格 90° 的等长轻绳 */}
      <line x1={306} y1={48} x2={390} y2={132} stroke={STROKE_MAIN} strokeWidth={2} />
      <line x1={474} y1={48} x2={390} y2={132} stroke={STROKE_MAIN} strokeWidth={2} />
      {/* 垂距 d */}
      <line x1={390} y1={48} x2={390} y2={132} stroke={STROKE_DASH} strokeWidth={1.4} strokeDasharray="4 3" />
      <text x={397} y={92} fill={TEXT_MUTED} fontSize={13}>d</text>
      {/* 底部直角标记 */}
      <polyline points="382,124 390,116 398,124" fill="none" stroke={STROKE_SUB} strokeWidth={1.4} />
      <text x={378} y={110} fill={TEXT_MUTED} fontSize={12}>90°</text>
      {/* 小球 */}
      <circle cx={390} cy={138} r={8} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={2} />
      <text x={404} y={142} fill={TEXT_DARK} fontSize={12}>小球</text>
      <text x={372} y={208} fill={TEXT_DARK} fontSize={13} fontWeight={600}>图 (b)</text>
    </g>
  </DiagramFrame>
)

/** 2026 湖北第 14 题：y>0 向下匀强电场 + y<0 半圆无场区外向里匀强磁场（严格比例 r=48, M=25/12 r=100, N=2r=96） */
export const Prob2026Hubei14Diagram: React.FC<ProblemDiagramProps> = () => {
  const ox = 190
  const oy = 140
  const r = 48
  const mY = oy - 100 // (25/12) * 48 = 100
  const nX = ox + 2 * r
  const eArrows = [70, 110, 150, 230, 270, 310]
  const bPts: Array<[number, number]> = []
  for (let y = oy + 20; y <= oy + 96; y += 26) {
    for (let x = 66; x <= 326; x += 32) {
      const dist = Math.hypot(x - ox, y - oy)
      if (dist > r + 10) bPts.push([x, y])
    }
  }
  return (
    <DiagramFrame width={420} height={260} title="2026 湖北第 14 题题干示意图">
      {/* y>0 匀强电场 E 向下 */}
      {eArrows.map((x) => (
        <g key={`e-${x}`}>
          <line x1={x} y1={28} x2={x} y2={oy - 4} stroke={colors.secondary[500]} strokeWidth={1.3} />
          <polygon points={`${x},${oy - 2} ${x - 3.5},${oy - 10} ${x + 3.5},${oy - 10}`} fill={colors.secondary[500]} />
        </g>
      ))}
      <text x={324} y={76} fill={colors.secondary[700]} fontSize={14} fontWeight={600}>E</text>

      {/* y<0 半圆无场区外向里匀强磁场 */}
      {bPts.map(([bx, by], idx) => (
        <text key={`b-${idx}`} x={bx - 4} y={by + 4} fill={COLOR_FIELD} fontSize={13} opacity={0.8}>×</text>
      ))}
      <text x={328} y={230} fill={COLOR_FIELD} fontSize={13} fontWeight={600}>B</text>

      {/* 半圆形无场区虚线边界 */}
      <path
        d={`M ${ox - r} ${oy} A ${r} ${r} 0 0 0 ${ox + r} ${oy}`}
        fill="none"
        stroke={STROKE_DASH}
        strokeWidth={1.6}
        strokeDasharray="5 4"
      />
      {/* 半径 r 标注 */}
      <line x1={ox} y1={oy} x2={ox + r * 0.707} y2={oy + r * 0.707} stroke={STROKE_SUB} strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={ox + 22} y={oy + 24} fill={TEXT_MUTED} fontSize={12}>r</text>

      {/* 坐标轴 */}
      <line x1={46} y1={oy} x2={364} y2={oy} stroke={STROKE_MAIN} strokeWidth={1.8} />
      <polygon points={`368,${oy} 359,${oy - 4} 359,${oy + 4}`} fill={STROKE_MAIN} />
      <text x={372} y={oy + 4} fill={TEXT_DARK} fontSize={13} fontWeight={600}>x</text>

      <line x1={ox} y1={246} x2={ox} y2={18} stroke={STROKE_MAIN} strokeWidth={1.8} />
      <polygon points={`${ox},14 ${ox - 4},23 ${ox + 4},23`} fill={STROKE_MAIN} />
      <text x={ox - 16} y={20} fill={TEXT_DARK} fontSize={13} fontWeight={600}>y</text>

      <text x={ox - 14} y={oy + 16} fill={TEXT_DARK} fontSize={12}>O</text>

      {/* M(0, 25r/12) 与 N(2r, 0) */}
      <circle cx={ox} cy={mY} r={4} fill={colors.primary[600]} />
      <text x={ox + 8} y={mY + 4} fill={TEXT_DARK} fontSize={13} fontWeight={600}>M</text>

      <circle cx={nX} cy={oy} r={4} fill={colors.accent[600]} />
      <text x={nX - 4} y={oy - 8} fill={TEXT_DARK} fontSize={13} fontWeight={600}>N</text>
    </DiagramFrame>
  )
}

/** 2026 湖北第 13 题：简谐横波 t=0 波形图（严格余弦 y = cos(π(x-2)/6)，λ=12m，P 在 x=3m） */
export const Prob2026Hubei13Diagram: React.FC<ProblemDiagramProps> = () => {
  const ox = 54
  const oy = 100
  const xScale = 32
  const yScale = 56
  const pts: string[] = []
  for (let i = 0; i <= 48; i++) {
    const x = i * 0.25
    const y = Math.cos((Math.PI / 6) * (x - 2))
    pts.push(`${(ox + x * xScale).toFixed(1)},${(oy - y * yScale).toFixed(1)}`)
  }
  const px = ox + 3 * xScale
  const py = oy - Math.cos(Math.PI / 6) * yScale
  const ticks = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  return (
    <DiagramFrame width={500} height={195} title="2026 湖北第 13 题波形示意图">
      {/* 坐标轴 */}
      <line x1={38} y1={oy} x2={456} y2={oy} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <polygon points={`462,${oy} 453,${oy - 4} 453,${oy + 4}`} fill={STROKE_MAIN} />
      <text x={464} y={oy + 4} fill={TEXT_DARK} fontSize={12}>x/m</text>

      <line x1={ox} y1={174} x2={ox} y2={20} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <polygon points={`${ox},14 ${ox - 4},23 ${ox + 4},23`} fill={STROKE_MAIN} />
      <text x={ox + 8} y={24} fill={TEXT_DARK} fontSize={12}>y/cm</text>

      {/* y 轴刻度 */}
      <line x1={ox - 4} y1={oy - yScale} x2={ox + 4} y2={oy - yScale} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={ox - 16} y={oy - yScale + 4} fill={TEXT_MUTED} fontSize={11}>1</text>
      <line x1={ox - 4} y1={oy + yScale} x2={ox + 4} y2={oy + yScale} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={ox - 20} y={oy + yScale + 4} fill={TEXT_MUTED} fontSize={11}>−1</text>

      {/* x 轴刻度 */}
      {ticks.map((t) => {
        const tx = ox + t * xScale
        return (
          <g key={`t-${t}`}>
            {t > 0 && <line x1={tx} y1={oy - 3} x2={tx} y2={oy + 3} stroke={STROKE_MAIN} strokeWidth={1.1} />}
            <text x={tx - (t >= 10 ? 7 : 3.5)} y={oy + 16} fill={TEXT_MUTED} fontSize={11}>{t}</text>
          </g>
        )
      })}

      {/* 波形曲线 */}
      <polyline points={pts.join(' ')} fill="none" stroke={colors.primary[600]} strokeWidth={2.4} strokeLinejoin="round" />

      {/* 波峰 x=2 与质点 P(x=3) 参考虚线（纯题干态，不画振动方向箭头） */}
      <line x1={ox + 2 * xScale} y1={oy - yScale} x2={ox + 2 * xScale} y2={oy} stroke={STROKE_DASH} strokeWidth={1} strokeDasharray="3 3" />
      <line x1={px} y1={py} x2={px} y2={oy} stroke={STROKE_DASH} strokeWidth={1} strokeDasharray="3 3" />
      <circle cx={px} cy={py} r={4.2} fill={colors.accent[600]} />
      <text x={px + 6} y={py - 5} fill={TEXT_DARK} fontSize={13} fontWeight={600}>P</text>
    </DiagramFrame>
  )
}

/** 2026 湖北第 10 题：四分之一圆弧山沟斜抛投放示意图（纯题干态，不标最优角） */
export const Prob2026Hubei10Diagram: React.FC<ProblemDiagramProps> = () => {
  const ox = 132
  const oy = 74
  const R = 108
  return (
    <DiagramFrame width={340} height={212} title="2026 湖北第 10 题山沟截面示意图">
      {/* 左侧水平地面与竖直峭壁 */}
      <line x1={38} y1={oy} x2={ox} y2={oy} stroke={STROKE_MAIN} strokeWidth={2.8} />
      <line x1={ox} y1={oy} x2={ox} y2={oy + R} stroke={STROKE_MAIN} strokeWidth={2.8} />
      {/* 右侧四分之一圆弧山壁（圆心 O、半径 R） */}
      <path
        d={`M ${ox + R} ${oy} A ${R} ${R} 0 0 1 ${ox} ${oy + R}`}
        fill="none"
        stroke={STROKE_MAIN}
        strokeWidth={2.8}
      />
      {/* 顶部等高参考虚线 */}
      <line x1={ox} y1={oy} x2={ox + R} y2={oy} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="5 4" />
      {/* 半径标注 R */}
      <text x={ox + 8} y={oy + 62} fill={TEXT_MUTED} fontSize={13}>R</text>
      {/* O 点与初速度 v0 箭头 */}
      <circle cx={ox} cy={oy} r={3.5} fill={STROKE_MAIN} />
      <text x={ox - 16} y={oy + 18} fill={TEXT_DARK} fontSize={13} fontWeight={600}>O</text>
      <line x1={ox} y1={oy} x2={ox + 52} y2={oy - 32} stroke={COLOR_VEL} strokeWidth={2.2} />
      <polygon points={`${ox + 56},${oy - 35} ${ox + 46},${oy - 34} ${ox + 51},${oy - 26}`} fill={COLOR_VEL} />
      <text x={ox + 58} y={oy - 36} fill={COLOR_VEL} fontSize={13} fontWeight={600}>v₀</text>
    </DiagramFrame>
  )
}

/** 2026 湖北第 9 题：竖直光滑圆环双球反向运动示意图 */
export const Prob2026Hubei09Diagram: React.FC<ProblemDiagramProps> = () => {
  const cx = 160
  const cy = 110
  const R = 74
  return (
    <DiagramFrame width={320} height={220} title="2026 湖北第 9 题竖直圆环双球示意图">
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={STROKE_MAIN} strokeWidth={2.6} />
      {/* 最高点小球甲 */}
      <circle cx={cx} cy={cy - R + 7} r={7} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={2} />
      <text x={cx - 8} y={cy - R - 10} fill={TEXT_DARK} fontSize={13} fontWeight={600}>甲</text>
      <line x1={cx + 8} y1={cy - R + 7} x2={cx + 42} y2={cy - R + 7} stroke={COLOR_VEL} strokeWidth={2} />
      <polygon points={`${cx + 48},${cy - R + 7} ${cx + 39},${cy - R + 3} ${cx + 39},${cy - R + 11}`} fill={COLOR_VEL} />
      <text x={cx + 51} y={cy - R + 11} fill={COLOR_VEL} fontSize={12} fontWeight={600}>v₀</text>

      {/* 最低点小球乙 */}
      <circle cx={cx} cy={cy + R - 7} r={8.5} fill={FILL_BLOCK_ALT} stroke={colors.accent[600]} strokeWidth={2} />
      <text x={cx - 8} y={cy + R + 20} fill={TEXT_DARK} fontSize={13} fontWeight={600}>乙</text>
      <line x1={cx - 9} y1={cy + R - 7} x2={cx - 42} y2={cy + R - 7} stroke={STROKE_SUB} strokeWidth={2} />
      <polygon points={`${cx - 48},${cy + R - 7} ${cx - 39},${cy + R - 11} ${cx - 39},${cy + R - 3}`} fill={STROKE_SUB} />
    </DiagramFrame>
  )
}

/** 2026 湖北第 8 题：双副线圈理想变压器与两灯泡示意图 */
export const Prob2026Hubei08Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={440} height={210} title="2026 湖北第 8 题理想变压器示意图">
    {/* 闭合铁芯 */}
    <rect x={110} y={36} width={170} height={138} rx={4} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={2} />
    <rect x={142} y={68} width={106} height={74} rx={2} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />

    {/* 左侧原线圈 */}
    {[76, 90, 104, 118, 132].map((y) => (
      <path
        key={`p-${y}`}
        d={`M 104 ${y} C 118 ${y - 6}, 134 ${y - 6}, 148 ${y}`}
        fill="none"
        stroke={colors.primary[700]}
        strokeWidth={2}
      />
    ))}
    <line x1={62} y1={76} x2={104} y2={76} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={62} y1={132} x2={104} y2={132} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <circle cx={60} cy={76} r={3.5} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={60} cy={132} r={3.5} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={32} y={108} fill={TEXT_DARK} fontSize={13} fontWeight={600}>u ~</text>

    {/* 右侧上部副线圈 + 灯泡甲 */}
    {[56, 66, 76, 86, 96].map((y) => (
      <path
        key={`s1-${y}`}
        d={`M 242 ${y} C 256 ${y - 5}, 272 ${y - 5}, 286 ${y}`}
        fill="none"
        stroke={colors.secondary[700]}
        strokeWidth={1.8}
      />
    ))}
    <line x1={286} y1={56} x2={346} y2={56} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={286} y1={96} x2={346} y2={96} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={346} y1={56} x2={346} y2={96} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={346} cy={76} r={11} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={338} y1={68} x2={354} y2={84} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <line x1={354} y1={68} x2={338} y2={84} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={364} y={80} fill={TEXT_DARK} fontSize={13} fontWeight={600}>甲</text>

    {/* 右侧下部单匝副线圈 + 灯泡乙 */}
    <path d="M 242 134 C 256 127, 272 127, 286 134" fill="none" stroke={colors.accent[700]} strokeWidth={2.1} />
    <line x1={242} y1={134} x2={242} y2={154} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={286} y1={134} x2={346} y2={134} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={242} y1={154} x2={346} y2={154} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={346} y1={134} x2={346} y2={154} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={346} cy={144} r={11} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={338} y1={136} x2={354} y2={152} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <line x1={354} y1={136} x2={338} y2={152} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={364} y={148} fill={TEXT_DARK} fontSize={13} fontWeight={600}>乙</text>
  </DiagramFrame>
)

/** 2026 湖北第 7 题：水平平行导轨 + 正方形 abcd 区域磁场突变示意图 */
export const Prob2026Hubei07Diagram: React.FC<ProblemDiagramProps> = () => {
  const bCross: Array<[number, number]> = []
  for (let x = 140; x <= 346; x += 36) {
    bCross.push([x, 66], [x, 96])
  }
  return (
    <DiagramFrame width={420} height={164} title="2026 湖北第 7 题水平导轨电磁感应示意图">
      {/* 导轨 */}
      <line x1={74} y1={45} x2={368} y2={45} stroke={STROKE_MAIN} strokeWidth={2.5} />
      <line x1={74} y1={115} x2={368} y2={115} stroke={STROKE_MAIN} strokeWidth={2.5} />
      {/* 左端电阻 R */}
      <line x1={74} y1={45} x2={74} y2={62} stroke={STROKE_MAIN} strokeWidth={2} />
      <rect x={65} y={62} width={18} height={36} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={2} />
      <line x1={74} y1={98} x2={74} y2={115} stroke={STROKE_MAIN} strokeWidth={2} />
      <text x={44} y={84} fill={TEXT_DARK} fontSize={13} fontWeight={600}>R</text>

      {/* 匀强磁场 × */}
      {bCross.map(([bx, by], i) => (
        <text key={`c-${i}`} x={bx - 4} y={by + 4} fill={COLOR_FIELD} fontSize={13} opacity={0.8}>×</text>
      ))}
      <text x={324} y={62} fill={COLOR_FIELD} fontSize={13} fontWeight={600}>B</text>

      {/* 导体棒 ab 与虚线 cd（严格正方形 L=70） */}
      <rect x={112} y={42} width={8} height={76} rx={2} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={2} />
      <line x1={186} y1={45} x2={186} y2={115} stroke={STROKE_DASH} strokeWidth={1.6} strokeDasharray="5 4" />

      {/* 顶点标签 a b c d 与间距 L */}
      <text x={112} y={35} fill={TEXT_DARK} fontSize={13} fontWeight={600}>a</text>
      <text x={112} y={134} fill={TEXT_DARK} fontSize={13} fontWeight={600}>b</text>
      <text x={182} y={134} fill={TEXT_DARK} fontSize={13} fontWeight={600}>c</text>
      <text x={182} y={35} fill={TEXT_DARK} fontSize={13} fontWeight={600}>d</text>
      <line x1={116} y1={142} x2={186} y2={142} stroke={STROKE_SUB} strokeWidth={1.2} />
      <text x={147} y={156} fill={TEXT_MUTED} fontSize={12}>L</text>
    </DiagramFrame>
  )
}

/** 2026 湖北第 4 题：三段 v-t 图像（纯题干态，不标 a/b/c 点或斜率箭头） */
export const Prob2026Hubei04Diagram: React.FC<ProblemDiagramProps> = () => {
  const ox = 56
  const oy = 166
  const xStep = 64
  const yMax = 118
  const p1x = ox + 2 * xStep
  const p2x = ox + 3 * xStep
  const p3x = ox + 4 * xStep
  const topY = oy - yMax
  return (
    <DiagramFrame width={360} height={210} title="2026 湖北第 4 题 v-t 图像示意图">
      {/* 坐标轴 */}
      <line x1={ox} y1={oy} x2={336} y2={oy} stroke={STROKE_MAIN} strokeWidth={1.8} />
      <polygon points={`342,${oy} 333,${oy - 4} 333,${oy + 4}`} fill={STROKE_MAIN} />
      <text x={344} y={oy + 5} fill={TEXT_DARK} fontSize={13} fontWeight={600}>t</text>

      <line x1={ox} y1={oy} x2={ox} y2={26} stroke={STROKE_MAIN} strokeWidth={1.8} />
      <polygon points={`${ox},20 ${ox - 4},29 ${ox + 4},29`} fill={STROKE_MAIN} />
      <text x={ox - 16} y={30} fill={TEXT_DARK} fontSize={13} fontWeight={600}>v</text>

      {/* 原点与刻度标签 */}
      <text x={ox - 16} y={oy + 16} fill={TEXT_DARK} fontSize={12}>O</text>
      <text x={ox - 24} y={topY + 4} fill={TEXT_DARK} fontSize={13}>v₀</text>
      <text x={p1x - 10} y={oy + 18} fill={TEXT_DARK} fontSize={12}>2t₀</text>
      <text x={p2x - 10} y={oy + 18} fill={TEXT_DARK} fontSize={12}>3t₀</text>
      <text x={p3x - 10} y={oy + 18} fill={TEXT_DARK} fontSize={12}>4t₀</text>

      {/* 辅助虚线 */}
      <line x1={ox} y1={topY} x2={p2x} y2={topY} stroke={STROKE_DASH} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={p1x} y1={topY} x2={p1x} y2={oy} stroke={STROKE_DASH} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={p2x} y1={topY} x2={p2x} y2={oy} stroke={STROKE_DASH} strokeWidth={1.3} strokeDasharray="4 3" />

      {/* 三条连续线段 */}
      <polyline
        points={`${ox},${oy} ${p1x},${topY} ${p2x},${topY} ${p3x},${oy}`}
        fill="none"
        stroke={colors.primary[600]}
        strokeWidth={2.6}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </DiagramFrame>
  )
}

/** 2026 湖北第 5 题：竖直光滑圆环套球与压缩轻质弹簧示意图（严格 30°，AB = √3 R） */
export const Prob2026Hubei05Diagram: React.FC<ProblemDiagramProps> = () => {
  const ox = 130
  const oy = 110
  const R = 68
  const ax = ox + R
  const ay = oy
  // 圆心角 120° 对应左下点 B，AB 与水平方向夹角严格为 30°，长度 √3 R
  const bx = ox - R * 0.5
  const by = oy + R * Math.sqrt(3) * 0.5
  const dx = bx - ax
  const dy = by - ay
  const len = Math.hypot(dx, dy)
  const ux = dx / len
  const uy = dy / len
  const nx = -uy
  const ny = ux
  const coils = 10
  const lead = 12
  const amp = 5.5
  const springPts: string[] = [`${ax.toFixed(1)},${ay.toFixed(1)}`]
  springPts.push(`${(ax + ux * lead).toFixed(1)},${(ay + uy * lead).toFixed(1)}`)
  const bodyLen = len - 2 * lead
  for (let i = 1; i <= coils * 2 - 1; i++) {
    const s = lead + (bodyLen * i) / (coils * 2)
    const side = i % 2 === 1 ? amp : -amp
    springPts.push(`${(ax + ux * s + nx * side).toFixed(1)},${(ay + uy * s + ny * side).toFixed(1)}`)
  }
  springPts.push(`${(ax + ux * (len - lead)).toFixed(1)},${(ay + uy * (len - lead)).toFixed(1)}`)
  springPts.push(`${bx.toFixed(1)},${by.toFixed(1)}`)

  return (
    <DiagramFrame width={270} height={220} title="2026 湖北第 5 题竖直圆环轻质弹簧示意图">
      {/* 光滑圆环 */}
      <circle cx={ox} cy={oy} r={R} fill="none" stroke={STROKE_MAIN} strokeWidth={2.6} />
      {/* 水平直径虚线 */}
      <line x1={ox - R} y1={oy} x2={ax} y2={ay} stroke={STROKE_DASH} strokeWidth={1.4} strokeDasharray="5 4" />
      {/* 圆心 O */}
      <circle cx={ox} cy={oy} r={3} fill={TEXT_DARK} />
      <text x={ox - 5} y={oy - 10} fill={TEXT_DARK} fontSize={13} fontWeight={600}>O</text>

      {/* 弹簧（折线锯齿） */}
      <polyline
        points={springPts.join(' ')}
        fill="none"
        stroke={colors.secondary[700]}
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* A 点左侧 30° 角度弧 */}
      <path
        d={`M ${ax - 26} ${ay} A 26 26 0 0 0 ${(ax - 26 * Math.cos(Math.PI / 6)).toFixed(1)} ${(ay + 26 * Math.sin(Math.PI / 6)).toFixed(1)}`}
        fill="none"
        stroke={STROKE_SUB}
        strokeWidth={1.2}
      />
      <text x={ax - 44} y={ay + 14} fill={TEXT_MUTED} fontSize={12}>30°</text>

      {/* 套在圆环上的小球 */}
      <circle cx={bx} cy={by} r={7.5} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={2} />
      <text x={bx - 16} y={by + 20} fill={TEXT_DARK} fontSize={12}>m</text>
    </DiagramFrame>
  )
}

/** 2026 湖北第 11 题：测量铅笔芯电阻率复合示意图（图 a 电路 + 图 b 螺旋测微器 + 图 c U-IL 图） */
export const Prob2026Hubei11Diagram: React.FC<ProblemDiagramProps> = () => {
  // 图(c) 网格坐标参数
  const gx = 128
  const gy = 324
  const gw = 308 // 0..70 -> 4.4 px / unit
  const gh = 110 // 0..2.5 -> 44 px / V
  const xUnit = gw / 70
  const yUnit = gh / 2.5

  return (
    <DiagramFrame width={560} height={360} title="2026 湖北第 11 题测量铅笔芯电阻率实验示意图">
      {/* ── 图 (a)：外接法滑片电路 ── */}
      <g>
        {/* 铅笔芯矩形 B - C */}
        <rect x={92} y={76} width={118} height={14} rx={2} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.8} />
        <text x={80} y={72} fill={TEXT_DARK} fontSize={12} fontWeight={600}>B</text>
        <text x={208} y={72} fill={TEXT_DARK} fontSize={12} fontWeight={600}>C</text>
        <text x={132} y={106} fill={TEXT_MUTED} fontSize={11}>铅笔芯</text>

        {/* 滑片 P */}
        <line x1={154} y1={50} x2={154} y2={70} stroke={STROKE_MAIN} strokeWidth={1.8} />
        <polygon points="154,75 150,67 158,67" fill={STROKE_MAIN} />
        <text x={160} y={64} fill={TEXT_DARK} fontSize={12} fontWeight={600}>P</text>

        {/* 电压表 V 并接在 B 与 P 之间 */}
        <line x1={92} y1={83} x2={92} y2={38} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <line x1={92} y1={38} x2={112} y2={38} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <circle cx={124} cy={38} r={12} fill={colors.neutral[50]} stroke={colors.primary[600]} strokeWidth={1.8} />
        <text x={119} y={42} fill={colors.primary[700]} fontSize={12} fontWeight={600}>V</text>
        <line x1={136} y1={38} x2={154} y2={38} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <line x1={154} y1={38} x2={154} y2={50} stroke={STROKE_MAIN} strokeWidth={1.6} />

        {/* 左侧导线与电流表 A */}
        <line x1={92} y1={83} x2={60} y2={83} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <line x1={60} y1={83} x2={60} y2={104} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <circle cx={60} cy={116} r={12} fill={colors.neutral[50]} stroke={colors.secondary[600]} strokeWidth={1.8} />
        <text x={55} y={120} fill={colors.secondary[700]} fontSize={12} fontWeight={600}>A</text>
        <line x1={60} y1={128} x2={60} y2={148} stroke={STROKE_MAIN} strokeWidth={1.6} />

        {/* 底部电源 E,r 与开关 S */}
        <line x1={60} y1={148} x2={112} y2={148} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <line x1={112} y1={138} x2={112} y2={158} stroke={STROKE_MAIN} strokeWidth={2.2} />
        <line x1={118} y1={142} x2={118} y2={154} stroke={STROKE_MAIN} strokeWidth={2.2} />
        <text x={103} y={134} fill={TEXT_MUTED} fontSize={11}>E, r</text>
        <line x1={118} y1={148} x2={176} y2={148} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <circle cx={176} cy={148} r={2.2} fill={STROKE_MAIN} />
        <circle cx={200} cy={148} r={2.2} fill={STROKE_MAIN} />
        <line x1={176} y1={148} x2={197} y2={138} stroke={STROKE_MAIN} strokeWidth={1.8} />
        <text x={184} y={163} fill={TEXT_MUTED} fontSize={11}>S</text>
        <line x1={200} y1={148} x2={244} y2={148} stroke={STROKE_MAIN} strokeWidth={1.6} />

        {/* 右侧电阻箱 R0 */}
        <line x1={210} y1={83} x2={244} y2={83} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <line x1={244} y1={83} x2={244} y2={100} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <rect x={236} y={100} width={16} height={30} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.8} />
        <line x1={228} y1={126} x2={260} y2={104} stroke={STROKE_MAIN} strokeWidth={1.4} />
        <polygon points="262,102 254,104 258,110" fill={STROKE_MAIN} />
        <text x={259} y={122} fill={TEXT_DARK} fontSize={12}>R₀</text>
        <line x1={244} y1={130} x2={244} y2={148} stroke={STROKE_MAIN} strokeWidth={1.6} />

        <text x={140} y={178} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图(a)</text>
      </g>

      {/* ── 图 (b)：螺旋测微器示数 0.500 mm ── */}
      <g>
        {/* 固定套筒外框 */}
        <rect x={352} y={56} width={52} height={74} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.8} />
        {/* 水平基准线 */}
        <line x1={352} y1={93} x2={404} y2={93} stroke={STROKE_MAIN} strokeWidth={1.6} />
        {/* 上方 0 毫米刻线 */}
        <line x1={370} y1={80} x2={370} y2={93} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <text x={366} y={108} fill={TEXT_DARK} fontSize={11}>0</text>
        {/* 下方清晰露出的 0.5 mm 半毫米刻线 */}
        <line x1={392} y1={93} x2={392} y2={106} stroke={STROKE_MAIN} strokeWidth={1.6} />

        {/* 可动微分筒外框 */}
        <rect x={404} y={28} width={64} height={130} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.8} />
        {/* 可动刻度线（-6 到 +8，0 严格对齐 y=93） */}
        {Array.from({ length: 15 }).map((_, idx) => {
          const val = idx - 6
          const ty = 93 - val * 8
          const isMajor = val % 5 === 0
          return (
            <g key={`mic-${val}`}>
              <line
                x1={404}
                y1={ty}
                x2={404 + (isMajor ? 22 : 12)}
                y2={ty}
                stroke={STROKE_MAIN}
                strokeWidth={isMajor ? 1.5 : 1.1}
              />
              {val === -5 && <text x={432} y={ty + 4} fill={TEXT_DARK} fontSize={11}>45</text>}
              {val === 0 && <text x={432} y={ty + 4} fill={TEXT_DARK} fontSize={11} fontWeight={600}>0</text>}
              {val === 5 && <text x={432} y={ty + 4} fill={TEXT_DARK} fontSize={11}>5</text>}
            </g>
          )
        })}

        <text x={392} y={178} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图(b)</text>
      </g>

      {/* ── 图 (c)：U - IL 网格图 ── */}
      <g>
        {/* 细网格线 */}
        {Array.from({ length: 36 }).map((_, i) => {
          const x = gx + i * 2 * xUnit
          const major = i % 5 === 0
          return (
            <line
              key={`vx-${i}`}
              x1={x}
              y1={gy}
              x2={x}
              y2={gy - gh}
              stroke={major ? colors.neutral[400] : colors.neutral[200]}
              strokeWidth={major ? 0.9 : 0.6}
            />
          )
        })}
        {Array.from({ length: 26 }).map((_, i) => {
          const y = gy - i * 0.1 * yUnit
          const major = i % 5 === 0
          return (
            <line
              key={`hy-${i}`}
              x1={gx}
              y1={y}
              x2={gx + gw}
              y2={y}
              stroke={major ? colors.neutral[400] : colors.neutral[200]}
              strokeWidth={major ? 0.9 : 0.6}
            />
          )
        })}

        {/* 坐标轴 */}
        <line x1={gx} y1={gy} x2={gx + gw + 18} y2={gy} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <polygon points={`${gx + gw + 23},${gy} ${gx + gw + 15},${gy - 3.5} ${gx + gw + 15},${gy + 3.5}`} fill={STROKE_MAIN} />
        <text x={gx + gw + 26} y={gy + 4} fill={TEXT_DARK} fontSize={11}>IL / (10⁻³ A·m)</text>

        <line x1={gx} y1={gy} x2={gx} y2={gy - gh - 16} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <polygon points={`${gx},${gy - gh - 21} ${gx - 3.5},${gy - gh - 13} ${gx + 3.5},${gy - gh - 13}`} fill={STROKE_MAIN} />
        <text x={gx + 6} y={gy - gh - 12} fill={TEXT_DARK} fontSize={11}>U / V</text>

        {/* x 轴主刻度 */}
        {[0, 10, 20, 30, 40, 50, 60, 70].map((v) => (
          <text key={`tx-${v}`} x={gx + v * xUnit - (v === 0 ? 4 : 7)} y={gy + 14} fill={TEXT_MUTED} fontSize={10}>
            {v}
          </text>
        ))}
        {/* y 轴主刻度 */}
        {[0.5, 1.0, 1.5, 2.0, 2.5].map((v) => (
          <text key={`ty-${v}`} x={gx - 22} y={gy - v * yUnit + 4} fill={TEXT_MUTED} fontSize={10}>
            {v.toFixed(1)}
          </text>
        ))}

        {/* 拟合直线 (0,0) -> (70, 2.3) */}
        <line
          x1={gx}
          y1={gy}
          x2={gx + 70 * xUnit}
          y2={gy - 2.3 * yUnit}
          stroke={colors.accent[600]}
          strokeWidth={2.2}
          strokeLinecap="round"
        />

        <text x={264} y={352} fill={TEXT_DARK} fontSize={12} fontWeight={600}>图(c)</text>
      </g>
    </DiagramFrame>
  )
}

/** 2026 湖北第 12 题：双侧等钩码 + 双光电门验证牛顿第二定律装置侧视图 */
export const Prob2026Hubei12Diagram: React.FC<ProblemDiagramProps> = () => {
  const railY = 82
  const railL = 94
  const railR = 426
  const pulleyLX = railL - 8
  const pulleyRX = railR + 8
  const pulleyY = railY - 12
  return (
    <DiagramFrame width={520} height={220} title="2026 湖北第 12 题验证牛顿第二定律装置示意图">
      {/* 水平桌面与桌腿 */}
      <rect x={84} y={108} width={352} height={14} rx={2} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.8} />
      <rect x={118} y={122} width={16} height={86} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <rect x={386} y={122} width={16} height={86} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />

      {/* 左右支撑座 */}
      <rect x={138} y={92} width={22} height={16} fill={colors.neutral[300]} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <rect x={360} y={92} width={22} height={16} fill={colors.neutral[300]} stroke={STROKE_MAIN} strokeWidth={1.4} />

      {/* 直导轨 */}
      <rect x={railL} y={railY} width={railR - railL} height={10} rx={2} fill={colors.neutral[200]} stroke={STROKE_MAIN} strokeWidth={1.8} />
      {/* A、B 标注 */}
      <text x={174} y={104} fill={TEXT_DARK} fontSize={12} fontWeight={600}>A</text>
      <text x={338} y={104} fill={TEXT_DARK} fontSize={12} fontWeight={600}>B</text>

      {/* 光电门 1（A 处）与光电门 2（B 处） */}
      <rect x={172} y={48} width={10} height={34} rx={1.5} fill={colors.primary[200]} stroke={colors.primary[700]} strokeWidth={1.5} />
      <text x={152} y={40} fill={TEXT_DARK} fontSize={11}>光电门1</text>

      <rect x={336} y={48} width={10} height={34} rx={1.5} fill={colors.primary[200]} stroke={colors.primary[700]} strokeWidth={1.5} />
      <text x={316} y={40} fill={TEXT_DARK} fontSize={11}>光电门2</text>

      {/* 小车与遮光条 */}
      <rect x={122} y={60} width={38} height={18} rx={3} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={1.8} />
      <circle cx={130} cy={79} r={3.5} fill={STROKE_MAIN} />
      <circle cx={152} cy={79} r={3.5} fill={STROKE_MAIN} />
      <rect x={138} y={44} width={6} height={16} fill={STROKE_MAIN} />
      <text x={102} y={38} fill={TEXT_DARK} fontSize={11}>遮光条</text>

      {/* 左右定滑轮 */}
      <line x1={railL} y1={railY + 2} x2={pulleyLX} y2={pulleyY} stroke={STROKE_MAIN} strokeWidth={1.8} />
      <circle cx={pulleyLX} cy={pulleyY} r={8} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.8} />
      <circle cx={pulleyLX} cy={pulleyY} r={2} fill={STROKE_MAIN} />

      <line x1={railR} y1={railY + 2} x2={pulleyRX} y2={pulleyY} stroke={STROKE_MAIN} strokeWidth={1.8} />
      <circle cx={pulleyRX} cy={pulleyY} r={8} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.8} />
      <circle cx={pulleyRX} cy={pulleyY} r={2} fill={STROKE_MAIN} />

      {/* 细绳 */}
      <line x1={122} y1={pulleyY - 6} x2={pulleyLX} y2={pulleyY - 8} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <line x1={pulleyLX - 8} y1={pulleyY} x2={pulleyLX - 8} y2={156} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <line x1={160} y1={pulleyY - 6} x2={pulleyRX} y2={pulleyY - 8} stroke={STROKE_MAIN} strokeWidth={1.3} />
      <line x1={pulleyRX + 8} y1={pulleyY} x2={pulleyRX + 8} y2={140} stroke={STROKE_MAIN} strokeWidth={1.3} />

      {/* 左侧钩码串 */}
      {[156, 166, 176, 186].map((y, idx) => (
        <rect
          key={`lh-${idx}`}
          x={pulleyLX - 14}
          y={y}
          width={12}
          height={8}
          rx={1.5}
          fill={FILL_BLOCK_ALT}
          stroke={colors.accent[700]}
          strokeWidth={1.2}
        />
      ))}
      <text x={40} y={178} fill={TEXT_MUTED} fontSize={11}>钩码</text>

      {/* 右侧钩码串 */}
      {[140, 150, 160, 170].map((y, idx) => (
        <rect
          key={`rh-${idx}`}
          x={pulleyRX + 2}
          y={y}
          width={12}
          height={8}
          rx={1.5}
          fill={FILL_BLOCK_ALT}
          stroke={colors.accent[700]}
          strokeWidth={1.2}
        />
      ))}
      <text x={462} y={162} fill={TEXT_MUTED} fontSize={11}>钩码</text>
    </DiagramFrame>
  )
}

/** 2025 湖北第 13 题：等腰三棱镜与平面镜组合光路 */
export const Prob2025Hubei13Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={220} title="2025 湖北第 13 题题干示意图">
    {/* 水平平面镜基线及斜线阴影 */}
    <line x1={60} y1={180} x2={460} y2={180} stroke={STROKE_MAIN} strokeWidth={2.5} />
    {Array.from({ length: 24 }, (_, idx) => {
      const x = 70 + idx * 16
      return (
        <line
          key={`mh-${idx}`}
          x1={x}
          y1={180}
          x2={x - 8}
          y2={192}
          stroke={STROKE_SUB}
          strokeWidth={1.2}
        />
      )
    })}

    {/* 等腰三棱镜 ABC：A(210,180), C(410,180), B(237,81)，∠C=30°, AC=BC */}
    <polygon
      points="210,180 410,180 237,81"
      fill={colors.neutral[50]}
      fillOpacity={0.7}
      stroke={STROKE_MAIN}
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
    <text x={198} y={198} fill={TEXT_DARK} fontSize={13} fontWeight={600}>A</text>
    <text x={233} y={72} fill={TEXT_DARK} fontSize={13} fontWeight={600}>B</text>
    <text x={414} y={198} fill={TEXT_DARK} fontSize={13} fontWeight={600}>C</text>
    {/* ∠C = 30° */}
    <path d="M 366 180 A 44 44 0 0 1 372 158" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={346} y={171} fill={TEXT_MUTED} fontSize={12}>30°</text>

    {/* 入射点 O 与法线 */}
    <circle cx={165} cy={180} r={2.8} fill={STROKE_MAIN} />
    <text x={156} y={198} fill={TEXT_DARK} fontSize={13} fontWeight={600}>O</text>
    <line x1={165} y1={180} x2={165} y2={76} stroke={STROKE_DASH} strokeWidth={1.3} strokeDasharray="5 4" />

    {/* 入射光线及方向箭头 */}
    <line x1={82} y1={97} x2={165} y2={180} stroke={COLOR_VEL} strokeWidth={2.2} />
    <polygon points="130,145 120,141 126,135" fill={COLOR_VEL} />
    {/* 入射角 α */}
    <path d="M 165 138 A 42 42 0 0 0 135 150" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={144} y={131} fill={TEXT_DARK} fontSize={13}>α</text>
  </DiagramFrame>
)

/** 2024 湖北第 13 题：竖直汽缸等压膨胀 */
export const Prob2024Hubei13Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={240} title="2024 湖北第 13 题题干示意图">
    {/* 底部支承面 */}
    <line x1={150} y1={210} x2={370} y2={210} stroke={STROKE_MAIN} strokeWidth={2.5} />
    {Array.from({ length: 13 }, (_, idx) => {
      const x = 160 + idx * 16
      return (
        <line
          key={`bh-${idx}`}
          x1={x}
          y1={210}
          x2={x - 7}
          y2={221}
          stroke={STROKE_SUB}
          strokeWidth={1.2}
        />
      )
    })}

    {/* 汽缸 U 形外壁（开口向上） */}
    <polyline
      points="195,46 195,210 325,210 325,46"
      fill="none"
      stroke={STROKE_MAIN}
      strokeWidth={3.2}
      strokeLinejoin="round"
    />

    {/* 封闭气体填充区 */}
    <rect x={198} y={118} width={124} height={89} fill={FILL_BLOCK} fillOpacity={0.35} />

    {/* 初始活塞 */}
    <rect x={197} y={102} width={126} height={16} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={2} />
    <text x={253} y={114} fill={TEXT_DARK} fontSize={12} fontWeight={600}>m</text>

    {/* 末态上升 1/5 h 虚线位置 */}
    <line x1={198} y1={84} x2={322} y2={84} stroke={STROKE_DASH} strokeWidth={1.5} strokeDasharray="5 4" />

    {/* 外界大气压 p0 箭头 */}
    <line x1={260} y1={42} x2={260} y2={76} stroke={STROKE_SUB} strokeWidth={1.5} />
    <polygon points="260,80 256,71 264,71" fill={STROKE_SUB} />
    <text x={270} y={56} fill={TEXT_DARK} fontSize={13}>p₀</text>

    {/* 气柱高度 h 与上升量 h/5 标注 */}
    <line x1={346} y1={118} x2={346} y2={208} stroke={STROKE_SUB} strokeWidth={1.2} />
    <polygon points="346,118 342,126 350,126" fill={STROKE_SUB} />
    <polygon points="346,208 342,200 350,200" fill={STROKE_SUB} />
    <text x={356} y={168} fill={TEXT_DARK} fontSize={13}>h</text>

    <line x1={346} y1={84} x2={346} y2={102} stroke={STROKE_SUB} strokeWidth={1.2} />
    <line x1={327} y1={84} x2={352} y2={84} stroke={STROKE_DASH} strokeWidth={1} strokeDasharray="3 3" />
    <line x1={327} y1={102} x2={352} y2={102} stroke={STROKE_DASH} strokeWidth={1} strokeDasharray="3 3" />
    <text x={356} y={97} fill={TEXT_MUTED} fontSize={12}>h/5</text>

    <text x={246} y={170} fill={TEXT_MUTED} fontSize={12}>理想气体</text>
  </DiagramFrame>
)

/** 2024 湖北第 14 题：水平传送带 + 悬点 O 轻绳摆球 + 等高钉子 P */
export const Prob2024Hubei14Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={220} title="2024 湖北第 14 题题干示意图">
    {/* 传送带两侧轮子 */}
    <circle cx={90} cy={176} r={18} fill={colors.neutral[100]} stroke={STROKE_MAIN} strokeWidth={2.2} />
    <circle cx={90} cy={176} r={3} fill={STROKE_MAIN} />
    <circle cx={340} cy={176} r={18} fill={colors.neutral[100]} stroke={STROKE_MAIN} strokeWidth={2.2} />
    <circle cx={340} cy={176} r={3} fill={STROKE_MAIN} />
    {/* 传送带上下带面 */}
    <line x1={90} y1={158} x2={340} y2={158} stroke={STROKE_MAIN} strokeWidth={2.5} />
    <line x1={90} y1={194} x2={340} y2={194} stroke={STROKE_MAIN} strokeWidth={2.5} />
    {/* 传送带顺时针箭头 */}
    <line x1={182} y1={174} x2={244} y2={174} stroke={COLOR_VEL} strokeWidth={2} />
    <polygon points="248,174 239,170 239,178" fill={COLOR_VEL} />
    <text x={188} y={168} fill={TEXT_DARK} fontSize={12}>5 m/s</text>

    {/* 左端小物块 */}
    <rect x={80} y={136} width={22} height={22} rx={3} fill={FILL_BLOCK_ALT} stroke={colors.accent[700]} strokeWidth={2} />

    {/* 悬点 O 支架与水平等高参考线 */}
    <line x1={322} y1={34} x2={360} y2={34} stroke={STROKE_MAIN} strokeWidth={2.8} />
    <line x1={330} y1={34} x2={324} y2={24} stroke={STROKE_SUB} strokeWidth={1.2} />
    <line x1={342} y1={34} x2={336} y2={24} stroke={STROKE_SUB} strokeWidth={1.2} />
    <line x1={354} y1={34} x2={348} y2={24} stroke={STROKE_SUB} strokeWidth={1.2} />
    <circle cx={340} cy={36} r={3} fill={STROKE_MAIN} />
    <text x={324} y={50} fill={TEXT_DARK} fontSize={13} fontWeight={600}>O</text>

    {/* 等高虚线与钉子 P */}
    <line x1={343} y1={36} x2={420} y2={36} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 4" />
    <circle cx={420} cy={36} r={4.5} fill={STROKE_MAIN} />
    <text x={428} y={40} fill={TEXT_DARK} fontSize={13} fontWeight={600}>P</text>

    {/* 轻绳与小球 */}
    <line x1={340} y1={38} x2={340} y2={136} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <circle cx={340} cy={147} r={11} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={2} />
    <text x={356} y={150} fill={TEXT_DARK} fontSize={12}>0.2 kg</text>
    <text x={346} y={96} fill={TEXT_MUTED} fontSize={12}>0.3 m</text>

    {/* 传送带长度标注 */}
    <line x1={90} y1={206} x2={340} y2={206} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={198} y={218} fill={TEXT_MUTED} fontSize={12}>3.6 m</text>
  </DiagramFrame>
)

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
  <DiagramFrame width={540} height={240} title="2023 湖北第 14 题题干示意图">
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

    {/* 右侧：竖直平面光滑圆弧轨道 CDE（圆心 (390, 146), 半径 R=58） */}
    {/* 从 C（左下60°处: x=390-58*sin60=340, y=146+58*cos60=175）逆时针经底部、右侧至 D(390,88) 再到 E(346,108) */}
    <path
      d="M 340 175 A 58 58 0 1 0 346 108"
      fill="none"
      stroke={STROKE_MAIN}
      strokeWidth={3.2}
      strokeLinecap="round"
    />
    <circle cx={390} cy={146} r={2.5} fill={STROKE_MAIN} />
    <line x1={390} y1={146} x2={390} y2={88} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <line x1={390} y1={146} x2={390} y2={204} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    <line x1={390} y1={146} x2={340} y2={175} stroke={STROKE_SUB} strokeWidth={1.3} />

    {/* 60° 夹角标注 */}
    <path d="M 390 172 A 26 26 0 0 1 368 159" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={364} y={182} fill={TEXT_MUTED} fontSize={11}>60°</text>

    <text x={396} y={118} fill={TEXT_MUTED} fontSize={12}>R</text>
    <text x={324} y={184} fill={TEXT_DARK} fontSize={13} fontWeight={600}>C</text>
    <text x={386} y={78} fill={TEXT_DARK} fontSize={13} fontWeight={600}>D</text>
    <text x={332} y={106} fill={TEXT_DARK} fontSize={13} fontWeight={600}>E</text>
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
    <text x={165} y={187} fill={TEXT_MUTED} fontSize={12}>θ</text>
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
    <text x={122} y={10} fill={TEXT_DARK} fontSize={11}>S</text>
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

/** 2026 广东第 13 题：包装空气垫多气室模型与“跑道”形挤压截面 */
export const Prob2026Guangdong13Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={220} title="2026 广东第 13 题题干示意图">
    {/* 左图(b)：10 个相连气室简化模型 */}
    <rect x={44} y={56} width={186} height={112} fill="none" stroke={STROKE_MAIN} strokeWidth={2.2} />
    <line x1={44} y1={72} x2={230} y2={72} stroke={STROKE_SUB} strokeWidth={1.6} />
    {/* 单向阀与气室间隔 */}
    {[72, 108, 144, 198].map((x) => (
      <rect key={`ch-${x}`} x={x - 10} y={78} width={20} height={82} rx={9} fill={FILL_BLOCK} fillOpacity={0.35} stroke={STROKE_MAIN} strokeWidth={1.6} />
    ))}
    <text x={162} y={122} fill={TEXT_MUTED} fontSize={14}>…</text>
    <line x1={242} y1={78} x2={242} y2={160} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={248} y={123} fill={TEXT_DARK} fontSize={12}>h</text>
    <text x={18} y={68} fill={TEXT_MUTED} fontSize={11}>气道</text>
    <text x={118} y={194} fill={TEXT_DARK} fontSize={13}>图(b)</text>

    {/* 右图(c)：挤压前圆（虚线，半径 r）与挤压后跑道形（实线，两端直径 d） */}
    <circle cx={392} cy={112} r={52} fill="none" stroke={STROKE_DASH} strokeWidth={1.6} strokeDasharray="5 4" />
    <line x1={392} y1={112} x2={428} y2={76} stroke={STROKE_SUB} strokeWidth={1.3} />
    <text x={410} y={90} fill={TEXT_DARK} fontSize={12}>r</text>
    {/* 跑道形实线：两端半圆直径 d=56 (r=28)，直边长 L≈75 */}
    <path
      d="M 354 84 L 430 84 A 28 28 0 0 1 430 140 L 354 140 A 28 28 0 0 1 354 84 Z"
      fill={FILL_BLOCK_ALT}
      fillOpacity={0.35}
      stroke={STROKE_MAIN}
      strokeWidth={2.2}
    />
    <line x1={322} y1={84} x2={322} y2={140} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={309} y={116} fill={TEXT_DARK} fontSize={12}>d</text>
    <text x={374} y={194} fill={TEXT_DARK} fontSize={13}>图(c)</text>
  </DiagramFrame>
)

/** 2026 广东第 14 题：球形机器人双摆锤撞击挡板起跳 */
export const Prob2026Guangdong14Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={240} title="2026 广东第 14 题题干示意图">
    {/* 水平地面 */}
    <line x1={120} y1={206} x2={400} y2={206} stroke={STROKE_MAIN} strokeWidth={2.5} />
    {Array.from({ length: 17 }, (_, idx) => {
      const x = 130 + idx * 16
      return (
        <line key={`gd14-${idx}`} x1={x} y1={206} x2={x - 7} y2={217} stroke={STROKE_SUB} strokeWidth={1.2} />
      )
    })}

    {/* 球形外壳与球心 O */}
    <circle cx={260} cy={126} r={80} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={2.8} />
    <line x1={180} y1={126} x2={340} y2={126} stroke={STROKE_DASH} strokeWidth={1.3} strokeDasharray="4 4" />
    {/* 左右水平挡板 */}
    <rect x={180} y={122} width={18} height={8} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <rect x={322} y={122} width={18} height={8} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={260} cy={126} r={3.5} fill={STROKE_MAIN} />
    <text x={255} y={114} fill={TEXT_DARK} fontSize={13} fontWeight={600}>O</text>
    <text x={136} y={130} fill={TEXT_MUTED} fontSize={12}>挡板</text>
    <text x={346} y={130} fill={TEXT_MUTED} fontSize={12}>挡板</text>

    {/* 两条轻绳（长为 R）与底部两摆锤 m */}
    <line x1={260} y1={126} x2={244} y2={192} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={260} y1={126} x2={276} y2={192} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={236} y={160} fill={TEXT_MUTED} fontSize={12}>R</text>
    <text x={274} y={160} fill={TEXT_MUTED} fontSize={12}>R</text>

    <circle cx={244} cy={192} r={8.5} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={2} />
    <circle cx={276} cy={192} r={8.5} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={2} />
    <text x={212} y={196} fill={TEXT_DARK} fontSize={12}>m</text>
    <text x={294} y={196} fill={TEXT_DARK} fontSize={12}>m</text>

    {/* 相背水平初速度箭头 v0 */}
    <line x1={234} y1={192} x2={204} y2={192} stroke={COLOR_VEL} strokeWidth={2} />
    <polygon points="199,192 208,188 208,196" fill={COLOR_VEL} />
    <line x1={286} y1={192} x2={316} y2={192} stroke={COLOR_VEL} strokeWidth={2} />
    <polygon points="321,192 312,188 312,196" fill={COLOR_VEL} />
    <text x={200} y={180} fill={COLOR_VEL} fontSize={11}>v₀</text>
    <text x={306} y={180} fill={COLOR_VEL} fontSize={11}>v₀</text>
  </DiagramFrame>
)

/** 2026 湖南第 13 题：车载摄像头透明介质扩角（精确光路：介质 404×80，顶面 60° 掠射/全反射，右侧壁 64° 入射、30° 折射，摄像头 120°） */
export const Prob2026Hunan13Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={220} title="2026 湖南第 13 题题干示意图">
    {/* 矩形透明介质 x: 68..472 (半宽 202 > 80√3 ≈ 138.6), y: 82..162 (高 80) */}
    <rect x={68} y={82} width={404} height={80} fill={FILL_BLOCK} fillOpacity={0.28} stroke={STROKE_MAIN} strokeWidth={2.2} />
    <text x={82} y={148} fill={TEXT_MUTED} fontSize={12}>透明介质</text>

    {/* 摄像头位于底部中央 (270, 162)，120° 对称视角法线 x=270 */}
    <rect x={256} y={162} width={28} height={12} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={250} y={192} fill={TEXT_DARK} fontSize={12}>摄像头</text>
    <line x1={270} y1={162} x2={270} y2={98} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="4 3" />
    {/* 120° 弧线 */}
    <path d="M 241 145 A 34 34 0 0 1 299 145" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={256} y={126} fill={TEXT_DARK} fontSize={11}>120°</text>

    {/* 光线 1：左上方近掠射进入顶面 (131,82)，折射至摄像头 (270,162)（与竖直法线精确成 60.08°） */}
    <line x1={54} y1={79} x2={131} y2={82} stroke={COLOR_VEL} strokeWidth={2} />
    <line x1={131} y1={82} x2={270} y2={162} stroke={COLOR_VEL} strokeWidth={2} />
    <polygon points="206,125 200,117 196,124" fill={COLOR_VEL} />
    <text x={50} y={70} fill={TEXT_DARK} fontSize={12}>光线 1</text>

    {/* 光线 2：空气 (506,188) 以 θ≈64.09° (sinθ≈0.90) 入射右侧壁 (472,118)，折射 29.74°≈30° 至顶面 (409,82)，全反射 60.08°=60.08° 至摄像头 (270,162) */}
    <line x1={506} y1={188} x2={472} y2={118} stroke={COLOR_VEL} strokeWidth={2} />
    <line x1={472} y1={118} x2={409} y2={82} stroke={COLOR_VEL} strokeWidth={2} />
    <line x1={409} y1={82} x2={270} y2={162} stroke={COLOR_VEL} strokeWidth={2} />
    <polygon points="334,125 340,117 344,124" fill={COLOR_VEL} />
    {/* 右侧面水平法线 y=118 与入射角 θ */}
    <line x1={442} y1={118} x2={520} y2={118} stroke={STROKE_DASH} strokeWidth={1.1} strokeDasharray="3 3" />
    <path d="M 498 118 A 26 26 0 0 1 483 141" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={496} y={138} fill={TEXT_DARK} fontSize={12}>θ</text>
    <text x={456} y={198} fill={TEXT_DARK} fontSize={12}>光线 2</text>
  </DiagramFrame>
)

/** 2026 湖南第 14 题：水平平行导轨单杆 + 单刀三掷开关（电源 E / 储能器 / 电阻 R） */
export const Prob2026Hunan14Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={220} title="2026 湖南第 14 题题干示意图">
    {/* 磁场区域（垂直向下 ×，铺满导轨 186..472） */}
    {[204, 256, 308, 360, 412, 460].map((cx) =>
      [88, 128].map((cy) => (
        <g key={`hn14-${cx}-${cy}`} stroke={COLOR_FIELD} strokeWidth={1.4} opacity={0.6}>
          <line x1={cx - 5} y1={cy - 5} x2={cx + 5} y2={cy + 5} />
          <line x1={cx + 5} y1={cy - 5} x2={cx - 5} y2={cy + 5} />
        </g>
      )),
    )}
    <text x={460} y={92} fill={COLOR_FIELD} fontSize={14} fontWeight={600}>B</text>

    {/* 两条水平平行导轨 y=68 与 y=148 */}
    <line x1={186} y1={68} x2={472} y2={68} stroke={STROKE_MAIN} strokeWidth={2.5} />
    <line x1={186} y1={148} x2={472} y2={148} stroke={STROKE_MAIN} strokeWidth={2.5} />
    <text x={478} y={112} fill={TEXT_MUTED} fontSize={12}>L</text>

    {/* 导体棒 */}
    <line x1={356} y1={62} x2={356} y2={154} stroke={STROKE_MAIN} strokeWidth={4.5} strokeLinecap="round" />
    <text x={342} y={54} fill={TEXT_DARK} fontSize={12}>m, r</text>

    {/* 左侧三支路接点 a(电源E)、b(储能器)、c(电阻R) 与开关 S */}
    <circle cx={186} cy={68} r={3.5} fill={STROKE_MAIN} />
    <line x1={186} y1={68} x2={144} y2={88} stroke={STROKE_MAIN} strokeWidth={2} />
    <text x={156} y={62} fill={TEXT_DARK} fontSize={12}>S</text>

    {/* 触点 a：电源 E */}
    <circle cx={136} cy={68} r={3} fill={colors.accent[600]} />
    <text x={131} y={58} fill={TEXT_DARK} fontSize={11}>a</text>
    <polyline points="136,68 72,68 72,102" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={58} y1={102} x2={86} y2={102} stroke={STROKE_MAIN} strokeWidth={2.4} />
    <line x1={64} y1={112} x2={80} y2={112} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <polyline points="72,112 72,148 186,148" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={42} y={112} fill={TEXT_DARK} fontSize={12}>E</text>

    {/* 触点 b：储能器 */}
    <circle cx={126} cy={104} r={3} fill={colors.primary[600]} />
    <text x={112} y={108} fill={TEXT_DARK} fontSize={11}>b</text>
    <rect x={106} y={114} width={40} height={22} rx={3} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={110} y={129} fill={TEXT_DARK} fontSize={10}>储能器</text>
    <line x1={126} y1={104} x2={126} y2={114} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={126} y1={136} x2={126} y2={148} stroke={STROKE_MAIN} strokeWidth={1.6} />

    {/* 触点 c：电阻 R */}
    <circle cx={166} cy={100} r={3} fill={STROKE_MAIN} />
    <text x={172} y={104} fill={TEXT_DARK} fontSize={11}>c</text>
    <line x1={166} y1={100} x2={166} y2={112} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <rect x={158} y={112} width={16} height={24} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={166} y1={136} x2={166} y2={148} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={178} y={129} fill={TEXT_DARK} fontSize={12}>R</text>
  </DiagramFrame>
)

/** 2026 湖南第 15 题：水平地面固定铰链竖直轻杆与顶端小球 */
export const Prob2026Hunan15Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={220} title="2026 湖南第 15 题题干示意图">
    {/* 透视水平圆形地面 */}
    <ellipse cx={260} cy={168} rx={176} ry={28} fill={colors.neutral[100]} stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 固定铰链支点 */}
    <circle cx={260} cy={168} r={4.5} fill={STROKE_MAIN} />
    {/* 竖直轻杆（长为 L） */}
    <line x1={260} y1={166} x2={260} y2={58} stroke={STROKE_MAIN} strokeWidth={3.2} strokeLinecap="round" />
    {/* 顶端小球（质量 m） */}
    <circle cx={260} cy={48} r={12} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={2.2} />
    <text x={282} y={52} fill={TEXT_DARK} fontSize={13} fontWeight={600}>m</text>
    {/* 杆长 L 标注（对齐球心 y=48） */}
    <line x1={232} y1={48} x2={232} y2={166} stroke={STROKE_SUB} strokeWidth={1.2} />
    <polygon points="232,48 228,56 236,56" fill={STROKE_SUB} />
    <polygon points="232,166 228,158 236,158" fill={STROKE_SUB} />
    <text x={216} y={116} fill={TEXT_DARK} fontSize={13}>L</text>
  </DiagramFrame>
)

/** 2025 湖北第 3 题：绝热汽缸、电热丝加热与外力 F 下压活塞 */
export const Prob2025Hubei03Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={220} title="2025 湖北第 3 题题干示意图">
    {/* 绝热汽缸壁 */}
    <polyline points="200,48 200,186 320,186 320,48" fill="none" stroke={STROKE_MAIN} strokeWidth={3.5} strokeLinejoin="round" />
    {/* 缸内封闭气体 */}
    <rect x={202} y={88} width={116} height={96} fill={FILL_BLOCK} fillOpacity={0.3} />
    {/* 活塞 */}
    <rect x={202} y={76} width={116} height={14} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 向下外力 F */}
    <line x1={260} y1={28} x2={260} y2={68} stroke={COLOR_VEL} strokeWidth={2.4} />
    <polygon points="260,74 255,64 265,64" fill={COLOR_VEL} />
    <text x={270} y={44} fill={TEXT_DARK} fontSize={14} fontWeight={600}>F</text>
    {/* 缸内电热丝与引线 */}
    <polyline points="228,186 228,156 236,156 240,144 246,168 252,144 258,168 264,144 270,168 276,144 282,168 286,156 292,156 292,186" fill="none" stroke={STROKE_MAIN} strokeWidth={2} strokeLinejoin="round" />
    <polyline points="228,186 228,200 206,200" fill="none" stroke={STROKE_SUB} strokeWidth={1.6} />
    <polyline points="292,186 292,200 314,200" fill="none" stroke={STROKE_SUB} strokeWidth={1.6} />
    <text x={240} y={132} fill={TEXT_MUTED} fontSize={12}>电热丝</text>
  </DiagramFrame>
)

/** 2025 湖北第 4 题：通电圆线圈轴线对称点 M、N */
export const Prob2025Hubei04Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={210} title="2025 湖北第 4 题题干示意图">
    {/* 轴线虚线 */}
    <line x1={120} y1={105} x2={400} y2={105} stroke={STROKE_DASH} strokeWidth={1.6} strokeDasharray="5 4" />
    {/* 透视圆线圈 */}
    <ellipse cx={260} cy={105} rx={30} ry={66} fill={FILL_BLOCK} fillOpacity={0.28} stroke={STROKE_MAIN} strokeWidth={2.5} />
    {/* 圆心 O 与等距点 M、N */}
    <circle cx={260} cy={105} r={3.5} fill={STROKE_MAIN} />
    <text x={255} y={126} fill={TEXT_DARK} fontSize={13} fontWeight={600}>O</text>
    <circle cx={164} cy={105} r={4} fill={colors.primary[600]} />
    <text x={156} y={92} fill={TEXT_DARK} fontSize={14} fontWeight={600}>M</text>
    <circle cx={356} cy={105} r={4} fill={colors.primary[600]} />
    <text x={350} y={92} fill={TEXT_DARK} fontSize={14} fontWeight={600}>N</text>
    {/* 等距标记 */}
    <line x1={212} y1={99} x2={212} y2={111} stroke={STROKE_SUB} strokeWidth={1.4} />
    <line x1={308} y1={99} x2={308} y2={111} stroke={STROKE_SUB} strokeWidth={1.4} />
  </DiagramFrame>
)

/** 2025 湖北第 5 题：水平双棒导轨与线性衰减 B-t 图像 */
export const Prob2025Hubei05Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={210} title="2025 湖北第 5 题题干示意图">
    {/* 左图(a)：平行导轨间距 L + 双棒 ab、cd */}
    <line x1={40} y1={72} x2={266} y2={72} stroke={STROKE_MAIN} strokeWidth={2.4} />
    <line x1={40} y1={146} x2={266} y2={146} stroke={STROKE_MAIN} strokeWidth={2.4} />
    {/* 金属棒 ab 与 cd */}
    <line x1={96} y1={62} x2={96} y2={156} stroke={STROKE_MAIN} strokeWidth={4} strokeLinecap="round" />
    <text x={90} y={54} fill={TEXT_DARK} fontSize={12} fontWeight={600}>b</text>
    <text x={90} y={172} fill={TEXT_DARK} fontSize={12} fontWeight={600}>a</text>
    <line x1={186} y1={62} x2={186} y2={156} stroke={STROKE_MAIN} strokeWidth={4} strokeLinecap="round" />
    <text x={180} y={54} fill={TEXT_DARK} fontSize={12} fontWeight={600}>d</text>
    <text x={180} y={172} fill={TEXT_DARK} fontSize={12} fontWeight={600}>c</text>
    {/* cd 向右初速度示意 */}
    <line x1={194} y1={109} x2={232} y2={109} stroke={COLOR_VEL} strokeWidth={2} />
    <polygon points="237,109 228,105 228,113" fill={COLOR_VEL} />
    {/* 间距 L 与 x₀ */}
    <line x1={62} y1={72} x2={62} y2={146} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={48} y={114} fill={TEXT_DARK} fontSize={12}>L</text>
    <line x1={96} y1={134} x2={186} y2={134} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="3 3" />
    <text x={135} y={128} fill={TEXT_MUTED} fontSize={12}>x₀</text>
    <text x={136} y={196} fill={TEXT_DARK} fontSize={12}>图(a)</text>

    {/* 右图(b)：B-t 图像 */}
    <line x1={336} y1={160} x2={494} y2={160} stroke={STROKE_MAIN} strokeWidth={2} />
    <polygon points="498,160 489,156 489,164" fill={STROKE_MAIN} />
    <text x={492} y={176} fill={TEXT_DARK} fontSize={12}>t</text>
    <line x1={336} y1={160} x2={336} y2={38} stroke={STROKE_MAIN} strokeWidth={2} />
    <polygon points="336,34 332,43 340,43" fill={STROKE_MAIN} />
    <text x={316} y={44} fill={TEXT_DARK} fontSize={12}>B</text>
    <line x1={336} y1={58} x2={464} y2={160} stroke={COLOR_FIELD} strokeWidth={2.5} />
    <text x={312} y={64} fill={TEXT_DARK} fontSize={12}>B₀</text>
    <text x={458} y={176} fill={TEXT_DARK} fontSize={12}>T</text>
    <text x={398} y={196} fill={TEXT_DARK} fontSize={12}>图(b)</text>
  </DiagramFrame>
)

/** 2025 湖北第 7 题：双轨推拉门俯视图（闭合态与开启态） */
export const Prob2025Hubei07Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={210} title="2025 湖北第 7 题题干示意图">
    {/* 图(a) 关闭状态 */}
    <line x1={120} y1={32} x2={400} y2={32} stroke={STROKE_SUB} strokeWidth={1.2} />
    <line x1={120} y1={24} x2={120} y2={42} stroke={STROKE_SUB} strokeWidth={1.2} />
    <line x1={400} y1={24} x2={400} y2={42} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={255} y={24} fill={TEXT_DARK} fontSize={13}>L</text>
    {/* 外门框 */}
    <rect x={120} y={44} width={280} height={34} fill="none" stroke={STROKE_DASH} strokeWidth={1.4} strokeDasharray="4 3" />
    {/* 左门板与右门板（各宽 L/2 = 140） */}
    <rect x={120} y={48} width={140} height={10} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <rect x={260} y={64} width={140} height={10} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={178} y={96} fill={TEXT_MUTED} fontSize={11}>L/2</text>
    <text x={318} y={96} fill={TEXT_MUTED} fontSize={11}>L/2</text>
    <text x={242} y={110} fill={TEXT_DARK} fontSize={12}>图(a)</text>

    {/* 图(b) 完全移到另一边 */}
    <rect x={120} y={132} width={280} height={34} fill="none" stroke={STROKE_DASH} strokeWidth={1.4} strokeDasharray="4 3" />
    <rect x={260} y={136} width={140} height={10} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <rect x={260} y={152} width={140} height={10} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={242} y={190} fill={TEXT_DARK} fontSize={12}>图(b)</text>
  </DiagramFrame>
)

/** 2025 湖北第 8 题：远距离输电线路（发电机 + 升压 + 线阻 r + 降压 + 并联用户） */
export const Prob2025Hubei08Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={200} title="2025 湖北第 8 题题干示意图">
    {/* 交流发电机 */}
    <circle cx={48} cy={100} r={18} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={2} />
    <path d="M 38 100 Q 43 90 48 100 Q 53 110 58 100" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={30} y={136} fill={TEXT_DARK} fontSize={11}>发电机</text>
    {/* 升压变压器原副线圈 */}
    <polyline points="48,82 48,54 118,54 118,146 48,146 48,118" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={126} y1={56} x2={126} y2={144} stroke={STROKE_MAIN} strokeWidth={2.2} />
    <line x1={134} y1={56} x2={134} y2={144} stroke={STROKE_MAIN} strokeWidth={2.2} />
    <text x={96} y={104} fill={TEXT_DARK} fontSize={11}>n₁</text>
    <text x={148} y={104} fill={TEXT_DARK} fontSize={11}>n₂</text>
    {/* 输电线路与线阻 r */}
    <polyline points="142,54 202,54" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <rect x={202} y={46} width={54} height={16} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={225} y={38} fill={TEXT_DARK} fontSize={12} fontWeight={600}>r</text>
    <polyline points="256,54 328,54 328,146 142,146 142,54" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    {/* 降压变压器铁芯 */}
    <line x1={336} y1={56} x2={336} y2={144} stroke={STROKE_MAIN} strokeWidth={2.2} />
    <line x1={344} y1={56} x2={344} y2={144} stroke={STROKE_MAIN} strokeWidth={2.2} />
    {/* 并联用户支路 */}
    <polyline points="352,54 486,54" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <polyline points="352,146 486,146" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={352} y1={54} x2={352} y2={146} stroke={STROKE_MAIN} strokeWidth={1.8} />
    {[396, 444].map((x) => (
      <g key={`usr-${x}`}>
        <line x1={x} y1={54} x2={x} y2={76} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <rect x={x - 14} y={76} width={28} height={48} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.6} />
        <text x={x - 12} y={104} fill={TEXT_DARK} fontSize={10}>用户</text>
        <line x1={x} y1={124} x2={x} y2={146} stroke={STROKE_MAIN} strokeWidth={1.6} />
      </g>
    ))}
    <text x={468} y={104} fill={TEXT_MUTED} fontSize={15}>…</text>
  </DiagramFrame>
)

/** 2025 湖北第 9 题：细线悬挂双球弹簧系统（O - a - 弹簧 - b） */
export const Prob2025Hubei09Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={240} title="2025 湖北第 9 题题干示意图">
    {/* 天花板 */}
    <line x1={210} y1={26} x2={310} y2={26} stroke={STROKE_MAIN} strokeWidth={2.8} />
    {[220, 236, 252, 268, 284, 300].map((x) => (
      <line key={`ceil-${x}`} x1={x} y1={26} x2={x - 8} y2={16} stroke={STROKE_SUB} strokeWidth={1.2} />
    ))}
    <circle cx={260} cy={26} r={3} fill={STROKE_MAIN} />
    <text x={270} y={40} fill={TEXT_DARK} fontSize={13} fontWeight={600}>O</text>
    {/* 细线 */}
    <line x1={260} y1={26} x2={260} y2={76} stroke={STROKE_MAIN} strokeWidth={1.8} />
    {/* 小球 a */}
    <circle cx={260} cy={88} r={12} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={2} />
    <text x={236} y={92} fill={TEXT_DARK} fontSize={13} fontWeight={600}>a</text>
    {/* 轻质弹簧 */}
    <polyline
      points="260,100 260,112 248,118 272,128 248,138 272,148 248,158 272,168 248,178 260,184 260,196"
      fill="none"
      stroke={STROKE_MAIN}
      strokeWidth={2}
      strokeLinejoin="round"
    />
    {/* 小球 b */}
    <circle cx={260} cy={208} r={12} fill={FILL_BLOCK_ALT} stroke={colors.accent[700]} strokeWidth={2} />
    <text x={236} y={212} fill={TEXT_DARK} fontSize={13} fontWeight={600}>b</text>
  </DiagramFrame>
)

/** 2025 湖北第 10 题：正五边形顶点不等量正点电荷（中心 O=(260,120), R=68） */
export const Prob2025Hubei10Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={520} height={240} title="2025 湖北第 10 题题干示意图">
    {/* 坐标轴 */}
    <line x1={146} y1={120} x2={376} y2={120} stroke={STROKE_SUB} strokeWidth={1.3} />
    <polygon points="380,120 371,116 371,124" fill={STROKE_SUB} />
    <text x={384} y={124} fill={TEXT_DARK} fontSize={12}>x</text>
    <line x1={260} y1={216} x2={260} y2={28} stroke={STROKE_SUB} strokeWidth={1.3} />
    <polygon points="260,24 256,33 264,33" fill={STROKE_SUB} />
    <text x={268} y={32} fill={TEXT_DARK} fontSize={12}>y</text>

    {/* 精确正五边形 (R=68): (260,52), (325,99), (300,175), (220,175), (195,99) */}
    <polygon
      points="260,52 325,99 300,175 220,175 195,99"
      fill="none"
      stroke={STROKE_MAIN}
      strokeWidth={1.8}
    />
    <circle cx={260} cy={120} r={3} fill={STROKE_MAIN} />
    <text x={266} y={136} fill={TEXT_DARK} fontSize={12} fontWeight={600}>O</text>

    {/* 顶点电荷 */}
    <circle cx={260} cy={52} r={5} fill={colors.accent[600]} />
    <text x={270} y={50} fill={TEXT_DARK} fontSize={12} fontWeight={600}>3q</text>

    <circle cx={325} cy={99} r={5} fill={colors.accent[600]} />
    <text x={334} y={96} fill={TEXT_DARK} fontSize={12} fontWeight={600}>4q</text>

    <circle cx={300} cy={175} r={5} fill={colors.accent[600]} />
    <text x={308} y={188} fill={TEXT_DARK} fontSize={12} fontWeight={600}>5q</text>

    <circle cx={220} cy={175} r={5} fill={colors.accent[600]} />
    <text x={200} y={188} fill={TEXT_DARK} fontSize={12} fontWeight={600}>q</text>

    <circle cx={195} cy={99} r={5} fill={colors.accent[600]} />
    <text x={166} y={96} fill={TEXT_DARK} fontSize={12} fontWeight={600}>2q</text>
  </DiagramFrame>
)

/** 2025 湖北第 11 题：安阻法测干电池电动势和内阻电路 + 1/I-R 网格图 */
export const Prob2025Hubei11Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={220} title="2025 湖北第 11 题题干示意图">
    {/* 左图(a)：电路图 */}
    <rect x={24} y={46} width={28} height={58} rx={4} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={32} y={71} fill={TEXT_DARK} fontSize={10}>手</text>
    <text x={32} y={86} fill={TEXT_DARK} fontSize={10}>机</text>
    {/* 无线信号弧 */}
    <path d="M 60 68 Q 66 75 60 82" fill="none" stroke={COLOR_VEL} strokeWidth={1.3} />
    <path d="M 65 64 Q 73 75 65 86" fill="none" stroke={COLOR_VEL} strokeWidth={1.3} />

    {/* 回路导线 */}
    <polyline points="86,102 86,158 112,158" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={112} y1={146} x2={112} y2={170} stroke={STROKE_MAIN} strokeWidth={2.4} />
    <line x1={120} y1={152} x2={120} y2={164} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={106} y={184} fill={TEXT_DARK} fontSize={11}>E, r</text>
    <line x1={120} y1={158} x2={156} y2={158} stroke={STROKE_MAIN} strokeWidth={1.8} />
    {/* 开关 S */}
    <line x1={156} y1={158} x2={176} y2={148} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={166} y={172} fill={TEXT_DARK} fontSize={11}>S</text>
    <polyline points="178,158 214,158 214,126" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    {/* 保护电阻 R0 */}
    <rect x={206} y={96} width={16} height={30} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={226} y={116} fill={TEXT_DARK} fontSize={11}>R₀</text>
    <polyline points="214,96 214,72 184,72" fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />
    {/* 电阻箱 R */}
    <rect x={150} y={64} width={34} height={16} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={154} y1={84} x2={180} y2={60} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={162} y={94} fill={TEXT_DARK} fontSize={11}>R</text>
    <line x1={150} y1={72} x2={132} y2={72} stroke={STROKE_MAIN} strokeWidth={1.8} />
    {/* 电流传感器 */}
    <rect x={80} y={62} width={52} height={22} rx={3} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={84} y={77} fill={TEXT_DARK} fontSize={9}>传感器</text>
    <line x1={86} y1={84} x2={86} y2={102} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={128} y={204} fill={TEXT_DARK} fontSize={12}>图(a)</text>

    {/* 右图(b)：1/I-R 网格图，原点 (298,170)=(0,5)，R 每格 8px (0..25), 1/I 每格 7px (5..25) */}
    {Array.from({ length: 26 }, (_, i) => (
      <line
        key={`vg-${i}`}
        x1={298 + i * 8}
        y1={30}
        x2={298 + i * 8}
        y2={170}
        stroke={colors.neutral[200]}
        strokeWidth={i % 5 === 0 ? 1.1 : 0.6}
      />
    ))}
    {Array.from({ length: 21 }, (_, j) => (
      <line
        key={`hg-${j}`}
        x1={298}
        y1={170 - j * 7}
        x2={498}
        y2={170 - j * 7}
        stroke={colors.neutral[200]}
        strokeWidth={j % 5 === 0 ? 1.1 : 0.6}
      />
    ))}
    {/* 坐标轴 */}
    <line x1={298} y1={170} x2={508} y2={170} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <polygon points="512,170 504,166 504,174" fill={STROKE_MAIN} />
    <text x={486} y={188} fill={TEXT_DARK} fontSize={11}>R/Ω</text>
    <line x1={298} y1={170} x2={298} y2={20} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <polygon points="298,16 294,24 302,24" fill={STROKE_MAIN} />
    <text x={306} y={24} fill={TEXT_DARK} fontSize={11}>(1/I)/A⁻¹</text>
    {/* 刻度 */}
    {[0, 5, 10, 15, 20, 25].map((r) => (
      <text key={`rx-${r}`} x={294 + r * 8} y={184} fill={TEXT_MUTED} fontSize={10}>{r}</text>
    ))}
    {[5, 10, 15, 20, 25].map((yVal) => (
      <text key={`ry-${yVal}`} x={278} y={173 - (yVal - 5) * 7} fill={TEXT_MUTED} fontSize={10}>{yVal}</text>
    ))}
    {/* 实验直线：(0,7)=(298,156) -> (25,24)=(498,37) */}
    <line x1={298} y1={156} x2={498} y2={37} stroke={colors.accent[600]} strokeWidth={2.2} />
    <text x={382} y={204} fill={TEXT_DARK} fontSize={12}>图(b)</text>
  </DiagramFrame>
)

/** 2025 湖北第 12 题：阿特伍德机测 g 装置 + 精确 20 分度游标卡尺（读数 5.15 mm = 0.515 cm） */
export const Prob2025Hubei12Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={220} title="2025 湖北第 12 题题干示意图">
    {/* 左图(a)：铁架台 + 小圆柱体 + 光电门 + 重锤 1、2 */}
    <line x1={40} y1={174} x2={216} y2={174} stroke={STROKE_MAIN} strokeWidth={2.4} />
    {/* 铁架台立柱与横杆 */}
    <rect x={82} y={32} width={8} height={142} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={90} y1={42} x2={152} y2={42} stroke={STROKE_MAIN} strokeWidth={2.2} />
    {/* 固定小圆柱体 */}
    <circle cx={152} cy={46} r={14} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 跨绳 */}
    <line x1={138} y1={46} x2={138} y2={156} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={166} y1={46} x2={166} y2={112} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* 重锤 1（含遮光片） */}
    <rect x={128} y={156} width={20} height={18} fill={FILL_BLOCK} stroke={colors.primary[600]} strokeWidth={1.8} />
    <text x={135} y={169} fill={TEXT_DARK} fontSize={10}>1</text>
    <rect x={118} y={150} width={10} height={4} fill={STROKE_MAIN} />
    {/* 重锤 2 */}
    <rect x={156} y={112} width={20} height={28} fill={FILL_BLOCK_ALT} stroke={colors.accent[700]} strokeWidth={1.8} />
    <text x={163} y={130} fill={TEXT_DARK} fontSize={10}>2</text>
    {/* 光电门（与左侧遮光片中心 x=123 严格对齐） */}
    <line x1={90} y1={86} x2={123} y2={86} stroke={STROKE_SUB} strokeWidth={2} />
    <circle cx={123} cy={86} r={4} fill={colors.accent[600]} />
    <text x={42} y={90} fill={TEXT_MUTED} fontSize={10}>光电门</text>
    {/* 竖直距离 H 标尺 */}
    <line x1={194} y1={86} x2={194} y2={152} stroke={STROKE_SUB} strokeWidth={1.2} />
    <polygon points="194,86 190,94 198,94" fill={STROKE_SUB} />
    <polygon points="194,152 190,144 198,144" fill={STROKE_SUB} />
    <text x={200} y={124} fill={TEXT_DARK} fontSize={12}>H</text>
    <text x={112} y={198} fill={TEXT_DARK} fontSize={12}>图(a)</text>

    {/* 右图(b)：精确 20 分度游标卡尺（5.15 mm：主尺 4..26 mm 每 mm 8px；游标 0 刻线在 5.15 mm = 293.2，第 3 格在 316.0 对齐主尺 8 mm） */}
    <line x1={270} y1={96} x2={490} y2={96} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {Array.from({ length: 23 }, (_, k) => {
      const mm = 4 + k
      const x = 284 + k * 8
      const isMajor = mm % 10 === 0
      const isMid = mm % 5 === 0
      const len = isMajor ? 22 : isMid ? 16 : 11
      return (
        <g key={`ms-${mm}`}>
          <line x1={x} y1={96} x2={x} y2={96 - len} stroke={STROKE_MAIN} strokeWidth={isMajor ? 1.5 : 1} />
          {isMajor && (
            <text x={x - 3} y={68} fill={TEXT_DARK} fontSize={11}>{mm / 10}</text>
          )}
        </g>
      )
    })}
    <text x={464} y={68} fill={TEXT_MUTED} fontSize={10}>主尺 cm</text>
    {/* 游标尺：每格 7.6px，0 刻线 x = 284 + (5.15 - 4)*8 = 293.2，第 3 格 293.2 + 22.8 = 316.0 = 284 + 4*8 (主尺 8 mm) */}
    {Array.from({ length: 21 }, (_, j) => {
      const x = 293.2 + j * 7.6
      const isLabel = j % 10 === 0
      const len = isLabel ? 18 : j % 5 === 0 ? 14 : 10
      return (
        <g key={`vs-${j}`}>
          <line x1={x} y1={96} x2={x} y2={96 + len} stroke={j === 3 ? colors.accent[600] : STROKE_MAIN} strokeWidth={j === 3 ? 1.8 : 1} />
          {isLabel && (
            <text x={x - (j >= 10 ? 6 : 3)} y={128} fill={TEXT_DARK} fontSize={10}>{j}</text>
          )}
        </g>
      )
    })}
    <text x={320} y={146} fill={TEXT_MUTED} fontSize={10}>游标尺</text>
    <text x={360} y={198} fill={TEXT_DARK} fontSize={12}>图(b)</text>
  </DiagramFrame>
)

/** 2024 湖北第 3 题：五片荷叶（高处青蛙 + 低处 a, b 同高，c, d 同高，a/b 分别在 c/d 正上方） */
export const Prob2024Hubei03Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={480} height={210} title="2024 湖北第 3 题题干示意图">
    {/* 水面基线 */}
    <line x1={32} y1={182} x2={448} y2={182} stroke={colors.primary[300]} strokeWidth={2} />
    <path d="M 60 182 Q 80 176 100 182 T 140 182" fill="none" stroke={colors.primary[300]} strokeWidth={1.2} />
    <path d="M 220 182 Q 245 176 270 182 T 320 182" fill="none" stroke={colors.primary[300]} strokeWidth={1.2} />

    {/* 左侧高处荷叶及青蛙 */}
    <line x1={108} y1={72} x2={108} y2={182} stroke={colors.success[600]} strokeWidth={3} />
    <ellipse cx={108} cy={68} rx={36} ry={13} fill={colors.success[200]} stroke={colors.success[700]} strokeWidth={1.8} />
    {/* 简化青蛙轮廓 */}
    <ellipse cx={106} cy={52} rx={12} ry={9} fill={colors.success[500]} stroke={colors.success[700]} strokeWidth={1.5} />
    <circle cx={113} cy={45} r={3.5} fill={colors.neutral.white} stroke={colors.success[700]} strokeWidth={1.2} />
    <circle cx={114} cy={45} r={1.4} fill={TEXT_DARK} />

    {/* 荷叶 c（左下低处，正对 a 下方 x=255） */}
    <line x1={255} y1={142} x2={255} y2={182} stroke={colors.success[600]} strokeWidth={2.4} />
    <ellipse cx={255} cy={140} rx={26} ry={9} fill={colors.success[200]} stroke={colors.success[700]} strokeWidth={1.6} />
    <text x={251} y={136} fill={TEXT_DARK} fontSize={13} fontWeight={600}>c</text>

    {/* 荷叶 a（左上低处，x=255） */}
    <line x1={255} y1={102} x2={255} y2={182} stroke={colors.success[600]} strokeWidth={2.2} strokeDasharray="0" opacity={0.45} />
    <ellipse cx={255} cy={98} rx={28} ry={10} fill={colors.success[100]} stroke={colors.success[700]} strokeWidth={1.6} />
    <text x={251} y={84} fill={TEXT_DARK} fontSize={13} fontWeight={600}>a</text>

    {/* 荷叶 d（右下低处，正对 b 下方 x=365） */}
    <line x1={365} y1={142} x2={365} y2={182} stroke={colors.success[600]} strokeWidth={2.4} />
    <ellipse cx={365} cy={140} rx={26} ry={9} fill={colors.success[200]} stroke={colors.success[700]} strokeWidth={1.6} />
    <text x={361} y={136} fill={TEXT_DARK} fontSize={13} fontWeight={600}>d</text>

    {/* 荷叶 b（右上低处，x=365） */}
    <line x1={365} y1={102} x2={365} y2={182} stroke={colors.success[600]} strokeWidth={2.2} opacity={0.45} />
    <ellipse cx={365} cy={98} rx={28} ry={10} fill={colors.success[100]} stroke={colors.success[700]} strokeWidth={1.6} />
    <text x={361} y={84} fill={TEXT_DARK} fontSize={13} fontWeight={600}>b</text>
  </DiagramFrame>
)

/** 2024 湖北第 4 题：空间站径向喷气变轨（地球 + 逆时针圆轨道 + P 点径向向外喷气箭头 + 虚线椭圆） */
export const Prob2024Hubei04Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={420} height={240} title="2024 湖北第 4 题题干示意图">
    {/* 地球 */}
    <circle cx={200} cy={135} r={14} fill={colors.primary[200]} stroke={colors.primary[700]} strokeWidth={1.8} />
    <text x={200} y={114} fill={TEXT_DARK} fontSize={12} textAnchor="middle">地球</text>

    {/* 原实线圆轨道（圆心 200,135，半径 68） */}
    <circle cx={200} cy={135} r={68} fill="none" stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 逆时针方向箭头（位于左侧） */}
    <polygon points="132,143 128,131 137,132" fill={STROKE_MAIN} />

    {/* 变轨后虚线椭圆轨道（地心 (200,135) 严格位于焦点，半长轴 75.34 > 68，虚线严格经过 P(200,67)） */}
    <g transform="translate(232.75, 126.23) rotate(-15)">
      <ellipse
        cx={0}
        cy={0}
        rx={75.34}
        ry={67.28}
        fill="none"
        stroke={COLOR_VEL}
        strokeWidth={1.8}
        strokeDasharray="6 4"
      />
    </g>

    {/* P 点（原圆轨道正上方 (200,67)） */}
    <circle cx={200} cy={67} r={3.5} fill={TEXT_DARK} />
    <text x={182} y={62} fill={TEXT_DARK} fontSize={13} fontWeight={600}>P</text>

    {/* 径向向外喷气箭头 */}
    <line x1={200} y1={67} x2={200} y2={26} stroke={STROKE_MAIN} strokeWidth={2} />
    <polygon points="200,18 195,28 205,28" fill={STROKE_MAIN} />
  </DiagramFrame>
)

/** 2024 湖北第 5 题：正弦交流电 + 双向反向理想二极管分别与 L1、L2 并联 */
export const Prob2024Hubei05Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={420} height={220} title="2024 湖北第 5 题题干示意图">
    {/* 主矩形外框：左支路 x=110，中间二极管支路 x=210，右交流电源支路 x=300 */}
    {/* 顶线与底线 */}
    <line x1={110} y1={42} x2={252} y2={42} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={280} y1={42} x2={300} y2={42} stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 开关 S */}
    <circle cx={252} cy={42} r={3} fill={colors.neutral.white} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={280} cy={42} r={3} fill={colors.neutral.white} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={255} y1={41} x2={276} y2={30} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={261} y={60} fill={TEXT_DARK} fontSize={12}>S</text>

    <line x1={110} y1={178} x2={300} y2={178} stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 中间横桥 */}
    <line x1={110} y1={110} x2={210} y2={110} stroke={STROKE_MAIN} strokeWidth={2} />

    {/* 左侧竖线与两只灯泡 */}
    <line x1={110} y1={42} x2={110} y2={178} stroke={STROKE_MAIN} strokeWidth={2} />
    {/* L1 */}
    <circle cx={110} cy={76} r={16} fill={colors.neutral.white} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={99} y1={65} x2={121} y2={87} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={121} y1={65} x2={99} y2={87} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={134} y={81} fill={TEXT_DARK} fontSize={13} fontWeight={600}>L₁</text>
    {/* L2 */}
    <circle cx={110} cy={144} r={16} fill={colors.neutral.white} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={99} y1={133} x2={121} y2={155} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={121} y1={133} x2={99} y2={155} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={134} y={149} fill={TEXT_DARK} fontSize={13} fontWeight={600}>L₂</text>

    {/* 中间竖线与两个反向二极管 */}
    <line x1={210} y1={42} x2={210} y2={178} stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 上二极管：向下导通 */}
    <polygon points="199,66 221,66 210,86" fill={colors.neutral.white} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={199} y1={86} x2={221} y2={86} stroke={STROKE_MAIN} strokeWidth={2.2} />
    {/* 下二极管：向上导通 */}
    <polygon points="199,154 221,154 210,134" fill={colors.neutral.white} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={199} y1={134} x2={221} y2={134} stroke={STROKE_MAIN} strokeWidth={2.2} />

    {/* 节点圆点 */}
    <circle cx={210} cy={42} r={2.8} fill={STROKE_MAIN} />
    <circle cx={210} cy={110} r={2.8} fill={STROKE_MAIN} />
    <circle cx={110} cy={110} r={2.8} fill={STROKE_MAIN} />
    <circle cx={210} cy={178} r={2.8} fill={STROKE_MAIN} />

    {/* 右侧交流电源符号 ~ */}
    <line x1={300} y1={42} x2={300} y2={92} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={300} y1={128} x2={300} y2={178} stroke={STROKE_MAIN} strokeWidth={2} />
    <circle cx={300} cy={92} r={3.2} fill={colors.neutral.white} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <circle cx={300} cy={128} r={3.2} fill={colors.neutral.white} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={314} y={116} fill={TEXT_DARK} fontSize={18} fontWeight={600}>~</text>
  </DiagramFrame>
)

/** 2024 湖北第 6 题：两拖船 P、Q 对称成 30° 拉货船 S 沿虚线匀速前进 */
export const Prob2024Hubei06Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={440} height={210} title="2024 湖北第 6 题题干示意图">
    {/* 水平前进虚线与方向箭头 */}
    <line x1={120} y1={105} x2={346} y2={105} stroke={COLOR_VEL} strokeWidth={1.6} strokeDasharray="6 4" />
    <polygon points="356,105 344,100 344,110" fill={COLOR_VEL} />

    {/* 两根缆绳（与虚线夹角均严格为 30°，长度 120：dx=103.9, dy=60） */}
    <line x1={122} y1={105} x2={226} y2={45} stroke={STROKE_MAIN} strokeWidth={2} />
    <line x1={122} y1={105} x2={226} y2={165} stroke={STROKE_MAIN} strokeWidth={2} />

    {/* 30° 夹角弧线与标注 */}
    <path d="M 162 105 A 40 40 0 0 0 156.6 85" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={167} y={96} fill={TEXT_MUTED} fontSize={12}>30°</text>
    <path d="M 162 105 A 40 40 0 0 1 156.6 125" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={167} y={124} fill={TEXT_MUTED} fontSize={12}>30°</text>

    {/* 货船 S */}
    <path d="M 78 96 L 116 96 L 126 105 L 116 114 L 78 114 Z" fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={2} />
    <rect x={88} y={100} width={16} height={10} fill={colors.neutral.white} stroke={STROKE_MAIN} strokeWidth={1.2} />
    <text x={58} y={110} fill={TEXT_DARK} fontSize={14} fontWeight={600}>S</text>

    {/* 拖船 P */}
    <g transform="translate(236, 42) rotate(-22)">
      <path d="M -18 -7 L 12 -7 L 20 0 L 12 7 L -18 7 Z" fill={FILL_BLOCK} stroke={colors.primary[700]} strokeWidth={1.8} />
    </g>
    <text x={242} y={24} fill={TEXT_DARK} fontSize={14} fontWeight={600}>P</text>

    {/* 拖船 Q */}
    <g transform="translate(236, 168) rotate(22)">
      <path d="M -18 -7 L 12 -7 L 20 0 L 12 7 L -18 7 Z" fill={FILL_BLOCK} stroke={colors.primary[700]} strokeWidth={1.8} />
    </g>
    <text x={242} y={196} fill={TEXT_DARK} fontSize={14} fontWeight={600}>Q</text>
  </DiagramFrame>
)

/** 2024 湖北第 7 题：圆形区域内向里磁场(×)，圆外等大反向向外磁场(·)，沿直径 AC 从 A 入射 */
export const Prob2024Hubei07Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={420} height={240} title="2024 湖北第 7 题题干示意图">
    {/* 外部向外匀强磁场点阵（避开圆内） */}
    {[75, 115, 155, 195, 235, 275, 315, 345].map((x) =>
      [35, 75, 115, 155, 195].map((y) => {
        const dist = Math.hypot(x - 210, y - 120)
        if (dist <= 74) return null
        return <circle key={`dot-${x}-${y}`} cx={x} cy={y} r={2.2} fill={COLOR_FIELD} />
      }),
    )}

    {/* 圆形边界 */}
    <circle cx={210} cy={120} r={66} fill={colors.neutral.white} stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 内部向里匀强磁场 × */}
    {[-34, 0, 34].map((dx) =>
      [-34, 0, 34].map((dy) => {
        if (Math.hypot(dx, dy) > 54) return null
        const cx = 210 + dx
        const cy = 120 + dy
        return (
          <g key={`x-${dx}-${dy}`} stroke={COLOR_FIELD} strokeWidth={1.5}>
            <line x1={cx - 4.5} y1={cy - 4.5} x2={cx + 4.5} y2={cy + 4.5} />
            <line x1={cx + 4.5} y1={cy - 4.5} x2={cx - 4.5} y2={cy + 4.5} />
          </g>
        )
      }),
    )}

    {/* 直径 AC 虚线 */}
    <line x1={144} y1={120} x2={276} y2={120} stroke={STROKE_SUB} strokeWidth={1.4} strokeDasharray="5 4" />
    {/* 圆心 O 与 A、C */}
    <circle cx={210} cy={120} r={3} fill={TEXT_DARK} />
    <text x={208} y={108} fill={TEXT_DARK} fontSize={13} fontWeight={600}>O</text>
    <circle cx={144} cy={120} r={3} fill={TEXT_DARK} />
    <text x={126} y={114} fill={TEXT_DARK} fontSize={13} fontWeight={600}>A</text>
    <circle cx={276} cy={120} r={3} fill={TEXT_DARK} />
    <text x={282} y={114} fill={TEXT_DARK} fontSize={13} fontWeight={600}>C</text>

    {/* 入射箭头 */}
    <line x1={108} y1={120} x2={140} y2={120} stroke={COLOR_VEL} strokeWidth={2.2} />
    <polygon points="146,120 135,115 135,125" fill={COLOR_VEL} />
  </DiagramFrame>
)

/** 2024 湖北第 9 题：磁流体发电机平行金属板 MN、PQ 与水平喷入的等离子体 */
export const Prob2024Hubei09Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={480} height={200} title="2024 湖北第 9 题题干示意图">
    {/* 上下极板 MN 与 PQ */}
    <rect x={140} y={38} width={230} height={10} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={112} y={48} fill={TEXT_DARK} fontSize={14} fontWeight={600}>M</text>
    <text x={378} y={48} fill={TEXT_DARK} fontSize={14} fontWeight={600}>N</text>

    <rect x={140} y={152} width={230} height={10} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <text x={116} y={162} fill={TEXT_DARK} fontSize={14} fontWeight={600}>P</text>
    <text x={378} y={162} fill={TEXT_DARK} fontSize={14} fontWeight={600}>Q</text>

    {/* 匀强磁场 × */}
    {[175, 225, 275, 325].map((x) =>
      [74, 100, 126].map((y) => (
        <g key={`b-${x}-${y}`} stroke={COLOR_FIELD} strokeWidth={1.6}>
          <line x1={x - 5} y1={y - 5} x2={x + 5} y2={y + 5} />
          <line x1={x + 5} y1={y - 5} x2={x - 5} y2={y + 5} />
        </g>
      )),
    )}

    {/* 左侧喷入等离子体箭头 */}
    {[68, 100, 132].map((y) => (
      <g key={`v-${y}`}>
        <line x1={62} y1={y} x2={122} y2={y} stroke={COLOR_VEL} strokeWidth={2} />
        <polygon points={`130,${y} 119,${y - 4.5} 119,${y + 4.5}`} fill={COLOR_VEL} />
      </g>
    ))}
  </DiagramFrame>
)

/** 2024 湖北第 10 题：光滑水平面 + 子弹射入长 L 质量 M 木块 */
export const Prob2024Hubei10Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={480} height={170} title="2024 湖北第 10 题题干示意图">
    {/* 光滑水平地面 */}
    <line x1={38} y1={134} x2={442} y2={134} stroke={STROKE_MAIN} strokeWidth={2.4} />
    {Array.from({ length: 16 }).map((_, i) => (
      <line
        key={i}
        x1={46 + i * 25}
        y1={134}
        x2={36 + i * 25}
        y2={146}
        stroke={STROKE_DASH}
        strokeWidth={1.2}
      />
    ))}

    {/* 木块 M */}
    <rect x={200} y={84} width={160} height={50} rx={2} fill={FILL_BLOCK_ALT} stroke={STROKE_MAIN} strokeWidth={2} />
    <text x={280} y={114} fill={TEXT_DARK} fontSize={16} fontWeight={600} textAnchor="middle">M</text>

    {/* 长度 L 标注 */}
    <line x1={200} y1={42} x2={200} y2={82} stroke={STROKE_SUB} strokeWidth={1.2} />
    <line x1={360} y1={42} x2={360} y2={82} stroke={STROKE_SUB} strokeWidth={1.2} />
    <line x1={200} y1={52} x2={360} y2={52} stroke={STROKE_SUB} strokeWidth={1.4} />
    <polygon points="200,52 208,48 208,56" fill={STROKE_SUB} />
    <polygon points="360,52 352,48 352,56" fill={STROKE_SUB} />
    <text x={280} y={44} fill={TEXT_DARK} fontSize={14} textAnchor="middle">L</text>

    {/* 子弹 m 与初速度 v0 */}
    <path d="M 88 105 L 114 105 Q 128 109 114 113 L 88 113 Z" fill={colors.warning[400]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={68} y={114} fill={TEXT_DARK} fontSize={14} fontWeight={600}>m</text>
    <line x1={92} y1={88} x2={150} y2={88} stroke={COLOR_VEL} strokeWidth={2.2} />
    <polygon points="158,88 147,83.5 147,92.5" fill={COLOR_VEL} />
    <text x={122} y={78} fill={COLOR_VEL} fontSize={14} fontWeight={600}>v₀</text>
  </DiagramFrame>
)

/** 2024 湖北第 11 题：激光测半圆柱体玻璃砖折射率（图 a 光路 + 图 b y-x 图像） */
export const Prob2024Hubei11Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={560} height={240} title="2024 湖北第 11 题题干示意图">
    {/* 图(a)：半圆柱体玻璃砖与垂线 x, y */}
    <line x1={26} y1={104} x2={220} y2={104} stroke={STROKE_SUB} strokeWidth={1.4} strokeDasharray="5 3" />
    <line x1={122} y1={32} x2={122} y2={196} stroke={STROKE_SUB} strokeWidth={1.4} strokeDasharray="5 3" />
    <text x={14} y={108} fill={TEXT_DARK} fontSize={12}>A</text>
    <text x={224} y={108} fill={TEXT_DARK} fontSize={12}>A&apos;</text>
    <text x={126} y={36} fill={TEXT_DARK} fontSize={12}>B</text>
    <text x={118} y={208} fill={TEXT_DARK} fontSize={12}>B&apos;</text>
    <text x={127} y={98} fill={TEXT_DARK} fontSize={12}>O</text>

    {/* 半圆柱体玻璃砖（圆心 122,104，半径 68） */}
    <path d="M 54 104 A 68 68 0 0 0 190 104 Z" fill={colors.primary[100]} fillOpacity={0.55} stroke={STROKE_MAIN} strokeWidth={2} />

    {/* 入射光线 CO（入射角约 32°）及延长线 OP */}
    <line x1={74} y1={28} x2={122} y2={104} stroke={colors.danger[600]} strokeWidth={2} />
    <polygon points="104,76 95,69 102,65" fill={colors.danger[600]} />
    <line x1={122} y1={104} x2={158} y2={161.6} stroke={colors.danger[600]} strokeWidth={1.4} strokeDasharray="4 3" />
    <text x={66} y={24} fill={TEXT_DARK} fontSize={12}>C</text>
    <text x={162} y={170} fill={TEXT_DARK} fontSize={11}>P</text>

    {/* 折射光线 OM（M(145,168) 距圆心 68.01，y/x = 36/23 ≈ 1.57 与图(b) 斜率自洽） */}
    <line x1={122} y1={104} x2={145} y2={168} stroke={colors.danger[600]} strokeWidth={2} />
    <text x={145} y={182} fill={TEXT_DARK} fontSize={11}>M</text>

    {/* 垂线 PP'(y) 与 MM'(x) */}
    <line x1={122} y1={161.6} x2={158} y2={161.6} stroke={colors.primary[700]} strokeWidth={1.3} />
    <line x1={122} y1={168} x2={145} y2={168} stroke={colors.accent[700]} strokeWidth={1.3} />
    <text x={107} y={164} fill={TEXT_MUTED} fontSize={10}>P&apos;</text>
    <text x={106} y={176} fill={TEXT_MUTED} fontSize={10}>M&apos;</text>
    <text x={134} y={159} fill={colors.primary[700]} fontSize={10}>y</text>
    <text x={130} y={181} fill={colors.accent[700]} fontSize={10}>x</text>
    <text x={122} y={228} fill={TEXT_DARK} fontSize={12} textAnchor="middle">图(a)</text>

    {/* 图(b)：y-x 坐标网格（原点 296,192；x: 0..30 每 1mm=6px；y: 0..45 每 1mm=3.6px） */}
    {Array.from({ length: 7 }, (_, i) => {
      const gx = 296 + i * 30
      return (
        <g key={`vx-${i}`}>
          <line x1={gx} y1={30} x2={gx} y2={192} stroke={colors.neutral[200]} strokeWidth={i === 0 ? 1.6 : 1} />
          <text x={gx} y={206} fill={TEXT_MUTED} fontSize={10} textAnchor="middle">{i * 5}</text>
        </g>
      )
    })}
    {Array.from({ length: 10 }, (_, j) => {
      const gy = 192 - j * 18
      return (
        <g key={`hy-${j}`}>
          <line x1={296} y1={gy} x2={476} y2={gy} stroke={colors.neutral[200]} strokeWidth={j === 0 ? 1.6 : 1} />
          <text x={288} y={gy + 3} fill={TEXT_MUTED} fontSize={10} textAnchor="end">{j * 5}</text>
        </g>
      )
    })}
    {/* 坐标轴 */}
    <line x1={296} y1={192} x2={492} y2={192} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <polygon points="496,192 488,188 488,196" fill={STROKE_MAIN} />
    <text x={498} y={196} fill={TEXT_DARK} fontSize={11}>x/mm</text>
    <line x1={296} y1={192} x2={296} y2={20} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <polygon points="296,14 292,22 300,22" fill={STROKE_MAIN} />
    <text x={288} y={16} fill={TEXT_DARK} fontSize={11} textAnchor="end">y/mm</text>

    {/* 拟合直线：(0,0)->(28,44) */}
    <line x1={296} y1={192} x2={464} y2={33.6} stroke={colors.danger[500]} strokeWidth={2} />
    {/* 测量点 */}
    {[
      [6.4, 10],
      [11.6, 18.2],
      [16.2, 25.5],
      [20.4, 32],
      [25.5, 40],
    ].map(([xv, yv], idx) => (
      <circle
        key={`pt-${idx}`}
        cx={296 + xv * 6}
        cy={192 - yv * 3.6}
        r={2.8}
        fill={TEXT_DARK}
      />
    ))}
    <text x={386} y={228} fill={TEXT_DARK} fontSize={12} textAnchor="middle">图(b)</text>
  </DiagramFrame>
)

/** 2024 湖北第 12 题：竖直弹簧振子测重力加速度（图 a 装置 + 图 b l-T² 图像） */
export const Prob2024Hubei12Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={560} height={240} title="2024 湖北第 12 题题干示意图">
    {/* 图(a)：铁架台 + 弹簧 + 托盘 + 砝码 */}
    <polygon points="56,196 168,196 184,180 72,180" fill={colors.primary[200]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <rect x={92} y={40} width={10} height={148} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <line x1={102} y1={48} x2={156} y2={48} stroke={STROKE_MAIN} strokeWidth={3} />
    {/* 竖直弹簧 */}
    <polyline
      points="146,48 146,58 136,63 156,69 136,75 156,81 136,87 156,93 136,99 156,105 136,111 156,117 136,123 146,128 146,138"
      fill="none"
      stroke={STROKE_MAIN}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    {/* 吊杆与托盘 */}
    <line x1={146} y1={138} x2={126} y2={158} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <line x1={146} y1={138} x2={166} y2={158} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <rect x={122} y={158} width={48} height={6} rx={1} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* 砝码 */}
    <rect x={140} y={146} width={12} height={12} rx={1} fill={colors.neutral[300]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    <text x={122} y={224} fill={TEXT_DARK} fontSize={12} textAnchor="middle">图(a)</text>

    {/* 图(b)：l-T² 网格（原点 282,192 对应 T²=0.30, l=0.47；T²: 0.3..0.6 每 0.1=64px；l: 0.47..0.55 每 0.01=20px） */}
    {Array.from({ length: 13 }, (_, i) => {
      const gx = 282 + i * 16
      const isMajor = i % 4 === 0
      return (
        <g key={`tv-${i}`}>
          <line x1={gx} y1={32} x2={gx} y2={192} stroke={colors.neutral[200]} strokeWidth={isMajor ? 1.2 : 0.7} />
          {isMajor && (
            <text x={gx} y={206} fill={TEXT_MUTED} fontSize={10} textAnchor="middle">
              {(0.3 + i * 0.025).toFixed(1)}
            </text>
          )}
        </g>
      )
    })}
    {Array.from({ length: 9 }, (_, j) => {
      const gy = 192 - j * 20
      return (
        <g key={`lh-${j}`}>
          <line x1={282} y1={gy} x2={474} y2={gy} stroke={colors.neutral[200]} strokeWidth={1.1} />
          <text x={275} y={gy + 3} fill={TEXT_MUTED} fontSize={10} textAnchor="end">
            {(0.47 + j * 0.01).toFixed(2)}
          </text>
        </g>
      )
    })}
    {/* 坐标轴 */}
    <line x1={282} y1={192} x2={492} y2={192} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <polygon points="496,192 488,188 488,196" fill={STROKE_MAIN} />
    <text x={498} y={196} fill={TEXT_DARK} fontSize={11}>T²/s²</text>
    <line x1={282} y1={192} x2={282} y2={20} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <polygon points="282,14 278,22 286,22" fill={STROKE_MAIN} />
    <text x={274} y={16} fill={TEXT_DARK} fontSize={11} textAnchor="end">l/m</text>

    {/* 拟合直线：(0.30, 0.474) -> (0.58, 0.542) */}
    <line
      x1={282}
      y1={192 - (0.474 - 0.47) * 2000}
      x2={282 + (0.58 - 0.3) * 640}
      y2={192 - (0.542 - 0.47) * 2000}
      stroke={colors.danger[500]}
      strokeWidth={2}
    />
    {/* 实验数据点 */}
    {[
      [0.33, 0.481],
      [0.38, 0.493],
      [0.425, 0.504],
      [0.47, 0.515],
      [0.52, 0.527],
      [0.56, 0.537],
    ].map(([t2, lv], idx) => (
      <circle
        key={`lpt-${idx}`}
        cx={282 + (t2 - 0.3) * 640}
        cy={192 - (lv - 0.47) * 2000}
        r={2.8}
        fill={TEXT_DARK}
      />
    ))}
    <text x={382} y={224} fill={TEXT_DARK} fontSize={12} textAnchor="middle">图(b)</text>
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

    {/* 三匝正方形线圈 */}
    <rect x={54} y={38} width={152} height={152} fill="none" stroke={STROKE_MAIN} strokeWidth={2.2} />
    <rect x={68} y={52} width={124} height={124} fill="none" stroke={STROKE_MAIN} strokeWidth={2.0} />
    <rect x={82} y={66} width={96} height={96} fill="none" stroke={STROKE_MAIN} strokeWidth={1.8} />

    {/* 绝缘跨接引线连接到芯片 */}
    <line x1={130} y1={162} x2={130} y2={190} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={122} y1={126} x2={122} y2={162} stroke={STROKE_MAIN} strokeWidth={1.6} />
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

    {/* 折射光线（与法线夹角 45°，向竖直左偏） */}
    <line x1={194} y1={81} x2={182} y2={18} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <polygon points="187,44 185,54 193,52" fill={STROKE_MAIN} />
    <path d="M 188 49 A 32 32 0 0 0 177 54" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={156} y={50} fill={TEXT_DARK} fontSize={12}>45°</text>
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
      {renderPanel(62, 184, 'C', (7 * Math.PI) / 6)}
      {renderPanel(292, 184, 'D', (11 * Math.PI) / 6)}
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
    {/* 电源 E, r */}
    <line x1={122} y1={108} x2={122} y2={132} stroke={STROKE_MAIN} strokeWidth={2.0} />
    <line x1={134} y1={114} x2={134} y2={126} stroke={STROKE_MAIN} strokeWidth={2.0} />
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
