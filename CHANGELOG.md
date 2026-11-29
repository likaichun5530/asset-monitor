## 2.9.12 — 近一年最大回撤（App-only，已发布）

- 新增默认隐藏的小卡片，兼容旧布局，复用长按编辑、排序、隐藏和隐私；原生限定，Web 仍为 2.9.5。
- 按最新快照向前滚动365天、日期排序、窗口内先峰后谷，以最大百分比回撤对应金额展示；沿用总资产余额口径，非现金流调整净值。
- TDD 新增计算/布局测试先失败后通过；相关21项通过；既有 homeCardEditing 24项中23通过，Logo alt 旧断言失败（HEAD 已为空，不属于本批）。Web/Capacitor/正式Gradle成功，签名与版本已核验，无嵌套APK。
- 已发布 Android 2.9.12 / 211：Vercel dpl_7oxwecabHX32RNq2PGSjfWvkLGQC，READY / production；https://asset-monitor-745k7gvrw-li-kai-chun.vercel.app 。正式 APK https://asset.likaichun.cn/downloads/youshu-2.9.12.apk 。
- 新旧域升级清单均返回211/2.9.12与各自host下载URL；双域APK分段完整实下载、拼接校验均为4,263,267字节、SHA-256 1d4cf8e809d70cfefcb1d901d776930ef874c3e05ae23063bfb660fa62a8a82c。清单no-store；新域首页200，匿名holdings401。
- Playwright原生环境模拟：默认隐藏、长按编辑添加、刷新持久化、隐私隐藏、减号隐藏与重新添加入口通过；390×844/1440×1000截图视觉检查通过，标注演示数据非真实账户。工作区截图 youshu-maxdrawdown-mobile.png / youshu-maxdrawdown-desktop.png；浏览器即使存储启用也不显示新卡。未执行真机安装；模拟中App/Updater插件不可用属浏览器限制。
- 网页保持原行为与Web版本2.9.5；为上传APK与更新清单创建生产部署，新功能限原生。保留既有未提交工作树，未commit/push，未写实盘或Sheets。


# 发布记录

## 2.9.14 — 资产分类改名

- Bond 改为 Stable，中文为稳健；Crypto 中文改为加密，兼容历史数据。
- Android 签名包与生产部署待验证。

## 2.9.13 — 行情页每分钟刷新（本地待发布）

- 行情页前台自动拉取由 5 分钟改为 1 分钟；独立期货页和 Apps Script 频率不变。

## 2.9.11 — 新域名迁移与 Android 桥接升级（已发布）

- 主域名 https://asset.likaichun.cn；腾讯云 DNSPod `asset` CNAME → `71b5a11ffab10f45.vercel-dns-017.com.`，记录 ID `2448316825`，TTL 600；Vercel 配置核验 misconfigured=false。未动 NAS/其他 DNS。
- Android 2.9.11 / 210，包名 com.youshu.app，沿用正式签名；新包 API、升级清单、可信下载域名均为新域名。原生 ZIP 无嵌套 APK；Web 展示仍为 2.9.5，原有未提交 UI 改动保留。
- APK 4,262,404 字节；SHA-256 `7605dc1fbe23256dc12a688d54b779b351e4104c150a7639077577868f2c108a`；新旧域名均实下载完整文件，哈希相同。APK：https://asset.likaichun.cn/downloads/youshu-2.9.11.apk 。
- `/updates/android.json` 经 rewrite 复用 health 函数并按固定 host 白名单选择下载域名，确保旧版只信任旧 host 的更新器可升级；新版始终使用新 host。元数据实现 `api/_android-update.js`，静态参考 `public/updates/android-current.json` / `android-legacy.json`，后续发布须同步三处元数据，勿恢复同名静态 android.json（会抢占 rewrite）。
- 最终部署 `dpl_CevSQxRhq7jaR1Q6wxDxBUhgJJC6` READY / production，https://asset-monitor-ai36mhtng-li-kai-chun.vercel.app 。新站 HTML/health 200；新旧升级清单 200、no-store；新旧匿名 holdings 401、/.env 404。既有签名匹配、aapt 版本核验通过，相关 19 项测试通过（18 项回归 + 1 项双域通道）。未真机安装；无 Sheets 写入、无快照测试、无认证放宽。
- 已解决静态资源优先于 host rewrite 的兼容陷阱及 Hobby 12 函数限额（复用 health，未增加函数）。网络较慢，新域下载断点续传后完整 SHA-256 通过。为保留用户既有工作树，未 commit/push Git。


## 2.9.10 — 账户健康度明细排版（App-only 已发布）

- 使用 Capacitor.isNativePlatform() 隔离：原生按资产分组、规则逐行、两位小数；浏览器/PWA 保持原有组件与文案，Web 展示固定 2.9.5。评分引擎与金融数据未修改，已有收入/返回键改动完整保留。
- 相关测试 18/18，通过版本检查、Web build、Capacitor sync、正式 Gradle release；隔离回归断言通过。App 2.9.10 / 209，包名 com.youshu.app，固定正式证书核验通过。未真机安装/视觉验收，未 commit/push。
- APK：`public/downloads/youshu-2.9.10.apk`，4,262,420 字节，SHA-256 `faf4dcac66dfc0072ba2f7789ac2fdc61578dc8d081ded53ead69369e0f0ecae`。构建时排除原生 assets/public/downloads，ZIP 检查无嵌套 APK。
- 最终部署 `dpl_9Rq2ByrshpRQSjycacdZspA8UNCR` READY / production，绑定 https://asset.kenny5530.asia；部署 URL https://asset-monitor-l98uc0wu5-li-kai-chun.vercel.app 。正式域名 HTML 200、在线清单 2.9.10 / 209、APK 实下载大小及 SHA-256 与本地一致。
- 同批初次构建发现下载目录嵌入导致包膨胀，已移除打包目录内下载副本并重新构建、核验、覆盖发布；版本未再次升级。SDK 远程 manifest 代理 407 为非阻断警告，最终构建成功。


## 2.9.9 — 收入 Android 系统返回（App 升级通道已发布）

- 修复收入主页返回总览；月度明细先返回分类列表，监听随状态/卸载清理。录入弹窗优先逻辑保持不变。
- 相关测试 49/49，通过版本检查、Web build、Capacitor sync、正式 Gradle release。App 2.9.9 / 208，网页固定展示 2.9.5。
- 沿用固定正式签名；未真机安装验收、未真实财务写入、未 commit/push。
- APK 4,261,796 字节；SHA-256 `745f5d17fa27d40701046b0aecdb6f7e592649d13a9632862056fbffcfa17d53`。部署 `dpl_4M4Fr2JidZBEaF699HBcojH723Ur` READY / production，绑定正式域名；HTML、清单和 APK 均 HTTP 200，清单 no-store，实下载大小/哈希/正式证书与本地一致。生产 URL：`https://asset-monitor-1dd7dhe2z-li-kai-chun.vercel.app`。


## 2.9.8 三项 UI 调整与同签名升级

