/**
 * @file src/components/Physics/ProblemDiagrams/Gaokao2025ZhejiangJunDiagrams.tsx
 * @description 2025 年 6 月浙江卷 14 幅纯净题干态矢量示意图（零硬编码 hex、零 marker、零裸 style fontSize）。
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

function Frame({ w, h, title, maxW = 'max-w-[500px]', children }: { w: number; h: number; title: string; maxW?: string; children: React.ReactNode }) {
  return (
    <svg role="img" aria-label={title} viewBox={`0 0 ${w} ${h}`} className={`mx-auto block w-full ${maxW} select-none`}>
      <title>{title}</title>
      {children}
    </svg>
  )
}

function Arrow({ x, y, deg, color = STROKE, s = 4.5 }: { x: number; y: number; deg: number; color?: string; s?: number }) {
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

/** 2025 6月浙江第 3 题：斜面桌面平抛钢球 */
export const Prob2025Zhejiang0603Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={320} h={150} title="2025 6月浙江第 3 题题干示意图" maxW="max-w-[340px]">
    <rect x={40} y={76} width={150} height={8} fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.5} />
    <polygon points="78,76 154,76 78,28" fill={FILL_SOFT} stroke={STROKE} strokeWidth={1.5} />
    <circle cx={96} cy={36} r={5} fill={ACC} />
    <rect x={198} y={118} width={92} height={8} fill={FILL_B} stroke={STROKE} strokeWidth={1.5} />
    <path d="M 190 70 Q 232 72 252 118" fill="none" stroke={DASH} strokeWidth={1.4} strokeDasharray="3 2" />
    <text x={246} y={140} fill={TEXT} fontSize={10} textAnchor="middle">木板 / 复写纸</text>
    <text x={184} y={102} fill={TEXT} fontSize={10} fontStyle="italic">h</text>
    <text x={222} y={112} fill={TEXT} fontSize={10} fontStyle="italic">x</text>
  </Frame>
)

/** 2025 6月浙江第 4 题：高能电子铝箔衍射环 */
export const Prob2025Zhejiang0604Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={220} h={150} title="2025 6月浙江第 4 题题干示意图" maxW="max-w-[240px]">
    <rect x={30} y={10} width={160} height={130} rx={6} fill={colors.neutral[900]} />
    <circle cx={110} cy={75} r={10} fill={CARD} />
    <circle cx={110} cy={75} r={24} fill="none" stroke={CARD} strokeWidth={3} strokeOpacity={0.75} />
    <circle cx={110} cy={75} r={38} fill="none" stroke={CARD} strokeWidth={2.5} strokeOpacity={0.5} />
    <circle cx={110} cy={75} r={52} fill="none" stroke={CARD} strokeWidth={1.8} strokeOpacity={0.35} />
  </Frame>
)

/** 2025 6月浙江第 5 题：LC 振荡电路 */
export const Prob2025Zhejiang0605Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={260} h={120} title="2025 6月浙江第 5 题题干示意图" maxW="max-w-[280px]">
    <line x1={76} y1={24} x2={184} y2={24} stroke={STROKE} strokeWidth={1.6} />
    <line x1={76} y1={96} x2={184} y2={96} stroke={STROKE} strokeWidth={1.6} />
    <line x1={76} y1={24} x2={76} y2={96} stroke={ACC} strokeWidth={2.4} />
    <text x={58} y={64} fill={TEXT} fontSize={12} fontStyle="italic">L</text>
    <line x1={184} y1={24} x2={184} y2={52} stroke={STROKE} strokeWidth={1.6} />
    <line x1={184} y1={68} x2={184} y2={96} stroke={STROKE} strokeWidth={1.6} />
    <line x1={164} y1={52} x2={204} y2={52} stroke={STROKE} strokeWidth={2.4} />
    <line x1={164} y1={68} x2={204} y2={68} stroke={STROKE} strokeWidth={2.4} />
    <text x={212} y={64} fill={TEXT} fontSize={12} fontStyle="italic">C</text>
  </Frame>
)

