/**
 * @file src/components/Physics/ProblemDiagrams/GaokaoProblemDiagrams.tsx
 * @description 5 道高考物理计算压轴大题的纯净题干态矢量示意图（不含任何解题受力分解/轨迹辅助线）。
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
