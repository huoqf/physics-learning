/**
 * @file src/components/Physics/ProblemDiagrams/Gaokao2025JiangsuDiagrams.tsx
 * @description 2025 年江苏卷 13 幅纯净题干态矢量示意图（不含解答辅助线/受力分解/答案高亮框）。
 */

import React from 'react'
import { colors, PHYSICS_COLORS } from '@/theme'
import type { ProblemDiagramProps } from './GaokaoProblemDiagrams'

const STROKE_MAIN = colors.neutral[700]
const STROKE_SUB = colors.neutral[500]
const STROKE_DASH = colors.neutral[400]
const FILL_BLOCK = colors.primary[100]
const FILL_PLATE = colors.neutral[200]
const FILL_LIGHT = colors.neutral[50]
const TEXT_DARK = colors.neutral[800]
const TEXT_MUTED = colors.neutral[600]
const COLOR_VEL = PHYSICS_COLORS.velocity
const COLOR_FIELD = PHYSICS_COLORS.magneticField
const COLOR_ELECTRIC = PHYSICS_COLORS.electricField
const COLOR_CURRENT = colors.danger[600]
const COLOR_ACCENT = colors.success[500]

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

/** 2025 江苏第 2 题：可拆变压器双线圈 U 形铁芯与接线柱 */
export const Prob2025Jiangsu02Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={380} height={210} title="2025 江苏第 2 题可拆变压器示意图" maxWidth="max-w-[380px]">
    {/* 底座 */}
    <rect x={46} y={168} width={288} height={24} rx={4} fill={colors.primary[200]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* U 形铁芯 */}
    <path
      d="M78,168 L78,42 L114,42 L114,132 L266,132 L266,42 L302,42 L302,168 Z"
      fill={colors.neutral[300]}
      stroke={STROKE_MAIN}
      strokeWidth={1.6}
    />
    {/* 铁芯上横梁 */}
    <rect x={72} y={24} width={236} height={20} rx={2} fill={colors.neutral[400]} stroke={STROKE_MAIN} strokeWidth={1.6} />
    {/* 左侧线圈 */}
    <rect x={64} y={64} width={116} height={74} rx={4} fill={colors.danger[100]} stroke={STROKE_MAIN} strokeWidth={1.5} />
    {[76, 86, 96, 106, 116, 126].map((y) => (
      <line key={`l-${y}`} x1={68} y1={y} x2={176} y2={y} stroke={colors.danger[400]} strokeWidth={1.1} />
    ))}
    {/* 左侧接线柱 0 2 8 14 */}
    <rect x={64} y={138} width={116} height={30} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
    {[
      { x: 79, label: '0' },
      { x: 106, label: '2' },
      { x: 133, label: '8' },
      { x: 160, label: '14' },
    ].map((t) => (
      <g key={`lt-${t.label}`}>
        <circle cx={t.x} cy={146} r={4.5} fill={colors.neutral[600]} stroke={STROKE_MAIN} strokeWidth={1.1} />
        <text x={t.x} y={163} textAnchor="middle" fill={TEXT_DARK} fontSize={11} fontWeight={600}>
          {t.label}
        </text>
      </g>
    ))}
    {/* 右侧线圈 */}
    <rect x={200} y={64} width={116} height={74} rx={4} fill={colors.warning[100]} stroke={STROKE_MAIN} strokeWidth={1.5} />
    {[76, 86, 96, 106, 116, 126].map((y) => (
      <line key={`r-${y}`} x1={204} y1={y} x2={312} y2={y} stroke={colors.warning[400]} strokeWidth={1.1} />
    ))}
    {/* 右侧接线柱 0 1 4 */}
    <rect x={200} y={138} width={116} height={30} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.4} />
    {[
      { x: 222, label: '0' },
      { x: 258, label: '1' },
      { x: 294, label: '4' },
    ].map((t) => (
      <g key={`rt-${t.label}`}>
        <circle cx={t.x} cy={146} r={4.5} fill={colors.neutral[600]} stroke={STROKE_MAIN} strokeWidth={1.1} />
        <text x={t.x} y={163} textAnchor="middle" fill={TEXT_DARK} fontSize={11} fontWeight={600}>
          {t.label}
        </text>
      </g>
    ))}
  </DiagramFrame>
)

