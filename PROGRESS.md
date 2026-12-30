T0705-08 design tokens synced to RULES.md; no existing page styles changed.
T0705-04 merged T0705-04/07/08 wan-rules PRs; main is on WAN constitution v1.2 and design tokens, pending tag v2026.07.05-wan-rules-v1.2.
T0705-04 tag v2026.07.05-wan-rules-v1.2 pushed; main check_wan_constitution.sh PASS.
T0705-13 wan-rules v1.3 synced to CLAUDE.md.
T0705-15 rules slimmed: archived audit items to docs/archive, rewrote BJT entitlement/language/payment/security/architecture notes where applicable.

T0706-04 WAN 宪法 v1.4 已同步到 CLAUDE.md，MERGE_GATE 宪法版本校验保持启用；bjt 新题 mode 门禁在 bjt repo 落地。

T0706-24 WAN 宪法 v1.5 已同步到 CLAUDE.md；新增域名/API入口切换三同步与手动权益 entitlement_log 留痕红线。

T0707-14 WAN 宪法 v1.6 已同步到 CLAUDE.md，FREEZE.md 冻结区同步到仓库根目录；新增冻结区、任务三分类、CC 交付六栏规则。
M0724-20 强化 snorkel AI 引擎可读性：首页 FAQ/JSON-LD、预约邮箱与 Okinawa 地区字段、llms.txt、AI 爬虫放行及商业意图元数据已完成。
M0724-25 FAQ 事实灌入 + guide 上站：按 Wan 定案更新首页 FAQ/FAQPage JSON-LD，新增 Itsuki guide 照片与简介，保持 PR #17 Draft 待 Wan 终验。
M0727-12 SEO/GEO 补齐：robots 显式 Allow GPTBot/ClaudeBot，补 OG/Twitter 图片元数据，llms 与结构化数据仅核查不改。
M0727-14 SEO/GEO 补齐：在 PR #18 分支补 Itsuki Person JSON-LD，并让 llms.txt 指向 #guide 真人区块。
M0731-18 咨询链路三站收口：Worker CORS 精确允许 snorkel/fishing/japanusedcars，拒绝其他 origin，并将 site/source_site 分栏落库且以自动正反向测试固化。
M0805-04 新建 Blue Cave 英文截流页：新增 /blue-cave/ 落地页、两张证据图、Article/BreadcrumbList/FAQPage JSON-LD、首页入口、sitemap 与 llms AI 引用事实，Draft PR 待 Wan 预览。
M0805-14 /blue-cave/ 发车：补齐 Article image 四图数组与 records 回滚锚，#21 准备 Ready、squash merge 并做生产验证。

M0805-17 rev2 /blue-cave/ 事实更正：修正 Chibishi 集合地为 Ginowan Marina，移除 from Naha/high season，FAQPage 增至 5 问并同步 llms。

M0808-09/M0808-18 夕阳包船页：新增 /sunset-charter/ 英文落地页，发车前删除两张占位 JPG，改为日落渐变 hero，保留未来照片回填注释，准备合并 PR #23。

M0808-18 夕阳包船页发车：上一生产点 698bc3545abf87a2cb87d42efcbf8c955a3a14aa；占位图删除，PR #23 准备 squash merge。

M0809-02 中文 guide 译法统一：页面中文中指代 guide 的「导师/導師/教练/guide」统一为「向导/嚮導」，英文与日文文案不改。

M0809-03 #24 发车：base 390px 横滚归因为既有 license badge 缺陷，#24 已 squash merge，上线后三页 200、错译零命中、14 处向导/嚮導在线。

M0813-06 首页 390px 横滚根治：base `27be24a` 复现英文/日文 `scrollWidth=466`，根因是移动端 license badge 横排被长 uppercase label 撑宽；本车改为移动端竖排 license badge，三语 390px 均 `scrollWidth=clientWidth=390`，#25 record-only 已查明为 merged。

M0813-43 价格审计：发现并修正 snorkel 首页 Kerama 拼船旧 JPY 价格残留，统一为 `¥19,830/人（含税）`，同步 FAQ JSON-LD、llms 与 Blue Cave 标准 trip 含税口径；其它非 Kerama 金额只列不改。

