/**
 * @file src/components/Physics/ProblemDiagrams/Gaokao2025ZhejiangJanDiagrams.tsx
 * @description 2025 年 1 月浙江卷 18 幅纯净题干态矢量示意图（零硬编码 hex、零 marker、零裸 style fontSize）。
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

/** 2025 1月浙江第 2 题：水下敷缆机器人简图 */
export const Prob2025Zhejiang0102Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={300} h={110} title="2025 1月浙江第 2 题题干示意图" maxW="max-w-[320px]">
    <Ground x1={20} x2={280} y={88} />
    <rect x={86} y={38} width={118} height={38} rx={6} fill={FILL_B} stroke={STROKE} strokeWidth={1.6} />
    <rect x={76} y={76} width={138} height={12} rx={5} fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.5} />
    <line x1={204} y1={52} x2={236} y2={34} stroke={STROKE} strokeWidth={2.4} />
    <text x={145} y={62} fill={TEXT} fontSize={11} textAnchor="middle">水下敷缆机器人</text>
  </Frame>
)

/** 2025 1月浙江第 3 题：举重抓举示意图 */
export const Prob2025Zhejiang0103Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={260} h={150} title="2025 1月浙江第 3 题题干示意图" maxW="max-w-[280px]">
    <line x1={52} y1={32} x2={208} y2={32} stroke={STROKE} strokeWidth={3} />
    <rect x={42} y={14} width={14} height={36} rx={2} fill={FORCE} stroke={STROKE} strokeWidth={1.3} />
    <rect x={204} y={14} width={14} height={36} rx={2} fill={FORCE} stroke={STROKE} strokeWidth={1.3} />
    <line x1={92} y1={32} x2={114} y2={76} stroke={STROKE} strokeWidth={3} />
    <line x1={168} y1={32} x2={146} y2={76} stroke={STROKE} strokeWidth={3} />
    <circle cx={130} cy={62} r={10} fill={FILL_B} stroke={STROKE} strokeWidth={1.4} />
    <rect x={114} y={74} width={32} height={40} rx={4} fill={FILL_A} stroke={STROKE} strokeWidth={1.4} />
    <line x1={120} y1={114} x2={112} y2={140} stroke={STROKE} strokeWidth={3} />
    <line x1={140} y1={114} x2={148} y2={140} stroke={STROKE} strokeWidth={3} />
    <Ground x1={68} x2={192} y={142} />
  </Frame>
)

/** 2025 1月浙江第 4 题：三点电荷电场线与等势线简图 */
export const Prob2025Zhejiang0104Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={300} h={160} title="2025 1月浙江第 4 题题干示意图" maxW="max-w-[320px]">
    <circle cx={132} cy={84} r={18} fill="none" stroke={DASH} strokeWidth={1.2} />
    <circle cx={132} cy={84} r={34} fill="none" stroke={DASH} strokeWidth={1.2} />
    <circle cx={132} cy={84} r={52} fill="none" stroke={DASH} strokeWidth={1.2} />
    <circle cx={132} cy={84} r={4} fill={ACC} />
    <circle cx={166} cy={104} r={4} fill={FORCE} />
    <line x1={132} y1={24} x2={132} y2={84} stroke={STROKE} strokeWidth={1.3} />
    <Arrow x={132} y={50} deg={-90} s={3.2} />
    <circle cx={132} cy={66} r={2.2} fill={TEXT} />
    <circle cx={132} cy={50} r={2.2} fill={TEXT} />
    <circle cx={132} cy={32} r={2.2} fill={TEXT} />
    <text x={140} y={68} fill={TEXT} fontSize={10} fontStyle="italic">d</text>
    <text x={140} y={52} fill={TEXT} fontSize={10} fontStyle="italic">e</text>
    <text x={140} y={34} fill={TEXT} fontSize={10} fontStyle="italic">f</text>
    <circle cx={88} cy={62} r={2.2} fill={TEXT} />
    <text x={78} y={60} fill={TEXT} fontSize={10} fontStyle="italic">a</text>
    <circle cx={178} cy={112} r={2.2} fill={TEXT} />
    <text x={184} y={118} fill={TEXT} fontSize={10} fontStyle="italic">b</text>
    <circle cx={116} cy={112} r={2.2} fill={TEXT} />
    <text x={106} y={124} fill={TEXT} fontSize={10} fontStyle="italic">c</text>
  </Frame>
)

