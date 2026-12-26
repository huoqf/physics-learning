/**
 * @file src/theme/gaokaoFont.ts
 * @description 高考真题阅读作用域三档字号配置（配合 src/index.css 中的 .finale-reading-scope）。
 */

export type FinaleFontScale = 'standard' | 'large' | 'xlarge'

export interface FinaleFontScaleOption {
  readonly id: FinaleFontScale
  readonly label: string
}

export const FINALE_FONT_SCALE_OPTIONS: readonly FinaleFontScaleOption[] = [
  { id: 'standard', label: '标准' },
  { id: 'large', label: '大字' },
  { id: 'xlarge', label: '特大' },
]
