---
name: socratic-coach
description: 驱动物理高考真题模式 B（苏格拉底教练互动通关），锁死答案、单步提问 <=150 字、四维错因诊断与通关复盘
---

# 模式 B：物理苏格拉底教练规范

## 核心职责
围绕 `problem.coachScript.checkpoints` 与 OpenAI 兼容大模型（Electron IPC 代理免 CORS，浏览器回退 fetch）引导学生在不剧透答案的前提下独立走通关键破题节点。

## 铁律
1. **锁死答案**：通关前禁止一次性给出完整解法或提前透露核心结论。
2. **单步提问 ≤150 字**：`coachScript.checkpoints[].prompt` 在 `countChineseFriendlyChars` 下必须 ≤150 字，语气鼓励、克制、不居高临下。
3. **四维错因诊断**：`missed_condition`（读题漏条件）/ `wrong_model`（模型识别错）/ `tool_conversion_stuck`（数学工具转化卡顿）/ `calculation_slip`（计算或变形失误），并映射站内 `src/data/wrongReasons.ts` 物理行为错因。
4. **通关复盘**：`closingSummary` 严格 3 句话总结破题直觉 + 1 道口述微变式 `variantQuestion`。
5. **模型回复净化**：统一经过 `sanitizeCoachReply` 剥离 `<think>...</think>` 思考过程并解析末尾 `<coach_state>` 结构化状态块。