- 收入金额下显示“更新于 YYYY/MM/DD”，移除原重复更新时间行；录入按钮直接复用目标页 TargetEditButton，导航标签不变。
- Home 仅资产主区后间距增加 8px，不改全页 gap。390/1280px × 明暗 × 原生/浏览器八组合合成 Chromium 实测均 +8px；金额下日期唯一、目标/录入按钮计算样式一致，未溢出，无页面异常。截图与量测结果在工作区 ui298-*.png / ui298-results.json。
- 保留上一批 2.9.7 所有源码及账户隔离持久缓存，冷重载/失败保留/编辑保护/换账户/401 再重载合成回归通过；无真实财务写入或统计更改。收入/升级通道相关测试通过；全量 197/199 项通过、2 项原有导航断言失败，原始 af687d12 复现，未借本批更改不相关导航。
- Web 与 App 2.9.8 / Android 207；版本检查、Web build、Capacitor sync、Gradle release 通过。正式签名保持 `9ea9719dce4588c14d0b236b4c6d522035f62b09795baed2701a01711156db8e`，由 2.9.6/2.9.7 可覆盖升级，未真机安装验收。
- 部署 `dpl_9UQedb955E56xqkY1JPTWFq7ghdG` READY / production，正式域名绑定。清单与 APK 实下载匹配：4,261,760 字节，SHA-256 `faadb7fb99c97089e3bd9716db32407c2332fe19d3c65b06954b5249e24c49e1`；在线下载包 apksigner 已验证。仅当前 APK 上线，旧包留仓库忽略的 release 归档，不删除历史部署；原生包排除静态下载 APK，防止嵌套打包膨胀。
- 本批与 2.9.7 缓存源码按用户授权完整提交推送 main；提交号以 Git 历史/远端核验为准。APK、密钥、凭据、私人财务不入 Git。



## 2.9.7 — 收入冷启动持久缓存与恢复线上升级（已发布）

- 根因：2.9.3 收入缓存只在模块内存，App/页面重开即丢失。现沿用资产页的同源 localStorage 标准保存单份用户归属缓存，已登录冷启动先展示再后台刷新；身份使用 JWT 中稳定 username，不使用令牌做缓存 key，不新增权限、不加入 SW/HTTP 公开缓存。此存储不是硬件加密保险箱，安全边界与现有资产缓存相同。
- 登出/401 清理持久缓存，跨账户不读取，token 轮换可继续同账户缓存；旧会话响应不能回填，已核验编辑结果不被迟到后台响应覆盖。刷新失败保留数据并提示，展示源数据更新时间；无缓存首次仍加载。
- 新增 cold-module/令牌轮换/跨账户/登出/401/旧请求覆盖编辑回归测试。相关 38/38 通过；完整测试在此前基础上仍仅桌面导航与设置页两项既有源码断言失败。合成 Chromium 真正 page.reload 验证：网络挂起仍显示缓存、失败提示与保留、编辑不被 refreshKey 覆盖、换账户无数据泄露、401 后再次 reload 无收入；未真实写表、未真机验收。
- 版本仅升一次 2.9.7 / Android 206；Web 构建、Capacitor 同步、Gradle release 通过。沿用固定正式签名（指纹见 PACKAGING），未新建密钥。按用户最新要求恢复线上升级，仅托管当前 `public/downloads/youshu-2.9.7.apk` 和活动清单，不重新上线历史包、不额外复制 AI 目录。可由 2.9.6 / 205 覆盖升级。
- APK 4,261,156 字节；SHA-256 `e043a01fe6b2862a8928448abd07940ddf26448adfafb7f98988fde25b9426af`。部署 `dpl_FfXbbnseJrDFHRXoCwkp8cthRKQR` 为 READY / production，正式域名已绑定。HTML、实际 JS `/assets/index-pgJZ1NRi.js`（2.9.7 及新缓存逻辑）、活动升级清单、APK 均 HTTP 200；清单 no-store，实际下载大小/哈希/正式签名/包名/206/2.9.7 均核验一致，匿名收入仍 401 private, no-store。未 commit、未 push。

## APK 迁出线上 — 静态托管清理（已部署）

- 按用户要求，APK 已转存 `/vol1/1000/AI/youshu-2.9.6.apk`（9,221,798 字节，SHA-256 `2ab31cf00902f89e8d744f115e81c4bc740b93de4251f0b99818370019cfd359`）及 `youshu-2.7.0.apk`（5,382,454 字节，SHA-256 `30d113f6954343e259159d6baf91977248936d27beee0b8a25f2296761c2ed40`）；逐一与原文件校验一致。最新安装版原始清单保存在同目录 `youshu-2.9.6-update-metadata.json`。
- 当前生产部署移除 public/downloads 的两个 APK（共 14,604,252 字节）及在线 android.json，dist 不含 APK。不删除源码、Android 构建产物或正式签名，不改私人财务。
- 既有客户端没有暂停通道开关；保留原清单会让旧版提示下载不存在的 APK，因此撤下活动清单。新检查不会获得可升级清单，手动检查会提示“检查更新失败（404）”；客户端可能仍保留此前缓存红点，本批未改客户端代码，不能声称已清除所有旧提示。
- 这是用户明确要求的静态二进制/清单撤除，不是新应用发布：不改运行代码或公开配置，不升应用版本，不新生成或发布 APK；安装版仍 2.9.6 / 205，Web 仍 2.9.5，JS 文件仍 index-iWnOuudk.js。
- 部署 `dpl_8PnDJCvjnauQeMhjiPznGZuHz31H`，READY / production，已绑定正式域名。实测首页及原 JS 200，两个 APK 和活动清单均 404，匿名持仓/收入 API 均 401 private, no-store。版本检查、升级器测试 7/7、Web 构建通过。
- 未删除 Vercel 历史部署，因此历史快照仍可能保留 APK；本次只从当前生产部署移除，不能视为历史存储已彻底回收。未 commit、未 push。

## 2.9.6 — 固定正式 Android 签名与安装包（App 通道已发布）

- 按用户授权新建持久 RSA 3072 release 签名；从本版起后续使用同一签名，无需用户签名。私钥与随机强密码保存在当前用户仓库外 0700/0600 私有目录，附受限备份；位置和证书指纹见 PACKAGING.md，不进入 Git/APK/公开目录。
- 旧 debug 版不能覆盖安装本版，首次需先卸载旧 App 再手动安装；本地设置/登录/缓存可能丢失，Google 原表不受影响。后续保持 com.youshu.app 与同一证书，递增 versionCode 即可覆盖升级。
- 本批只升一次为 2.9.6 / 205；Web UI 保持 2.9.5，未新增业务交互与真实财务写入。版本检查、相关 Android/升级器测试、Web 构建、Capacitor 同步及 Gradle assembleRelease 通过；apksigner 验证 v2 签名，aapt 核验包名和版本。不是手机真机验收。
- APK：`public/downloads/youshu-2.9.6.apk`，9,221,798 字节，SHA-256 `2ab31cf00902f89e8d744f115e81c4bc740b93de4251f0b99818370019cfd359`。线上升级清单和 APK 均 HTTP 200，实际下载大小/哈希与本地和清单一致；清单 no-store。二进制按规则不提交 Git。
- 部署 `dpl_5yind6cLWeSvvUv2vDB3r8xgoq73`，READY / production，正式域名已绑定；实际 JS `/assets/index-iWnOuudk.js` 核验网页覆盖版本 2.9.5 与原生包版本 2.9.6。
- GitHub：前批已推送至 a71138eb；本批源码、签名引用配置、版本清单和维护文档按用户授权提交并推送 main，精确提交号以 Git 历史为准。未提交密钥、密码、APK、私人数据。

## 2.9.5 — 收入首屏紧凑与金额格式（网页已发布，APK 未发布）

