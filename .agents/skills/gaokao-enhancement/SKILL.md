---
name: gaokao-enhancement
description: 高考物理真题专题总控规范：真题库架构、三维度索引（湖北优先）、双模式拆解/教练与站内动画联动
---

# 高考物理真题专题开发 Skill（总控入口）

> 自 2026-12 起，旧题库（`src/data/problems/`、`PracticePage`、`AnalysisPage`）已全量升级重构为纯粹的 **高考物理真题库（`/gaokao`）**。
> 本 Skill 作为总控索引，与以下 3 个专项 Skill 配套使用：
> - [`gaokao-pdf-extractor`](../gaokao-pdf-extractor/SKILL.md)：PDF 高清视觉转录、联网核对与独立物理验算 SOP
> - [`finale-deconstructor`](../finale-deconstructor/SKILL.md)：模式 A（五模块双向深度拆解 + 站内动画联动）
> - [`socratic-coach`](../socratic-coach/SKILL.md)：模式 B（大模型苏格拉底教练互动通关）

---

## 核心架构位置

| 层级 | 路径 | 职责 |
|---|---|---|
| 类型定义 | `src/types/gaokao.ts` | `GaokaoProblem`、`PROVINCE_PRIORITY`（湖北=0 最高优先）、`PdfArchiveItem` |
| 纯函数层 | `src/utils/gaokao/` | `gaokaoValidator.ts`（新课标红线校验）、`socraticCoachEngine.ts`（教练 Prompt/净化）、`gaokaoIndex.ts`（三维度分类索引） |
| 真题数据 | `src/data/gaokao/` | 一题一文件（如 `hubei-2026-15.ts`）+ `archiveCatalog.ts`（31 套本地新高考自主命题卷库进度：2021–2026 鄂/粤/湘各 6 套 + 2022–2025 鲁 4 套/苏 4 套/浙 5 套）+ `index.ts` |
| UI 专题 | `src/features/gaokao/` | `ProblemSidebar`、`DeconstructionView`、`SocraticCoachView`、`coachService`、`useGaokaoState` |
| 页面路由 | `src/pages/GaokaoPage.tsx` | `/gaokao`（`/practice` 与 `/analysis/:id` 自动重定向至 `/gaokao`） |
| Electron 代理 | `electron/main.ts` / `preload.ts` | `llm:test-connection`、`llm:chat` IPC 代理（免 CORS） |

---

## 铁律清单

1. **纯净真题库**：`src/data/gaokao/` 只收录经过原卷/高清 PDF 核验的高考真题，严禁混入自编或未核验模型演练题。
2. **三维度分类 + 湖北最高优先**：侧栏支持 `按省份` / `按年份` / `按知识点`，所有排序与默认分组中**湖北卷永远置顶**。
3. **学练严格隔离**：基础动画页（`/animation/:id`）右屏只有 `PhysicsPanel` 物理量与公式，严禁出现「高考 / 真题 / 压轴 / 秒杀」等应试词（`check:exam-isolation` 守卫）。
4. **动画参数零静默失效**：绑定 `animId` 与 `animParams` / `targetAnimation.presetParams` 时，所有参数键必须存在于目标动画 `defaultParams` 中（`tests/data/gaokaoDataIntegrity.test.ts` 守卫）。
5. **色彩与公式规范**：组件内严禁硬编码 `#xxx` 颜色；公式通过 `src/features/gaokao/shared/FinaleMathText.tsx` 按需加载 KaTeX。

---

## 录入新真题 4 步 Checklist

- [ ] 按 `gaokao-pdf-extractor` 视觉精读原卷并独立验算，确定 `answerAnchorStatus`；
- [ ] 新建 `src/data/gaokao/<province>-<year>-<num>.ts`，并同步注册至 `src/data/gaokao/index.ts` 与 `archiveCatalog.ts`；
- [ ] 同步挂载相关 `src/data/knowledge/*.ts` 的 `problemIds` 与 `src/data/masterModels/models.ts` 的 `relatedProblemIds`（如有）；
- [ ] 跑通 `npm test -- --run`、`npm run lint`、`npm run check:architecture` 与 `npm run build`。
