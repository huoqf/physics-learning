import { useRef } from 'react'
import { useAnimationViewport, useCanvasViewport } from '@/hooks'
import { AnimationSvgCanvas } from '@/components/Layout'
import { useAnimationStore } from '@/stores'
import { useShallow } from 'zustand/react/shallow'
import { CANVAS_PRESETS } from '@/theme/spacing'
import { useWaveInterferencePhysics } from './hooks/useWaveInterferencePhysics'
import { WaveInterferenceScene } from './components/WaveInterferenceScene'

export default function WaveInterferenceAnimation() {
  const { params, time, patchParams } = useAnimationStore(
    useShallow((s) => ({
      params: s.params,
      time: s.time,
      patchParams: s.patchParams,
    })),
  )

  const { containerRef, canvasSize, vp, preset } = useAnimationViewport({
    preset: CANVAS_PRESETS.splitH,
  })
  const { font, width: cssW, height: cssH } = canvasSize
  const { canvasRef, setupFrame } = useCanvasViewport({ vp, canvasSize })
  const svgRef = useRef<SVGSVGElement | null>(null)

  const state = useWaveInterferencePhysics({
    params,
    time,
    vp,
    preset,
    cssW,
    cssH,
    setupFrame,
    svgRef,
    patchParams,
  })

  return (
    <AnimationSvgCanvas
      containerRef={containerRef}
      transform={vp.transform}
      canvasRef={canvasRef}
      svgRef={svgRef}
      onPointerMove={state.onSvgPointerMove}
      onPointerUp={state.stopDragging}
      className="bg-neutral-50 rounded-lg shadow-inner overflow-hidden"
    >
      <WaveInterferenceScene
        font={font}
        viewMode={state.viewMode}
        phaseMode={state.phaseMode}
        chartMode={state.chartMode}
        a={state.a}
        a_cm={state.a_cm}
        lambda={state.lambda}
        lambda_cm={state.lambda_cm}
        showNodes={state.showNodes}
        showProbe={state.showProbe}
        fieldBoundsDesign={state.fieldBoundsDesign}
        p1={state.p1}
        p2={state.p2}
        probeDesign={state.probeDesign}
        screenX={state.screenX}
        probeResult={state.probeResult}
        hyperbolas={state.hyperbolas}
        wavefrontData={state.wavefrontData}
        onProbePointerDown={state.onProbePointerDown}
      />
    </AnimationSvgCanvas>
  )
}
