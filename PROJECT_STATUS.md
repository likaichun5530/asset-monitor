## 2.9.16 / 215 — 修复 Android 目标页加密持仓显示为 0

- 兼容旧版持仓分类，合并旧分类的实际持仓与新分类的配置目标；界面统一显示「加密」。不改实盘或目标比例。
- GitHub 手动下载 APK 沿用 2.9.14–2.9.15 签名；与 Vercel 在线升级通道的旧证书不同，不修改在线升级清单。

## 2.9.13 本地待发布

- 行情页前台自动拉取由 5 分钟改为 1 分钟；独立期货页和 Apps Script 频率不变。
- Android versionCode 212；尚未打包或部署。

## 2.9.12 — 近一年最大回撤（App-only，已发布）

- 新增默认隐藏的小卡片，兼容旧布局，复用长按编辑、排序、隐藏和隐私；原生限定，Web 仍为 2.9.5。
- 按最新快照向前滚动365天、日期排序、窗口内先峰后谷，以最大百分比回撤对应金额展示；沿用总资产余额口径，非现金流调整净值。
- TDD 新增计算/布局测试先失败后通过；相关21项通过；既有 homeCardEditing 24项中23通过，Logo alt 旧断言失败（HEAD 已为空，不属于本批）。Web/Capacitor/正式Gradle成功，签名与版本已核验，无嵌套APK。
- 已发布 Android 2.9.12 / 211：Vercel dpl_7oxwecabHX32RNq2PGSjfWvkLGQC，READY / production；https://asset-monitor-745k7gvrw-li-kai-chun.vercel.app 。正式 APK https://asset.likaichun.cn/downloads/youshu-2.9.12.apk 。
- 新旧域升级清单均返回211/2.9.12与各自host下载URL；双域APK分段完整实下载、拼接校验均为4,263,267字节、SHA-256 1d4cf8e809d70cfefcb1d901d776930ef874c3e05ae23063bfb660fa62a8a82c。清单no-store；新域首页200，匿名holdings401。
- Playwright原生环境模拟：默认隐藏、长按编辑添加、刷新持久化、隐私隐藏、减号隐藏与重新添加入口通过；390×844/1440×1000截图视觉检查通过，标注演示数据非真实账户。工作区截图 youshu-maxdrawdown-mobile.png / youshu-maxdrawdown-desktop.png；浏览器即使存储启用也不显示新卡。未执行真机安装；模拟中App/Updater插件不可用属浏览器限制。
- 网页保持原行为与Web版本2.9.5；为上传APK与更新清单创建生产部署，新功能限原生。保留既有未提交工作树，未commit/push，未写实盘或Sheets。


# 项目现状与审查记录

## 当前发布：2.9.11 / 210 — 域名迁移完成

- 正式入口 https://asset.likaichun.cn ，旧域名保留 API 与升级兼容；不重定向旧 APK 更新清单（旧更新器只信任旧下载 host）。新版 APK 固定新域 API / 更新通道。
- 最终 Vercel `dpl_CevSQxRhq7jaR1Q6wxDxBUhgJJC6` READY / production；DNSPod CNAME 记录 `2448316825`，目标 `71b5a11ffab10f45.vercel-dns-017.com.`，TTL 600，Vercel misconfigured=false。
- APK https://asset.likaichun.cn/downloads/youshu-2.9.11.apk ，4,262,404 字节，SHA-256 `7605dc1fbe23256dc12a688d54b779b351e4104c150a7639077577868f2c108a`。新旧域实下载均一致；固定正式签名与 2.9.10 相同，aapt com.youshu.app / 210 / 2.9.11。未真机安装。
- 相关 19 项测试通过（18 项回归 + 1 项双域通道）、版本检查、Web/Android 构建通过。新域 HTML/health 200，双域清单 200/no-store、匿名 holdings 401、私密 .env 404。未读写 Sheets、未跑快照测试、未改认证安全。Web 保留 2.9.5 与原行为；保留既有用户工作树，未 commit/push Git。
- 维护提醒：`/updates/android.json` 已改为 rewrite → `/api/health?resource=android-update`，复用 `api/_android-update.js` 避免 12 函数限额；新版本须更新此模块与 `public/updates/android-current.json`、`android-legacy.json`，勿新增同名静态 android.json。


## 2.9.10 — 账户健康度明细排版（App-only 已发布）