/** 2025 6月浙江第 6 题：双橡皮绳桌面拉物块俯视图 */
export const Prob2025Zhejiang0606Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={300} h={140} title="2025 6月浙江第 6 题题干示意图" maxW="max-w-[320px]">
    <line x1={90} y1={24} x2={90} y2={116} stroke={DASH} strokeWidth={1.3} strokeDasharray="3 2" />
    <line x1={90} y1={70} x2={218} y2={70} stroke={DASH} strokeWidth={1.3} strokeDasharray="3 2" />
    <line x1={90} y1={24} x2={218} y2={70} stroke={ACC} strokeWidth={1.8} />
    <line x1={90} y1={116} x2={218} y2={70} stroke={ACC} strokeWidth={1.8} />
    <rect x={80} y={60} width={20} height={20} fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.3} strokeDasharray="3 2" />
    <rect x={208} y={60} width={20} height={20} fill={FILL_B} stroke={STROKE} strokeWidth={1.5} />
    <text x={78} y={24} fill={TEXT} fontSize={11} fontStyle="italic">A</text>
    <text x={78} y={122} fill={TEXT} fontSize={11} fontStyle="italic">B</text>
    <text x={68} y={74} fill={TEXT} fontSize={11} fontStyle="italic">C</text>
    <text x={236} y={74} fill={TEXT} fontSize={11} fontStyle="italic">O</text>
    <text x={154} y={84} fill={TEXT} fontSize={11} fontStyle="italic">L</text>
  </Frame>
)

/** 2025 6月浙江第 7 题：风光互补环保路灯简图 */
export const Prob2025Zhejiang0607Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={260} h={140} title="2025 6月浙江第 7 题题干示意图" maxW="max-w-[280px]">
    <Ground x1={30} x2={230} y={124} />
    <line x1={126} y1={32} x2={126} y2={124} stroke={STROKE} strokeWidth={4} />
    {/* 风力叶片 */}
    <circle cx={126} cy={32} r={4} fill={ACC} />
    <line x1={126} y1={32} x2={126} y2={8} stroke={STROKE} strokeWidth={2.2} />
    <line x1={126} y1={32} x2={106} y2={44} stroke={STROKE} strokeWidth={2.2} />
    <line x1={126} y1={32} x2={146} y2={44} stroke={STROKE} strokeWidth={2.2} />
    {/* 太阳能板与 LED 灯 */}
    <polygon points="88,68 122,56 122,74 88,86" fill={FILL_A} stroke={STROKE} strokeWidth={1.3} />
    <line x1={126} y1={66} x2={170} y2={58} stroke={STROKE} strokeWidth={2} />
    <rect x={164} y={56} width={18} height={8} rx={2} fill={FILL_B} stroke={STROKE} strokeWidth={1.2} />
    <text x={176} y={48} fill={TEXT} fontSize={9}>LED灯</text>
    <text x={72} y={76} fill={TEXT} fontSize={9} textAnchor="end">太阳能板</text>
    <text x={174} y={24} fill={TEXT} fontSize={9}>风力发电机</text>
  </Frame>
)

/** 2025 6月浙江第 8 题：α 粒子散射金原子核轨迹 */
export const Prob2025Zhejiang0608Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={300} h={160} title="2025 6月浙江第 8 题题干示意图" maxW="max-w-[320px]">
    <circle cx={158} cy={86} r={42} fill="none" stroke={DASH} strokeWidth={1.3} strokeDasharray="3 2" />
    <circle cx={158} cy={86} r={8} fill={FORCE} />
    <text x={158} y={89} fill={CARD} fontSize={9} textAnchor="middle">+</text>
    <text x={172} y={90} fill={TEXT} fontSize={10}>原子核</text>
    <path d="M 48 30 Q 158 34 252 46" fill="none" stroke={ACC} strokeWidth={1.6} />
    <path d="M 54 140 Q 146 112 132 82 Q 124 64 246 40" fill="none" stroke={VEL} strokeWidth={1.6} />
    <text x={100} y={26} fill={TEXT} fontSize={10}>1</text>
    <text x={100} y={136} fill={TEXT} fontSize={10}>2</text>
    <text x={122} y={94} fill={TEXT} fontSize={10} fontStyle="italic">P</text>
  </Frame>
)