/** 2025 1月浙江第 6 题：地球与哈雷彗星椭圆轨道 */
export const Prob2025Zhejiang0106Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={340} h={160} title="2025 1月浙江第 6 题题干示意图" maxW="max-w-[360px]">
    <ellipse cx={166} cy={82} rx={116} ry={52} fill="none" stroke={ACC} strokeWidth={1.6} strokeDasharray="4 3" />
    <circle cx={96} cy={82} r={34} fill="none" stroke={STROKE} strokeWidth={1.4} />
    <circle cx={96} cy={82} r={10} fill={FILL_B} stroke={STROKE} strokeWidth={1.4} />
    <text x={96} y={106} fill={TEXT} fontSize={10} textAnchor="middle">太阳</text>
    {/* 扇形 S1, S2 */}
    <path d="M 96 82 L 58 60 A 52 52 0 0 0 58 104 Z" fill={FILL_PLATE} />
    <text x={70} y={85} fill={TEXT} fontSize={10} fontStyle="italic">S₁</text>
    <path d="M 96 82 L 280 72 L 280 92 Z" fill={FILL_PLATE} />
    <text x={228} y={80} fill={TEXT} fontSize={10} fontStyle="italic">S₂</text>
    <text x={50} y={54} fill={TEXT} fontSize={10} fontStyle="italic">a</text>
    <text x={50} y={114} fill={TEXT} fontSize={10} fontStyle="italic">b</text>
    <text x={286} y={96} fill={TEXT} fontSize={10} fontStyle="italic">c</text>
    <text x={286} y={70} fill={TEXT} fontSize={10} fontStyle="italic">d</text>
    <circle cx={126} cy={65} r={3.5} fill={ACC} />
    <text x={136} y={64} fill={TEXT} fontSize={10}>地球</text>
  </Frame>
)

/** 2025 1月浙江第 7 题：电磁四图简图 */
export const Prob2025Zhejiang0107Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={440} h={120} title="2025 1月浙江第 7 题题干示意图">
    {[
      { x: 14, label: '图1 变压器' },
      { x: 120, label: '图2 交流线圈' },
      { x: 228, label: '图3 LC振荡' },
      { x: 336, label: '图4 调谐电路' },
    ].map((item, i) => (
      <g key={item.label} transform={`translate(${item.x}, 18)`}>
        <rect x={0} y={0} width={92} height={70} rx={6} fill={FILL_SOFT} stroke={SUB} strokeWidth={1.2} />
        {i === 0 && (
          <>
            <rect x={24} y={16} width={44} height={38} fill="none" stroke={STROKE} strokeWidth={2} />
            <text x={12} y={40} fill={TEXT} fontSize={9}>U₁</text>
            <text x={72} y={40} fill={TEXT} fontSize={9}>U₂</text>
          </>
        )}
        {i === 1 && (
          <>
            <line x1={18} y1={35} x2={74} y2={35} stroke={FIELD} strokeWidth={1.4} />
            <line x1={32} y1={14} x2={60} y2={56} stroke={ACC} strokeWidth={2.2} />
            <text x={44} y={16} fill={TEXT} fontSize={9}>30°</text>
          </>
        )}
        {i === 2 && (
          <>
            <line x1={26} y1={18} x2={26} y2={52} stroke={FIELD} strokeWidth={1.8} />
            <line x1={54} y1={30} x2={76} y2={30} stroke={STROKE} strokeWidth={2} />
            <line x1={54} y1={40} x2={76} y2={40} stroke={STROKE} strokeWidth={2} />
            <text x={66} y={24} fill={FORCE} fontSize={9} textAnchor="middle">E↑</text>
          </>
        )}
        {i === 3 && (
          <>
            <line x1={28} y1={28} x2={46} y2={28} stroke={STROKE} strokeWidth={1.8} />
            <line x1={28} y1={38} x2={46} y2={38} stroke={STROKE} strokeWidth={1.8} />
            <line x1={62} y1={18} x2={62} y2={52} stroke={ACC} strokeWidth={2} />
            <text x={37} y={54} fill={TEXT} fontSize={9} textAnchor="middle">C</text>
            <text x={72} y={38} fill={TEXT} fontSize={9}>L</text>
          </>
        )}
        <text x={46} y={88} fill={TEXT} fontSize={10} textAnchor="middle">{item.label}</text>
      </g>
    ))}
  </Frame>
)