- 使用 Capacitor.isNativePlatform() 隔离：原生按资产分组、规则逐行、两位小数；浏览器/PWA 保持原有组件与文案，Web 展示固定 2.9.5。评分引擎与金融数据未修改，已有收入/返回键改动完整保留。
- 相关测试 18/18，通过版本检查、Web build、Capacitor sync、正式 Gradle release；隔离回归断言通过。App 2.9.10 / 209，包名 com.youshu.app，固定正式证书核验通过。未真机安装/视觉验收，未 commit/push。
- APK：`public/downloads/youshu-2.9.10.apk`，4,262,420 字节，SHA-256 `faf4dcac66dfc0072ba2f7789ac2fdc61578dc8d081ded53ead69369e0f0ecae`。构建时排除原生 assets/public/downloads，ZIP 检查无嵌套 APK。
- 最终部署 `dpl_9Rq2ByrshpRQSjycacdZspA8UNCR` READY / production，绑定 https://asset.kenny5530.asia；部署 URL https://asset-monitor-l98uc0wu5-li-kai-chun.vercel.app 。正式域名 HTML 200、在线清单 2.9.10 / 209、APK 实下载大小及 SHA-256 与本地一致。
- 同批初次构建发现下载目录嵌入导致包膨胀，已移除打包目录内下载副本并重新构建、核验、覆盖发布；版本未再次升级。SDK 远程 manifest 代理 407 为非阻断警告，最终构建成功。


## 当前发布：2.9.9 收入 Android 系统返回（App 升级通道已发布）

- 修复收入主页返回总览；月度明细先返回分类列表，监听随状态/卸载清理。录入弹窗优先逻辑保持不变。
- 相关测试 49/49，通过版本检查、Web build、Capacitor sync、正式 Gradle release。App 2.9.9 / 208，网页固定展示 2.9.5。
- 沿用固定正式签名；未真机安装验收、未真实财务写入、未 commit/push。
- APK 4,261,796 字节；SHA-256 `745f5d17fa27d40701046b0aecdb6f7e592649d13a9632862056fbffcfa17d53`。部署 `dpl_4M4Fr2JidZBEaF699HBcojH723Ur` READY / production，绑定正式域名；HTML、清单和 APK 均 HTTP 200，清单 no-store，实下载大小/哈希/正式证书与本地一致。生产 URL：`https://asset-monitor-1dd7dhe2z-li-kai-chun.vercel.app`。


## 当前发布：2.9.8 三项 UI 调整与同签名升级

- 收入金额下显示“更新于 YYYY/MM/DD”，移除原重复更新时间行；录入按钮直接复用目标页 TargetEditButton，导航标签不变。
- Home 仅资产主区后间距增加 8px，不改全页 gap。390/1280px × 明暗 × 原生/浏览器八组合合成 Chromium 实测均 +8px；金额下日期唯一、目标/录入按钮计算样式一致，未溢出，无页面异常。截图与量测结果在工作区 ui298-*.png / ui298-results.json。
- 保留上一批 2.9.7 所有源码及账户隔离持久缓存，冷重载/失败保留/编辑保护/换账户/401 再重载合成回归通过；无真实财务写入或统计更改。收入/升级通道相关测试通过；全量 197/199 项通过、2 项原有导航断言失败，原始 af687d12 复现，未借本批更改不相关导航。
- Web 与 App 2.9.8 / Android 207；版本检查、Web build、Capacitor sync、Gradle release 通过。正式签名保持 `9ea9719dce4588c14d0b236b4c6d522035f62b09795baed2701a01711156db8e`，由 2.9.6/2.9.7 可覆盖升级，未真机安装验收。
- 部署 `dpl_9UQedb955E56xqkY1JPTWFq7ghdG` READY / production，正式域名绑定。清单与 APK 实下载匹配：4,261,760 字节，SHA-256 `faadb7fb99c97089e3bd9716db32407c2332fe19d3c65b06954b5249e24c49e1`；在线下载包 apksigner 已验证。仅当前 APK 上线，旧包留仓库忽略的 release 归档，不删除历史部署；原生包排除静态下载 APK，防止嵌套打包膨胀。
- 本批与 2.9.7 缓存源码按用户授权完整提交推送 main；提交号以 Git 历史/远端核验为准。APK、密钥、凭据、私人财务不入 Git。

## 上次发布：2.9.7 收入冷启动缓存与线上升级