/** 2025 江苏第 3 题：冰箱贴背面非对称磁感线（Halbach 阵列） */
export const Prob2025Jiangsu03Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={420} height={220} title="2025 江苏第 3 题冰箱贴磁感线示意图" maxWidth="max-w-[440px]">
    {/* 外虚线框 */}
    <rect x={44} y={18} width={332} height={184} fill={FILL_LIGHT} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="5 4" />
    {/* 上方密集磁感线 */}
    <path d="M98,92 C98,26 240,26 240,92" fill="none" stroke={STROKE_MAIN} strokeWidth={1.2} />
    <path d="M112,92 C112,42 222,42 222,92" fill="none" stroke={STROKE_MAIN} strokeWidth={1.2} />
    <path d="M126,92 C126,56 204,56 204,92" fill="none" stroke={STROKE_MAIN} strokeWidth={1.2} />
    <path d="M140,92 C140,70 186,70 186,92" fill="none" stroke={STROKE_MAIN} strokeWidth={1.2} />
    <path d="M150,92 C150,80 174,80 174,92" fill="none" stroke={STROKE_MAIN} strokeWidth={1.2} />
    <path d="M256,92 C256,36 334,36 334,92" fill="none" stroke={STROKE_MAIN} strokeWidth={1.2} />
    <path d="M268,92 C268,54 320,54 320,92" fill="none" stroke={STROKE_MAIN} strokeWidth={1.2} />
    <path d="M280,92 C280,70 308,70 308,92" fill="none" stroke={STROKE_MAIN} strokeWidth={1.2} />
    <path d="M62,92 C62,48 92,48 92,92" fill="none" stroke={STROKE_MAIN} strokeWidth={1.2} />
    {/* 两侧回环磁感线 */}
    <path d="M62,92 C34,92 34,142 62,142" fill="none" stroke={STROKE_MAIN} strokeWidth={1.1} />
    <path d="M62,102 C44,102 44,132 62,132" fill="none" stroke={STROKE_MAIN} strokeWidth={1.1} />
    <path d="M358,92 C386,92 386,142 358,142" fill="none" stroke={STROKE_MAIN} strokeWidth={1.1} />
    <path d="M358,102 C376,102 376,132 358,132" fill="none" stroke={STROKE_MAIN} strokeWidth={1.1} />
    {/* 下方稀疏磁感线 */}
    <path d="M98,142 C110,188 296,188 320,142" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    <path d="M138,142 C164,170 250,170 278,142" fill="none" stroke={STROKE_SUB} strokeWidth={1.2} />
    {/* 磁性材料矩形 */}
    <rect x={62} y={92} width={296} height={50} fill={colors.neutral[50]} stroke={STROKE_MAIN} strokeWidth={2} />
    <text x={210} y={123} textAnchor="middle" fill={TEXT_DARK} fontSize={18} fontWeight={500}>
      磁性材料
    </text>
    {/* a、b、c 三点 */}
    <circle cx={194} cy={32} r={3} fill={TEXT_DARK} />
    <text x={202} y={36} fill={TEXT_DARK} fontSize={14} fontStyle="italic">a</text>
    <circle cx={140} cy={72} r={3} fill={TEXT_DARK} />
    <text x={148} y={76} fill={TEXT_DARK} fontSize={14} fontStyle="italic">b</text>
    <circle cx={208} cy={186} r={3} fill={TEXT_DARK} />
    <text x={218} y={190} fill={TEXT_DARK} fontSize={14} fontStyle="italic">c</text>
  </DiagramFrame>
)

/** 2025 江苏第 4 题：游乐设施“旋转杯”俯视图 */
export const Prob2025Jiangsu04Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={340} height={220} title="2025 江苏第 4 题旋转杯示意图" maxWidth="max-w-[340px]">
    {/* 底盘大圆 */}
    <circle cx={154} cy={118} r={82} fill={FILL_LIGHT} stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 底盘顺时针旋转箭头（顶部） */}
    <path d="M126,28 A92,92 0 0 1 196,36" fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
    <polygon points="200,39 191,38 196,31" fill={STROKE_MAIN} />
    {/* 转杯小圆 */}
    <circle cx={154} cy={162} r={36} fill={colors.primary[50]} stroke={STROKE_MAIN} strokeWidth={1.7} />
    {/* 转杯顺时针箭头 */}
    <path d="M128,176 A30,30 0 1 1 178,176" fill="none" stroke={STROKE_SUB} strokeWidth={1.3} />
    <polygon points="180,178 173,174 179,170" fill={STROKE_SUB} />
    {/* 竖直共线虚线 */}
    <line x1={154} y1={118} x2={154} y2={198} stroke={STROKE_DASH} strokeWidth={1.1} strokeDasharray="3 3" />
    {/* O, O', A 三点 */}
    <circle cx={154} cy={118} r={3.2} fill={TEXT_DARK} />
    <text x={162} y={120} fill={TEXT_DARK} fontSize={14} fontStyle="italic">O</text>
    <circle cx={154} cy={162} r={3.2} fill={TEXT_DARK} />
    <text x={162} y={166} fill={TEXT_DARK} fontSize={14} fontStyle="italic">O&apos;</text>
    <circle cx={154} cy={198} r={3.2} fill={TEXT_DARK} />
    <text x={162} y={206} fill={TEXT_DARK} fontSize={14} fontStyle="italic">A</text>
    {/* 引出标注 */}
    <line x1={236} y1={118} x2={262} y2={118} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={266} y={123} fill={TEXT_DARK} fontSize={13}>底盘</text>
    <line x1={190} y1={164} x2={236} y2={176} stroke={STROKE_SUB} strokeWidth={1.2} />
    <text x={240} y={181} fill={TEXT_DARK} fontSize={13}>转杯</text>
  </DiagramFrame>
)