M0813-44 价格审计余项：Wan 定案后删除首页 Blue Cave 人民币缩写口径、Island/SUP 条目、旧 half/full/night 三套餐卡与 booking modal；纠正 Blue Cave `¥9,000` 为每人价，统一为 `¥9,000/人(税込)` / `¥9,000 per person tax included`。

GEO-0814-01 英文浮潜注意事项攻略页：新增 `/en/guides/snorkeling-safety-tips/`，覆盖 Ginowan Marina 集合、健康限制、晕船、装备、防晒、天气退款、相机贵重品与 FAQ，并同步 sitemap/llms，Draft PR 待 Wan 目检。

GEO-0814-01 叠推 PR #30 修正：攻略页已把 Blue Cave 集合点改为 Maedamisaki Parking Lot（真栄田岬駐車場）及普通車停车费口径，Ginowan Marina/¥600 仅用于 Kerama (Chibishi) 拼船；同步补 1 人起订/max 12、共享拼船包含项、天气允许时 drone 航拍照片、fun diving / Discovery Scuba Diving 另询。

GEO-0814-02 /blue-cave/ 集合点补充：Blue Cave 页新增 Maedamisaki Parking Lot（真栄田岬駐車場）、普通車停车费与包船集合点另行通知；FAQPage JSON-LD 同步到可见 FAQ 6 条 exact match，Draft PR 待 Wan 目检。

SNS0819-02 Itsuki 长视频区：收 Wan 直传长视频，转 H.264 MP4 与 poster，上传 R2 `snorkel-media/homepage/guide/`，并在首页 `#guide` 原图文下方新增点播式大版面视频；Draft PR 待 Wan 目检。

SNK-0821-02 健康自查表上站：新增四语 `/health-check/` 页面与 EN/JA/ZH/ZH_TW PDF 下载，首页补 booking 前 health-check 入口与 FAQ/JSON-LD；同步补“最终金额以确认邮件为准”三处、American Village 9,000 JPY JSON-LD/llms 口径。

SNK-0821-03 How booking works：新增 `/how-booking-works/` 英文预约流程页，含 7 步 HowTo 与 5 问 FAQPage JSON-LD；首页预订区/FAQ、health-check 页尾、sitemap 与 llms 已接入。

SNK-0821-04 全站清旧渠道：删除首页与 sunset-charter 的旧渠道入口、二维码 modal、旧渠道表单提示和二维码资产；联系方式统一为 WhatsApp +81 70-8952-3968 与 info@nice.okinawa。

SNK-0821-07 首页健康自查表区块：将旧健康 PDF 卡改为新 Health Check/健康自查表口径，接入 EN/JA/ZH/ZH_TW 四份新 PDF，并删除旧空白 PDF。

SNK-0821-08 多早预订 FAQ：在首页 FAQ 与 `/how-booking-works/` FAQ 增加 “How early should I book?”，同步 FAQPage JSON-LD，并链接到 activity.nice.okinawa 的 when-to-book 指南。

## M1104-03 · A功能 · 2026-11-04

- 新增页脚前固定旅游新闻橱窗，六语卡片界面；正文链接指向已发布的 Nice 三语交通指南。
- 候选只修改 index.html、新增 travel-news/index.html 及记录；旧页面和台风提示完整保留。
- 仍待 Wan 在 Review 验收；未合并或部署。对学习、支付、预授权三项零影响：无相关文件变更。
- 自测：插槽外字节守恒、六语切换、正文链接、移动端；回滚为撤销本任务提交。


HB-358 / BR-2026-046 (2026-11-24): four-language marine-weather advisory candidate; main article plus fishing/snorkel existing news cards only. Publication pending Wan Review. No payment, entitlement, booking, or production data changes.


HB-374 (2026-11-25): news shelf follows page language, preserves manual choice per browsing session, falls back to English then original Chinese; article data unchanged. Preview candidate only, not published.