Web 与 App 均 2.9.7 / Android 206，部署 `dpl_FfXbbnseJrDFHRXoCwkp8cthRKQR`，READY / production，正式域名已绑定。用户最新要求使用线上升级，已恢复活动清单和当前版本 APK，未重新上传历史 APK，不额外复制 AI 目录。由已装 2.9.6 / 205 使用相同正式证书覆盖升级，不需卸载（未真机安装验收）。线上 HTML、含 2.9.7 与持久缓存逻辑的实际 JS `/assets/index-pgJZ1NRi.js`、清单及 APK 均 HTTP 200；实下载 4,261,156 字节，SHA-256 `e043a01fe6b2862a8928448abd07940ddf26448adfafb7f98988fde25b9426af`，签名证书为既有 `9ea9719dce4588c14d0b236b4c6d522035f62b09795baed2701a01711156db8e`，aapt 核验 com.youshu.app / 206 / 2.9.7。清单 no-store；匿名收入 API 仍 401 private, no-store。

收入缓存从模块内存扩展到同源 localStorage（与现有资产缓存相同保护标准，并非硬件加密），单份记录按稳定 username 归属，不保存 token 到缓存 key；登录冷启动先展示再后台刷新，失败保留与提示/源更新时间，无缓存首次加载。登出/401 清理、换账户隔离、旧请求防回填与编辑防覆盖已验证；不新增权限、不让 SW 缓存私人 API、不真实写表。相关测试 38/38；全量仍仅原有桌面导航与设置页两项源码断言失败。合成 Chromium 实际 page.reload/挂起请求、刷新失败、编辑保护、换账户、401 后二次重载通过。Web/Android release 构建与在线证书验证通过；本批未 commit、未 push。

以下迁出与旧版发布均为历史记录，当前状态以本节为准。

## APK 迁出线上 — 静态托管清理（已部署）

- 按用户要求，APK 已转存 `/vol1/1000/AI/youshu-2.9.6.apk`（9,221,798 字节，SHA-256 `2ab31cf00902f89e8d744f115e81c4bc740b93de4251f0b99818370019cfd359`）及 `youshu-2.7.0.apk`（5,382,454 字节，SHA-256 `30d113f6954343e259159d6baf91977248936d27beee0b8a25f2296761c2ed40`）；逐一与原文件校验一致。最新安装版原始清单保存在同目录 `youshu-2.9.6-update-metadata.json`。
- 当前生产部署移除 public/downloads 的两个 APK（共 14,604,252 字节）及在线 android.json，dist 不含 APK。不删除源码、Android 构建产物或正式签名，不改私人财务。
- 既有客户端没有暂停通道开关；保留原清单会让旧版提示下载不存在的 APK，因此撤下活动清单。新检查不会获得可升级清单，手动检查会提示“检查更新失败（404）”；客户端可能仍保留此前缓存红点，本批未改客户端代码，不能声称已清除所有旧提示。
- 这是用户明确要求的静态二进制/清单撤除，不是新应用发布：不改运行代码或公开配置，不升应用版本，不新生成或发布 APK；安装版仍 2.9.6 / 205，Web 仍 2.9.5，JS 文件仍 index-iWnOuudk.js。
- 部署 `dpl_8PnDJCvjnauQeMhjiPznGZuHz31H`，READY / production，已绑定正式域名。实测首页及原 JS 200，两个 APK 和活动清单均 404，匿名持仓/收入 API 均 401 private, no-store。版本检查、升级器测试 7/7、Web 构建通过。
- 未删除 Vercel 历史部署，因此历史快照仍可能保留 APK；本次只从当前生产部署移除，不能视为历史存储已彻底回收。未 commit、未 push。

以下 2.9.6 上线记录为迁出前历史状态；当前 APK/升级通道以本节为准。

## 当前发布：2.9.6 正式签名 Android

App 2.9.6 / 205 已发布，网页版保持 2.9.5。部署 `dpl_5yind6cLWeSvvUv2vDB3r8xgoq73` 为 READY / production，正式域名已绑定。线上清单与 APK HTTP 200，实际下载 9,221,798 字节，SHA-256 `2ab31cf00902f89e8d744f115e81c4bc740b93de4251f0b99818370019cfd359`，与本地完全一致。apksigner、aapt、版本检查、相关测试、Web/Android 构建通过，未真机验收、未真实财务写入。固定非 debug 正式签名与私有备份位置见 PACKAGING.md，后续不得重建密钥。旧签名版先卸载再安装，可能丢失本地设置，Google 原表不受影响。前批已推送 a71138eb；本批亦按授权提交并推送 main（精确 SHA 见 Git 历史）。