/** 2025 6月浙江第 10 题：金属丝驻波三波腹在磁场中振动 */
export const Prob2025Zhejiang0610Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={380} h={120} title="2025 6月浙江第 10 题题干示意图" maxW="max-w-[400px]">
    <line x1={38} y1={60} x2={342} y2={60} stroke={DASH} strokeWidth={1.1} strokeDasharray="3 2" />
    <path d="M 38 60 Q 88 18 139 60 Q 190 102 241 60 Q 292 18 342 60" fill="none" stroke={ACC} strokeWidth={2} />
    <path d="M 38 60 Q 88 102 139 60 Q 190 18 241 60 Q 292 102 342 60" fill="none" stroke={ACC} strokeWidth={1.5} strokeOpacity={0.55} />
    <rect x={182} y={18} width={16} height={84} fill={FILL_A} fillOpacity={0.35} stroke={FIELD} strokeWidth={1.2} />
    <text x={28} y={64} fill={TEXT} fontSize={11} fontStyle="italic">M</text>
    <text x={350} y={64} fill={TEXT} fontSize={11} fontStyle="italic">N</text>
    <text x={190} y={14} fill={FIELD} fontSize={10} textAnchor="middle">B</text>
  </Frame>
)

/** 2025 6月浙江第 12 题：色散、导光、劈尖与 E_k-ν 四图 */
export const Prob2025Zhejiang0612Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={440} h={115} title="2025 6月浙江第 12 题题干示意图">
    {[
      { x: 14, label: '甲：光谱' },
      { x: 120, label: '乙：导光棒' },
      { x: 228, label: '丙：劈尖干涉' },
      { x: 336, label: '丁：Eₖ-ν 图像' },
    ].map((it, i) => (
      <g key={it.label} transform={`translate(${it.x}, 14)`}>
        <rect x={0} y={0} width={92} height={68} rx={5} fill={FILL_SOFT} stroke={SUB} strokeWidth={1.2} />
        {i === 0 && (
          <>
            <polygon points="36,16 20,52 52,52" fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.3} />
            <line x1={74} y1={14} x2={74} y2={56} stroke={STROKE} strokeWidth={1.8} />
            <text x={80} y={28} fill={TEXT} fontSize={8}>1</text>
            <text x={80} y={44} fill={TEXT} fontSize={8}>2</text>
          </>
        )}
        {i === 1 && (
          <path d="M 14 22 Q 46 22 46 36 Q 46 50 78 50" fill="none" stroke={FORCE} strokeWidth={6} strokeLinecap="round" />
        )}
        {i === 2 && (
          <>
            {[14, 24, 34, 44, 54, 64, 74].map((xx) => (
              <rect key={xx} x={xx} y={24} width={4} height={28} fill={STROKE} />
            ))}
          </>
        )}
        {i === 3 && (
          <>
            <line x1={18} y1={52} x2={78} y2={52} stroke={STROKE} strokeWidth={1.3} />
            <line x1={18} y1={52} x2={18} y2={14} stroke={STROKE} strokeWidth={1.3} />
            <line x1={32} y1={52} x2={72} y2={16} stroke={ACC} strokeWidth={1.8} />
            <text x={60} y={20} fill={TEXT} fontSize={8}>1</text>
            <text x={44} y={36} fill={TEXT} fontSize={8}>2</text>
          </>
        )}
        <text x={46} y={84} fill={TEXT} fontSize={10} textAnchor="middle">{it.label}</text>
      </g>
    ))}
  </Frame>
)

/** 2025 6月浙江第 13 题：月球北极水平发射至纬度 60° 的 M 点 */
export const Prob2025Zhejiang0613Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={260} h={190} title="2025 6月浙江第 13 题题干示意图" maxW="max-w-[280px]">
    <circle cx={130} cy={112} r={54} fill={FILL_SOFT} stroke={STROKE} strokeWidth={1.6} />
    <line x1={130} y1={18} x2={130} y2={176} stroke={DASH} strokeWidth={1.2} strokeDasharray="3 2" />
    <line x1={62} y1={112} x2={198} y2={112} stroke={DASH} strokeWidth={1.2} strokeDasharray="3 2" />
    <line x1={130} y1={112} x2={157} y2={65} stroke={STROKE} strokeWidth={1.4} />
    <circle cx={157} cy={65} r={3.5} fill={FORCE} />
    <text x={165} y={65} fill={TEXT} fontSize={11} fontStyle="italic">M</text>
    <text x={144} y={106} fill={TEXT} fontSize={10} fontStyle="italic">φ</text>
    <text x={116} y={124} fill={TEXT} fontSize={11} fontStyle="italic">O</text>
    <circle cx={130} cy={38} r={3} fill={ACC} />
    <line x1={130} y1={38} x2={166} y2={38} stroke={VEL} strokeWidth={1.6} />
    <Arrow x={168} y={38} deg={0} color={VEL} s={3.5} />
    <text x={118} y={36} fill={TEXT} fontSize={10}>h</text>
    <text x={172} y={40} fill={VEL} fontSize={10} fontStyle="italic">v</text>
  </Frame>
)

