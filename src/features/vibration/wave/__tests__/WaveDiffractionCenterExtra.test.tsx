import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useAnimationStore } from '@/stores'

vi.mock('@/stores', () => ({
  useAnimationStore: vi.fn(),
}))

function mockStore(params: Record<string, number>) {
  vi.mocked(useAnimationStore).mockImplementation((selector) => {
    const state = { params } as never
    return typeof selector === 'function' ? selector(state) : state
  })
}

describe('WaveDiffractionCenterExtra', () => {
  it('单缝模式下渲染屏强标题与 d/λ 状态', async () => {
    mockStore({ mode: 0, d: 8, lambda: 4, A: 1 })
    const { default: WaveDiffractionCenterExtra } = await import(
      '../WaveDiffractionCenterExtra'
    )
    render(<WaveDiffractionCenterExtra />)

    expect(screen.getByText(/单缝屏强 I\(y\)/)).toBeDefined()
    expect(screen.getByText(/d\/λ = 2\.00 · 过渡区间/)).toBeDefined()
  })

  it('障碍物模式下切换为障碍物阴影对照标题', async () => {
    mockStore({ mode: 1, d: 4, lambda: 4, A: 1 })
    const { default: WaveDiffractionCenterExtra } = await import(
      '../WaveDiffractionCenterExtra'
    )
    render(<WaveDiffractionCenterExtra />)

    expect(screen.getByText(/障碍物屏强 I\(y\)/)).toBeDefined()
    expect(screen.getByText(/d\/λ = 1\.00 · 明显衍射/)).toBeDefined()
  })
})
