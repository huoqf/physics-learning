# 高考物理提分优化方案与计划里程碑（已归档）

> **⚠️ 归档声明（2026-12-26）**：本文档记录的是早期基于旧题库（`src/data/problems/`）的规划方案，其中涉及的「动画左屏加真题一键装载」「右屏 `ExamPointSection`」「秒杀公式」等表述**均已废止**，并与现行学练隔离铁律（`check:exam-isolation`）冲突。
> **现行唯一规范**：请查阅 [`docs/agent-rules/ui/04_ANALYSIS_PAGE_RULES.md`](../ui/04_ANALYSIS_PAGE_RULES.md) 与 `.agents/skills/gaokao-enhancement/SKILL.md`。

> **文档版本**：v1.1.0  
> **创建时间**：2026-07-29  
> **最后核对**：2026-11-02（按 `src/` 实际代码逐项核实复选框状态，未勾选项均已注明核实结论）  
> **适用范围**：`physics-learning` 高考物理提分扩展开发、真题系统建设与架构迭代

---

## 🎯 1. 高考物理提分核心战略方案

围绕高中物理高考冲刺阶段（尤其是 50-70 分向 80-95 分突破）的核心痛点，建立“**直观仿真 + 试题建模 + 采分规范 + 错因打靶**”全流程提分系统：

### 战略一：【真题-动画双向联动引擎】（Exam-to-Model Engine）
- **真题一键预设 (Exam Presets)**：在动画左屏控制区添加“**高考真题一键装载**”预设，自动填充对应真题给出的物理参数（$m, \mu, v_0, E, B$ 等），在三屏画布中还原真题全过程。
- **选项可视化验证 (Option Visualizer)**：练习题选择题界面中，点击 A/B/C/D 选项触发“**选项动画演练**”，用高亮矢量箭头和运动轨迹演示选项的物理结果及错误原因。

### 战略二：【高考大题三步破题拆解】（Guided Discovery & Step Deconstruction）
- **Step 1: 提取题干关键词**（自动高亮“恰好不相对滑动”、“刚好经过最高点”，并导出对应物理方程条件）。
- **Step 2: 临界状态定格分析**（动画播放至临界时刻自动暂停，高亮临界受力矢量与运动量）。
- **Step 3: 阅卷采分点对齐**（右屏分步展现高考阅卷的标准步骤与表达式）。

### 战略三：【高考 Master 压轴模型专题专区】（Gaokao Master Models Hub）
- 按高考常考大题模型归类（运动学图像与追及、板块与传送带演化、竖直圆与碰撞守恒、组合场与带电粒子、电磁感应切割与能量转化等 18 个压轴模型）。
- 每个模型配备：`[模型动画仿真]` + `[极速破题口诀/秒杀公式]` + `[真题变式链]` + `[易错陷阱避坑指南]`。

### 战略四：【智能错因诊断与靶向变式打靶系统】（Targeted Wrong-Problem System）
- **多维度错因归因标签**：答错时引导选择错因：`物理概念混淆` | `识图/图像理解错误` | `临界条件遗漏` | `受力分析失误` | `计算/公式记忆错误`。
- **变式题精准推荐链**：自动推送“**同源变式题**”（如错在水平传送带，自动推荐倾斜传送带与反向旋转传送带变式）。
- **掌握度热力图**：在 `AnalysisPage` 呈现 18 个大模型与考点的能力雷达图。

### 战略五：【图像思维与临界探究特训】（Graph & Critical State Explorer）
- **图像走向预测 (Graph Predictor)**：播放动画前支持在 $v-t$ 或 $F-t$ 图表上手动预测走势，播放后对比真实物理图像。
- **显性化临界刻度 (Critical ParamMarks)**：在 ParamControl 刻度线上标注高考临界物理量（脱离轨道临界角、不滑脱最小板长等）。

---

## 🛡️ 2. 项目规范严格对齐说明