- 收入首屏去掉金额副标题；同期模式标题追加“同期”；金额保留千位及两位小数，不显示人民币符号。
- 首屏移除普通卡片背景、边框和阴影，横向 16px、纵向 8px，跟随明暗/原生页面底色；年份、柱图、分类月度钻取及录入逻辑保持。
- 相关测试 36/36、版本检查、生产 Web 构建与 Capacitor 同步通过。390/1280px × 明暗 × 原生/浏览器八组合合成 Chromium 验证通过，首屏实测 84px、透明/无边框/无阴影，未真实写入，不等同真机验收。
- 版本 2.9.5 / Android 204；此批新增运行代码故按规范只升版一次。Java 21 / SDK 36 / Build Tools 35、36 / Gradle 8.14.3 已在当前工作区实际准备；`assembleRelease` 成功（203 tasks）。aapt 核验 com.youshu.app / 2.9.5 / 204；产物为 unsigned，不能冒充可安装升级包。
- 已发布 2.7.0 APK 原签名证书 SHA-256 为 `a987681785d44bd9b1ee6d432f6b1f57823527899c428251ba7fda5f2d45ecb3`（Android Debug）。当前账号/授权工作区未找到原 keystore，必须提供原私钥才能兼容覆盖；未生成新签名、未更改升级清单。
- 此前生产旧 APK URL 实测 404；已从历史部署 `asset-monitor-irzowvalc-li-kai-chun.vercel.app` 恢复原 2.7.0 到忽略目录 public/downloads，大小 5382454，SHA-256 与清单完全一致，apksigner 验证通过。本次部署后线上 HTTP 200，实际下载大小与 SHA-256 均与原清单一致，旧通道恢复。
- 全量测试 190/192，仍为既有桌面导航及设置页源码断言两项失败；相关 36 项全过。网页已部署 `dpl_Avdw2wuFjH6YQwgf28pYmx2M63Tj`（READY / production）；正式域名 HTTP 200，实际 `/assets/index-C2LjG-eE.js` 含 2.9.5，匿名收入 API 401 / private, no-store。源码已本地提交 `f0ed062`；GitHub 推送因凭据缺失失败，远端 main 仍为 `435b4b1`。未发布新 APK、未更新升级清单。

## 2.9.4 — 收入页文案与布局细节（已发布）

- 月份区间统一使用全角波浪号“～”；历年趋势单位行仅保留“单位：万元”。
- 外层卡片间距复用首页 space-y-2（8px）；年度总览标题显示所选年份，移除页内年度下拉框，录入按钮置右。柱图切年、分类月明细、弹窗年份、细柱轻高亮及缓存/JWT 保护保持。
- 相关测试 35/35，版本检查及 Web 构建通过；390/1280px 合成 Chromium 四项与点柱联动、分类、弹窗切年通过，卡片间距实测 8px，无写请求和页面错误。非真机/真实写入验收。
- 2.9.4 / Android 203 仅同步版本；仅网页部署，不生成 APK、不更新 App 通道、不 commit/push。
- 部署 `dpl_7aLoydVtoYXyCXrmhJpTsyjHekRG`，READY / production，正式域名已绑定；HTTP 200，实际 `/assets/index-BUPjm82Z.js` 核验 2.9.4，匿名收入 GET 401（private, no-store）。

## 2.9.3 — 今年实际累计与收入缓存优先（已发布）

- 往年同期历史年度仍按上海当前月份累计，缺月不补零、不推算；当年始终显示源表截至目前实际累计，11 月仅录入 1—10 月也正常绘柱。年份、分类及月度钻取同步同期范围，历史缺月不展示伪造分类金额；18px 细柱和录入年份保留。
- 收入切页返回先显示当前认证会话内存缓存，再后台更新；有缓存不闪加载，失败保留旧数据并简短提示。首次无缓存仍加载，编辑期间不替换弹窗数据，保存读回同步缓存。
- 缓存仅在当前页面会话内存，整页重载后重新读取；沿用认证 token 隔离及登出/401 清理，迟到旧会话响应不回填。未向 localStorage 或 Service Worker 持久化私人收入，未改 JWT、API 函数和真实源表。
- 390/1280px 隔离 Chromium 合成数据验证今年 10 月数据在 11 月同期绘柱、历史 11 月分类联动、反复导航无加载闪烁、失败保留、编辑稳定及登出隔离；不是手机真机或真实写入验收。
- 本地 2.9.3 / Android versionCode 202（仅同步版本）；无 APK、无 App 通道更新、无 commit/push。
- 相关测试 31/31，全量 185/187（仍为此前桌面导航、设置页两项无关源码断言失败），版本检查和生产构建通过。部署 `dpl_6jnzXvRWqgLWqboj2xw1YrgpZSLf`，READY / production，正式域名已绑定；HTML HTTP 200，实际 `/assets/index-BHT55Bu8.js` 核验 2.9.3；匿名收入 GET/PUT 均 401（private, no-store）。

## 2.9.2 — 收入年份联动、月度分类与往年同期（已发布）

- “录入收入”按钮缩为“录入”；年度选择紧凑为 88×32px。点击柱图/年度明细同步年度总览、分类与轻高亮，保持 18px 细柱。
- 分类“奋斗”显示为“奋斗/双薪”；点击分类查看所选年真实已记录月份金额，可返回；缺月/空分类不补零，明确零保留。
- 新增“往年同期”开关，按 Asia/Shanghai 当前月份累计至当月（含当月），逐月完整才绘柱；不以全年合计代替同期。
- 2026-11-02 只读实核 13 年源表：2014—2025 均有 12 个月，2026 为 1—10 月；当前 11 月口径下仅历史 12 年可比较，2026 未纳入并简短说明。源年度合计及原始舍入差额不改；金额不进入仓库/前端。生产继续原服务账号实时读，JWT/tokenVersion、history 分发及写入边界未改，函数数未增。
- 相关测试 24/24，全量 183/185（沿用两项已有无关断言失败）；版本检查、Web 构建通过。390/1280px 合成数据实际点击验收：年份联动、月明细/返回、1—11 月同期、缺数据排除、录入初始年份通过，无页面异常或写请求。
- 部署 `dpl_5EGGg5T2FwjJtsZiQCg1mshfodBu`，READY / production，绑定正式域名；匿名 HTML HTTP 200，实际 `/assets/index-DQaQOyfO.js` 为 2.9.2，含同期界面；收入 GET/PUT 均 401（private, no-store）。
- 版本 2.9.2 / Android versionCode 201（仅同步版本）；未真实测试写入、未生成 APK、未更新 App 通道、未 commit/push。

## 2.9.1 — 收入页精简与按年弹窗录入（已发布）

- 移除公积金切换、完整年度备注/星号、同比、累计和底部冗长注释；总收入继续含公积金，保留原表合计。
- 柱宽上限 18px，移除灰色选中背景，保留轻微蓝色高亮；共用资产趋势轴/边距。
- 录入仅由按钮打开弹窗；年份来自真实年度，按公式安全性动态判定可录入。实读 13 年，目前仅 2026 B2:H13 可写，历史只读，不创建年度。
- 按最新表头展示工资/奋斗/绩效/奖金/出差/公积金/补贴；兼容旧快照别名。2023 E1 原表返回替代字符，保留金额并标作原表分类（E列），不猜类别、不修改表。
- 相关测试 21/21；全量 180/182，两个已有无关源码断言失败与 2.9.0 一致；版本检查和生产构建通过。390px/1280px Chromium 合成数据截图已检查，柱宽约18px、无灰背景、年份只读提示/切换及取消返回正常，无页面异常。
- 部署 dpl_2z2XosShvkzYRk5JgZt8hwj44E1P，READY / production，正式域名 HTTP 200；实际 `/assets/index-Ciga80V4.js` 为 2.9.1；匿名收入 GET/PUT 401（private, no-store）。
- 未真实写入收入，首次真实保存尚未验收；未生成 APK、未更新 App 通道、未 commit/push。

## 2.9.0 — 2026-11-01 收入月度录入与实时 Sheets（已发布）