/** 2025 1月浙江第 8 题：双长板 A, B 与滑块 C */
export const Prob2025Zhejiang0108Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={360} h={96} title="2025 1月浙江第 8 题题干示意图" maxW="max-w-[380px]">
    <Ground x1={24} x2={336} y={70} />
    <rect x={60} y={54} width={78} height={16} fill={FILL_A} stroke={STROKE} strokeWidth={1.5} />
    <text x={99} y={66} fill={TEXT} fontSize={11} fontStyle="italic" textAnchor="middle">A</text>
    <rect x={212} y={54} width={78} height={16} fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.5} />
    <text x={251} y={66} fill={TEXT} fontSize={11} fontStyle="italic" textAnchor="middle">B</text>
    <rect x={264} y={36} width={22} height={18} fill={FILL_B} stroke={STROKE} strokeWidth={1.5} />
    <text x={275} y={49} fill={TEXT} fontSize={11} fontStyle="italic" textAnchor="middle">C</text>
    <line x1={96} y1={42} x2={134} y2={42} stroke={VEL} strokeWidth={1.6} />
    <Arrow x={136} y={42} deg={0} color={VEL} s={3.8} />
    <line x1={250} y1={32} x2={212} y2={32} stroke={VEL} strokeWidth={1.6} />
    <Arrow x={210} y={32} deg={180} color={VEL} s={3.8} />
  </Frame>
)

/** 2025 1月浙江第 9 题：Boost 升压充电回路（选项 B 正确电路示意） */
export const Prob2025Zhejiang0109Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={320} h={140} title="2025 1月浙江第 9 题题干示意图" maxW="max-w-[340px]">
    <rect x={24} y={24} width={272} height={92} fill={CARD} stroke={DASH} strokeWidth={1.2} strokeDasharray="3 3" />
    <line x1={52} y1={46} x2={256} y2={46} stroke={STROKE} strokeWidth={1.6} />
    <line x1={52} y1={96} x2={256} y2={96} stroke={STROKE} strokeWidth={1.6} />
    <line x1={52} y1={46} x2={52} y2={96} stroke={STROKE} strokeWidth={1.6} />
    <line x1={256} y1={46} x2={256} y2={96} stroke={STROKE} strokeWidth={1.6} />
    <rect x={86} y={40} width={34} height={12} fill={FILL_A} stroke={STROKE} strokeWidth={1.4} />
    <text x={103} y={34} fill={TEXT} fontSize={10} textAnchor="middle">L</text>
    <line x1={154} y1={46} x2={154} y2={96} stroke={STROKE} strokeWidth={1.4} strokeDasharray="3 2" />
    <text x={162} y={76} fill={TEXT} fontSize={10}>S</text>
    <polygon points="196,40 196,52 208,46" fill={STROKE} />
    <line x1={208} y1={40} x2={208} y2={52} stroke={STROKE} strokeWidth={1.8} />
    <text x={42} y={76} fill={TEXT} fontSize={11} fontStyle="italic" textAnchor="end">U</text>
    <text x={266} y={76} fill={TEXT} fontSize={11} fontStyle="italic">U₀</text>
    <text x={160} y={132} fill={MUTED} fontSize={10} textAnchor="middle">原理框图（选项 B 典型拓扑）</text>
  </Frame>
)

/** 2025 1月浙江第 10 题：旋转半圆容器俯视图 */
export const Prob2025Zhejiang0110Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={300} h={170} title="2025 1月浙江第 10 题题干示意图" maxW="max-w-[320px]">
    <circle cx={148} cy={86} r={54} fill={CARD} stroke={STROKE} strokeWidth={1.8} />
    <path d="M 96 102 A 54 54 0 0 1 200 70 Z" fill={FILL_A} stroke={STROKE} strokeWidth={1.6} />
    <line x1={40} y1={86} x2={236} y2={86} stroke={FORCE} strokeWidth={1.6} />
    <Arrow x={80} y={86} deg={0} color={FORCE} s={3.8} />
    <text x={42} y={78} fill={TEXT} fontSize={10}>入射光</text>
    <text x={148} y={54} fill={TEXT} fontSize={10} textAnchor="middle">待测溶液</text>
    <text x={148} y={120} fill={MUTED} fontSize={10} textAnchor="middle">空气</text>
    <text x={144} y={102} fill={TEXT} fontSize={11} fontStyle="italic">O</text>
    <text x={208} y={48} fill={TEXT} fontSize={11} fontStyle="italic">ω</text>
    <line x1={256} y1={24} x2={256} y2={148} stroke={STROKE} strokeWidth={2.2} />
    <text x={264} y={86} fill={TEXT} fontSize={10}>观测屏</text>
  </Frame>
)