扩展方案严格遵循项目核心规范（包含 `RULE[AGENTS.md]` 与 `docs/agent-rules/`）：

1. **数据驱动与声明式注册规范**：
   - 扩展字段全部采用可选属性（Optional Fields），完全兼容存量 93 个物理动画与题目结构。
   - 真题数据存储于 `src/data/problems/<module>/`，由 `index.ts` 集中索引。
2. **三屏内容分配规范 (`ThreePanel`)**：
   - 左屏（`LeftPanel`）：控件统一使用 `controlMeta` 声明式定义，严禁手写散乱控件。
   - 中屏（`AnimationSvgCanvas`）：物理动画 + Canvas/SVG 矢量图形；图表统一采用 `BasePhysicsChart` / `MiniChart`。
   - 右屏（`PhysicsPanel`）：公式推导与采分点放在 `FormulaSection` 和 `ExamPointSection`。
3. **颜色语义层级隔离规范 (`theme/physics`)**：
   - 物理量：`PHYSICS_COLORS.*`（速度、受力、加速度）
   - 场景器材/真题图形：`SCENE_COLORS.*`（木块、斜面、线圈）
   - UI与题目卡片：`colors.primary` / `colors.neutral`
   - 透明度：`withAlpha(token, opacity)`
4. **高考真题文本与图片复现规范**：
   - 文本描述严格与高考原卷 100% 一致，使用 KaTeX (`KatexFormula`) 进行数学物理公式精确渲染。
   - 图片复现提供两套工程规范：
     - **原生 React-SVG 绘制**：位于 `src/components/Physics/ProblemDiagrams/`，无损矢量缩放。
     - **高清静态原图存放**：位于 `public/images/problems/`（支持 WebP/SVG）。

---

## 🚀 3. 计划里程碑与任务清单 (Milestones & Roadmap)

```
[M1: 真题联动与图片架构] ──> [M2: 高考压轴模型与导航重构] ──> [M3: 破题拆解与选项验证] ──> [M4: 错因打靶系统] ──> [M5: 图像特训]
```

### 里程碑 1 (M1)：真题数据升级与真题-动画双向联动引擎
- [x] **M1.1 数据结构扩展**：更新 `src/data/types.ts` 中的 `Problem`、`ProblemStep` 及 `KnowledgeNode` 接口，支持图片路径、真题预设与标签。
- [x] **M1.2 真题图片渲染器**：在 `PracticeSession.tsx` 中增加真题图片渲染支持（支持内联 SVG 和 `public/images/problems/` 存储路径）。
- [x] **M1.3 真题预设套件 (Exam Presets)**：为首批高考常考模型（板块模型、传送带、竖直圆、双杆切割）配置 `controlMeta` 中的真题预设参数。
- [x] **M1.4 基础真题与动画双向跳转**：实现练习题中点击“🎥 一键装载真题参数并运行动画”直达三屏页面。

### 里程碑 2 (M2)：高考 Master 压轴模型专区与导航重构
- [ ] **M2.1 知识树高考属性增强**：在 `knowledgeTree.ts` 中标注 `gaokaoFrequency`（考频勋章）与真题关联数，更新 `KnowledgePage.tsx` 卡片。
  - 2026-11-02 核对：**部分完成**。`gaokaoFrequency` 仅覆盖 `modernPhysics.ts`(5) / `nuclear.ts`(5) / `thermodynamics.ts`(6) 共 16 处，131 个节点中覆盖率约 12%；力学 49 个、电学 39 个节点均未标注。
- [ ] **M2.2 主页提分工作台升级**：重构 `HomePage.tsx`，增加“高考 Master 压轴模型特训”与“高频易错打靶”快捷入口。
  - 2026-11-02 核对：**部分完成**。首页已有「高考 N 大模型」入口（`MasterModelsPage`），但**没有**「高频易错打靶」入口；现有四卡为 Master 模型 / 知识树 / 真题练习 / 错题本。