- 沿用持仓弹窗/认证/Google 服务账号写入模式，年度→月份→真实分类录入或编辑绝对金额；保存后真实源读回核验。
- 只写公式保护的月度输入格；实读确认当前 2026 B2:H13 可编辑，历史静态汇总年度只读；不改汇总、公式或插删行。
- 版本冲突、金额验证、RAW 防公式注入、失败不假成功；仍复用 history 函数，收入目标与资产表隔离。
- 收入及共用图表测试 17/17，版本检查与 Web 构建通过；全量 176/178，两个已有无关源码断言失败（与 2.8.1/2.8.0 记录一致）。
- 部署：dpl_9D8HseWb4PFDRvMRyHRwT15L9Zwr，READY / production，正式域名 HTTP 200，`/assets/index-CVtmAnqH.js` 核验 2.9.0，匿名收入 GET/PUT 均 401（private, no-store）。
- 隔离 Chromium 390px/1280px 合成数据编辑、成功回显及结果不明阻止重提通过，无页面异常、无水平溢出；不代表真机/真实收入写入验收。
- 未对真实原表做测试写入；用户首次真实金额保存未验收。未生成 APK、未更新 App 通道、未 commit/push。详见 docs/INCOME_WRITE.md。

## 2.8.2 — 收入图表坐标和左边距修复（已发布）

- 部署：dpl_3Fjh8CUfvF34QRxtCgqmyWxZki7x，READY / production，已绑定正式域名；匿名 HTTP 200，实际 JS `/assets/index-CepxpYKk.js` 含版本 2.8.2；匿名收入 API 401。

- 根因：收入卡片仍叠加 16px 手机横向 padding，且轴配置为复制值；截图中的默认灰实线/短刻度不能视作已统一。现在收入与资产趋势真正复用公共轴、万元格式、margin 和卡片 padding，移除手机额外横向留白。
- 连续覆盖月份压缩为 1—10月；不填补缺失月份，不改收入口径、私有快照或 JWT。
- 相关测试 12/12；版本检查和 Web 构建通过。390px/1280px 隔离 Chromium 合成数据截图完成；断言无 Y 轴实线、无短刻度，无浏览器异常；不代表真机或真实账户验收。
- Android 2.8.2 / versionCode 198；当前无 Java/Android SDK，未生成 APK，升级通道不变。未 commit/push。

## 2.8.1 — 2026-11-01 收入真实源刷新与趋势图统一（本地，未发布）

- 使用主 profile 已有 Sheets 专用只读 OAuth 真实读取收入原表，更新 13 年私有年度快照；2026 覆盖从 1～9 月更新至 1～10 月，历史年度总额与旧快照一致。
- 新增可重复执行的本地刷新脚本和源列映射；凭据不复制至部署端，金额不进入仓库或构建产物；页面明确快照非实时，展示北京时间读取时间。
- 收入柱图对齐资产趋势的容器 padding、左右边距、44px Y 轴、刻度字体/灰度、横网格及提示框；手机年份自动稀疏，保留未完整年度标记。
- 版本 2.8.1 / Android versionCode 197；相关测试 25/25，Web 构建和版本检查通过；全量 169/171，仍为已有两项无关源码断言失败。
- 按本次指令不部署任何通道、不修改线上配置、不生成 APK、不 commit/push。2.8.0 已发布状态由上游交接确认；下方 2.8.0 条目保留的是其初次本地交付时记录，不能作为当前线上状态。
- 发布待办：后续明确授权时安全更新生产 `INCOME_SNAPSHOT_JSON`，详见 `docs/INCOME_READONLY.md`。

## 2.8.0 — 收入只读模块（本地待审核，未发布）

- 在持仓与目标之间新增收入入口：年度总览、历年趋势、分类明细、公积金含/不含切换。
- 接入现有认证保护的只读收入 API，服务端配置年度快照；真实金额不进入公开前端源码。使用非实时 13 年已核验数据，不虚构月趋势或同期比较。
- 保留源表总额及分类舍入差额；未完整年份不与上一完整年直接同比。
- 版本 2.8.0 / Android versionCode 196。相关测试 20/20、Web 构建和版本检查通过；全量 164/166，两个已有失败已在原始 HEAD 复现。
- Android 构建受缺少 Java / SDK 环境阻塞，未生成 APK、未更改在线升级清单。按本次明确要求未部署任何通道、未提交、未推送。
- 配置与验证说明见 `docs/INCOME_READONLY.md`；生产前需安全注入服务端收入快照。

## 2.7.0 — 2026-10-24 目标范围逐行标注（不升版）

- 部署：dpl_9H3vFkx1BMaroC6KazHA1hdZ2Pho，READY，已绑定生产域名。
- 移除表头统一图例，每行范围尺下方对应显示下限、目标、上限及百分比。
- 仅更新网页，不生成 App 升级包。

## 2.7.0 — 2026-10-24 网页列宽修正（按要求不升版）

- 部署：dpl_HzgSsa98W7s29Hp6bZ7pTxvBVh51，READY，已绑定生产域名。
- 目标表类别/金额/当前占比列分别分配 12%/18%/40%，当前占比为最宽列，范围尺随列宽展开并增加当前、目标、合理区间图例。
- 仅部署网页，不生成或推送 App 升级包。

## 2.7.0 — 2026-10-24 网页与 App 升级包已发布

- 部署：dpl_VCLXrmLjfh7bQ53qj6N4Wcht1AHg，READY，已绑定生产域名。
- 资产账户菜单默认展开，仍可手动折叠。
- 网页和 Android 版本统一为 2.7.0；手机功能保持，发布版本同步升级包。
- 汇总 2.6.27～2.6.38 的 PC 布局、侧栏、卡片和品牌调整。

## 2.6.38 — 2026-10-24 PC 网页版已发布

- 部署：dpl_hdJ2koPASfV2dYFVZDfoW6NgseJH，READY，已绑定生产域名。
- 品牌区高度保持，Logo 和有数名称整体下移 4px；手机不变。

## 2.6.37 — 2026-10-24 PC 网页版已发布

- 部署：dpl_Gvg6iKq93e5G5cg6BPac3NZkZPue，READY，已绑定生产域名。
- 品牌区从 88px 收至 72px，保留 Logo 与名称尺寸；主菜单和资产菜单行高减少约 5%。
- 手机保持原样。

## 2.6.36 — 2026-10-24 PC 网页版已发布

- 部署：dpl_5oNzQaE5gAQe4fgXY7JQoXLYbhLh，READY，已绑定生产域名。
- PC 侧栏 Logo 调整为 48px，品牌名称为 26px，间距 14px；手机不变。

## 2.6.35 — 2026-10-24 网页版已发布

- 部署：dpl_EYRYuEw6GPodYcUVDz19PyvvzbLD，READY，已绑定生产域名。
- 移除侧栏 ASSET MONITOR 英文副标题和 Logo 外框、底板、阴影。
- Logo 与有数品牌名称共用返回首页链接。

## 2.6.34 — 2026-10-24 PC 网页版已发布

- 部署：dpl_HqxoUz179vF93dhcjZ8esdFsUN3S，READY，已绑定生产域名。
- PC 全部资产详情页隐藏顶部整行标题和 AI 入口，直接展示资产内容。
- 手机详情顶栏与返回入口保持原样。

## 2.6.33 — 2026-10-24 PC 网页版已发布

- 部署：dpl_C1pScpVqMnGwaARpD82y9m3A9Map，READY，已绑定生产域名。
- PC 美股、A股、港股、日股、黄金、基金、虚拟币详情将金额概览和历史趋势合成左右一张卡片，保留时间范围切换。
- 手机仍上下独立卡片；现金、期货原无资产历史趋势，本次不新增。

## 2.6.32 — 2026-10-24 PC 网页版已发布

- 部署：dpl_E8muCGTmh1HeY2wRdKXzXfjxoufW，READY，已绑定生产域名。
- PC 改为工作区内部滚动，文档和侧栏固定在视口内，减少滚动内容进入 Safari 工具栏背后的背景变色。
- 手机滚动布局保持原样；未进行 Safari 真机视觉验证。

## 2.6.31 — 2026-10-24 PC 网页版已发布