/** 2025 1月浙江第 11 题：光电效应实验装置（图1）与 P/Q/R 三束光 I-U 图像（图2） */
export const Prob2025Zhejiang0111Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={572} h={294} title="2025 1月浙江第 11 题题干示意图" maxW="max-w-[580px]">
    {/* 图 1：真空玻璃管、窗口、阴极 K、阳极 A 与测量电路 */}
    <g transform="translate(8, 10)">
      <rect x={52} y={30} width={200} height={62} rx={31} fill={CARD} stroke={STROKE} strokeWidth={1.8} />
      <path d="M 104 38 A 26 26 0 0 0 104 84" fill="none" stroke={STROKE} strokeWidth={2.2} />
      <line x1={236} y1={38} x2={236} y2={84} stroke={STROKE} strokeWidth={2.2} />
      <text x={82} y={66} fill={TEXT} fontSize={13} textAnchor="middle">K</text>
      <text x={224} y={66} fill={TEXT} fontSize={13} textAnchor="end">A</text>
      <text x={168} y={84} fill={MUTED} fontSize={10} textAnchor="middle">真空</text>
      {/* 窗口（斜装）与三束可见光 P、Q、R */}
      <g transform="rotate(-15 250 26)">
        <rect x={243} y={10} width={14} height={32} fill={CARD} stroke={STROKE} strokeWidth={1.4} />
      </g>
      <line x1={296} y1={6} x2={112} y2={56} stroke={ACC} strokeWidth={1.6} />
      <Arrow x={112} y={56} deg={164.8} color={ACC} s={4} />
      <line x1={304} y1={22} x2={120} y2={72} stroke={ACC} strokeWidth={1.6} />
      <Arrow x={120} y={72} deg={164.8} color={ACC} s={4} />
      <text x={306} y={18} fill={TEXT} fontSize={11} textAnchor="end">光束</text>
      <text x={264} y={52} fill={TEXT} fontSize={11}>窗口</text>
      {/* 阴极 K 引线与 A 引线、微安表 μA */}
      <polyline points="52,62 26,62 26,250" fill="none" stroke={STROKE} strokeWidth={1.4} />
      <polyline points="252,62 282,62 282,86" fill="none" stroke={STROKE} strokeWidth={1.4} />
      <circle cx={282} cy={101} r={15} fill={CARD} stroke={STROKE} strokeWidth={1.4} />
      <text x={282} y={106} fill={TEXT} fontSize={13} textAnchor="middle">μA</text>
      <line x1={282} y1={116} x2={282} y2={150} stroke={STROKE} strokeWidth={1.4} />
      {/* 电压表 V 支路 */}
      <line x1={26} y1={150} x2={83} y2={150} stroke={STROKE} strokeWidth={1.4} />
      <circle cx={98} cy={150} r={15} fill={CARD} stroke={STROKE} strokeWidth={1.4} />
      <text x={98} y={155} fill={TEXT} fontSize={14} textAnchor="middle">V</text>
      <line x1={113} y1={150} x2={282} y2={150} stroke={STROKE} strokeWidth={1.4} />
      <circle cx={26} cy={150} r={2.6} fill={STROKE} />
      <circle cx={204} cy={150} r={2.6} fill={STROKE} />
      <circle cx={282} cy={150} r={2.6} fill={STROKE} />
      {/* 滑动变阻器（分压）及滑片引线 */}
      <polyline points="204,150 204,166 160,166 160,176" fill="none" stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={160} y={179} deg={90} color={STROKE} s={4.2} />
      <rect x={96} y={180} width={128} height={14} fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.5} />
      <polyline points="96,187 60,187 60,250" fill="none" stroke={STROKE} strokeWidth={1.4} />
      <polyline points="224,187 250,187 250,250" fill="none" stroke={STROKE} strokeWidth={1.4} />
      <circle cx={60} cy={250} r={2.6} fill={STROKE} />
      {/* 电源、开关与底边回路 */}
      <line x1={26} y1={250} x2={120} y2={250} stroke={STROKE} strokeWidth={1.4} />
      <line x1={120} y1={239} x2={120} y2={261} stroke={STROKE} strokeWidth={2.4} />
      <line x1={131} y1={244} x2={131} y2={256} stroke={STROKE} strokeWidth={2.4} />
      <line x1={131} y1={250} x2={186} y2={250} stroke={STROKE} strokeWidth={1.4} />
      <circle cx={190} cy={250} r={3.6} fill={CARD} stroke={STROKE} strokeWidth={1.4} />
      <line x1={193} y1={248} x2={218} y2={235} stroke={STROKE} strokeWidth={1.6} />
      <line x1={226} y1={250} x2={250} y2={250} stroke={STROKE} strokeWidth={1.4} />
      <text x={160} y={282} fill={TEXT} fontSize={11} fontWeight={600} textAnchor="middle">图 1</text>
    </g>
    {/* 图 2：P、Q、R 三束光的 I-U 图像，Q 遏止电压最大、P 饱和电流最大，P 与 Q 交于 M 点 */}
    <g transform="translate(318, 22)">
      <line x1={10} y1={196} x2={232} y2={196} stroke={STROKE} strokeWidth={1.5} />
      <Arrow x={238} y={196} deg={0} color={STROKE} s={4.2} />
      <line x1={92} y1={196} x2={92} y2={34} stroke={STROKE} strokeWidth={1.5} />
      <Arrow x={92} y={30} deg={-90} color={STROKE} s={4.2} />
      <text x={100} y={214} fill={TEXT} fontSize={13} fontStyle="italic">O</text>
      <text x={232} y={222} fill={TEXT} fontSize={13} fontStyle="italic">U</text>
      <text x={72} y={42} fill={TEXT} fontSize={13} fontStyle="italic">I</text>
      <path
        d="M 22 196 C 40 180 60 160 84 136 C 98 120 112 112 134 112 C 160 112 194 112 222 112"
        fill="none"
        stroke={SUB}
        strokeWidth={1.8}
      />
      <path
        d="M 52 196 C 64 180 74 166 84 136 C 96 104 106 84 128 74 C 148 66 180 64 222 64"
        fill="none"
        stroke={SUB}
        strokeWidth={1.8}
      />
      <path
        d="M 70 196 C 86 190 104 180 128 168 C 148 158 180 156 222 156"
        fill="none"
        stroke={SUB}
        strokeWidth={1.8}
      />
      <circle cx={84} cy={136} r={2.6} fill={STROKE} />
      <text x={76} y={130} fill={TEXT} fontSize={13} fontStyle="italic" textAnchor="end">M</text>
      <text x={228} y={108} fill={TEXT} fontSize={13} fontStyle="italic">Q</text>
      <text x={228} y={60} fill={TEXT} fontSize={13} fontStyle="italic">P</text>
      <text x={228} y={152} fill={TEXT} fontSize={13} fontStyle="italic">R</text>
      <text x={120} y={252} fill={TEXT} fontSize={11} fontWeight={600} textAnchor="middle">图 2</text>
    </g>
  </Frame>
)