- [x] **M2.3 高考 Master 压轴模型专区 (`MasterModelsPage.tsx`)**：
  - 新建 `/master-models` 路由与页面。✅ `src/pages/MasterModelsPage.tsx` 已上线
  - 汇总 18 个压轴模型，提供“`[模型动画]` + `[秒杀公式]` + `[真题变式链]`”卡片。✅ `MASTER_MODEL_COUNT` 驱动首页标题

### 里程碑 3 (M3)：高考大题三步破题拆解与选项可视化验证
- [x] **M3.1 大题三步破题流组件 (`ProblemDeconstruction.tsx`)**：
  - 审题关键词提取与方程推导（Step 1）。
  - 动画临界定格播放（Step 2）。
  - 高考采分点对齐与评分标准展示（Step 3）。
- [x] **M3.2 选择题选项可视化验证 (Option Visualizer)**：
  - 支持在 Practice 中点击选项展示选项对应的物理状态及标注箭头。

### 里程碑 4 (M4)：智能错因诊断与靶向变式打靶系统
- [x] **M4.1 多维错因归因**：扩展 `useWrongStore` 存储结构，在错题提交时支持勾选错因标签。✅ 已上线：7 大认知错因（`src/data/wrongReasons.ts`），`reasons` 存认知缺陷、支持多挂，合并策略为并集（避免一次空自评抹掉既有归因）
- [x] **M4.2 错题本页面重构 (`WrongPage.tsx`)**：支持按错因标签筛选与复习。✅ 已上线：`reasonFilter` 胶囊筛选，仅列「真的出现过」的错因，`filterKeepingSelected` 防止删除末题后筛选悬空
- [ ] **M4.3 变式题推荐引擎**：实现基于 `masterModelId` 的同源变式题推荐。
  - 2026-11-02 核对：**未实现**，全仓无 `relatedProblems` / `variant` 推荐链路。
- [ ] **M4.4 模型掌握度热力图**：在 `AnalysisPage.tsx` 中绘制 18 个大模型的掌握度雷达图。
  - 2026-11-02 核对：**未实现**，全仓无 `radar` / `heatmap` 实现；`AnalysisPage`（280 行）目前只有「已掌握」状态标记。

### 里程碑 5 (M5)：图像思维与临界探究特训
- [ ] **M5.1 图像走向手绘预测**：在 `BasePhysicsChart` 中集成画布绘制预测功能。
  - 2026-11-02 核对：未实现，全仓无 `GraphPredictor` 相关代码。
- [ ] **M5.2 显性化临界刻度补全**：为全部核心动画补全 `ParamMark` 临界刻度标记。
  - 2026-11-02 核对：**能力已具备、覆盖不足**。`ParamMark` 组件与 `paramMeta.marks` 类型已就位，`src/data/registries/` 内仅 40 处 `marks:` 使用，124 个动画中约 1/3 覆盖。

---

## 🔍 4. 验收标准与测试规范

1. **严格架构检查**：运行 `npm run check:architecture`（含 font-size、no-raf、no-marker、component-reuse、quantity-labels、`check:control-meta`、`check:formula-condition`、`check:curriculum`、`check:exam-isolation`、naming、single-source 共 11 项校验）确保无违规。
2. **完整构建与测试**：运行 `npm run check`（`build` → 全量单测 → 11 项架构守卫 → `check:runtime` 联合真机巡检，含 `seg-wrap` 折行实测与 `text-overlap` 中屏压字实测）。最后一项要自起 `vite preview` + Playwright，因此**必须先 `npm run build`**（脚本已内置该前置检查，缺 `dist/` 时以退出码 2 直接报出）。`check:runtime` 跑 1440/1280 双视口且**不允许跳过加载失败的页面**，所以两轮遍历约 4 分钟，属正常耗时。依赖安全审计单独为 `npm run check:all`——它与代码正确性无关，混在一个命令里会让本地门禁长期为红。
3. **高考原题精准度校验**：真题描述与表达逻辑必须与高考卷面 100% 一致。
