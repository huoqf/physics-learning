/**
 * @file src/features/gaokao/shared/ExtensionBlock.tsx
 * @description 显式隔离拓展/竞赛/大学验证思路，严禁混入大题规范步骤。
 */

import { AlertTriangle } from 'lucide-react'
import { FinaleMathText } from '@/features/gaokao/shared/FinaleMathText'

interface ExtensionBlockProps {
  readonly content: string
}

export function ExtensionBlock({ content }: ExtensionBlockProps) {
  return (
    <div className="mt-3 rounded-lg border border-dashed border-accent-400 bg-accent-50/70 p-4">
      <div className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-accent-800">
        <AlertTriangle className="h-4 w-4 shrink-0 text-accent-600" />
        【拓展/验证思路（不可直接写入大题步骤）】
      </div>
      <FinaleMathText
        text={content}
        className="space-y-1.5 text-[length:var(--finale-sub-size)] text-accent-900"
      />
    </div>
  )
}