/** 2025 1月浙江第 12 题：双介质两波源与振动图像 */
export const Prob2025Zhejiang0112Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={420} h={135} title="2025 1月浙江第 12 题题干示意图">
    <g transform="translate(18, 42)">
      <line x1={12} y1={32} x2={196} y2={32} stroke={STROKE} strokeWidth={1.5} />
      <Arrow x={200} y={32} deg={0} s={3.5} />
      {[0, 4, 6, 8.4, 12].map((v) => {
        const px = 20 + v * 13
        return (
          <g key={v}>
            <circle cx={px} cy={32} r={2.5} fill={v === 0 || v === 12 ? ACC : STROKE} />
            <text x={px} y={50} fill={TEXT} fontSize={9} textAnchor="middle">{v}</text>
          </g>
        )
      })}
      <text x={20} y={18} fill={TEXT} fontSize={10} textAnchor="middle">S₁</text>
      <text x={176} y={18} fill={TEXT} fontSize={10} textAnchor="middle">S₂</text>
      <text x={106} y={76} fill={TEXT} fontSize={10} fontWeight={600} textAnchor="middle">图 1</text>
    </g>
    <g transform="translate(242, 16)">
      <line x1={18} y1={52} x2={148} y2={52} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={152} y={52} deg={0} s={3.2} />
      <line x1={18} y1={96} x2={18} y2={12} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={18} y={8} deg={-90} s={3.2} />
      <path d="M 18 52 Q 33 10 48 52 T 78 52 T 108 52 T 138 52" fill="none" stroke={ACC} strokeWidth={1.8} />
      <text x={12} y={24} fill={TEXT} fontSize={9} textAnchor="end">5</text>
      <text x={12} y={86} fill={TEXT} fontSize={9} textAnchor="end">−5</text>
      <text x={78} y={66} fill={TEXT} fontSize={9} textAnchor="middle">2</text>
      <text x={138} y={66} fill={TEXT} fontSize={9} textAnchor="middle">4</text>
      <text x={82} y={110} fill={TEXT} fontSize={10} fontWeight={600} textAnchor="middle">图 2</text>
    </g>
  </Frame>
)

