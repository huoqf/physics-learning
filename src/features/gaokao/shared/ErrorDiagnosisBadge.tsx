/**
 * @file src/features/gaokao/shared/ErrorDiagnosisBadge.tsx
 * @description 四维错因诊断标签胶囊组件。
 */

import { ERROR_CATEGORY_META } from '@/utils/gaokao/socraticCoachEngine'
import type { ErrorCategory } from '@/types/gaokao'

interface ErrorDiagnosisBadgeProps {
  readonly category: ErrorCategory
  readonly compact?: boolean
}

export function ErrorDiagnosisBadge({
  category,
  compact = false,
}: ErrorDiagnosisBadgeProps) {
  const meta = ERROR_CATEGORY_META[category]
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[13px] font-medium ${meta.badgeClass}`}
      title={meta.strategy}
    >
      {compact ? meta.shortLabel : `错因诊断 · ${meta.label}`}
    </span>
  )
}