/** 2025 江苏第 5 题：LC 振荡电路及 A/B/C/D 四幅候选 i-t 图像（纯题干态无绿框） */
export const Prob2025Jiangsu05Diagram: React.FC<ProblemDiagramProps> = () => {
  const dampedPath = (() => {
    const pts: string[] = []
    for (let i = 0; i <= 100; i++) {
      const t = i / 100
      const x = 32 + t * 114
      const amp = 32 * Math.exp(-1.55 * t)
      const y = 176 - amp * Math.sin(t * Math.PI * 10.5)
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
    }
    return pts.join(' ')
  })()

  const expPath = (() => {
    const pts: string[] = []
    for (let i = 0; i <= 50; i++) {
      const t = i / 50
      const x = 32 + t * 108
      const y = 278 - 44 * Math.exp(-4.2 * t)
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
    }
    return pts.join(' ')
  })()

  return (
    <DiagramFrame width={420} height={310} title="2025 江苏第 5 题 LC 振荡电路及候选图像" maxWidth="max-w-[430px]">
      {/* 顶部电路图 */}
      <line x1={122} y1={18} x2={198} y2={18} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <line x1={222} y1={18} x2={298} y2={18} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <line x1={122} y1={18} x2={122} y2={38} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <line x1={122} y1={72} x2={122} y2={92} stroke={STROKE_MAIN} strokeWidth={1.5} />
      {/* 线圈 L */}
      <path d="M122,38 C113,38 113,46 122,46 C113,46 113,55 122,55 C113,55 113,64 122,64 C113,64 113,72 122,72" fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
      <text x={130} y={60} fill={TEXT_DARK} fontSize={13} fontStyle="italic">L</text>
      {/* 开关 S */}
      <circle cx={198} cy={18} r={2.8} fill={FILL_LIGHT} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <circle cx={222} cy={18} r={2.8} fill={FILL_LIGHT} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <circle cx={210} cy={38} r={2.8} fill={FILL_LIGHT} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <line x1={210} y1={38} x2={220} y2={20} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <text x={196} y={12} textAnchor="middle" fill={TEXT_DARK} fontSize={11} fontStyle="italic">b</text>
      <text x={224} y={12} textAnchor="middle" fill={TEXT_DARK} fontSize={11} fontStyle="italic">a</text>
      <text x={197} y={42} fill={TEXT_DARK} fontSize={12} fontStyle="italic">S</text>
      {/* 电容器 C */}
      <line x1={210} y1={38} x2={210} y2={60} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <line x1={196} y1={60} x2={224} y2={60} stroke={STROKE_MAIN} strokeWidth={2} />
      <line x1={196} y1={67} x2={224} y2={67} stroke={STROKE_MAIN} strokeWidth={2} />
      <line x1={210} y1={67} x2={210} y2={92} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <text x={228} y={70} fill={TEXT_DARK} fontSize={13} fontStyle="italic">C</text>
      {/* 电源 E */}
      <line x1={298} y1={18} x2={298} y2={52} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <line x1={288} y1={52} x2={308} y2={52} stroke={STROKE_MAIN} strokeWidth={1.6} />
      <line x1={293} y1={59} x2={303} y2={59} stroke={STROKE_MAIN} strokeWidth={2.4} />
      <line x1={298} y1={59} x2={298} y2={92} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <text x={278} y={62} fill={TEXT_DARK} fontSize={13} fontStyle="italic">E</text>
      {/* 底部母线 */}
      <line x1={122} y1={92} x2={298} y2={92} stroke={STROKE_MAIN} strokeWidth={1.5} />

      {/* A 图：阻尼振荡 */}
      <g>
        <line x1={32} y1={134} x2={32} y2={212} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <polygon points="32,128 29,136 35,136" fill={STROKE_MAIN} />
        <line x1={32} y1={176} x2={152} y2={176} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <polygon points="158,176 150,173 150,179" fill={STROKE_MAIN} />
        <path d={dampedPath} fill="none" stroke={COLOR_CURRENT} strokeWidth={1.5} />
        <text x={38} y={136} fill={TEXT_DARK} fontSize={11} fontStyle="italic">i</text>
        <text x={152} y={190} fill={TEXT_DARK} fontSize={11} fontStyle="italic">t</text>
        <text x={21} y={180} fill={TEXT_DARK} fontSize={11} fontStyle="italic">O</text>
        <text x={92} y={222} textAnchor="middle" fill={TEXT_DARK} fontSize={12}>A</text>
      </g>

      {/* B 图：正比直线 */}
      <g transform="translate(220, 0)">
        <line x1={32} y1={134} x2={32} y2={176} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <polygon points="32,128 29,136 35,136" fill={STROKE_MAIN} />
        <line x1={32} y1={176} x2={152} y2={176} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <polygon points="158,176 150,173 150,179" fill={STROKE_MAIN} />
        <line x1={32} y1={176} x2={112} y2={134} stroke={STROKE_MAIN} strokeWidth={1.5} />
        <text x={38} y={136} fill={TEXT_DARK} fontSize={11} fontStyle="italic">i</text>
        <text x={152} y={190} fill={TEXT_DARK} fontSize={11} fontStyle="italic">t</text>
        <text x={21} y={180} fill={TEXT_DARK} fontSize={11} fontStyle="italic">O</text>
        <text x={92} y={222} textAnchor="middle" fill={TEXT_DARK} fontSize={12}>B</text>
      </g>

      {/* C 图：指数衰减 */}
      <g>
        <line x1={32} y1={234} x2={32} y2={278} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <polygon points="32,228 29,236 35,236" fill={STROKE_MAIN} />
        <line x1={32} y1={278} x2={152} y2={278} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <polygon points="158,278 150,275 150,281" fill={STROKE_MAIN} />
        <path d={expPath} fill="none" stroke={STROKE_MAIN} strokeWidth={1.5} />
        <text x={38} y={236} fill={TEXT_DARK} fontSize={11} fontStyle="italic">i</text>
        <text x={152} y={292} fill={TEXT_DARK} fontSize={11} fontStyle="italic">t</text>
        <text x={21} y={282} fill={TEXT_DARK} fontSize={11} fontStyle="italic">O</text>
        <text x={92} y={302} textAnchor="middle" fill={TEXT_DARK} fontSize={12}>C</text>
      </g>

      {/* D 图：线性递减 */}
      <g transform="translate(220, 0)">
        <line x1={32} y1={234} x2={32} y2={278} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <polygon points="32,228 29,236 35,236" fill={STROKE_MAIN} />
        <line x1={32} y1={278} x2={152} y2={278} stroke={STROKE_MAIN} strokeWidth={1.3} />
        <polygon points="158,278 150,275 150,281" fill={STROKE_MAIN} />
        <line x1={32} y1={236} x2={122} y2={278} stroke={STROKE_MAIN} strokeWidth={1.5} />
        <text x={38} y={236} fill={TEXT_DARK} fontSize={11} fontStyle="italic">i</text>
        <text x={152} y={292} fill={TEXT_DARK} fontSize={11} fontStyle="italic">t</text>
        <text x={21} y={282} fill={TEXT_DARK} fontSize={11} fontStyle="italic">O</text>
        <text x={92} y={302} textAnchor="middle" fill={TEXT_DARK} fontSize={12}>D</text>
      </g>
    </DiagramFrame>
  )
}