/** 2025 1月浙江第 13 题：圆形变化磁场与 B-t 图像 */
export const Prob2025Zhejiang0113Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={380} h={160} title="2025 1月浙江第 13 题题干示意图">
    <g transform="translate(28, 12)">
      <circle cx={72} cy={68} r={54} fill="none" stroke={STROKE} strokeWidth={1.6} />
      <circle cx={72} cy={68} r={28} fill={FILL_A} fillOpacity={0.35} stroke={DASH} strokeWidth={1.3} strokeDasharray="3 2" />
      <circle cx={72} cy={110} r={14} fill="none" stroke={ACC} strokeWidth={1.5} />
      <line x1={18} y1={14} x2={18} y2={122} stroke={STROKE} strokeWidth={1.6} />
      <text x={70} y={70} fill={TEXT} fontSize={10} fontStyle="italic">O</text>
      <text x={12} y={18} fill={TEXT} fontSize={10} fontStyle="italic">D</text>
      <text x={12} y={128} fill={TEXT} fontSize={10} fontStyle="italic">C</text>
      <text x={112} y={66} fill={TEXT} fontSize={10}>I</text>
      <text x={72} y={114} fill={TEXT} fontSize={9} textAnchor="middle">II</text>
      <text x={72} y={140} fill={TEXT} fontSize={10} fontWeight={600} textAnchor="middle">图 1</text>
    </g>
    <g transform="translate(198, 22)">
      <line x1={18} y1={62} x2={150} y2={62} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={154} y={62} deg={0} s={3.5} />
      <line x1={18} y1={112} x2={18} y2={12} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={18} y={8} deg={-90} s={3.5} />
      <polyline points="18,62 58,24 98,100 138,62" fill="none" stroke={FORCE} strokeWidth={2} />
      <text x={6} y={28} fill={TEXT} fontSize={9}>B₀</text>
      <text x={0} y={104} fill={TEXT} fontSize={9}>−B₀</text>
      <text x={58} y={76} fill={TEXT} fontSize={9} textAnchor="middle">t₀</text>
      <text x={98} y={56} fill={TEXT} fontSize={9} textAnchor="middle">2t₀</text>
      <text x={138} y={76} fill={TEXT} fontSize={9} textAnchor="middle">3t₀</text>
      <text x={82} y={128} fill={TEXT} fontSize={10} fontWeight={600} textAnchor="middle">图 2</text>
    </g>
  </Frame>
)

/** 2025 1月浙江第 14 题：气垫导轨双光电门与游标卡尺 */
export const Prob2025Zhejiang0114Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={420} h={130} title="2025 1月浙江第 14 题题干示意图">
    <g transform="translate(18, 24)">
      <rect x={18} y={56} width={170} height={10} fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.5} />
      <rect x={138} y={40} width={28} height={16} fill={FILL_A} stroke={STROKE} strokeWidth={1.3} />
      <rect x={54} y={32} width={6} height={24} fill={CARD} stroke={STROKE} strokeWidth={1.2} />
      <rect x={110} y={32} width={6} height={24} fill={CARD} stroke={STROKE} strokeWidth={1.2} />
      <text x={56} y={24} fill={TEXT} fontSize={9} textAnchor="middle">光电门2</text>
      <text x={112} y={24} fill={TEXT} fontSize={9} textAnchor="middle">光电门1</text>
      <text x={100} y={92} fill={TEXT} fontSize={10} fontWeight={600} textAnchor="middle">气垫导轨</text>
    </g>
    <g transform="translate(232, 28)">
      <rect x={10} y={10} width={144} height={28} fill={CARD} stroke={STROKE} strokeWidth={1.4} />
      {[0, 1, 2, 3].map((cm) => (
        <g key={cm}>
          <line x1={22 + cm * 36} y1={10} x2={22 + cm * 36} y2={26} stroke={STROKE} strokeWidth={1.3} />
          <text x={22 + cm * 36} y={34} fill={TEXT} fontSize={9} textAnchor="middle">{cm}</text>
        </g>
      ))}
      <rect x={58} y={38} width={76} height={20} fill={FILL_SOFT} stroke={STROKE} strokeWidth={1.3} />
      <text x={58} y={53} fill={TEXT} fontSize={9} textAnchor="middle">0</text>
      <text x={96} y={53} fill={TEXT} fontSize={9} textAnchor="middle">10</text>
      <text x={130} y={53} fill={TEXT} fontSize={9} textAnchor="middle">20</text>
      <text x={82} y={84} fill={TEXT} fontSize={10} fontWeight={600} textAnchor="middle">游标卡尺（10.00 mm）</text>
    </g>
  </Frame>
)

