import { useId, type PointerEvent as ReactPointerEvent } from 'react'
import { Ball, DragHandle } from '@/components/Physics'
import { CANVAS_COLORS, SCENE_COLORS, STROKE, WAVE_COLORS } from '@/theme/physics'
import type { ProbeSuperpositionResult, WavefrontIntersection } from '@/physics/wave'
import type { InterferenceHyperbola } from '../hooks/useWaveInterferencePhysics'

interface WaveInterferenceSceneProps {
  font: (base: number) => number
  viewMode: number
  phaseMode: number
  chartMode: number
  a: number
  a_cm: number
  lambda: number
  lambda_cm: number
  showNodes: boolean
  showProbe: boolean
  fieldBoundsDesign: { x: number; y: number; width: number; height: number }
  p1: { px: number; py: number }
  p2: { px: number; py: number }
  probeDesign: { px: number; py: number }
  screenX: number
  probeResult: ProbeSuperpositionResult
  hyperbolas: InterferenceHyperbola[]
  wavefrontData: {
    crests1Px: number[]
    troughs1Px: number[]
    crests2Px: number[]
    troughs2Px: number[]
    intersectionsDesign: { px: number; py: number; kind: WavefrontIntersection['kind'] }[]
  }
  onProbePointerDown: (e: ReactPointerEvent<SVGGElement>) => void
}

const CENTER_DESIGN_X = 210
const CENTER_DESIGN_Y = 325

function formatConditionLabel(cond: ProbeSuperpositionResult['condition']): string {
  switch (cond) {
    case 'constructive':
      return '加强点'
    case 'destructive':
      return '减弱点'
    case 'incoherent':
      return '非相干'
    default:
      return '中间态'
  }
}

