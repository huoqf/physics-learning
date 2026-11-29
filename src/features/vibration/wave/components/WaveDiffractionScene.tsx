import { useId } from 'react'
import { CANVAS_COLORS, SCENE_COLORS, STROKE, WAVE_COLORS, withAlpha } from '@/theme/physics'
import type { DiffractionRegimeInfo } from '@/physics/wave'

interface WaveDiffractionSceneProps {
  font: (base: number) => number
  mode: 0 | 1
  d_cm: number
  lambda_cm: number
  ratio: number
  showShadow: boolean
  showLambdaMark: boolean
  regime: DiffractionRegimeInfo
  fieldBoundsDesign: { x: number; y: number; width: number; height: number }
  slitDesignX: number
  slitTopY: number
  slitBottomY: number
  screenX: number
  lambdaBefore: { x1: number; x2: number; y: number }
  lambdaAfter: { x1: number; x2: number; y: number }
}

const BARRIER_HALF_W = 8
const CENTER_DESIGN_X = 210
const CENTER_DESIGN_Y = 325

export function WaveDiffractionScene({
  font,
  mode,
  d_cm,
  lambda_cm,
  ratio,
  showShadow,
  showLambdaMark,
  regime,
  fieldBoundsDesign,
  slitDesignX,
  slitTopY,
  slitBottomY,
  screenX,
  lambdaBefore,
  lambdaAfter,
}: WaveDiffractionSceneProps) {
  const barrierGradId = useId()
  const fieldTop = fieldBoundsDesign.y
  const fieldBottom = fieldBoundsDesign.y + fieldBoundsDesign.height
  const barrierRightX = slitDesignX + BARRIER_HALF_W
  const shadowWidth = Math.max(0, screenX - barrierRightX)
  const shadowColor = withAlpha(CANVAS_COLORS.axis, 0.22)
  const obstacleHeight = Math.max(4, slitBottomY - slitTopY)

  return (
    <>
      <defs>
        <linearGradient id={barrierGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={SCENE_COLORS.materials.castIronGrad[0]} />
          <stop offset="33%" stopColor={SCENE_COLORS.materials.castIronGrad[1]} />
          <stop offset="67%" stopColor={SCENE_COLORS.materials.castIronGrad[2]} />
          <stop offset="100%" stopColor={SCENE_COLORS.materials.castIronGrad[3]} />
        </linearGradient>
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

      {/* 几何阴影区参考（直线传播边界） */}
      {showShadow && mode === 0 && (
        <g>
          <rect
            x={barrierRightX}
            y={fieldTop}
            width={shadowWidth}
            height={Math.max(0, slitTopY - fieldTop)}
            fill={shadowColor}
          />
          <rect
            x={barrierRightX}
            y={slitBottomY}
            width={shadowWidth}
            height={Math.max(0, fieldBottom - slitBottomY)}
            fill={shadowColor}
          />
          <line
            x1={barrierRightX}
            y1={slitTopY}
            x2={screenX}
            y2={slitTopY}
            stroke={CANVAS_COLORS.labelTextLight}
            strokeWidth={STROKE.reference}
            strokeDasharray="4 4"
          />
          <line
            x1={barrierRightX}
            y1={slitBottomY}
            x2={screenX}
            y2={slitBottomY}
            stroke={CANVAS_COLORS.labelTextLight}
            strokeWidth={STROKE.reference}
            strokeDasharray="4 4"
          />
          <text
            x={(barrierRightX + screenX) / 2}
            y={fieldTop + 18}
            textAnchor="middle"
            fill={CANVAS_COLORS.labelTextLight}
            stroke={CANVAS_COLORS.white}
            strokeWidth={3}
            paintOrder="stroke"
            fontSize={font(9)}
          >
            几何阴影区
          </text>
        </g>
      )}

      {showShadow && mode === 1 && (
        <g>
          <rect
            x={barrierRightX}
            y={slitTopY}
            width={shadowWidth}
            height={obstacleHeight}
            fill={shadowColor}
          />
          <line
            x1={barrierRightX}
            y1={slitTopY}
            x2={screenX}
            y2={slitTopY}
            stroke={CANVAS_COLORS.labelTextLight}
            strokeWidth={STROKE.reference}
            strokeDasharray="4 4"
          />
          <line
            x1={barrierRightX}
            y1={slitBottomY}
            x2={screenX}
            y2={slitBottomY}
            stroke={CANVAS_COLORS.labelTextLight}
            strokeWidth={STROKE.reference}
            strokeDasharray="4 4"
          />
          <text
            x={(barrierRightX + screenX) / 2}
            y={obstacleHeight >= 30 ? CENTER_DESIGN_Y + 4 : slitTopY - 8}
            textAnchor="middle"
            fill={CANVAS_COLORS.labelTextLight}
            stroke={CANVAS_COLORS.white}
            strokeWidth={3}
            paintOrder="stroke"
            fontSize={font(9)}
          >
            几何阴影区
          </text>
        </g>
      )}

      {/* 挡板 / 障碍物实体 */}
      {mode === 0 ? (
        <>
          <rect
            x={slitDesignX - BARRIER_HALF_W}
            y={fieldTop}
            width={BARRIER_HALF_W * 2}
            height={Math.max(0, slitTopY - fieldTop)}
            fill={`url(#${barrierGradId})`}
            stroke={SCENE_COLORS.optical.screenStroke}
            strokeWidth={STROKE.objectThin}
            rx={2}
          />
          <rect
            x={slitDesignX - BARRIER_HALF_W}
            y={slitBottomY}
            width={BARRIER_HALF_W * 2}
            height={Math.max(0, fieldBottom - slitBottomY)}
            fill={`url(#${barrierGradId})`}
            stroke={SCENE_COLORS.optical.screenStroke}
            strokeWidth={STROKE.objectThin}
            rx={2}
          />
        </>
      ) : (
        <rect
          x={slitDesignX - BARRIER_HALF_W}
          y={slitTopY}
          width={BARRIER_HALF_W * 2}
          height={obstacleHeight}
          fill={`url(#${barrierGradId})`}
          stroke={SCENE_COLORS.optical.screenStroke}
          strokeWidth={STROKE.objectThin}
          rx={2}
        />
      )}

      {/* 狭缝 / 障碍物宽度标注 */}
      <text
        x={slitDesignX - 14}
        y={mode === 0 ? slitTopY - 8 : CENTER_DESIGN_Y + 4}
        textAnchor="end"
        fill={CANVAS_COLORS.labelText}
        stroke={CANVAS_COLORS.white}
        strokeWidth={3}
        paintOrder="stroke"
        fontSize={font(10)}
        fontWeight="bold"
      >
        {`d = ${d_cm.toFixed(1)} cm`}
      </text>

      {/* 缝前/缝后波长标尺对照（证明衍射前后 λ 不变） */}
      {showLambdaMark && (
        <g>
          <line
            x1={lambdaBefore.x1}
            y1={lambdaBefore.y}
            x2={lambdaBefore.x2}
            y2={lambdaBefore.y}
            stroke={WAVE_COLORS.wavelength}
            strokeWidth={STROKE.vectorSub}
          />
          <line
            x1={lambdaBefore.x1}
            y1={lambdaBefore.y - 5}
            x2={lambdaBefore.x1}
            y2={lambdaBefore.y + 5}
            stroke={WAVE_COLORS.wavelength}
            strokeWidth={STROKE.objectThin}
          />
          <line
            x1={lambdaBefore.x2}
            y1={lambdaBefore.y - 5}
            x2={lambdaBefore.x2}
            y2={lambdaBefore.y + 5}
            stroke={WAVE_COLORS.wavelength}
            strokeWidth={STROKE.objectThin}
          />
          <text
            x={(lambdaBefore.x1 + lambdaBefore.x2) / 2}
            y={lambdaBefore.y - 8}
            textAnchor="middle"
            fill={WAVE_COLORS.wavelength}
            stroke={CANVAS_COLORS.white}
            strokeWidth={3}
            paintOrder="stroke"
            fontSize={font(9)}
            fontWeight="bold"
          >
            λ前
          </text>

          <line
            x1={lambdaAfter.x1}
            y1={lambdaAfter.y}
            x2={lambdaAfter.x2}
            y2={lambdaAfter.y}
            stroke={WAVE_COLORS.wavelength}
            strokeWidth={STROKE.vectorSub}
          />
          <line
            x1={lambdaAfter.x1}
            y1={lambdaAfter.y - 5}
            x2={lambdaAfter.x1}
            y2={lambdaAfter.y + 5}
            stroke={WAVE_COLORS.wavelength}
            strokeWidth={STROKE.objectThin}
          />
          <line
            x1={lambdaAfter.x2}
            y1={lambdaAfter.y - 5}
            x2={lambdaAfter.x2}
            y2={lambdaAfter.y + 5}
            stroke={WAVE_COLORS.wavelength}
            strokeWidth={STROKE.objectThin}
          />
          <text
            x={(lambdaAfter.x1 + lambdaAfter.x2) / 2}
            y={lambdaAfter.y - 8}
            textAnchor="middle"
            fill={WAVE_COLORS.wavelength}
            stroke={CANVAS_COLORS.white}
            strokeWidth={3}
            paintOrder="stroke"
            fontSize={font(9)}
            fontWeight="bold"
          >
            λ后
          </text>
        </g>
      )}

      {/* 接收屏 */}
      <line
        x1={screenX}
        y1={fieldTop + 4}
        x2={screenX}
        y2={fieldBottom - 4}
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

      {/* 顶部标题与底部参数状态 */}
      <text
        x={CENTER_DESIGN_X}
        y={22}
        textAnchor="middle"
        fill={CANVAS_COLORS.labelText}
        fontSize={font(10)}
        fontWeight="bold"
      >
        {`${mode === 0 ? '单缝衍射' : '障碍物衍射'} · ${regime.label}`}
      </text>
      <text
        x={CENTER_DESIGN_X}
        y={636}
        textAnchor="middle"
        fill={CANVAS_COLORS.labelTextLight}
        fontSize={font(10)}
      >
        {`d = ${d_cm.toFixed(1)} cm · λ = ${lambda_cm.toFixed(1)} cm · d/λ = ${ratio.toFixed(2)}`}
      </text>
    </>
  )
}