/** 2025 1月浙江第 15 题：楞次定律实验简图 */
export const Prob2025Zhejiang0115Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={280} h={140} title="2025 1月浙江第 15 题题干示意图" maxW="max-w-[300px]">
    <rect x={36} y={34} width={78} height={64} rx={6} fill={FILL_SOFT} stroke={STROKE} strokeWidth={1.5} />
    <line x1={75} y1={72} x2={52} y2={48} stroke={FORCE} strokeWidth={1.8} />
    <text x={75} y={88} fill={TEXT} fontSize={10} textAnchor="middle">G（左偏）</text>
    <rect x={166} y={24} width={20} height={42} fill={FILL_A} stroke={STROKE} strokeWidth={1.4} />
    <rect x={166} y={46} width={20} height={20} fill={FORCE} stroke={STROKE} strokeWidth={1.4} />
    <text x={176} y={40} fill={TEXT} fontSize={10} textAnchor="middle">S</text>
    <text x={176} y={60} fill={CARD} fontSize={10} textAnchor="middle">N</text>
    <rect x={156} y={86} width={40} height={36} fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.5} />
    <line x1={114} y1={84} x2={156} y2={98} stroke={STROKE} strokeWidth={1.3} />
    <line x1={114} y1={90} x2={156} y2={114} stroke={STROKE} strokeWidth={1.3} />
  </Frame>
)

/** 2025 1月浙江第 16 题：热敏电阻分压测量电路 */
export const Prob2025Zhejiang0116Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={300} h={150} title="2025 1月浙江第 16 题题干示意图" maxW="max-w-[320px]">
    <rect x={44} y={24} width={212} height={96} fill="none" stroke={STROKE} strokeWidth={1.5} />
    <rect x={76} y={18} width={34} height={12} fill={CARD} stroke={STROKE} strokeWidth={1.4} />
    <text x={93} y={14} fill={TEXT} fontSize={10} textAnchor="middle">R₁</text>
    <rect x={178} y={18} width={36} height={12} fill={FILL_B} stroke={STROKE} strokeWidth={1.4} />
    <text x={196} y={14} fill={TEXT} fontSize={10} textAnchor="middle">Rₜ</text>
    <circle cx={142} cy={58} r={11} fill={CARD} stroke={STROKE} strokeWidth={1.4} />
    <text x={142} y={62} fill={TEXT} fontSize={10} textAnchor="middle">V</text>
    <text x={180} y={64} fill={TEXT} fontSize={10}>S₂</text>
    <rect x={118} y={84} width={54} height={10} fill={CARD} stroke={STROKE} strokeWidth={1.3} />
    <text x={145} y={108} fill={TEXT} fontSize={10} textAnchor="middle">R</text>
    <text x={108} y={136} fill={TEXT} fontSize={10} textAnchor="middle">E, r</text>
    <text x={200} y={136} fill={TEXT} fontSize={10} textAnchor="middle">S₁</text>
  </Frame>
)

/** 2025 1月浙江第 17 题：带吸管的密闭玻璃瓶 */
export const Prob2025Zhejiang0117Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={260} h={170} title="2025 1月浙江第 17 题题干示意图" maxW="max-w-[280px]">
    <path d="M 106 38 L 106 62 L 76 78 L 76 150 L 184 150 L 184 78 L 154 62 L 154 38" fill={CARD} stroke={STROKE} strokeWidth={1.8} />
    <rect x={77} y={118} width={106} height={31} fill={FILL_A} />
    <rect x={107} y={32} width={46} height={12} fill={FILL_PLATE} stroke={STROKE} strokeWidth={1.4} />
    <rect x={140} y={18} width={8} height={116} fill={CARD} stroke={STROKE} strokeWidth={1.4} />
    <rect x={141} y={76} width={6} height={57} fill={FILL_A} />
    <line x1={194} y1={76} x2={194} y2={118} stroke={SUB} strokeWidth={1.2} />
    <Arrow x={194} y={76} deg={-90} color={SUB} s={3} />
    <Arrow x={194} y={118} deg={90} color={SUB} s={3} />
    <text x={202} y={102} fill={TEXT} fontSize={11} fontStyle="italic">h</text>
  </Frame>
)

/** 2025 1月浙江第 18 题：斜面+圆环+斜轨 EF+高台 GHI */
export const Prob2025Zhejiang0118Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={440} h={150} title="2025 1月浙江第 18 题题干示意图">
    <line x1={26} y1={32} x2={112} y2={112} stroke={STROKE} strokeWidth={2} />
    <line x1={112} y1={112} x2={212} y2={112} stroke={STROKE} strokeWidth={2} />
    <circle cx={154} cy={80} r={32} fill="none" stroke={STROKE} strokeWidth={1.8} />
    <line x1={212} y1={112} x2={282} y2={68} stroke={FORCE} strokeWidth={2.5} />
    <Ground x1={324} x2={416} y={68} />
    <text x={36} y={26} fill={TEXT} fontSize={10} fontStyle="italic">A</text>
    <text x={108} y={126} fill={TEXT} fontSize={10} fontStyle="italic">B</text>
    <text x={154} y={126} fill={TEXT} fontSize={10} fontStyle="italic" textAnchor="middle">C(C&apos;)</text>
    <text x={154} y={42} fill={TEXT} fontSize={10} fontStyle="italic" textAnchor="middle">D</text>
    <text x={212} y={126} fill={TEXT} fontSize={10} fontStyle="italic">E</text>
    <text x={282} y={60} fill={TEXT} fontSize={10} fontStyle="italic">F</text>
    <text x={328} y={60} fill={TEXT} fontSize={10} fontStyle="italic">G</text>
    <text x={368} y={60} fill={TEXT} fontSize={10} fontStyle="italic">H</text>
    <text x={402} y={60} fill={TEXT} fontSize={10} fontStyle="italic">I</text>
    <text x={256} y={108} fill={TEXT} fontSize={10}>37°</text>
  </Frame>
)

