import { describe, expect, it } from 'vitest'
import { GAOKAO_PROBLEMS } from '@/data/gaokao'
import {
  buildCoachSystemPrompt,
  countChineseFriendlyChars,
  isWithinCoachLimit,
  sanitizeCoachReply,
} from '@/utils/gaokao/socraticCoachEngine'

describe('苏格拉底物理教练纯函数引擎', () => {
  it('能剥离 <think> 思考块并解析末尾 <coach_state> 状态', () => {
    const raw =
      '<think>这里内部推理答案是 30 度，不能剧透</think>\n' +
      '先别急着算电压，小球碰板时水平位移占摆长的几分之几？\n' +
      '<coach_state>{"advance":true,"errorCategory":"missed_condition","completed":false}</coach_state>'
    const res = sanitizeCoachReply(raw)
    expect(res.displayContent).toBe('先别急着算电压，小球碰板时水平位移占摆长的几分之几？')
    expect(res.displayContent).not.toContain('think')
    expect(res.displayContent).not.toContain('coach_state')
    expect(res.advance).toBe(true)
    expect(res.completed).toBe(false)
    expect(res.errorCategory).toBe('missed_condition')
    expect(res.charCount).toBeGreaterThan(10)
  })

  it('中文友好字符计数折算 LaTeX 命令并正确判定 150 字阈值', () => {
    const text = '画出 $v_0 = \\sqrt{2gh}$ 后，先判断木板何时启动？'
    expect(countChineseFriendlyChars(text)).toBeLessThan(30)
    expect(isWithinCoachLimit(text)).toBe(true)
  })

  it('System Prompt 携带课标红线、四维错因与状态协议', () => {
    const prompt = buildCoachSystemPrompt(GAOKAO_PROBLEMS[0], 0)
    expect(prompt).toContain('2019版现行新教材')
    expect(prompt).toContain('锁死答案')
    expect(prompt).toContain('150 字以内')
    expect(prompt).toContain('missed_condition')
    expect(prompt).toContain('wrong_model')
    expect(prompt).toContain('tool_conversion_stuck')
    expect(prompt).toContain('calculation_slip')
    expect(prompt).toContain('<coach_state>')
  })
})