/** 2025 江苏第 6 题：装有少量水的圆底烧瓶与橡胶塞导管 */
export const Prob2025Jiangsu06Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={220} height={190} title="2025 江苏第 6 题烧瓶跳塞示意图" maxWidth="max-w-[230px]">
    {/* 导管 */}
    <path d="M108,82 L108,24 L156,24 L156,30 L114,30 L114,82 Z" fill={FILL_LIGHT} stroke={STROKE_MAIN} strokeWidth={1.3} />
    {/* 橡胶塞 */}
    <polygon points="96,64 126,64 123,82 99,82" fill={colors.neutral[400]} stroke={STROKE_MAIN} strokeWidth={1.4} />
    {/* 烧瓶主体 */}
    <path
      d="M98,74 L98,104 A40,40 0 1 0 124,104 L124,74"
      fill={colors.primary[50]}
      stroke={STROKE_MAIN}
      strokeWidth={1.8}
    />
    {/* 瓶底少量水 */}
    <path d="M77,156 A40,40 0 0 0 145,156 Z" fill={colors.primary[200]} stroke={colors.primary[400]} strokeWidth={1.1} />
    {/* 瓶口凸边 */}
    <ellipse cx={111} cy={74} rx={15} ry={3} fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
  </DiagramFrame>
)

/** 2025 江苏第 7 题：肥皂泡内激光全反射亮环 */
export const Prob2025Jiangsu07Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={280} height={190} title="2025 江苏第 7 题肥皂泡亮环示意图" maxWidth="max-w-[280px]">
    <rect x={16} y={14} width={248} height={162} rx={10} fill={colors.neutral[900]} />
    {/* 肥皂泡外轮廓 */}
    <circle cx={140} cy={95} r={62} fill={colors.success[900]} fillOpacity={0.35} stroke={colors.success[300]} strokeWidth={1.6} strokeOpacity={0.6} />
    {/* 内部竖直激光亮环 */}
    <ellipse cx={140} cy={95} rx={14} ry={60} fill="none" stroke={COLOR_ACCENT} strokeWidth={5.5} strokeOpacity={0.45} />
    <ellipse cx={140} cy={95} rx={14} ry={60} fill="none" stroke={colors.success[200]} strokeWidth={2} />
    {/* 高光点 */}
    <circle cx={110} cy={66} r={5} fill={colors.success[100]} fillOpacity={0.28} />
  </DiagramFrame>
)

/** 2025 江苏第 8 题：气体分子速率分布折线图像 */
export const Prob2025Jiangsu08Diagram: React.FC<ProblemDiagramProps> = () => {
  const labels = ['100以下', '200~300', '400~500', '600~700', '800~900']
  const dataA = [1.5, 6.2, 14.5, 20.8, 19.6, 14.8, 9.2, 4.5, 1.8, 0.6]
  const dataB = [1.0, 4.0, 10.2, 15.8, 18.2, 16.5, 13.0, 9.0, 5.2, 2.4]
  const xStart = 58
  const xStep = 34
  const yBase = 178
  const yScale = 6.2
  const toPts = (arr: number[]) =>
    arr.map((v, i) => `${(xStart + i * xStep + 14).toFixed(1)},${(yBase - v * yScale).toFixed(1)}`).join(' ')

  return (
    <DiagramFrame width={460} height={235} title="2025 江苏第 8 题分子速率分布图像" maxWidth="max-w-[460px]">
      {/* 坐标轴 */}
      <line x1={xStart} y1={24} x2={xStart} y2={yBase} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <polygon points={`${xStart},18 ${xStart - 3.5},27 ${xStart + 3.5},27`} fill={STROKE_MAIN} />
      <line x1={xStart} y1={yBase} x2={410} y2={yBase} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <polygon points={`416,${yBase} 407,${yBase - 3.5} 407,${yBase + 3.5}`} fill={STROKE_MAIN} />
      {/* 纵轴刻度 */}
      {[5, 10, 15, 20].map((v) => {
        const y = yBase - v * yScale
        return (
          <g key={v}>
            <line x1={xStart} y1={y} x2={xStart + 4} y2={y} stroke={STROKE_MAIN} strokeWidth={1.2} />
            <text x={xStart - 6} y={y + 4} textAnchor="end" fill={TEXT_DARK} fontSize={11}>{v}</text>
          </g>
        )
      })}
      {/* 横轴刻度与标签 */}
      {labels.map((lb, idx) => {
        const x = xStart + idx * 2 * xStep + 14
        return (
          <g key={lb}>
            <line x1={x} y1={yBase} x2={x} y2={yBase - 4} stroke={STROKE_MAIN} strokeWidth={1.1} />
            <text x={x} y={yBase + 14} textAnchor="end" fill={TEXT_DARK} fontSize={10} transform={`rotate(-32 ${x} ${yBase + 14})`}>
              {lb}
            </text>
          </g>
        )
      })}
      {/* 纵横轴标题 */}
      <text x={xStart + 8} y={24} fill={TEXT_DARK} fontSize={11}>各速率区间的分子数</text>
      <text x={xStart + 8} y={38} fill={TEXT_DARK} fontSize={11}>占总分子数的百分比</text>
      <text x={412} y={yBase + 16} textAnchor="end" fill={TEXT_DARK} fontSize={11}>速率区间/(m·s⁻¹)</text>
      {/* 曲线甲（实线） */}
      <polyline points={toPts(dataA)} fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
      {dataA.map((v, i) => (
        <circle key={`a-${i}`} cx={xStart + i * xStep + 14} cy={yBase - v * yScale} r={2} fill={TEXT_DARK} />
      ))}
      <text x={118} y={84} fill={TEXT_DARK} fontSize={12}>甲</text>
      {/* 曲线乙（虚线） */}
      <polyline points={toPts(dataB)} fill="none" stroke={COLOR_VEL} strokeWidth={1.6} strokeDasharray="5 3" />
      {dataB.map((v, i) => (
        <circle key={`b-${i}`} cx={xStart + i * xStep + 14} cy={yBase - v * yScale} r={2} fill={COLOR_VEL} />
      ))}
      <text x={312} y={88} fill={COLOR_VEL} fontSize={12}>乙</text>
    </DiagramFrame>
  )
}

