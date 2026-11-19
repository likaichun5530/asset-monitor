import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { APP_UPDATE_MANIFEST_URL, validateUpdateManifest } from '../src/utils/appUpdater.js'
const manifest = { versionCode: 210, versionName: '2.9.11', apkUrl: 'https://asset.likaichun.cn/downloads/youshu-2.9.11.apk', sha256: 'a'.repeat(64), size: 42 }
test('new Android update channel strictly trusts new production host', () => {
  assert.equal(APP_UPDATE_MANIFEST_URL, 'https://asset.likaichun.cn/updates/android.json')
  assert.equal(validateUpdateManifest(manifest), true)
  for (const host of ['asset.likaichun.cn.evil.test', 'evil.test', 'asset.kenny5530.asia']) assert.equal(validateUpdateManifest({ ...manifest, apkUrl: `https://${host}/downloads/youshu-2.9.11.apk` }), false)
  const native = readFileSync(new URL('../android/app/src/main/java/com/youshu/app/UpdaterPlugin.java', import.meta.url), 'utf8')
  assert.match(native, /UPDATE_HOST = "asset\.likaichun\.cn"/)
})