- 部署：dpl_6eVxhspHwfXwFCfBbn2RFLFz1yyA，READY，已绑定生产域名。
- PC 侧栏区分一级功能和资产子列表，二级入口缩进并收紧行高，删除图标底块。
- 选中态改为浅蓝底与左侧指示线，去除凸起卡片和右侧圆点；资产组增加分隔并保留折叠。
- 同步白天和暗夜样式，仅作用于 1024px 以上；手机 UI 不变，未提交 Git。

## 2.6.30 — 2026-10-24 PC 网页版已发布

- 部署：dpl_3Uc4HxYpeUhbH39HiwcQJQ6fi66z，READY，已绑定生产域名。
- PC 总览、持仓、行情、目标统一隐藏顶部标题和 AI 入口整行。
- 仅 1024px 以上生效，手机顶栏和侧栏导航保持。

## 2.6.29 — 2026-10-24 PC 网页版已发布

- 部署：dpl_BmZvzjhKShbvoG5m5RZEsFfBVaZM，READY，已绑定生产域名。
- 提高 PC 总览顶栏隐藏规则优先级，确保标题与右侧 AI 入口整行隐藏，不受响应式 flex 样式覆盖。
- 仅影响 1024px 以上总览，其他页面及手机顶栏保持原样。

## 2.6.28 — 2026-10-24 PC 网页版已发布

- 部署：dpl_BBAJoLxWUXWo2Mnnskj4c1MSqHJd，READY，已绑定生产域名。
- 仅 PC 总览隐藏顶部整行标题，保留手机顶栏。
- 分析卡改为自然高度，日历分配更宽列，金额取消省略，修复末行裁切；窄桌面日历独占一行。
- 放大货币圆环和图例、健康度评分与建议，内容纵向分布填满卡片。
- 手机样式及 App 更新通道保持不变；未提交 Git。

## 2.6.27 — 2026-10-24 PC 网页版已发布

- 部署：dpl_HiPbS6Z6NuGkhxXN3tQiGVj5WFNu，READY，已绑定生产域名。
- 仅在 1024px 以上统一正常字宽数字、标题与表格字阶，精简盈亏装饰和卡片阴影。
- 压缩桌面顶栏与行情格子的空白，提高日历金额字号，分析卡高度随内容伸展。
- 保留总资产内嵌趋势、三张分析卡同排与红涨绿跌。
- 手机断点样式不变；本次仅发布 PC 网页，App 更新通道保持 2.6.26；未提交 Git。

## 2.6.26 — 2026-10-20 App 升级包与网页版已发布

- 部署：dpl_9AjEnM49jYXmNJjF9zsrs4T6Tuyy，READY，已绑定生产域名。
- 期货页直接显示 Market 名称，读取全部名称或代码以 IC 开头的行，不再只匹配当月、近月和远月。
- 统一前后端贴水和年化口径：现货减期货，除以期货价格，再按剩余自然日折算 365 天年化；升水保留负数。
- 按上海自然日计算剩余天数，无价格或已到期不显示年化。交割日继续按合约月份第三个周五推算，未引入节假日顺延日历。
- 网页版同步 2.6.26，部署 dpl_Bho9AKXhBkHdAK6yvjfrgwz2kbXH，READY，已绑定生产域名。
- 功能代码已提交并推送 GitHub：ec3f80f；本次网页发布记录未提交。

## 2.6.25 — 2026-10-06 App 升级包与网页版已发布

- 部署：dpl_9K25qyYrNBK4LhCH5AXfmBTYvysB，READY，已绑定生产域名。
- 原生 App 资产趋势点位提示将备注单独换行，长备注自动折行。
- 包含自 2.6.21 以来的桌面调整；网页版同步 2.6.25，趋势备注同样独立换行。
- 网页部署：dpl_6YhtfWJfka2T8HregUBtXyhcn7bp，READY，已绑定生产域名。

## 2.6.24 — 2026-10-03 网页版已发布

- 部署：dpl_8qSp3xwCZX5ft1Cjfyt8x6t9Pt6F，READY，已绑定生产域名。
- 桌面网页版取消首次启动 Logo 画面，直接显示页面，不再等待启动计时器。
- 桌面网页版取消启动、进出页面及配置明细的滑动效果，手机端效果保持。
- 本次只发布网页，App 升级通道保持 2.6.21。

## 2.6.23 — 2026-10-03 网页版已发布

- 部署：dpl_7XQQb8LmWNMJAMN8cc2EGGS2g1xA，READY，已绑定生产域名。
- 桌面导航分组文字加大，标题栏背景与页面一致。
- 左下角用户名展开编辑布局、刷新数据和设置菜单。
- 桌面收益日历日期右上、金额下方居中，限制溢出。
- 删除行情、持仓和目标页面顶部整行概览卡片。
- 本次发布网页版，App 升级通道保持 2.6.21；未提交 Git。

## 2.6.22 — 2026-10-02 网页版已发布

- 修复桌面启动容器固定一屏高度并隐藏溢出导致页面无法上下滚动的问题；桌面恢复文档滚动，手机保留独立滚动。
- 本次仅更新网页版，App 升级通道仍为 2.6.21。
- 部署：dpl_8pef3NvL8ZGNXJB6Zx4RQATCjyXh，READY，已绑定生产域名。

## 2.6.21 — 2026-09-27 App 升级包与网页版已发布

- App 升级通道部署：dpl_5aaZf7rdkUSHZpE4M9f2eFDDu2eK，READY，已绑定 https://asset.kenny5530.asia 。
- 网页版部署：dpl_4TNfzVBvAU1qCrbD37vMzAsAugXk，READY，已绑定 https://asset.kenny5530.asia 。

- 每个新版本仅在首次发现时自动弹出一次升级提示；关闭后不再反复打扰，手动检查更新仍可重新打开升级窗口。
- 未安装已发现的新版本时，手机右上角设置图标、桌面侧栏设置入口和设置菜单“关于应用”持续显示红点；升级完成并确认已是最新版后自动清除。
- 原生暗夜模式下的导航栏、设置页、卡片和其他中性分割线统一为更清楚的深色分割线。
- 关于应用的 Logo 区域在暗夜模式下使用卡片底色；收益日历的收益数值固定在格子下方居中，日期保持右上角。

## 2.6.20 — 2026-09-27 App 升级包已发布，网页版保持 2.6.18

- App 升级通道部署：dpl_C7RfU8b1aJkYEPYjDsWexbofv59n，READY，已绑定 https://asset.kenny5530.asia 。

- 原生手机暗夜页面、状态栏和启动背景调整为参考图的深灰黑 `#0d1017`，普通卡片调整为略亮的 `#151820`；总资产区域继续与页面背景同色。
- 原生行情页分组标题和报价格子的分割线调整为更深、更清楚的 `#242832`。
- 系统安装器打开后立即结束并移除当前 App 任务，避免安装完成后继续显示旧 WebView；安装新版后重新打开即加载新版本。

## 2.6.19 — 2026-09-27 App 升级包已发布，网页版保持 2.6.18

- App 升级通道部署：dpl_ASWiUEXGHvBPafBWxebyugP2M8cS，READY，已绑定 https://asset.kenny5530.asia 。

- Android 启动只保留系统启动 Logo，Activity 等待 WebView 时改用纯色窗口背景；原生首页立即开始滑入，消除第二张 Logo 和中间空白闪屏。
- 收益日历日期固定在格子右上角，涨跌金额继续居中显示。
- 应用内升级完成并返回前台时核对系统版本，清理旧 Service Worker 与静态缓存后自动重载，无需手动重启 App。
- 暗夜页面、标题栏和系统状态栏背景统一为纯黑色，普通卡片加深为 `#151515`。
- 升级说明改为带序号的逐条换行列表。

## 2.6.18 — 2026-09-27 已发布

- 部署：dpl_5YAKwxA1zHwLhTPFyVhusvfgKhhx，READY，已绑定 https://asset.kenny5530.asia 。