/** 2025 江苏第 9 题：平行金属板接电源与固定点 a、b */
export const Prob2025Jiangsu09Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={320} height={150} title="2025 江苏第 9 题平行板电容器示意图" maxWidth="max-w-[330px]">
    {/* 上下极板 */}
    <line x1={60} y1={52} x2={220} y2={52} stroke={STROKE_MAIN} strokeWidth={2.6} />
    <line x1={60} y1={104} x2={220} y2={104} stroke={STROKE_MAIN} strokeWidth={2.6} />
    {/* 连线到电源 */}
    <path d="M140,52 L140,26 L266,26 L266,73" fill="none" stroke={STROKE_MAIN} strokeWidth={1.5} />
    <path d="M140,104 L140,130 L266,130 L266,81" fill="none" stroke={STROKE_MAIN} strokeWidth={1.5} />
    {/* 电源符号 */}
    <line x1={252} y1={73} x2={280} y2={73} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={259} y1={81} x2={273} y2={81} stroke={STROKE_MAIN} strokeWidth={2.6} />
    {/* 板间两点 a, b */}
    <circle cx={116} cy={68} r={2.8} fill={TEXT_DARK} />
    <text x={100} y={71} fill={TEXT_DARK} fontSize={13} fontStyle="italic">a</text>
    <circle cx={152} cy={92} r={2.8} fill={TEXT_DARK} />
    <text x={160} y={96} fill={TEXT_DARK} fontSize={13} fontStyle="italic">b</text>
  </DiagramFrame>
)

/** 2025 江苏第 10 题：弹簧连接木箱与箱内粗糙滑块 */
export const Prob2025Jiangsu10Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={390} height={120} title="2025 江苏第 10 题弹簧木箱滑块示意图" maxWidth="max-w-[390px]">
    {/* 光滑地面与左墙 */}
    <line x1={28} y1={94} x2={364} y2={94} stroke={STROKE_MAIN} strokeWidth={1.8} />
    <line x1={52} y1={42} x2={52} y2={94} stroke={STROKE_MAIN} strokeWidth={1.8} />
    {[48, 60, 72, 84].map((y) => (
      <line key={y} x1={40} y1={y + 6} x2={52} y2={y - 2} stroke={STROKE_SUB} strokeWidth={1.1} />
    ))}
    {/* 水平弹簧 */}
    <line x1={52} y1={72} x2={68} y2={72} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <path
      d="M68,72 L73,62 L81,82 L89,62 L97,82 L105,62 L113,82 L121,62 L129,82 L134,72"
      fill="none"
      stroke={STROKE_MAIN}
      strokeWidth={1.6}
    />
    <line x1={134} y1={72} x2={150} y2={72} stroke={STROKE_MAIN} strokeWidth={1.5} />
    {/* 凹槽木箱 */}
    <path
      d="M150,48 L158,48 L158,84 L318,84 L318,48 L326,48 L326,93 L150,93 Z"
      fill={FILL_PLATE}
      stroke={STROKE_MAIN}
      strokeWidth={1.5}
    />
    {/* 箱内小物块 */}
    <rect x={210} y={56} width={54} height={28} fill={FILL_BLOCK} stroke={STROKE_MAIN} strokeWidth={1.5} />
  </DiagramFrame>
)

