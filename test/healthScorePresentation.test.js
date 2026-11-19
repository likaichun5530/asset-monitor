import test from 'node:test'
import assert from 'node:assert/strict'
import { formatScoreIssue } from '../src/utils/healthScorePresentation.js'

test('资产明细按实际、目标、容忍、超额、扣分统一两位小数', () => {
  assert.deepEqual(formatScoreIssue('股票 · 美股：实际 12.3%，目标 10%，容忍 2 个百分点，超额 0.3 个百分点，扣 0.9 分'), {
    name: '股票 · 美股', fields: [['实际占比', '12.30%'], ['目标占比', '10.00%'], ['容忍偏差', '2.00 个百分点'], ['超额偏离', '0.30 个百分点'], ['扣分', '0.90 分']],
  })
})
test('无法识别的明细保留原文不丢失信息', () => {
  assert.deepEqual(formatScoreIssue('未知明细'), { name: '未知明细', fields: [] })
})