- 手机底部导航切换总览、行情、持仓、目标时取消页面滑动，点击后直接切换。
- 目标页点击资产类别进入配置详情和继续进入编辑时，补充 300ms 从右向左滑入动画。
- 各类资产详情页的顶部返回和 Android 系统返回统一回到首页，并保持返回方向动画。
- 原生 APK 启动时只显示 Android 启动 Logo，网页接管阶段不再重复显示第二张缩小 Logo；同时收紧原生 Logo 尺寸，消除大图闪成小图的问题。

## 2.6.17 — 2026-09-27 已发布

- 部署：dpl_HKeTyopsKJT4ku2Hk4ink1pYoeqP，READY，已绑定 https://asset.kenny5530.asia 。

- 新增主题化启动画面：白天纯白背景、暗夜纯黑背景，中央显示有数 Logo；React 首页随后用 300ms 从右向左滑入。
- Android 原生启动窗口同步使用黑白主题资源，并保存应用主题供下一次冷启动选择对应样式。
- 手机页面和设置菜单统一增加 300ms 双向滑动：进入从右向左，返回从左向右；系统返回、详情返回和设置返回保持同一方向。
- 设置首页取消卡片布局，改为无圆角、无阴影的平面菜单，并用淡灰色分割线区分选项。

## 2.6.16 — 2026-09-27 已发布

- 部署：dpl_6DkQXgEtjtfY8PLyiNwdDEtQGpCq，READY，已绑定 https://asset.kenny5530.asia 。

- 手动检查更新时，若已是最新版本或检查失败，改用约 2.4 秒后自动消失的轻量提示，不再打开全屏对话框。
- 仅在发现新版本时显示升级对话框，保留版本说明、下载进度、哈希校验和系统安装流程。

## 2.6.15 — 2026-09-27 已发布

- 部署：dpl_3pkmWwUBGYBquYdPefjPugNsD5p3，READY，已绑定 https://asset.kenny5530.asia 。

- 新增 Android 应用内升级：启动时自动检查 Vercel 版本清单，设置“关于应用”支持手动检查。
- 新增原生 APK 下载器，仅接受生产域名 HTTPS 地址；下载过程显示进度，完成后校验 SHA-256，再调起 Android 系统安装器。
- 新增“允许安装未知应用”引导；普通应用不能静默安装，首次使用需在 Android 系统设置中授权有数作为安装来源。
- 2.6.15 作为升级器引导版本仍需手工安装；后续保持相同应用 ID、签名和递增 versionCode，即可直接在 App 内升级。
- Vercel 版本清单禁用缓存并允许 APK 固定来源跨域读取；版本化 APK 使用长期不可变缓存和 Android APK MIME 类型。

## 2.6.14 — 2026-09-27 已发布

- 部署：dpl_9zxDWXX73JLz41gbud6Bs8Lfat94，READY，已绑定 https://asset.kenny5530.asia 。

- Android 启动图标在 2.6.13 基础上再缩小 10%，重新生成各密度普通、圆形与自适应图标。
- 手机端所有页面标题栏统一使用页面背景色，行情、持仓、目标、详情和设置页不再显示独立白色或卡片色顶栏。
- 接入 Capacitor 官方 App 插件统一处理 Android 系统返回键：标准弹窗优先关闭，详情页返回持仓，设置子页返回设置一级菜单，一级页返回总览，仅总览和登录根页退出 App。
- 补充首页布局编辑和收益日历月份选择器的返回键处理；盘点确认持仓编辑、目标编辑、收益明细、健康度明细、密码、AI 规则与模型等标准弹窗均由同一返回栈覆盖。
- 所有全屏弹窗和 AI 助手统一预留系统顶部安全区，修复今日盈亏明细等页面内容与状态栏重叠。

## 2.6.13 — 2026-09-27 已发布

- 部署：dpl_GL6ChgVmRb52mSMvgYriiT19dXNh，READY，已绑定 https://asset.kenny5530.asia 。

- 手机总资产隐藏按钮改为脱离文档流定位，不再撑高标题行，使标题与数字、数字与更新时间的视觉间距一致。
- 手机“总览”标题改为与“行情、持仓、目标”相同的字号和字重。
- Android 启动图标在 2.6.12 基础上再缩小约 3%，重新生成各密度图标。

## 2.6.12 — 2026-09-27 已发布

- 部署：dpl_A6cD1M2ztk2QwiuUcZGqeA4L7YTQ，READY，已绑定 https://asset.kenny5530.asia 。

- AI 助手改为登录后默认启用，移除设置开关及旧的本地启用状态，名称统一为“AI 助手”。
- 手机资产详情页标题移到返回箭头右侧，保持原有字号。
- 手机总资产区域统一标题、更新时间和今日盈亏标签颜色，并统一总资产数字上下间距。
- Android 启动图标在上一版基础上再缩小约 3%，重新生成各密度普通、圆形与自适应图标。

## 2.6.11 — 2026-09-27 已发布

- 部署：dpl_ALbmdBTRvXySXAuQmppXzkV4d6mb，READY，已绑定 https://asset.kenny5530.asia 。

- 手机端改为固定应用视口和独立内容滚动区，底部导航不再随页面滑动或回弹。
- Capacitor APK 启动时隐藏 PWA 专用首页骨架，避免退出后台后再次启动出现一次骨架切换闪动。
- 首次安装默认隐藏“今年盈亏”卡片，用户仍可在首页编辑模式中打开。
- Android 启动图标内容缩小 10%，增加安全边距，避免自适应图标裁切溢出。

## 2.6.10 — 2026-09-27 已发布

- 部署：dpl_FJhBhZpuzqynocfGRZ6mAECPDybb，READY，已绑定 https://asset.kenny5530.asia 。

- Android 标题栏增加系统顶部安全区，修复新版 Android 边到边显示时与状态栏重叠。
- 仅允许 Capacitor APK 的固定来源 `https://localhost` 跨域访问生产 API，修复登录时显示 `Failed to fetch`。
- 用项目现有的“有数”图标重新生成 Android 全部分辨率的普通、圆形和自适应启动图标。

## 2.6.9 — 2026-09-27 已发布

- 部署：dpl_Fvc4ZEJ2keUoYivu3q9wn5CsGjeS，READY，已绑定 https://asset.kenny5530.asia 。

- 生成独立运行的 Android 调试 APK；网页资源打包在应用内，接口固定连接生产地址，不经过 Chrome PWA 启动流程。
- 移除 Android 工程中未使用的 Google Services 构建插件，并核对 APK 运行时依赖不包含 Google Play Services 或 Firebase。
- 原生冷启动状态栏底色同步为当前暗夜页面背景 `#21262f`。

## 2.6.8 — 2026-09-27 已发布

- 部署：dpl_BFmXtserNizeB1GZxBx92K2bjEYq，READY，已绑定 https://asset.kenny5530.asia 。

- 按参考图调整暗夜页面为 #21262f、普通卡片为 #252e37；同步全局样式和启动骨架。
- 状态栏跟随页面背景：暗夜 #21262f，白天 #f9fafb；同步首屏、运行时和原生配置调用。

## 2.6.7 — 2026-09-27 已发布

- 部署：dpl_DmrMTJtwzy71kZb52jEbZU7Rwz9G，READY，已绑定 https://asset.kenny5530.asia 。

- 将手机启动过程改为两阶段：首页结构和暗夜样式直接内联绘制，完整 CSS 与 React 在后台加载，避免 Android PWA 完整退出后再次打开时长时间停留在系统启动画面。
- 启动首屏补齐总资产、资产趋势、盈亏概览、货币比例、账户健康度和底部导航的稳定骨架；完整样式就绪后再挂载 React，避免无样式页面闪烁。
- 手机限速冷启动测量中，首次内容绘制由上一版约 2.0 秒提前至约 0.6 秒。

