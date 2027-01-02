import type { KnowledgeNode } from '../types'

export const opticsKnowledge: KnowledgeNode[] = [
  {
    id: 'optics-1-1',
    title: '光的反射定律',
    chapter: '光学 几何光学',
    module: 'optics',
    importance: 'core',
    animationIds: ['anim-reflection'],
    problemIds: ['prob-2025-hubei-13'],
    prerequisites: [],
  },
  {
    id: 'optics-1-2',
    title: '光的折射定律',
    chapter: '光学 几何光学',
    module: 'optics',
    importance: 'gaokao',
    animationIds: ['anim-refraction'],
    problemIds: ['prob-2025-hubei-13', 'prob-2024-hubei-11', 'prob-2023-hubei-06', 'prob-2022-hubei-14', 'prob-2026-hunan-13', 'prob-2026-guangdong-09', 'prob-2026-shandong-05', 'prob-2025-guangdong-04', 'prob-2025-hunan-03', 'prob-2025-shandong-15', 'prob-2025-zhejiang-01-10', 'prob-2024-jiangsu-06', 'prob-2024-shandong-15'],
    prerequisites: ['optics-1-1'],
  },
  {
    id: 'optics-1-3',
    title: '全反射与临界角',
    chapter: '光学 几何光学',
    module: 'optics',
    importance: 'gaokao',
    animationIds: ['anim-total-reflection'],
    problemIds: ['prob-2025-hubei-13', 'prob-2023-hubei-06', 'prob-2026-hunan-13', 'prob-2026-guangdong-09', 'prob-2025-hunan-03', 'prob-2025-shandong-15', 'prob-2025-zhejiang-01-10', 'prob-2025-zhejiang-06-12', 'prob-2025-jiangsu-07', 'prob-2024-guangdong-06', 'prob-2024-shandong-15'],
    prerequisites: ['optics-1-2'],
  },
  {
    id: 'optics-2-1',
    title: '薄透镜成像规律',
    chapter: '光学 几何光学',
    module: 'optics',
    importance: 'gaokao',
    animationIds: ['anim-thin-lens'],
    problemIds: ['prob-2024-guangdong-06'],
    prerequisites: ['optics-1-2'],
  },
]