export function WaveInterferenceScene({
  font,
  viewMode,
  phaseMode,
  chartMode,
  a,
  a_cm,
  lambda,
  lambda_cm,
  showNodes,
  showProbe,
  fieldBoundsDesign,
  p1,
  p2,
  probeDesign,
  screenX,
  probeResult,
  hyperbolas,
  wavefrontData,
  onProbePointerDown,
}: WaveInterferenceSceneProps) {
  const clipId = useId()
  const fieldTop = fieldBoundsDesign.y
  const fieldBottom = fieldBoundsDesign.y + fieldBoundsDesign.height

  // 确保最小源间距 a = 4 cm 时 S₁（上）与 S₂（下）文字标签不重叠
  const sepPx = p2.py - p1.py
  const sourceLabelNudge = sepPx < 22 ? (22 - sepPx) / 2 : 0

  const ringOpacity = viewMode === 1 ? 0.72 : 0.42
  const deltaRatio = lambda > 0 ? Math.abs(probeResult.delta) / lambda : 0

  const topStatusText = showProbe
    ? `δ = ${(Math.abs(probeResult.delta) * 100).toFixed(1)} cm (${deltaRatio.toFixed(2)}λ) · ${formatConditionLabel(probeResult.condition)}`
    : `${probeResult.isCoherent ? (phaseMode === 1 ? '反相相干双源' : '同相相干双源') : '非相干双源'} · 波的干涉`

  const probeLabelX = probeDesign.px > 345 ? probeDesign.px - 14 : probeDesign.px + 12
  const probeLabelAnchor = probeDesign.px > 345 ? 'end' : 'start'
  const probeLabelY = probeDesign.py < fieldTop + 26 ? probeDesign.py + 16 : probeDesign.py - 10

  return (
    <>
      <defs>
        <clipPath id={clipId}>
          <rect
            x={fieldBoundsDesign.x}
            y={fieldTop}
            width={fieldBoundsDesign.width}
            height={fieldBoundsDesign.height}
          />
        </clipPath>
      </defs>

      {/* 波场边框 */}
      <rect
        x={fieldBoundsDesign.x}
        y={fieldTop}
        width={fieldBoundsDesign.width}
        height={fieldBoundsDesign.height}
        fill="none"
        stroke={CANVAS_COLORS.grid}
        strokeWidth={STROKE.grid}
      />

      {/* 裁剪区域内部：波峰波谷圆、交点、双曲线、测距线 */}
      <g clipPath={`url(#${clipId})`}>
        {/* 1. 同心波峰（实线）与波谷（虚线）圆 */}
        {viewMode !== 0 && (
          <g opacity={ringOpacity}>
            {wavefrontData.crests1Px.map((rPx, idx) => (
              <circle
                key={`c1-${idx}`}
                cx={p1.px}
                cy={p1.py}
                r={rPx}
                fill="none"
                stroke={WAVE_COLORS.waveform}
                strokeWidth={1.3}
              />
            ))}
            {wavefrontData.troughs1Px.map((rPx, idx) => (
              <circle
                key={`t1-${idx}`}
                cx={p1.px}
                cy={p1.py}
                r={rPx}
                fill="none"
                stroke={WAVE_COLORS.waveform}
                strokeWidth={1.2}
                strokeDasharray="5 4"
              />
            ))}
            {wavefrontData.crests2Px.map((rPx, idx) => (
              <circle
                key={`c2-${idx}`}
                cx={p2.px}
                cy={p2.py}
                r={rPx}
                fill="none"
                stroke={WAVE_COLORS.waveformB}
                strokeWidth={1.3}
              />
            ))}
            {wavefrontData.troughs2Px.map((rPx, idx) => (
              <circle
                key={`t2-${idx}`}
                cx={p2.px}
                cy={p2.py}
                r={rPx}
                fill="none"
                stroke={WAVE_COLORS.waveformB}
                strokeWidth={1.2}
                strokeDasharray="5 4"
              />
            ))}
          </g>
        )}

        {/* 2. 全阶加强/减弱双曲线 */}
        {showNodes && probeResult.isCoherent && (
          <g opacity={0.85}>
            {hyperbolas.map((h, idx) => (
              <path
                key={`hyp-${idx}`}
                d={h.pathD}
                stroke={h.kind === 'constructive' ? WAVE_COLORS.antinodePoint : WAVE_COLORS.nodePoint}
                strokeWidth={h.isCentral ? 2 : STROKE.annotation}
                strokeDasharray={h.kind === 'constructive' ? '6 4' : '3 3'}
                opacity={h.isCentral ? 0.9 : 0.62}
                fill="none"
              />
            ))}
          </g>
        )}

        {/* 3. 纯波峰波谷视图下的交点标示（峰+峰实橙 / 谷+谷空橙 / 峰+谷暗叉） */}
        {viewMode === 1 && (
          <g>
            {wavefrontData.intersectionsDesign.map((pt, idx) => {
              if (pt.kind === 'crest-crest') {
                return (
                  <circle
                    key={`int-${idx}`}
                    cx={pt.px}
                    cy={pt.py}
                    r={3.2}
                    fill={WAVE_COLORS.antinodePoint}
                    stroke={CANVAS_COLORS.white}
                    strokeWidth={0.8}
                  />
                )
              }
              if (pt.kind === 'trough-trough') {
                return (
                  <circle
                    key={`int-${idx}`}
                    cx={pt.px}
                    cy={pt.py}
                    r={3.2}
                    fill={CANVAS_COLORS.white}
                    stroke={WAVE_COLORS.antinodePoint}
                    strokeWidth={1.5}
                  />
                )
              }
              const s = 2.6
              return (
                <path
                  key={`int-${idx}`}
                  d={`M ${(pt.px - s).toFixed(1)},${(pt.py - s).toFixed(1)} L ${(pt.px + s).toFixed(1)},${(pt.py + s).toFixed(1)} M ${(pt.px - s).toFixed(1)},${(pt.py + s).toFixed(1)} L ${(pt.px + s).toFixed(1)},${(pt.py - s).toFixed(1)}`}
                  stroke={WAVE_COLORS.nodePoint}
                  strokeWidth={1.4}
                  strokeLinecap="round"
                />
              )
            })}
          </g>
        )}

        {/* 4. S₁S₂ 连线加强/减弱点标记 */}
        {showNodes && probeResult.isCoherent && (
          <g>
            <line
              x1={p1.px}
              y1={p1.py}
              x2={p2.px}
              y2={p2.py}
              stroke={CANVAS_COLORS.axis}
              strokeWidth={1}
              strokeDasharray="2 2"
            />
            {hyperbolas.map((h, idx) => (
              <circle
                key={`line-pt-${idx}`}
                cx={h.linePointDesign.px}
                cy={h.linePointDesign.py}
                r={h.kind === 'constructive' ? 3 : 2.5}
                fill={h.kind === 'constructive' ? WAVE_COLORS.antinodePoint : CANVAS_COLORS.white}
                stroke={h.kind === 'constructive' ? CANVAS_COLORS.white : WAVE_COLORS.nodePoint}
                strokeWidth={1.2}
              />
            ))}
          </g>
        )}

        {/* 5. 探针 P 到双源测距线 */}
        {showProbe && (
          <g opacity={0.85}>
            <line
              x1={p1.px}
              y1={p1.py}
              x2={probeDesign.px}
              y2={probeDesign.py}
              stroke={WAVE_COLORS.waveform}
              strokeWidth={STROKE.annotation}
              strokeDasharray="4 3"
            />
            <line
              x1={p2.px}
              y1={p2.py}
              x2={probeDesign.px}
              y2={probeDesign.py}
              stroke={WAVE_COLORS.waveformB}
              strokeWidth={STROKE.annotation}
              strokeDasharray="4 3"
            />
          </g>
        )}
      </g>

      {/* 双波源实体与左侧避让标签 */}
      <Ball cx={p1.px} cy={p1.py} r={7} type="oscillatorMetal" stroke={WAVE_COLORS.waveform} strokeWidth={2.2} />
      <Ball cx={p2.px} cy={p2.py} r={7} type="oscillatorMetal" stroke={WAVE_COLORS.waveformB} strokeWidth={2.2} />
      <text
        x={p1.px - 12}
        y={p1.py + 4 - sourceLabelNudge}
        textAnchor="end"
        fill={WAVE_COLORS.waveform}
        stroke={CANVAS_COLORS.white}
        strokeWidth={3}
        paintOrder="stroke"
        fontSize={font(10)}
        fontWeight="bold"
      >
        S₁
      </text>
      <text
        x={p2.px - 12}
        y={p2.py + 4 + sourceLabelNudge}
        textAnchor="end"
        fill={WAVE_COLORS.waveformB}
        stroke={CANVAS_COLORS.white}
        strokeWidth={3}
        paintOrder="stroke"
        fontSize={font(10)}
        fontWeight="bold"
      >
        S₂
      </text>

      {/* 可拖拽探测质点 P */}
      {showProbe && (
        <g>
          <DragHandle
            cx={probeDesign.px}
            cy={probeDesign.py}
            color={WAVE_COLORS.amplitude}
            cursor="move"
            showPulse
            onPointerDown={onProbePointerDown}
          />
          <text
            x={probeLabelX}
            y={probeLabelY}
            textAnchor={probeLabelAnchor}
            fill={WAVE_COLORS.amplitude}
            stroke={CANVAS_COLORS.white}
            strokeWidth={3}
            paintOrder="stroke"
            fontSize={font(11)}
            fontWeight="bold"
          >
            P
          </text>
        </g>
      )}

      {/* 屏强分布模式下显示接收屏参照线 */}
      {chartMode === 1 && (
        <>
          <line
            x1={screenX}
            y1={fieldTop + 6}
            x2={screenX}
            y2={fieldBottom - 6}
            stroke={SCENE_COLORS.optical.screenStroke}
            strokeWidth={STROKE.annotation}
            strokeDasharray="4 3"
          />
          <text
            x={screenX + 14}
            y={CENTER_DESIGN_Y}
            fill={CANVAS_COLORS.labelTextLight}
            fontSize={font(9)}
            writingMode="vertical-rl"
            textAnchor="middle"
          >
            接收屏
          </text>
        </>
      )}

      {/* 顶部与底部状态行 */}
      <text
        x={CENTER_DESIGN_X}
        y={22}
        textAnchor="middle"
        fill={CANVAS_COLORS.labelText}
        fontSize={font(10)}
        fontWeight="bold"
      >
        {topStatusText}
      </text>
      <text
        x={CENTER_DESIGN_X}
        y={636}
        textAnchor="middle"
        fill={CANVAS_COLORS.labelTextLight}
        fontSize={font(10)}
      >
        {`a = ${a_cm.toFixed(1)} cm · λ = ${lambda_cm.toFixed(1)} cm · a/λ = ${(a / Math.max(lambda, 1e-9)).toFixed(2)}`}
      </text>
    </>
  )
}