## 2.6.6 — 2026-09-27 已发布

- 部署：dpl_Cve2BLydwWszmF8uGKM7Y9GfvRXm，READY，已绑定 https://asset.kenny5530.asia 。

- 在 React 和图表代码执行前直接绘制与手机首页顶部一致的轻量启动壳，让 Android Chrome PWA 完整退出后再次启动时更早结束系统启动画面。
- 启动壳同步支持白天与暗夜背景，React 首帧完成后自动替换，不参与业务数据加载。

## 2.6.5 — 2026-09-26 已发布

- 部署：dpl_Myd21fpMJukKmcaxuz3JnvtnEdFk，READY，已绑定 https://asset.kenny5530.asia 。

- 将单体首屏脚本拆分为业务代码、React 运行库和图表运行库；后续普通发布可复用稳定依赖缓存，避免每次重新下载整份脚本。
- 为带内容哈希的 `/assets/` 资源增加一年不可变缓存，并移除 PWA 重复登记的静态资源条目。

## 2.6.4 — 2026-09-26 已发布

- 部署：dpl_EiiLf1ngwbg1ZQ8m825A2KyfMvTc，READY，已绑定 https://asset.kenny5530.asia 。

- 删除不再需要的 AI 头像图片，AI 对话框和设置页统一使用标题栏的黑白 AI 标识，并减少 PWA 首次缓存资源。
- 统一手机总资产数值与上方标题、下方更新时间的间距。
- 为 PWA 首次启动增加白色状态栏回退，并在首屏最早阶段按应用主题同步，修复手机处于系统暗夜模式、应用使用白天主题时首次启动状态栏先变黑的问题。

## 2.6.3 — 2026-09-26 已发布

- 部署：dpl_99KTe1x2FoLZ3D76TnG5PxotQEUk，READY，已绑定 https://asset.kenny5530.asia 。

- 将手机总览“总资产（人民币）”与标题栏之间的距离由约 12px 收紧为约 8px。

## 2.6.2 — 2026-09-26 已发布

- 部署：dpl_CCpF62xUBZdzA4hWrrofQkFFnXd3，READY，已绑定 https://asset.kenny5530.asia 。

- 手机总览标题栏与总资产区域在白天模式下统一使用页面浅灰背景，暗夜模式保持现有深色背景。
- 收紧手机总资产区域的上下留白：“总资产（人民币）”距标题栏约 12px，“更新于”距下一块内容约 12px。

## 2.6.1 — 2026-09-26 已发布

- 部署：dpl_BqCgsLgGxTQHL5gdHyAU2ohj1jbw，READY，已绑定 https://asset.kenny5530.asia 。

- 手机总览移除总资产卡片的圆角、边框和阴影，并让总资产区域全宽连接顶部“总览”标题栏。
- 手机顶部总资产区域白天使用纯白背景，暗夜使用页面深色背景；桌面总资产组合卡片保持不变。

## 2.6.0 — 2026-09-24 已发布

- 部署：dpl_BU6WwTSmtmW8saH5dwcQ4Wh8UxMi，READY，已绑定 https://asset.kenny5530.asia 。

- 将页面状态栏中的“缓存”文案改为“离线”，状态现在明确显示为“在线”或“离线”。

## 2.5.37 — 2026-09-23 已发布

- 部署：dpl_6Eg96RFRCU69vgss4ejzrqnFcLey，READY，已绑定 https://asset.kenny5530.asia 。

- 手机端资产趋势恢复为完整的普通卡片，重新显示“资产趋势”标题和左侧纵坐标。
- 手机端资产趋势重新加入卡片编辑列表，可拖动排序、隐藏和恢复；桌面端继续固定嵌入总资产卡片右侧。

## 2.5.36 — 2026-09-23 已发布

- 部署：dpl_4ntk6FjhSu7fSvboY81bG7GRd4ox，READY，已绑定 https://asset.kenny5530.asia 。

- 修复手机首页“今日打新”被排到资产趋势之后的问题，恢复为总资产卡片之后、资产趋势之前。
- 恢复手机资产趋势图左侧纵坐标；桌面组合卡片继续隐藏纵坐标，保持当前紧凑布局。

## 2.5.35 — 2026-09-20 已发布

- 部署：dpl_AhJ8LisHaRjJ3wzY2BxB515AGSzE，READY，已绑定 https://asset.kenny5530.asia 。

- 收益日历按月份实际需要生成 5 行；仅在日期无法完整容纳时使用 6 行，并自动压缩行高。日期与收益改为上下排布，避免文字重叠。
- 放大桌面货币比例的圆环、图例和文字，以及账户健康度的评分、配置建议、保证金信息和风险图例，使内容随卡片空间舒展显示。
- 桌面左侧资产账户改为可折叠下拉菜单；进入任一资产页时自动展开。修正左上角应用 Logo 的裁切问题，完整显示图标。

## 2.5.34 — 2026-09-20 已发布

- 部署：dpl_5ngE9sR3Z6DrpLAorGgT5xbHGPQc，READY，已绑定 https://asset.kenny5530.asia 。

- 简化桌面总资产卡内趋势图：移除“资产趋势”、单位与纵坐标，仅保留时间范围、横轴和趋势曲线。
- 将桌面端编辑布局、刷新、设置、在线状态和用户名统一移至左侧栏底部固定操作区；顶部栏仅在可用页面保留 AI 入口，手机端顶部栏不变。

## 2.5.33 — 2026-09-20 已发布

- 部署：dpl_HYVfsq68cAQ8tSR3eK1dWNZetxoi，READY，已绑定 https://asset.kenny5530.asia 。

- 移除总资产卡内部左右区域的分割线和独立背景，使总资产与资产趋势完整共享同一个卡片底色、圆角和阴影。
- 修复桌面收益日历格内文字溢出：恢复单元格高度，分别约束星期、日期和涨跌文字尺寸，并为涨跌文字增加边界裁切与省略处理。

## 2.5.32 — 2026-09-20 已发布

- 部署：dpl_ANJfGPrV9iRbhXcMgU9qZ6bCje3M，READY，已绑定 https://asset.kenny5530.asia 。

- 修正桌面首页首屏结构：资产趋势不再使用独立卡片，改为直接嵌入总资产卡右侧，仅保留内容分隔线；总资产和趋势共用一张 240px 高的紧凑卡片。
- 桌面卡片统一取消窄体数字字体和负字距，改用正常宽度的系统字体并提高正文、数字及图表刻度字重。

## 2.5.31 — 2026-09-20 已发布

- 部署：dpl_FpgLi7Rq7fNnAYX7AmNTqs7Smigt，READY，已绑定 https://asset.kenny5530.asia 。

- 重排桌面首页：总资产与资产趋势并排，今日盈亏移至总资产数值下方；货币比例、账户健康度和收益日历固定为同一行，其余分析卡保持双列。
- 放大桌面端全局卡片正文、标题和表格字号，改用更舒展的常规数字字面；重点放大四张盈亏卡的金额、比例和标签，并同步提高日历辅助文字、保证金刻度及货币圆环的可读性。
- 本次仅调整 1024px 及以上桌面布局，手机端布局保持不变。

## 2.5.30 — 2026-09-20 已发布

- 部署：dpl_DqJJyvuF84J14EbaFrU4vb1V94DZ，READY，已绑定 https://asset.kenny5530.asia 。

- 按反馈撤回 2.5.29 的桌面 UI 重构，恢复 2.5.28 的浅色侧栏、桌面顶栏、总资产卡片及卡片视觉样式；业务功能和数据逻辑不变。

## 2.5.29 — 2026-09-20 已发布