/** 2025 江苏第 11 题：斜槽、游标卡尺夹球对比（甲/乙）、双斜槽对接（图丙） */
export const Prob2025Jiangsu11Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={235} title="2025 江苏第 11 题机械能守恒实验三联图" maxWidth="max-w-[540px]">
    {/* 左上：单斜槽 + 光电门 */}
    <g transform="translate(8, 6)">
      <path d="M22,22 C36,52 54,72 86,74 L124,74 L124,84 L22,84 Z" fill={colors.neutral[300]} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <rect x={16} y={84} width={116} height={8} fill={colors.neutral[600]} />
      <rect x={112} y={40} width={10} height={44} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <line x1={96} y1={46} x2={112} y2={46} stroke={STROKE_MAIN} strokeWidth={1.1} />
      <circle cx={26} cy={22} r={3.2} fill={TEXT_DARK} />
      <text x={24} y={15} fill={TEXT_DARK} fontSize={12} fontStyle="italic">A</text>
      <text x={125} y={96} fill={TEXT_DARK} fontSize={12} fontStyle="italic">O</text>
      <text x={72} y={50} fill={TEXT_MUTED} fontSize={10}>光电门</text>
    </g>

    {/* 右上：图丙 双斜槽对接 */}
    <g transform="translate(274, 6)">
      <rect x={14} y={84} width={226} height={8} fill={colors.neutral[700]} />
      <path d="M36,24 C56,56 76,72 110,74 L144,74 C178,72 198,56 218,24 L224,28 C202,64 180,82 144,84 L110,84 C74,82 52,64 30,28 Z" fill={colors.neutral[300]} stroke={STROKE_MAIN} strokeWidth={1.4} />
      <rect x={122} y={38} width={10} height={46} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={24} y={18} fill={TEXT_DARK} fontSize={12} fontStyle="italic">A</text>
      <text x={218} y={18} fill={TEXT_DARK} fontSize={12} fontStyle="italic">B</text>
      <text x={127} y={102} textAnchor="middle" fill={TEXT_DARK} fontSize={12} fontStyle="italic">O</text>
      <text x={100} y={54} textAnchor="end" fill={TEXT_MUTED} fontSize={10}>光电门</text>
      <text x={127} y={116} textAnchor="middle" fill={TEXT_DARK} fontSize={11}>图丙</text>
    </g>

    {/* 下左：图甲 游标卡尺正夹 */}
    <g transform="translate(18, 128)">
      <rect x={22} y={24} width={200} height={14} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <rect x={22} y={24} width={16} height={54} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <rect x={54} y={24} width={16} height={54} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <rect x={54} y={38} width={96} height={12} fill={colors.neutral[300]} stroke={STROKE_MAIN} strokeWidth={1.1} />
      <circle cx={46} cy={52} r={8} fill={colors.neutral[400]} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={115} y={96} textAnchor="middle" fill={TEXT_DARK} fontSize={11}>图甲</text>
    </g>

    {/* 下右：图乙 游标卡尺误夹 */}
    <g transform="translate(278, 128)">
      <rect x={22} y={24} width={200} height={14} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <rect x={22} y={24} width={16} height={54} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <rect x={54} y={24} width={16} height={54} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <rect x={54} y={38} width={96} height={12} fill={colors.neutral[300]} stroke={STROKE_MAIN} strokeWidth={1.1} />
      <circle cx={46} cy={78} r={8} fill={colors.neutral[400]} stroke={STROKE_MAIN} strokeWidth={1.2} />
      <text x={115} y={96} textAnchor="middle" fill={TEXT_DARK} fontSize={11}>图乙</text>
    </g>
  </DiagramFrame>
)

/** 2025 江苏第 13 题：竖直向下匀强电场中对称斜抛双粒子 a, b */
export const Prob2025Jiangsu13Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={300} height={225} title="2025 江苏第 13 题匀强电场双粒子斜抛示意图" maxWidth="max-w-[300px]">
    {/* 竖直向下电场线 */}
    {[48, 86, 124, 162, 200, 238].map((x) => (
      <g key={x}>
        <line x1={x} y1={18} x2={x} y2={204} stroke={COLOR_ELECTRIC} strokeWidth={1} strokeOpacity={0.55} />
        <polygon points={`${x},210 ${x - 3},201 ${x + 3},201`} fill={COLOR_ELECTRIC} fillOpacity={0.75} />
      </g>
    ))}
    <text x={150} y={204} fill={COLOR_ELECTRIC} fontSize={13} fontStyle="italic">E</text>
    {/* O 点水平参考虚线 */}
    <line x1={58} y1={74} x2={140} y2={74} stroke={STROKE_DASH} strokeWidth={1.1} strokeDasharray="3 3" />
    {/* O 点 */}
    <circle cx={68} cy={74} r={3.2} fill={TEXT_DARK} />
    <text x={52} y={78} fill={TEXT_DARK} fontSize={13} fontStyle="italic">O</text>
    {/* 初速度 v0 箭头（a 向上，b 向下） */}
    <line x1={68} y1={74} x2={122} y2={42} stroke={COLOR_VEL} strokeWidth={1.8} />
    <polygon points="127,39 118,40 122,47" fill={COLOR_VEL} />
    <text x={118} y={32} fill={TEXT_DARK} fontSize={12} fontStyle="italic">v₀</text>
    <line x1={68} y1={74} x2={122} y2={106} stroke={COLOR_VEL} strokeWidth={1.8} />
    <polygon points="127,109 122,101 118,108" fill={COLOR_VEL} />
    <text x={122} y={114} fill={TEXT_DARK} fontSize={12} fontStyle="italic">v₀</text>
    {/* 夹角 θ */}
    <path d="M96,57 A32,32 0 0 1 100,74" fill="none" stroke={STROKE_MAIN} strokeWidth={1} />
    <path d="M100,74 A32,32 0 0 1 96,91" fill="none" stroke={STROKE_MAIN} strokeWidth={1} />
    <text x={102} y={66} fill={TEXT_DARK} fontSize={11} fontStyle="italic">θ</text>
    <text x={102} y={90} fill={TEXT_DARK} fontSize={11} fontStyle="italic">θ</text>
    <text x={82} y={56} fill={TEXT_DARK} fontSize={12} fontStyle="italic">a</text>
    <text x={80} y={102} fill={TEXT_DARK} fontSize={12} fontStyle="italic">b</text>
    {/* 虚线轨迹 */}
    <path d="M68,74 Q124,42 178,42" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} strokeDasharray="4 3" />
    <path d="M68,74 Q128,112 178,186" fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} strokeDasharray="4 3" />
    {/* a 最高点与对应 b 点距离 H */}
    <circle cx={178} cy={42} r={3} fill={TEXT_DARK} />
    <circle cx={178} cy={186} r={3} fill={TEXT_DARK} />
    <line x1={178} y1={42} x2={178} y2={186} stroke={STROKE_MAIN} strokeWidth={1.3} />
    <polygon points="178,42 175,50 181,50" fill={STROKE_MAIN} />
    <polygon points="178,186 175,178 181,178" fill={STROKE_MAIN} />
    <text x={186} y={118} fill={TEXT_DARK} fontSize={13} fontStyle="italic">H</text>
  </DiagramFrame>
)