## 以下为历史批次记录（以当前发布及下方环境表为准）

2.9.5 网页已生产部署（`dpl_Avdw2wuFjH6YQwgf28pYmx2M63Tj`，READY / production，绑定正式域名，HTTP 200；实际 `/assets/index-C2LjG-eE.js` 含 2.9.5）；源码已本地提交 `f0ed062`，推送因当前环境缺 GitHub 凭据失败，远端 main 仍为 `435b4b19fdec314c9b748745279e2983ec2cbcbf`，不得描述为已推送。Android 204：收入首屏去掉副标题和人民币符号，保留千位/两位小数；同期标题追加“同期”；移除首屏卡片外观、压缩为 8px 纵向留白、背景跟随页面。相关测试 36/36、版本检查、生产 Web 构建、Capacitor 同步通过，390/1280px × 明暗 × 原生/浏览器八组合合成 Chromium 验证通过（84px 首屏、透明/无边框/无阴影），未真实写入、未真机验收。Java 21 / SDK 36 / Build Tools 35、36 / Gradle 8.14.3 已实际准备，release 构建成功（203 tasks）；aapt 核验 com.youshu.app / 2.9.5 / 204，产物未签名。原 2.7.0 Android Debug 证书 SHA-256 为 a987681785d44bd9b1ee6d432f6b1f57823527899c428251ba7fda5f2d45ecb3，当前账号与授权范围未找到对应 keystore，故不能冒充覆盖升级。生产旧 APK URL 原为 404，已从历史部署恢复原包到忽略目录 public/downloads，本次部署后 HTTP 200、下载 SHA-256/大小与 2.7.0 清单一致；未更新 android.json。全量测试190/192（既有两项失败），升级通道仍为2.7.0，未发布2.9.5。此前 2.9.2～2.9.4 源码完整保留并随本批提交。原签名需从原打包 Mac 的 ~/.android/debug.keystore 安全迁移并核验证书，不生成替代密钥。

2.9.4 已发布（`dpl_7aLoydVtoYXyCXrmhJpTsyjHekRG`，READY / production，正式域名 HTTP 200，实际 `/assets/index-BUPjm82Z.js` 2.9.4，匿名收入 GET 401 private, no-store）：收入月份区间“～”、单位行精简、卡片间距与首页同为 8px、所选年份标题及右侧录入完成。相关测试 35/35、版本检查与构建通过，390/1280px 合成浏览器四项及柱图年份/分类/录入联动通过，无真实写入；保留所有原有未提交源码，不生成 APK、不 commit/push。

2.9.3 已发布（`dpl_6jnzXvRWqgLWqboj2xw1YrgpZSLf`，READY / production，正式域名 HTTP 200，实际 JS 2.9.3，匿名收入 GET/PUT 401 private, no-store；相关测试 31/31，全量 185/187 两项既有失败，版本检查/构建通过）：同期模式当年显示截至目前实际累计（11 月仅录 1—10 月仍展示），历史年按当前月份完整数据比较，分类/月度联动；收入使用认证会话内存缓存先展示再更新，失败保留旧值、编辑期间不替换、登出/401 清理和 token 隔离。整页重载不持久化收入缓存。390/1280px 合成 Chromium 导航/同期/编辑/退出隔离验证通过；未真实写表，不代表真机验收。仅网页部署，不生成 APK、不 commit/push。

2.9.2 本批网页已发布（`dpl_5EGGg5T2FwjJtsZiQCg1mshfodBu`，READY / production，正式域名 HTTP 200，实际 JS 2.9.2，匿名收入 GET/PUT 401 private, no-store）：收入页六项交互（录入短标签、紧凑年度、点击柱图联动、奋斗/双薪、月度钻取返回、往年同期）完成。13 年源表已只读实核：历史 12 年月度完整，2026 仅 1—10 月；当前上海 11 月同期不纳入 2026，缺月不补零。相关测试 24/24，全量 183/185（两项既有无关断言失败），版本检查/构建通过；390/1280px 合成数据点击与截图通过，无浏览器异常和写请求。本地 2.9.2 / Android 201，仅网页发布，不生成 APK、不更新 App 通道、不 commit/push。

2.9.1 本批已发布（dpl_2z2XosShvkzYRk5JgZt8hwj44E1P，READY / production；正式域名 HTTP 200，实际 JS 2.9.1，匿名收入 GET/PUT 401 private, no-store）：收入页11项精简、动态年份录入弹窗和真实表头分类已完成；13年总额保持原值。相关测试21/21、全量180/182（两项已有无关断言失败），版本检查/构建通过，390/1280px合成数据截图及年份/只读/取消返回交互通过；无真实写入验收。Android versionName 2.9.1 / versionCode 200（仅同步版本，未构建APK）。

