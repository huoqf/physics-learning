import { useAnimationViewport, useCanvasViewport } from '@/hooks'
import { AnimationSvgCanvas } from '@/components/Layout'
import { useAnimationStore } from '@/stores'
import { useShallow } from 'zustand/react/shallow'
import { CANVAS_PRESETS } from '@/theme/spacing'
import { useWaveDiffractionPhysics } from './hooks/useWaveDiffractionPhysics'
import { WaveDiffractionScene } from './components/WaveDiffractionScene'

export default function WaveDiffractionAnimation() {
  const { params, time } = useAnimationStore(
    useShallow((s) => ({
      params: s.params,
      time: s.time,
    })),
  )

  const { containerRef, canvasSize, vp, preset } = useAnimationViewport({
    preset: CANVAS_PRESETS.splitH,
  })
  const { font, width: cssW, height: cssH } = canvasSize
  const { canvasRef, setupFrame } = useCanvasViewport({ vp, canvasSize })

  const state = useWaveDiffractionPhysics({
    params,
    time,
    vp,
    preset,
    cssW,
    cssH,
    setupFrame,
  })

  return (
    <AnimationSvgCanvas
      containerRef={containerRef}
      transform={vp.transform}
      canvasRef={canvasRef}
      className="bg-neutral-50 rounded-lg shadow-inner overflow-hidden"
    >
      <WaveDiffractionScene
        font={font}
        mode={state.mode}
        d_cm={state.d_cm}
        lambda_cm={state.lambda_cm}
        ratio={state.d / Math.max(state.lambda, 1e-9)}
        showShadow={state.showShadow}
        showLambdaMark={state.showLambdaMark}
        regime={state.regime}
        fieldBoundsDesign={state.fieldBoundsDesign}
        slitDesignX={state.slitDesignX}
        slitTopY={state.slitTopY}
        slitBottomY={state.slitBottomY}
        screenX={state.screenX}
        lambdaBefore={state.lambdaBefore}
        lambdaAfter={state.lambdaAfter}
      />
    </AnimationSvgCanvas>
  )
}