/** 2025 江苏第 14 题：双侧 n 个等质量钢球列与中间玻璃球 */
export const Prob2025Jiangsu14Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={500} height={110} title="2025 江苏第 14 题双侧钢球列弹性碰撞示意图" maxWidth="max-w-[500px]">
    {/* 光滑水平面 */}
    <line x1={32} y1={78} x2={468} y2={78} stroke={STROKE_MAIN} strokeWidth={2} />
    {/* 左侧 n 个钢球 */}
    <circle cx={68} cy={64} r={13} fill={FILL_LIGHT} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={90} cy={64} r={2} fill={TEXT_DARK} />
    <circle cx={100} cy={64} r={2} fill={TEXT_DARK} />
    <circle cx={110} cy={64} r={2} fill={TEXT_DARK} />
    <circle cx={132} cy={64} r={13} fill={FILL_LIGHT} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={158} cy={64} r={13} fill={FILL_LIGHT} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={113} y={38} textAnchor="middle" fill={TEXT_DARK} fontSize={13} fontStyle="italic">n</text>
    <path d="M56,48 Q113,40 170,48" fill="none" stroke={STROKE_SUB} strokeWidth={1} />
    {/* 中间玻璃球与速度 v0 */}
    <circle cx={244} cy={66} r={11} fill={colors.neutral[400]} stroke={STROKE_MAIN} strokeWidth={1.5} />
    <text x={244} y={36} textAnchor="middle" fill={TEXT_DARK} fontSize={13}>玻璃球</text>
    <line x1={255} y1={66} x2={292} y2={66} stroke={COLOR_VEL} strokeWidth={1.8} />
    <polygon points="298,66 289,62.5 289,69.5" fill={COLOR_VEL} />
    <text x={274} y={56} textAnchor="middle" fill={TEXT_DARK} fontSize={12} fontStyle="italic">v₀</text>
    {/* 右侧 n 个钢球 */}
    <circle cx={342} cy={64} r={13} fill={FILL_LIGHT} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={368} cy={64} r={13} fill={FILL_LIGHT} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <circle cx={390} cy={64} r={2} fill={TEXT_DARK} />
    <circle cx={400} cy={64} r={2} fill={TEXT_DARK} />
    <circle cx={410} cy={64} r={2} fill={TEXT_DARK} />
    <circle cx={432} cy={64} r={13} fill={FILL_LIGHT} stroke={STROKE_MAIN} strokeWidth={1.6} />
    <text x={387} y={38} textAnchor="middle" fill={TEXT_DARK} fontSize={13} fontStyle="italic">n</text>
    <path d="M330,48 Q387,40 444,48" fill="none" stroke={STROKE_SUB} strokeWidth={1} />
  </DiagramFrame>
)