前批次状态：2.9.0 收入录入和实时源已发布（dpl_9D8HseWb4PFDRvMRyHRwT15L9Zwr，READY / production）；相关测试 17/17、全量 176/178（两项已有失败）、版本检查与构建通过；正式域名 HTTP 200 和实际 JS 2.9.0 已核验，匿名 GET/PUT 401；390/1280px 合成数据交互验证通过；真实表首次保存未验收。未生成 APK、未更新 App 通道、未提交、未推送。上一批次：2.8.2 收入图表坐标和左边距修复已发布（dpl_3Fjh8CUfvF34QRxtCgqmyWxZki7x，READY / production；正式域名 HTTP 200，实际前端 JS 核验 2.8.2，匿名收入 API 401）；相关测试 12/12，版本检查与 Web 构建通过，隔离 Chromium 合成数据完成手机/桌面截图。未修改生产私有快照与 JWT；未生成 APK、未提交、未推送。2.8.1 已生产发布由上游交接确认，旧版记录保留用于追溯。

历史审查更新日期：2026-10-24。最近一次完整项目审查覆盖前后端引用、依赖、静态资源、原生工程遗留、构建与部署配置、自动化测试和项目文档；本次 PWA 启动优化未访问实盘表格或执行资产数据写入。

## 版本与环境

| 项目 | 当前状态 |
| --- | --- |
| 应用 | 有数 / Asset Monitor |
| 生产地址 | https://asset.kenny5530.asia |
| Git | https://github.com/likaichun5530/asset-monitor.git ，main |
| 本地版本 | 2.9.8 / Android 207；固定正式签名，源码完整提交推送 main |
| 最近已确认生产版本 | 网页版 2.9.8；App 通道 2.9.8 / 207，实际下载哈希/大小/签名核验一致 |
| 最近已确认部署 | dpl_9UQedb955E56xqkY1JPTWFq7ghdG，READY / production，正式域名已绑定 |
| Git 同步批次 | 前批已推送 a71138eb；本批正式签名引用、测试、发布配置和文档按授权提交推送 main；历史条目仅描述当时状态 |
| 用户使用方式 | Android Chrome PWA；2.6.9 开始提供独立测试 APK |
| Android 原生 | Capacitor 8；versionName 2.9.8 / versionCode 207（正式签名 APK 已发布，未真机验收）；使用官方 App 插件接管系统返回键，自定义 Updater 插件负责可信下载、SHA-256 校验和系统安装，打开安装器后结束当前 App 任务，NativeTheme 插件保存主题供下一次冷启动选择主题启动样式；运行时依赖不含 Google Play Services / Firebase |
| 本地 API 包 | server/package.json 的 2.1.10 是开发容器的独立版本 |

## 业务规则

- 评分为 5～100 的整数，不包含每日涨跌与目标合理性评价；保留从 100 开始的动画。
- 容忍偏差为目标的 40%，最低 0.5、最高 2 个百分点；只对超出容忍范围的部分扣分，边界本身不触发提醒。
- 大类每超出 1 个百分点扣 2 分，合计封顶 50；细分每超出 1 个百分点扣 1.5 × 大类权重，权重为实际占比和目标占比较大值，合计封顶 30。
- 现金、期货、黄金无需细分目标；未设置目标的“其他”不参与细分评分。
- IC 保证金比例 ≤70% 不扣分；70%～75% 每个百分点扣 1 分，75%～80% 扣 2 分，80% 以上扣 3 分，分段累计封顶 60。按 14% 保证金率估算，用户已确认账户权益分母与该比例适用。
- 持仓与历史按页面依赖每 60 秒刷新；Market / Futures 独立轮询仍为 5 分钟。
- PWA 首次启动以 #f9fafb 作为系统状态栏回退色，随后由首屏脚本按已保存的应用主题同步；原生 APK 暗夜状态栏与页面底色为 #0d1017、普通卡片色为 #151820，手机总资产区域与页面底色相同；浏览器/PWA 继续使用 #21262f 与 #252e37，白天均跟随页面 #f9fafb。

## 2.5.28 清理结果

