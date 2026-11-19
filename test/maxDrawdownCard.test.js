import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
const source = readFileSync(new URL('../src/pages/Home.jsx', import.meta.url), 'utf8')
function config(saved) {
  const block = source.slice(source.indexOf('const CARD_KEY'), source.indexOf('function readPrivacyMode'))
  return vm.runInNewContext(`${block}; readCardConfig()`, { localStorage: {getItem: () => saved && JSON.stringify(saved), setItem() {}} })
}
test('new and migrated layouts hide annual maximum drawdown without resetting other preferences', () => {
  assert.equal(config(null).maxDrawdown1y, false)
  const migrated = config({ change7d:false, drawdown:true })
  assert.equal(migrated.maxDrawdown1y, false)
  assert.equal(migrated.change7d, false)
  assert.equal(config({maxDrawdown1y:true}).maxDrawdown1y, true)
})
test('annual drawdown reuses stat editor privacy and sorting, native only', () => {
  assert.match(source, /maxDrawdown1y: '近一年最大回撤'/)
  assert.match(source, /case 'maxDrawdown1y': return settledMaxDrawdown/)
  assert.match(source, /Capacitor\.isNativePlatform\(\)/)
  assert.match(source, /key !== 'maxDrawdown1y' \|\| isNativeApp/)
  assert.match(source, /<StatMini[^>]*valuesHidden=\{valuesHidden\}/)
})
