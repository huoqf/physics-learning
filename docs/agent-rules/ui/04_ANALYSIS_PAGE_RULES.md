# 04_ANALYSIS_PAGE_RULES — 高考真题专题与双模式教练规范

> 最后更新：2026-12-26（全量升级对齐 `/gaokao` 新架构，废除旧版 `AnalysisPage` / `PracticePage` 手风琴规则）

---

## 1. 页面定位与路由

- **主路由**：`/gaokao`（`src/pages/GaokaoPage.tsx`）。旧路由 `/practice` 与 `/analysis/:id` 自动重定向至 `/gaokao`（兼容 `?id=`、`?knowledge=`、`?mode=`）。
- **左侧三维度索引栏 (`ProblemSidebar`)**：
  - 支持 `按省份` / `按年份` / `按知识点` 一级切换；
  - **湖北卷永远为最高优先级（置顶显示 + 湖北优先徽章）**；
  - 支持题型（大题 / 选填 / 实验）与状态（全部 / 未掌握 / 已收藏）组合筛选；
  - 底部折叠区显示 `PDF_ARCHIVE_CATALOG` 中本地 31 套新高考自主命题真题卷（2021–2026 鄂/粤/湘各 6 套 + 2022–2025 鲁 4 套/苏 4 套/浙 5 套，覆盖 `.docx` / `.doc` / `.pdf`）的录入进度。
- **右侧双模式主工作区**：
  - **模式 A（`DeconstructionView`，完全离线）**：严格呈现 5 个模块（剥洋葱 + 站内动画联动 / 四列条件翻译表 / 逻辑主线与破题胜负手 + 拓展思路隔离块 / 3–4 张渐进式防剧透提示卡 / 结构脱敏口述微变式）+ 官方答案默认折叠 + 实时课标红线自检徽章 + 一键收藏/掌握/加入错题本并标记物理行为错因。
  - **模式 B（`SocraticCoachView`，需接入大模型）**：锁死答案、单步提问 ≤150 字、四维错因诊断、`<think>` 剥离、`<coach_state>` 状态解析、通关 3 句复盘 + 口述微变式；Electron 下优先走主进程 IPC 代理免 CORS。

---

## 2. 2019 人教版新教材红线（由 `gaokaoValidator.ts` 与 CI 单测守卫）

1. **禁止旧教材/错误口径**：`相对论质量`、`质速关系`、`磁场强度B`、把`惯性力`/`离心力`当成性质力。
2. **禁止超纲结论混入主步骤**：`洛必达`、`泰勒展开`、`琴生不等式`、`拉格朗日`、`哈密顿`、`麦克斯韦方程组`、`偏导`、`二阶导`、`微分方程`、`微积分`、`基尔霍夫`、`戴维南`等若作启发验证，必须放进 `extensionNote` 并由 `ExtensionBlock` 显式隔离。
3. **禁止“上帝视角”词与应试口号**：`显然可得`、`易知`、`巧妙构造`、`不难发现`、`秒杀`。
4. **答案锚定透明性**：官方答案无误标 `official_verified`；修复过 PDF OCR/排版笔误标 `official_with_pdf_typo_fixed` 并在 `answerAnchorNote` 说明；无官方答案标 `self_verified_unanchored` 并在页面顶部显式警告。

---

## 3. 阅读字号与样式约束

- 全页包裹 `.finale-reading-scope` 与 `data-finale-font="standard" | "large" | "xlarge"`，支持右上角三档字号切换。
- 严禁硬编码 `#xxx` 颜色，统一使用 Tailwind 语义色类（`primary-*` / `secondary-*` / `accent-*` / `success-*` / `warning-*` / `danger-*` / `neutral-*`）。
- KaTeX CSS 仅在懒加载的 `src/features/gaokao/shared/FinaleMathText.tsx` 中引入，防止渗透首屏。
