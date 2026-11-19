import test from 'node:test'
import assert from 'node:assert/strict'
import * as asset from '../src/utils/asset.js'

test('rolling year maximum drawdown sorts dates and retains the worst historical percentage after recovery', () => {
  assert.equal(typeof asset.maxDrawdown1y, 'function')
  const rows = [{date:'2026-11-12',total:240},{date:'2025-10-01',total:1000},{date:'2026-02-01',total:100},{date:'2026-03-01',total:60},{date:'2026-05-01',total:200},{date:'2026-06-01',total:150}]
  const result = asset.maxDrawdown1y(rows)
  assert.equal(result.change, -40)
  assert.equal(result.changePct, -40)
  assert.equal(result.peakDate, '2026-02-01')
  assert.equal(result.troughDate, '2026-03-01')
  assert.equal(rows[0].date, '2026-11-12')
})