/** 2025 1月浙江第 19 题：恒流源菱形正方形线框出磁场 */
export const Prob2025Zhejiang0119Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={320} h={170} title="2025 1月浙江第 19 题题干示意图" maxW="max-w-[340px]">
    {[48, 80, 112, 144].map((x) =>
      [34, 66, 98, 130].map((y) => (
        <text key={`x-${x}-${y}`} x={x} y={y} fill={FIELD} fontSize={12} textAnchor="middle">×</text>
      ))
    )}
    <line x1={164} y1={18} x2={164} y2={152} stroke={DASH} strokeWidth={1.4} strokeDasharray="4 3" />
    <line x1={164} y1={84} x2={288} y2={84} stroke={STROKE} strokeWidth={1.4} />
    <Arrow x={292} y={84} deg={0} s={3.8} />
    <polygon points="164,26 222,84 164,142 106,84" fill="none" stroke={ACC} strokeWidth={2.2} />
    <text x={170} y={24} fill={TEXT} fontSize={10} fontStyle="italic">C</text>
    <text x={170} y={150} fill={TEXT} fontSize={10} fontStyle="italic">D</text>
    <text x={152} y={96} fill={TEXT} fontSize={10} fontStyle="italic">O</text>
    <text x={286} y={98} fill={TEXT} fontSize={11} fontStyle="italic">x</text>
  </Frame>
)

/** 2025 1月浙江第 20 题：14C 质谱仪与 U-百分比能谱曲线 */
export const Prob2025Zhejiang0120Diagram: React.FC<ProblemDiagramProps> = () => (
  <Frame w={440} h={160} title="2025 1月浙江第 20 题题干示意图">
    {/* 图 1 简图 */}
    <g transform="translate(18, 16)">
      <rect x={22} y={32} width={52} height={24} rx={3} fill={FILL_SOFT} stroke={STROKE} strokeWidth={1.4} />
      <text x={48} y={48} fill={TEXT} fontSize={9} textAnchor="middle">磁体-I</text>
      <path d="M 104 34 L 138 34 A 34 34 0 0 1 172 68" fill="none" stroke={FIELD} strokeWidth={6} />
      <text x={148} y={26} fill={TEXT} fontSize={9} textAnchor="middle">磁体-II (B, R)</text>
      <rect x={118} y={84} width={60} height={22} fill={FILL_A} stroke={STROKE} strokeWidth={1.3} />
      <text x={148} y={99} fill={TEXT} fontSize={9} textAnchor="middle">ESA-II (d, L)</text>
      <line x1={74} y1={44} x2={104} y2={44} stroke={ACC} strokeWidth={1.4} />
      <text x={96} y={132} fill={TEXT} fontSize={10} fontWeight={600} textAnchor="middle">图 1</text>
    </g>
    {/* 图 2 双峰图 */}
    <g transform="translate(236, 18)">
      <line x1={26} y1={108} x2={180} y2={108} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={184} y={108} deg={0} s={3.2} />
      <line x1={26} y1={108} x2={26} y2={14} stroke={STROKE} strokeWidth={1.4} />
      <Arrow x={26} y={10} deg={-90} s={3.2} />
      <line x1={104} y1={108} x2={104} y2={62} stroke={DASH} strokeWidth={1.5} />
      <line x1={142} y1={108} x2={142} y2={24} stroke={ACC} strokeWidth={2} />
      <text x={104} y={120} fill={TEXT} fontSize={8} textAnchor="middle">1.78</text>
      <text x={142} y={120} fill={TEXT} fontSize={8} textAnchor="middle">1.93</text>
      <text x={104} y={134} fill={TEXT} fontSize={10} fontWeight={600} textAnchor="middle">图 2（U / 10⁶ V）</text>
    </g>
  </Frame>
)