/** 2025 6月浙江第 14 题：测电源甲/乙电路与单摆 l-T² 图 */
export const Prob2025Zhejiang0614Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={440} h={135} title="2025 6月浙江第 14 题题干示意图">
    {/* 甲电路 */}
    <g transform="translate(18, 16)">
      <rect x={14} y={18} width={92} height={64} fill="none" stroke={STROKE} strokeWidth={1.4} />
      <circle cx={60} cy={46} r={9} fill={CARD} stroke={STROKE} strokeWidth={1.3} />
      <text x={60} y={50} fill={TEXT} fontSize={9} textAnchor="middle">V</text>
      <circle cx={86} cy={18} r={8} fill={CARD} stroke={STROKE} strokeWidth={1.3} />
      <text x={86} y={22} fill={TEXT} fontSize={9} textAnchor="middle">A</text>
      <text x={60} y={102} fill={TEXT} fontSize={10} fontWeight={600} textAnchor="middle">（一）甲电路</text>
    </g>
    {/* 单摆图 1 */}
    <g transform="translate(158, 16)">
      <line x1={18} y1={14} x2={78} y2={14} stroke={STROKE} strokeWidth={2.4} />
      <line x1={48} y1={14} x2={68} y2={70} stroke={STROKE} strokeWidth={1.4} />
      <circle cx={68} cy={70} r={6} fill={FILL_B} stroke={STROKE} strokeWidth={1.4} />
      <text x={48} y={102} fill={TEXT} fontSize={10} fontWeight={600} textAnchor="middle">（二）单摆</text>
    </g>
    {/* l-T² 图 3 */}
    <g transform="translate(274, 16)">
      <line x1={22} y1={78} x2={132} y2={78} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={136} y={78} deg={0} s={3.2} />
      <line x1={22} y1={78} x2={22} y2={14} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={22} y={10} deg={-90} s={3.2} />
      <line x1={44} y1={78} x2={118} y2={20} stroke={ACC} strokeWidth={2} />
      <text x={44} y={90} fill={TEXT} fontSize={9} textAnchor="middle">b</text>
      <text x={128} y={90} fill={TEXT} fontSize={9}>T²</text>
      <text x={14} y={20} fill={TEXT} fontSize={9}>l</text>
      <text x={78} y={104} fill={TEXT} fontSize={10} fontWeight={600} textAnchor="middle">图 3（l-T²）</text>
    </g>
  </Frame>
)

/** 2025 6月浙江第 15 题：拔火罐紧贴皮肤简图 */
export const Prob2025Zhejiang0615Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={260} h={140} title="2025 6月浙江第 15 题题干示意图" maxW="max-w-[280px]">
    <Ground x1={30} x2={230} y={108} />
    <path d="M 88 108 Q 76 32 130 28 Q 184 32 172 108 Z" fill={FILL_A} fillOpacity={0.35} stroke={STROKE} strokeWidth={1.8} />
    <text x={130} y={76} fill={TEXT} fontSize={11} textAnchor="middle">空气 (T₁ → T₂)</text>
    <text x={130} y={128} fill={MUTED} fontSize={10} textAnchor="middle">皮肤接触面积 S</text>
  </Frame>
)

/** 2025 6月浙江第 16 题：斜面+传送带+可动半圆弧轨道 */
export const Prob2025Zhejiang0616Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={420} h={150} title="2025 6月浙江第 16 题题干示意图">
    <Ground x1={20} x2={400} y={124} />
    <line x1={36} y1={42} x2={148} y2={106} stroke={STROKE} strokeWidth={2} />
    <rect x={148} y={106} width={118} height={14} fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.5} />
    <circle cx={154} cy={113} r={6} fill={CARD} stroke={STROKE} strokeWidth={1.2} />
    <circle cx={260} cy={113} r={6} fill={CARD} stroke={STROKE} strokeWidth={1.2} />
    <path d="M 272 106 L 348 106 L 348 48 L 316 48 A 29 29 0 0 1 316 106" fill={FILL_SOFT} stroke={STROKE} strokeWidth={1.8} />
    <text x={32} y={36} fill={TEXT} fontSize={10} fontStyle="italic">A</text>
    <text x={148} y={136} fill={TEXT} fontSize={10} fontStyle="italic">B</text>
    <text x={264} y={136} fill={TEXT} fontSize={10} fontStyle="italic">C</text>
    <text x={122} y={102} fill={TEXT} fontSize={10}>30°</text>
    <text x={208} y={98} fill={VEL} fontSize={10} fontStyle="italic" textAnchor="middle">v₀ →</text>
    <text x={312} y={76} fill={TEXT} fontSize={10} fontStyle="italic">R</text>
  </Frame>
)

