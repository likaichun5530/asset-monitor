# 最小成本发布流程

## 先判断是否需要发布

| 变更类型 | 版本号 | 测试 / 构建 | 部署 |
| --- | --- | --- | --- |
| 仅文档、注释、维护索引、协作规范 | 不变 | 通常只检查 diff | 不部署 |
| 前端、API、PWA 运行代码或公开配置 | 按用户指定；否则补丁位 +1 | 相关测试、版本检查、生产构建 | 用户明确要求“网页版也部署”时发布 |
| Android 原生代码 / 配置 | 应用版本同步 | 相关测试、Web 构建和 Gradle | 默认发布 App 升级通道，网页版保持当前显示和行为 |
| 只重试同一批失败发布 | 不重复升级 | 复用已通过的本地结果，失败原因涉及代码时再构建 | 重试原批次 |

纯文档变更不进入 Vercel，避免没有运行差异的构建和版本号。“只发布 App 升级包”仍需通过当前 Vercel 项目上传 APK 和升级清单，但 App 专属改动必须限制在原生环境；“只生成项目内升级包，不上传”才完全不创建部署。

## 发布前最短路径

1. `git status --short`，确认只包含本批次和用户已有改动。
2. 按 `docs/MAINTENANCE_MAP.md` 运行相关测试。小范围 UI 文案 / 样式不需要重复跑无关后端测试；跨模块或高风险变更运行完整 `npm test`。
3. 一批变更只升级一次：

```bash
npm version patch --no-git-tag-version
# 用户指定版本时，例如：npm version 2.6.0 --no-git-tag-version
```

4. 更新 `CHANGELOG.md` 和 `PROJECT_STATUS.md`，先标为待发布。
5. 本地执行：

```bash
npm run version:check
npm run build
```

本地构建用于在占用云构建前发现错误。构建已通过且源码未再变化时，不重复执行。

## Android 正式签名（2.9.6 起）

正式 release 固定读取用户私有目录的签名，路径、证书 SHA-256、备份与构建入口见 `PACKAGING.md`。禁止重新生成签名或改回 debug；缺少配置时应停止发布。旧签名版首次需要卸载重装，新版之后沿用正式签名升级。打包后必须以 apksigner 和 aapt 核验签名、包名、versionName/versionCode，计算 APK 哈希更新清单并实下载比对。仅 App 发布时保留 Web 版本覆盖，本批使用 `--build-env VITE_WEB_VERSION=2.9.5`。

## Vercel 部署

```bash
vercel deploy --prod --yes
```

只接受同时满足以下条件的结果：

- `readyState` 为 `READY`；
- `target` 为 `production`；
- 正式域名已绑定 `https://asset.likaichun.cn`（旧 `asset.kenny5530.asia` 保留升级/API兼容）。

部署成功后只做一次轻量可用性检查：

```bash
curl -sS --retry 2 --retry-delay 1 -o /dev/null -w '%{http_code}\n' https://asset.kenny5530.asia
```

将部署 ID 写回 `CHANGELOG.md` 和 `PROJECT_STATUS.md`。授权或网络瞬时失败可直接重试，不升级第二次版本。不要为了“再确认一次”重复创建生产部署。

## 双域升级兼容（2.9.11 起）

- Android 构建用 `VITE_API_BASE=https://asset.likaichun.cn VITE_WEB_VERSION=2.9.5 npm run build`，Capacitor sync 后再正式签名构建；Web 部署保持同源 API（`--build-env VITE_API_BASE=`）。
- 活动入口 `/updates/android.json` 不再是静态文件，rewrite 到 `/api/health?resource=android-update`，实现为 `api/_android-update.js`。旧 host 返回旧 host APK URL，新 host 返回新 host URL，才能兼容旧版严格域名校验。保留旧域名服务，不做全站强制跳转。
- 升版时同步 `_android-update.js` 与 `public/updates/android-current.json`、`android-legacy.json` 中版本、哈希、大小、说明。不要新建 `public/updates/android.json`，静态文件会优先于 rewrite；不要新增独立公开函数，否则超过 Hobby 12 函数限额。
- 回归：`node --test test/appUpdater.test.js test/domainMigration.test.js test/updateChannelCompatibility.test.js`；线上分别核验双域清单 no-store、各自 host 下载 URL、完整 APK SHA-256，以及匿名 holdings 401。此检查不写 Sheets，不触发快照。

## Git 规则

- 未经用户明确要求，不执行 `git push`。
- 已部署的运行代码应保留完整版本文件和发布记录；可创建本地提交以保持部署与源码对应，但不得自动推送。
- 用户明确说“推送”“提交 Git 并推送”或同等意思时，才执行 `git push`。
- 推送前检查 `git diff --check`；推送后确认远端分支和提交号。
- 不把密钥、`.env*`、个人资产数据、Vercel 登录配置或本机产物加入提交。

## 结果汇报

只报告实际完成的项目：版本、修改内容、相关测试、构建、部署 ID、正式域名状态、本地提交和是否推送。构建通过不能写成真机通过；Web 部署不能写成 APK 已更新。