/** 2025 江苏第 15 题：圆筒式磁力耦合器图甲（立体）与图乙（截面） */
export const Prob2025Jiangsu15Diagram: React.FC<ProblemDiagramProps> = () => (
  <DiagramFrame width={540} height={205} title="2025 江苏第 15 题圆筒式磁力耦合器示意图" maxWidth="max-w-[540px]">
    {/* 图甲：立体圆筒 */}
    <g transform="translate(8, 12)">
      {/* 中心轴 OO' */}
      <line x1={82} y1={84} x2={316} y2={84} stroke={STROKE_DASH} strokeWidth={1.2} strokeDasharray="5 3" />
      <text x={116} y={76} fill={TEXT_DARK} fontSize={13} fontStyle="italic">O</text>
      <text x={286} y={78} fill={TEXT_DARK} fontSize={13} fontStyle="italic">O&apos;</text>
      {/* 外转子圆柱 */}
      <ellipse cx={128} cy={84} rx={26} ry={58} fill={FILL_LIGHT} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <ellipse cx={278} cy={84} rx={26} ry={58} fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={128} y1={26} x2={278} y2={26} stroke={STROKE_MAIN} strokeWidth={1.5} />
      <line x1={128} y1={142} x2={278} y2={142} stroke={STROKE_MAIN} strokeWidth={1.5} />
      {/* 内转子 */}
      <ellipse cx={128} cy={84} rx={18} ry={40} fill={FILL_PLATE} stroke={STROKE_MAIN} strokeWidth={1.3} />
      {/* 线圈 abcd 示意 */}
      <rect x={148} y={54} width={118} height={58} fill="none" stroke={STROKE_MAIN} strokeWidth={1.4} />
      <text x={156} y={66} fill={TEXT_DARK} fontSize={11} fontStyle="italic">a</text>
      <text x={256} y={66} fill={TEXT_DARK} fontSize={11} fontStyle="italic">b</text>
      <text x={256} y={108} fill={TEXT_DARK} fontSize={11} fontStyle="italic">c</text>
      <text x={156} y={108} fill={TEXT_DARK} fontSize={11} fontStyle="italic">d</text>
      {/* 磁感线 × 与 · */}
      {[172, 198, 224, 248].map((x) => (
        <g key={`fld-${x}`}>
          <text x={x} y={76} textAnchor="middle" fill={COLOR_FIELD} fontSize={11}>×</text>
          <text x={x} y={96} textAnchor="middle" fill={COLOR_FIELD} fontSize={11}>×</text>
          <circle cx={x} cy={126} r={1.6} fill={COLOR_FIELD} />
        </g>
      ))}
      <text x={210} y={84} textAnchor="middle" fill={COLOR_FIELD} fontSize={12} fontStyle="italic">B</text>
      {/* ω0 箭头 */}
      <path d="M294,122 A14,22 0 0 1 306,84" fill="none" stroke={COLOR_VEL} strokeWidth={1.4} />
      <polygon points="306,80 302,89 310,89" fill={COLOR_VEL} />
      <text x={306} y={120} fill={TEXT_DARK} fontSize={12} fontStyle="italic">ω₀</text>
      {/* 标签 */}
      <text x={44} y={40} fill={TEXT_DARK} fontSize={12}>外转子</text>
      <line x1={82} y1={37} x2={116} y2={46} stroke={STROKE_SUB} strokeWidth={1} />
      <text x={44} y={126} fill={TEXT_DARK} fontSize={12}>内转子</text>
      <line x1={82} y1={122} x2={114} y2={106} stroke={STROKE_SUB} strokeWidth={1} />
      <text x={204} y={172} textAnchor="middle" fill={TEXT_DARK} fontSize={12}>图甲</text>
    </g>

    {/* 图乙：横截面径向磁场 */}
    <g transform="translate(362, 12)">
      <circle cx={86} cy={84} r={54} fill="none" stroke={STROKE_MAIN} strokeWidth={1.6} />
      <circle cx={86} cy={84} r={34} fill={FILL_LIGHT} stroke={STROKE_MAIN} strokeWidth={1.5} />
      {/* 四象限径向分隔线 */}
      <line x1={48} y1={46} x2={124} y2={122} stroke={STROKE_DASH} strokeWidth={1} strokeDasharray="3 3" />
      <line x1={124} y1={46} x2={48} y2={122} stroke={STROKE_DASH} strokeWidth={1} strokeDasharray="3 3" />
      {/* 径向磁场箭头（交替向外/向内） */}
      {[
        { deg: -90, out: true },
        { deg: -45, out: true },
        { deg: 0, out: false },
        { deg: 45, out: false },
        { deg: 90, out: true },
        { deg: 135, out: true },
        { deg: 180, out: false },
        { deg: -135, out: false },
      ].map(({ deg, out }) => {
        const rad = (deg * Math.PI) / 180
        const r1 = 36
        const r2 = 62
        const x1 = 86 + Math.cos(rad) * (out ? r1 : r2)
        const y1 = 84 + Math.sin(rad) * (out ? r1 : r2)
        const x2 = 86 + Math.cos(rad) * (out ? r2 : r1)
        const y2 = 84 + Math.sin(rad) * (out ? r2 : r1)
        const dx = Math.cos(rad) * (out ? 1 : -1)
        const dy = Math.sin(rad) * (out ? 1 : -1)
        const px = -dy
        const py = dx
        const tip = `${x2.toFixed(1)},${y2.toFixed(1)} ${(x2 - dx * 6 + px * 2.6).toFixed(1)},${(y2 - dy * 6 + py * 2.6).toFixed(1)} ${(x2 - dx * 6 - px * 2.6).toFixed(1)},${(y2 - dy * 6 - py * 2.6).toFixed(1)}`
        return (
          <g key={deg}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={COLOR_FIELD} strokeWidth={1.4} />
            <polygon points={tip} fill={COLOR_FIELD} />
          </g>
        )
      })}
      {/* 直边 a, d */}
      <circle cx={124} cy={46} r={3.5} fill={TEXT_DARK} />
      <text x={132} y={44} fill={TEXT_DARK} fontSize={12} fontStyle="italic">a</text>
      <circle cx={124} cy={122} r={3.5} fill={TEXT_DARK} />
      <text x={132} y={128} fill={TEXT_DARK} fontSize={12} fontStyle="italic">d</text>
      <text x={108} y={24} fill={COLOR_FIELD} fontSize={12} fontStyle="italic">B</text>
      <text x={86} y={90} textAnchor="middle" fill={TEXT_DARK} fontSize={11} fontStyle="italic">O</text>
      <text x={12} y={32} fill={TEXT_DARK} fontSize={11}>外转子</text>
      <text x={44} y={84} fill={TEXT_DARK} fontSize={10}>内转子</text>
      <text x={86} y={172} textAnchor="middle" fill={TEXT_DARK} fontSize={12}>图乙</text>
    </g>
  </DiagramFrame>
)
