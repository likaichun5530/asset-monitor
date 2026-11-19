import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { calculateHealthScore } from '../src/utils/healthScore.js'

test('实际扣分组件将每项资产独立渲染、规则逐行并保留完整字段', async () => {
  const server = await createServer({ server: { middlewareMode: true } })
  try {
    const { ScoreDetailRow, LegacyScoreDetailRow } = await server.ssrLoadModule('/src/components/HomeOverviewCards.jsx')
    const legacy = renderToStaticMarkup(React.createElement(LegacyScoreDetailRow, { title: '浏览器原有展示', deduction: 1.5, description: '原规则', items: ['原明细'] }))
    assert.match(legacy, /-1\.5 分/)
    assert.match(legacy, /涉及：原明细/)
    assert.doesNotMatch(legacy, /<dl /)
    const { readFile } = await import('node:fs/promises')
    const source = await readFile(new URL('../src/components/HomeOverviewCards.jsx', import.meta.url), 'utf8')
    assert.match(source, /Capacitor\.isNativePlatform\(\) \? <>/)
    assert.match(source, /<LegacyScoreDetailRow title="大类资产配置"/)
    const score = calculateHealthScore({ targetRows: [{ category: '现金', currentRatio: 0.14, targetRatio: 0.1 }, { category: '黄金', currentRatio: 0.15, targetRatio: 0.1 }] })
    const html = renderToStaticMarkup(React.createElement(ScoreDetailRow, { title: '大类资产配置', deduction: score.majorDeduction, rules: ['规则一', '规则二'], items: score.majorIssues }))
    assert.equal((html.match(/<h5 /g) || []).length, 2)
    assert.equal((html.match(/<dl /g) || []).length, 2)
    assert.equal((html.match(/<dt /g) || []).length, 10)
    assert.match(html, /14\.00%/)
    assert.match(html, /<li>规则一<\/li><li>规则二<\/li>/)
    assert.doesNotMatch(html, /涉及：/)
  } finally { await server.close() }
})