/** 2025 6月浙江第 17 题：两级水平电磁弹射系统 */
export const Prob2025Zhejiang0617Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={420} h={140} title="2025 6月浙江第 17 题题干示意图">
    <line x1={62} y1={34} x2={370} y2={34} stroke={STROKE} strokeWidth={2.4} />
    <line x1={62} y1={104} x2={370} y2={104} stroke={STROKE} strokeWidth={2.4} />
    <line x1={62} y1={34} x2={62} y2={104} stroke={STROKE} strokeWidth={1.6} />
    <text x={42} y={72} fill={TEXT} fontSize={11} fontStyle="italic">U</text>
    <text x={80} y={28} fill={TEXT} fontSize={10} fontStyle="italic">S</text>
    {/* 动子与第二级 ⊂ 形滑杆 */}
    <rect x={152} y={34} width={118} height={70} fill={FILL_SOFT} stroke={ACC} strokeWidth={2} />
    <circle cx={196} cy={69} r={16} fill="none" stroke={FORCE} strokeWidth={1.8} />
    <text x={196} y={73} fill={FORCE} fontSize={8} textAnchor="middle">超导</text>
    <text x={250} y={73} fill={TEXT} fontSize={9} textAnchor="middle">飞机</text>
    <text x={320} y={74} fill={FIELD} fontSize={12} textAnchor="middle">B ↓</text>
    <text x={380} y={72} fill={TEXT} fontSize={11} fontStyle="italic">l</text>
  </Frame>
)

/** 2025 6月浙江第 18 题：回旋加速器 + 圆形磁场 + 质子能谱图 2 */
export const Prob2025Zhejiang0618Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={440} h={160} title="2025 6月浙江第 18 题题干示意图">
    {/* 图 1 */}
    <g transform="translate(18, 16)">
      <circle cx={38} cy={64} r={26} fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.4} />
      <line x1={38} y1={38} x2={38} y2={90} stroke={CARD} strokeWidth={2.5} />
      <text x={38} y={28} fill={TEXT} fontSize={9} textAnchor="middle">回旋加速器</text>
      <line x1={64} y1={72} x2={98} y2={72} stroke={ACC} strokeWidth={1.5} />
      <circle cx={140} cy={72} r={42} fill="none" stroke={STROKE} strokeWidth={1.6} />
      <line x1={110} y1={42} x2={156} y2={16} stroke={STROKE} strokeWidth={2.2} />
      <text x={110} y={36} fill={TEXT} fontSize={9} fontStyle="italic">A</text>
      <text x={144} y={24} fill={TEXT} fontSize={9} fontStyle="italic">D</text>
      <text x={148} y={76} fill={FIELD} fontSize={10}>× B</text>
      <text x={100} y={132} fill={TEXT} fontSize={10} fontWeight={600} textAnchor="middle">图 1</text>
    </g>
    {/* 图 2 能谱 */}
    <g transform="translate(242, 16)">
      <line x1={24} y1={108} x2={176} y2={108} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={180} y={108} deg={0} s={3.2} />
      <line x1={24} y1={108} x2={24} y2={14} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={24} y={10} deg={-90} s={3.2} />
      <polyline points="24,106 44,106 50,54 56,106 144,106 150,24 156,106 172,106" fill="none" stroke={ACC} strokeWidth={2} />
      <text x={50} y={120} fill={TEXT} fontSize={9} textAnchor="middle">3.0</text>
      <text x={150} y={120} fill={TEXT} fontSize={9} textAnchor="middle">9.0</text>
      <text x={100} y={134} fill={TEXT} fontSize={10} fontWeight={600} textAnchor="middle">图 2（E / MeV）</text>
    </g>
  </Frame>
)
