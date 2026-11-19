import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../api/_android-update.js'
import { readFileSync } from 'node:fs'
const current = JSON.parse(readFileSync(new URL('../public/updates/android-current.json', import.meta.url), 'utf8'))
test('release manifest preserves old-client trusted host and new-client new host', () => {
  for (const host of ['asset.kenny5530.asia', 'asset.likaichun.cn']) {
    let result
    const headers = {}
    const res = { setHeader(k,v) { headers[k]=v }, status(s) { assert.equal(s,200); return this }, json(m) { result=m } }
    handler({method:'GET',headers:{host}},res)
    assert.equal(result.apkUrl, `https://${host}/downloads/youshu-${current.versionName}.apk`)
    assert.equal(result.versionCode,current.versionCode)
    assert.match(result.sha256,/^[a-f0-9]{64}$/)
    assert.match(headers['Cache-Control'],/no-store/)
  }
})
