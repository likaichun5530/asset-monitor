// Public signed-release metadata only. Never reads or mutates financial data.
const release = {
  "versionCode": 211,
  "versionName": "2.9.12",
  "sha256": "1d4cf8e809d70cfefcb1d901d776930ef874c3e05ae23063bfb660fa62a8a82c",
  "size": 4263267,
  "notes": "新增近一年最大回撤盈亏小卡片；默认隐藏，长按首页编辑可添加、排序或隐藏；沿用金额隐私保护。"
}
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0')
  res.setHeader('Access-Control-Allow-Origin', 'https://localhost')
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' })
  const host = String(req.headers.host || '').split(':')[0].toLowerCase()
  const origin = host === 'asset.kenny5530.asia' ? 'https://asset.kenny5530.asia' : 'https://asset.likaichun.cn'
  return res.status(200).json({ ...release, apkUrl: `${origin}/downloads/youshu-${release.versionName}.apk` })
}