- 删除无构建入口的 Electron 主进程、过时的 target 表初始化脚本、无引用的 StatCard、未使用的 origin.png 和两个 Android 模板测试。保留当前平台代码、品牌图与对话框仍使用的助手头像。
- 移除旧脚本专用 googleapis 依赖及 26 个安装包；本地 API 继续复用现有零 Google SDK 依赖的生产处理器。
- 移除无调用的前端快照创建链、币种汇总函数、重复 AI 规则别名、旧目标序列化函数、未使用的参数 / 导入 / 样式，以及现金建议中无人使用的中间结果。保留服务端快照接口、Cron 和旧待同步队列的合并与重试。
- README 改正首页、趋势范围、持仓概况、AI 入口、快照入口、表结构及开发配置；打包指南删除不再可用的 Electron 流程与历史本机产物说明。前端环境示例仅保留公开配置。
- 补全已有交互和暗夜样式引用但未定义的 brand-200 / 300 / 400 色阶；不更改 AI 黑白样式。
- 修正 5 个历史测试失败：旧字号、旧刷新周期与评分边界 / 说明断言；评分规则实现未变动。

## 2.5.29 桌面 UI

- 桌面侧栏改为深墨色导航底座，重新整理品牌区、导航分组、图标容器和选中状态；移动端顶部栏和底部导航不变。
- 桌面顶栏压缩为 76px，与最大 1480px 的内容列对齐，统一在线状态、刷新、用户和设置控件的尺寸与圆角。
- 首页总资产改为唯一的深色主视觉面板，今日盈亏独立分区；普通卡片使用低阴影、细边框和 14px 圆角，强化信息层级并保持暗夜模式一致。
- 已用隔离 Chrome 演示数据检查 1440px 总览、持仓和暗夜总览的实际渲染；移动端继续使用原有规则。

## 仍需单独处理的问题

1. **共享期货账户计算。** 首页取单条 IC 使用率最大值，期货页逐条汇总市值。多份合约共用账户且重复记录权益时，可能低估保证金使用率。本次不擅自更改账户权益模型；后续需按账户合计合约保证金、去重权益，并配合具体数据验证。
2. **一分钟刷新未完全统一。** Market / Futures 的独立轮询仍为 5 分钟，应与用户希望的一分钟统一；本次保持刷新行为，文档已如实说明。
3. **打新提醒失败可能闪动。** 同日请求失败也会清空提醒；后续应保留同日有效结果，仅在跨日时清空。
4. **首次全新安装仍需加载完整图表依赖。** 2.6.5 已将原 gzip 253 kB 的单体脚本拆为业务代码约 91 kB、React 运行库约 54 kB 和图表运行库约 109 kB；后续普通发布可复用两个稳定依赖包，哈希资源也使用长期缓存。全新安装的总脚本量基本不变，后续如需继续降低首次安装时间，可把首屏以下图表改为按需加载并验证占位布局。
5. **真机验证。** Android / iPhone 状态栏、软键盘及 APK 构建不在本次验证范围，不能以 Web 构建通过替代。

## 验证

- 手机视口、4 倍 CPU 限速和约 1.6 Mbps 网络的冷加载测试中，两阶段首页将首次内容绘制由 2.6.6 的约 2.0 秒提前至约 0.6 秒；完整 CSS 与 React 首页仍在随后加载并接管骨架。
- 完整退出并重启浏览器进程、复用已安装 Service Worker 缓存的受控测试中，2.5.0 首屏约 228 ms，2.6.4 约 232 ms；未复现应用代码导致的数秒级冷启动回退。真机若仍长时间停留在启动画面，需要按等待期间显示的画面继续区分 Android / Chrome 启动层与网页首帧。
- 全量 Node 测试 159 项通过；其中部分是源码回归检查，不能替代完整端到端测试。
- 版本一致性、生产构建通过；PWA 预缓存由 3282.65 KiB 降至约 2907 KiB，减少约 375 KiB（11.4%）。
- 122 个 JS/JSX 模块导入与 README / 打包 / 状态文档链接检查通过。
- 隔离 Chrome 演示模式在 390px 和 1280px 宽度下各验证 16 个页面均渲染，无未捕获浏览器异常；未验证真实联网业务操作。
- 本地 API 在无实盘凭据的独立端口启动成功；健康检查及缺少 JWT 配置时拒绝私人请求通过。
- 未执行实盘持仓 / 目标 / 密码写入、真实 AI 调用或手机真机测试；Android 调试 APK 已完成构建。
- Vercel 生产部署返回 READY，已绑定正式域名；源码和发布记录随本批次提交。