- 部署：dpl_42NNuq2h4XqfXiBGc3m3x2UnyitE，READY，已绑定 https://asset.kenny5530.asia 。

- 重构桌面端视觉系统：采用深墨色侧栏、收紧的工作台顶栏与统一的 1480px 内容网格，重新设计导航选中态、状态控件、按钮、卡片边框及明暗模式层级。
- 将桌面总资产升级为主视觉面板，分区呈现总资产与今日盈亏；统一首页指标、分析卡间距并降低非重点卡片的阴影干扰。移动端布局和业务功能保持不变。

## 2.5.28 — 2026-09-19 已发布

- 部署：dpl_7ZvcnE5U9YhCqatJLY5gj9syvE3c，READY，已绑定 https://asset.kenny5530.asia 。

- 清理无入口的 Electron 代码、旧目标表初始化脚本、闲置组件与图片、Android 模板测试，以及无用函数、导入、样式和计算；移除 googleapis 及其依赖。
- 重写 README 和打包指南，校正当前首页、AI 入口、快照、表结构与部署说明，精简前端环境示例并更新审查记录。
- 补全交互和暗夜样式使用的 brand-200 / 300 / 400；修复过时测试断言，全量 134 项测试通过。

## 2.5.27 — 2026-09-19 已发布

- 部署：dpl_H34xenx8uyDS5YVfb2zjzHsh2KKA，READY，已绑定 https://asset.kenny5530.asia 。

- 标题栏 AI 双弧圆环与 `AI` 字样恢复为统一黑白配色：白天模式使用黑色，暗夜模式使用白色；保留现有尺寸和加粗效果。

## 2.5.26 — 2026-09-19 已发布

- 部署：dpl_6BHuVtSdeRNSCjKNkqfd2EkwVxzY，READY，已绑定 https://asset.kenny5530.asia 。

- 顶部栏 AI 圆环、`AI` 字样、用户名和在线状态整体放大一档；双弧圆环改为与字样一致的品牌蓝色，暗夜模式同步使用亮蓝色。

## 2.5.25 — 2026-09-19 已发布

- 部署：dpl_xF6zEi7sLfumdPASFUkTuZHCnJyP，READY，已绑定 https://asset.kenny5530.asia 。

- 移除标题栏 AI 入口点击后残留的灰色背景及 Android 点击高亮；`AI` 字样改为品牌蓝色，并加粗文字与双弧圆环笔画。

## 2.5.24 — 2026-09-19 已发布

- 部署：dpl_HM3vKY4Xep4o4UVfmNDjZkgSbCBW，READY，已绑定 https://asset.kenny5530.asia 。

- 缩小标题栏 AI 字标：手机端可见圆环调整为接近用户名文字行高，桌面端同步收小，同时保留足够的点击区域。

## 2.5.23 — 2026-09-19 已发布

- 部署：dpl_D5rNrwv7gvPmF3VLGDobTVqeBXqj，READY，已绑定 https://asset.kenny5530.asia 。

- 参照轻量 AI 字标重新设计标题栏入口：移除渐变、阴影和实体底色，改为带两处留白的细线双弧圆环与紧凑 `AI` 字样，暗夜模式同步使用反白线条。

## 2.5.22 — 2026-09-19 已发布

- 部署：dpl_7NXf9z96vkGpEifz8oHpo8U5Kc3o，READY，已绑定 https://asset.kenny5530.asia 。

- 优化标题栏 AI 入口，将生硬的描边圆圈改为带双层细边、柔和黑白渐变与轻微高光的精致徽章；手机端和桌面端统一样式，并补充悬停、按压和键盘焦点反馈。

## 2.5.21 — 2026-09-19 已发布

- 部署：dpl_6R86Ca7YbcnyGpvf2EzNVDV2G41h，READY，已绑定 https://asset.kenny5530.asia 。

- 移除可拖动的 AI 悬浮头像，将入口改为标题栏用户名左侧的黑白圆形 `AI` 按钮；手机端与桌面端共用原有对话功能。

## 2.5.20 — 2026-09-19 已发布

- 部署：dpl_5LXwipKxvR4erycKRk4ZVVTjMLi9，READY，已绑定 https://asset.kenny5530.asia 。

- 资产详情页在人民币市值模式下不再显示 `¥` 符号，覆盖顶部总市值、趋势提示、持仓行和桌面端合计。

## 2.5.19 — 2026-09-19 已发布

- 部署：dpl_1priPjy7NFajCe3Ys2eFjVpX4VrD，READY，已绑定 https://asset.kenny5530.asia 。

- 虚拟币详情页持仓列表的数量和单价统一显示两位小数，桌面端与手机端同步生效。

## 2.5.18 — 2026-09-19 已发布

- 部署：dpl_BHVgzQkmaqWJHvgmbdLxemRTqPNZ，READY，已绑定 https://asset.kenny5530.asia 。

- 手机端资产详情页持仓列表字号由 12px 调整为 14px。

## 2.5.17 — 2026-09-19 已发布

- 部署：dpl_4gWi1oAzKSAhKCr318Zp8RmSAnM4，READY，已绑定 https://asset.kenny5530.asia 。

- 手机端资产详情页持仓表格的单元格左右内边距由 12px 缩小为 8px，虚拟币、A 股、港股、美股等共用页面同步生效。

## 2.5.16 — 2026-09-19 已发布

- 部署：dpl_2msgz2pzMmZc4q24SUHedD5D6faD，READY，已绑定 https://asset.kenny5530.asia 。

- 移除 PWA 的 HTML/manifest `theme-color`、动态 manifest 切换和顶部状态栏背景覆盖，让 Android Chrome 按手机系统明暗模式处理状态栏。
- 移除 iOS `black-translucent` 强制样式，由系统处理状态栏；页面自身的明暗选择保持不变。

## 2.5.15 — 2026-09-19 已发布

- 部署：dpl_AMZbvgZaEvDZdsCmy16AkVQTanpN，READY，已绑定 https://asset.kenny5530.asia 。

- 修正白天模式仍使用深色 PWA 默认配置的问题：明亮/暗夜分别使用 #ffffff / #1f2937，启动和切换时同步 manifest、theme-color 与 color-scheme。两个 manifest 保持相同应用标识和启动地址。

- 暗夜状态栏目标色改为普通卡片色 #1f2937；同步 HTML、主题切换、PWA manifest、安全区域背景和 Capacitor 配置。
- 补充项目现状、审查记录及发布规范；新增版本同步与一致性检查命令。
- 修正 README 的刷新周期说明，补充 PWA 与 APK 发布差异。
- 历史说明：上述颜色修改已在线上以 2.5.14 发布过，但当时没有递增版本或提交 Git。本批次补齐版本信息并重新发布为 2.5.15。

## 2.5.14

- 持仓和历史自动刷新周期调整为 60 秒，按请求开始时间计算过期。
- 页面启动、系统主题变化及返回前台时同步主题，补充 PWA 顶部安全区域。
- 首次提交：8172e4b。之后同版本再次部署状态栏颜色修改，见 2.5.15 历史说明。
- Android Chrome PWA 状态栏仍显示白色的用户反馈尚未得到真机闭环验证。

## 2.5.13

- 新增 Capacitor 状态栏设置，补充 iOS 主屏幕应用声明。
- 缓存同日打新提醒，减少页面切回时布局变化。
- 提交：cb627e6；原生 APK 未随 Vercel 发布更新。

## 2.5.12

- 保留健康度从 100 分开始的动画，稳定刷新期间的建议和保证金区域。
- 提交：27adc44。

## 2.5.11

- 稳定主页刷新期间的较高点回撤及健康度显示；分数动画行为随后在 2.5.12 调整。
- 提交：83ab904。

## 2.5.10

- 调整暗夜页面顶部栏样式。此处为页面导航栏，不代表系统状态栏已修复。
- 提交：2f62159。