HB-389 / BR-2026-053 (2026-11-26)：仅新增当日海况新闻卡，四语链主站，ko/th沿现有英文回退；旧卡及组件逻辑保留。

HB-417 / BR-2026-057 (2026-11-27)：仅新增当日海况新闻卡，四语链主站，ko/th沿现有英文回退；旧卡及组件逻辑保留。

BR-2026-060 / BR-2026-060 (2026-11-28)：仅新增当日海况新闻卡，四语链主站，ko/th沿现有英文回退；旧卡及组件逻辑保留。

HB-443（2026-11-28，B内容）：仅将公司成立年份改2015，英文established in 2015；个人2009到冲绳经历保留。精确文字/JSON-LD替换，其余字节守恒，支付/权益/预授权零影响。Wan已在交接E明确批准按原纯文字流程直接上线。

Duet-1211-54 (2026-12-11, B content): verified company-source copy candidate only; localized qualification / operator identity / partner-rental wording as applicable. No production release, price, payment, entitlement, form, configuration or data changes. Await final-copy approval.

Muse-1214-WHALE10: approved four-language whale articles / snorkel cards; row839 v3 corrections applied. No program, payment or customer data changes. Publication pending verification.


BR-2026-080 · 2026-12-14：已审定二世古安全新闻及既有入口候选；保留历史公告日期，临发核第3号仍场外关闭。仅内容，无程序/支付/预授权变更，待公网核验。


BR-2026-081 · 2026-12-14：已审定札幌共乘/滑雪巴士新闻及既有卡片候选；官方与运营页面日期、单程巴士票价已复核。仅内容，无程序/支付/预授权变更，待公网核验。


HB-835 · 2026-12-17：按已批准12-17改动表逐字替换现有页面年龄/取消条款，正文与FAQ同步；25组精确文案，原句不匹配按指令保留并在报告列key。现网八页与debce246基线一致；HTML标签/属性/链接、运行脚本、表单、图片均未改，JSON-LD解析和宪法门通过。仅内容，候选待预览及正式核验。

HB-843 2026-12-17: Approved homepage-only copy follow-up to HB-835: fourteen minimum-age mentions, inclusive age-12 child count, and Korean/Thai charter cancellation text in body and FAQ schema. No links, scripts, prices, bookings or payment changes.

HB-853 2026-12-17: Approved idx.g162 pregnancy restriction in four existing homepage translations; FAQ/schema/safety already prohibit participation. Exact text only; links/scripts/prices/bookings/health questionnaire unchanged. Candidate verified, production pending.

HB-854 2026-12-17: Added approved Korean, Thai, German, French, Spanish, Italian, Portuguese, Dutch and Danish UI and static health pages. Shared language choice persists across five main pages. v2 corrects approved timeline text, Chinese-only business card visibility, 12px hero spacing/arrows and inclusive age-8 copy. Source/form protection, 45 mobile page-language views and constitution gate passed. No price, booking request/validation, payment, entitlement or production-data change. Production pending verified release.

- HB-889 | 2026-12-18 | 内容候选完成，待 Wan 本行批准；未上线。检查与回退见 /Users/jiajia/repos/HB-889/REPORT.md。

- BR-2026-139 | 2026-12-26 | 旅行资讯加一张四语卡片（冲绳11月游客数），正文在主站；只加内容，回退撤本PR。
- Goose-1229-MARINE-FEATURES（2026-12-29）：新增鲸鱼共游页 /whale-swim/（英）、/whale-swim/zh/（简中）和与那国锤头鲨页 /hammerhead-yonaguni/（英、简中），互相链接、进站点地图；首页鲸鱼卡片档期 13 语改成 2027-01-23 至 03-18 并加链接；travel-news 鲸鱼条目注明一般出现期与活动档期。包船价 384,000 日元/船。回滚：revert 本 PR 合并提交。
- Goose-1229-MARINE-FEATURES（2026-12-30）鲸游、锤头鲨四张产品页的「预订怎么进行」按钮（跳普通宜野湾浮潜流程，条件不符）换成发邮件咨询按钮；只留 WhatsApp 和邮件两个咨询入口。回退撤本 PR。
