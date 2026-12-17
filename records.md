# RECORDS — snorkel

> 此文件由 Claude / CC / Codex 共同维护。每次执行任务后更新对应区块。

---

## 📍 当前状态

- **阶段**：维护中
- **最后更新**：2026-12-17
- **负责人**：Wan

---

## ✅ 已完成

| 日期 | 执行者 | 内容 |
|------|--------|------|
| 2026-09-12 | Codex | SNORKEL-COPY-0912-01 修正首页 Choose by Area 方案卡多语言文案、补 FAQ 多早预订五语、更新页脚英文标语并删除 Instagram 根链接 |
| 2026-08-21 | Codex | SNK-0821-08 在首页 FAQ 与 `/how-booking-works/` FAQ 增加 “How early should I book?” 并同步 FAQPage JSON-LD |
| 2026-08-21 | Codex | SNK-0821-07 将首页旧健康 PDF 区块换为健康自查表，接入 EN/JA/ZH/ZH_TW 四份新 PDF 并删除旧空白 PDF |
| 2026-08-21 | Codex | SNK-0821-04 全站清理旧渠道文案与入口，联系方式统一只保留 WhatsApp +81 70-8952-3968 与 info@nice.okinawa |
| 2026-08-21 | Codex | SNK-0821-03 新增 `/how-booking-works/` 英文预约流程页，补 HowTo/FAQPage JSON-LD、首页入口/FAQ、health-check 页尾互链、sitemap 与 llms |
| 2026-08-21 | Codex | SNK-0821-02 新增四语 `/health-check/` 健康自查页与 PDF 资产，首页补 health-check 入口/FAQ/JSON-LD，并收口 SNK-0821-01 价格确认邮件、American Village 9,000 JPY JSON-LD/llms 口径 |
| 2026-08-13 | Codex | M0813-06 根治首页 390px license 横滚；#25 record-only 查明已于 2026-08-09 合并 |
| 2026-08-09 | Codex | M0809-03 确认 #24 390px CSS 修复归因为既有缺陷后发车，squash merge 至 main，生产三页与中文 guide 译法点验通过 |
| 2026-08-09 | Codex | M0809-02 统一中文页面里 guide 对应译法：简体改为「向导」，繁体改为「嚮導」，不改英文/日文 |
| 2026-08-08 | Codex | M0808-09/M0808-18 新增 `/sunset-charter/` 英文夕阳包船落地页，发车前移除占位图，保留未来照片回填注释 |
| 2026-08-05 | Codex | M0805-17 rev2 紧急更正 `/blue-cave/` Chibishi 集合地为 Ginowan Marina，并补每日早下午与 sunset charter FAQ |
| 2026-08-05 | Codex | M0805-04 新增 `/blue-cave/` 英文截流落地页，放入两张 Blue Cave 拥挤/排队证据图，补 Article/BreadcrumbList/FAQPage JSON-LD、sitemap 与 llms AI 引用事实 |
| 2026-08-05 | Codex | M0805-10 补入 `/blue-cave/` Chibishi 对比图两张，替换占位并保持 PR #21 Draft |
| 2026-07-31 | Codex | M0731-18 将 inquiry Worker CORS 收紧为 snorkel / fishing / japanusedcars 三个精确 origin，新增 site 与 source_site 分栏落库及正反向自动测试 |
| 2026-07-27 | Codex | M0727-14 在 PR #18 分支补 Itsuki Person JSON-LD，并在 llms.txt 加真人区块指向 |
| 2026-07-27 | Codex | M0727-12 补齐 snorkel robots AI bot 显式 Allow 与 OG/Twitter 图片元数据；llms.txt 与结构化数据仅核查不改 |
| 2026-07-25 | Codex | M0724-25 按 Wan 定案替换 PR #17 首页 FAQ 事实，新增 Itsuki guide 照片与简介，并同步 FAQPage JSON-LD |
| 2026-07-25 | Codex | M0724-20 强化 AI 引擎可读性：首页补齐事实受控 FAQ 与 FAQPage/LocalBusiness/Organization JSON-LD，新增 `llms.txt`，明确放行 AI 搜索爬虫，并对齐浮潜商业意图元数据 |
| 2026-06-08 | Codex | 补充一批新的 SNS 宣发图片素材到 `images/sns/`，覆盖多组海上活动内容 |
| 2026-06-08 | Codex | 统一 `images/sns/` 现有图片比例与导出尺寸，适配 Meta / SNS 投放展示 |
| 2026-06-09 | Codex | 新增 `CLAUDE.md`、`RULES.md` 和 `records.md` |
| 2026-06-09 | Codex | 填入 snorkel 专属港口和服务信息 |
| 2026-06-09 | Codex | 清理首页 `🇭🇰` / `🇹🇼` / `🇨🇳` 和 Hong Kong / Taiwan 地域标签 |
| 2026-06-09 | Codex | 将中文客群标签改为 `繁`、`简`、`繁體中文客人` 等语言描述 |
| 2026-06-09 | Codex | 在 `RULES.md` 加入旅行活动保险与协调说明 |
| 2026-06-09 | Codex | 在 `RULES.md` 加入 `records.md` 收工维护规则 |
| 2026-06-09 | Codex | 将旧记录文件更名为 `records.md`，避免与 progress.nice.okinawa 混淆 |

---

## 🔄 进行中

- M1010-FAQ B内容：已批准 FAQ 本地补丁已完成，六语言与 FAQPage 同步；内容一致性、JS/JSON 语法与本地宪法检查通过；现有测试 fishing 41 / snorkel 8 通过。此前 GitHub 分支创建因集成权限 403 受阻；2026-10-10 用户完成官方 Connector 安装后，已核实安装仅覆盖 fishing/snorkel，分支创建成功。本 PR 复用既有已验证补丁，合并及实际 Pages 上线以 PR/checks 与生产页面证据为准。中文及最终三项修订依据本次明确授权，未修改历史订单。

| 任务 | 说明 | 开始日期 |
|------|------|----------|
|  |  |  |

---

## 📋 待办

| 优先级 | 任务 | 备注 |
|--------|------|------|
| 高 | 后续补冬季运营与水温说明 | M0724-25 本轮未写，待 Wan 后续定案 |
| 高 | 每次任务结束更新本文件 | 写入已完成、进行中、待办、技术备忘或操作日志 |
| 中 | 检查页面是否展示旅行保险与协调说明 | 规则已写入，页面文案需后续确认 |
| 低 |  |  |

---

## 🗒️ 技术备忘

> 记录这个项目的关键规则，防止 AI 重复犯错。

- M0813-43 Kerama 价格定案：snorkel 本仓 Kerama shared snorkeling + trial fishing 口径必须与 nice.okinawa 对齐为 `¥19,830/人（含税）` / `¥19,830 per person tax included`；不得再出现旧的 Kerama JPY 价格残留。
- M0813-44 Blue Cave 价格纠正：删除人民币口径，Blue Cave 价格统一为 `¥9,000/人(税込)` / `¥9,000 per person tax included`；旧 half/full/night 三套餐整块废弃，不得恢复旧 modal 价。
- M0813-06 首页 390px 横滚根因：英文 license badge 在 390px 下仍保持横向 flex，64px seal + 20px gap 后，长 uppercase label 的最小宽度把 `.license-badge` 撑到 409.23px、右边界 466.23px；修法是在移动端让 badge 改为竖排居中并恢复正常换行，不使用 `overflow:hidden` 或 `overflow-wrap:anywhere` 遮盖。
- 出发港口：Ginowan Marina；Kerama 海域；Blue Cave / 离岛项目按实际安排说明。
- 服务类型：半日 4 小时、全日 8 小时、4 小时/6 小时包船、夜间体验、SUP / 皮划艇 / 体验潜水支持。
- 儿童、安全说明、健康声明、天气取消/改期规则必须清楚。
- 中文用户不得用中国、台湾、中国香港、香港或对应旗帜区分；使用 `简体中文`、`繁体中文`、`中文圈`。
- 旅行活动页面必须说明现场活动保险、自行购买海外旅行保险、翻译协调边界和联系担当。
- M0724-25 已按 Wan 定案写入价格、包含项、集合时间、年龄健康限制、不会游泳政策、携带物、取消退款、登船须知与预约字段；冬季运营与水温说明本轮不写。
- M0805-14 `/blue-cave/` 发车回滚锚：合并前 main=`75f910ca249becf5e022dadb8e7d81a48dfb3a68`；PR #21 发车前补充提交所在分支 `agent/m0805-04-blue-cave-landing`。若生产需回滚，优先 revert 本次 #21 squash merge commit。
- M0805-17 `/blue-cave/` 事实更正：Chibishi 行程集合地必须写 Ginowan Marina，不能写 Naha；旺季口径写 July, August and September。
- M0808-18 `/sunset-charter/` 发车回滚锚：上一生产点 `698bc3545abf87a2cb87d42efcbf8c955a3a14aa`。占位 JPG 已删除；未来照片回填位置写在 `sunset-charter/index.html` 注释中，文件名仍按 `sunset-hero.jpg` / `sunset-boat.jpg`。

---

## 📝 操作日志

| 日期 | 执行者 | 操作 | 结果 |
|------|--------|------|------|
| 2026-08-21 | Codex | SNK-0821-08 为首页与 how-booking-works 增加多早预订 FAQ，答案链接到 activity.nice.okinawa when-to-book 指南 | 准备发车 |
| 2026-08-21 | Codex | SNK-0821-07 首页 notices/PDF 区块标题与说明改为 Health Check/健康自查表，PDF 链接改到 assets/health-check 四份新文件，删除旧健康 PDF | 准备发车 |
| 2026-08-21 | Codex | SNK-0821-04 删除首页与 sunset-charter 旧渠道入口、表单提示和二维码资产，并同步仓内规则/历史文档残留旧渠道字样 | 准备发车 |
| 2026-08-14 | Codex | GEO-0814-02 在 `/blue-cave/` 补 Blue Cave 集合点 Maedamisaki Parking Lot、普通車停车费与包船集合点另行通知，并同步 FAQPage JSON-LD exact match | Draft PR 待 Wan 目检 |
| 2026-08-19 | Codex | SNS0819-02 收 Wan 直传 Itsuki 长视频，转 H.264 MP4 + poster 上传 R2，并在首页 Itsuki 区原图文下方新增点播式大版面视频 | Draft PR 待 Wan 目检 |
| 2026-08-14 | Codex | GEO-0814-01 叠推 PR #30：修正攻略页 Blue Cave 集合点为 Maedamisaki Parking Lot，明确 Kerama (Chibishi) 口径、1 人起订/max 12、共享拼船包含项、drone 航拍样片与潜水加订说明 | Draft PR 待 Wan 目检 |
| 2026-08-14 | Codex | GEO-0814-01 新建英文 `/en/guides/snorkeling-safety-tips/` 浮潜注意事项攻略页，补 Article/FAQPage JSON-LD、sitemap 与 llms 索引 | Draft PR 待 Wan 目检 |
| 2026-08-13 | Codex | M0813-44 纠正 Blue Cave 价格口径：`¥9,000` 是每人价，修正首页卡、`/blue-cave/` 与 llms | 准备发车 |
| 2026-08-13 | Codex | M0813-44 删除首页 Blue Cave 人民币缩写价格、Island/SUP 条目、旧 half/full/night 三套餐卡与 booking modal 入口，并同步 llms | 准备发车 |
| 2026-08-13 | Codex | M0813-43 全站价格审计并将 Kerama shared snorkeling + trial fishing 的旧 JPY 残留对齐为 `¥19,830/人（含税）`，同步 FAQ JSON-LD、llms 与 Blue Cave 标准 trip 含税口径 | 准备发车 |
| 2026-08-13 | Codex | M0813-06 复现 base `27be24a` 首页英文/日文 390px 横滚 `scrollWidth=466`，将移动端 license badge 改为竖排根治撑宽；#25 record-only 查明已于 2026-08-09 合并 | Draft PR 待 Wan 验收 |
| 2026-08-09 | Codex | M0809-03 在 base commit `27be24a` 复测确认首页英文/日文 390px 横滚为既有缺陷，#24 Ready 后 squash merge；生产点验三页 200、错译零命中、14 处向导/嚮導在线、390px 零横滚 | ✅ |
| 2026-08-09 | Codex | M0809-02 扫描页面中文 guide 译词，将「导师/導師/教练/guide」等指代 guide 的中文表达统一为「向导/嚮導」并准备 Draft PR | ✅ |
| 2026-08-08 | Codex | M0808-18 发车前将夕阳包船页占位 JPG 改为深色日落渐变 hero，删除 B 位空图容器与两个占位文件，准备合并 PR #23 | ✅ |
| 2026-08-08 | Codex | M0808-09 新建夕阳包船页，沿用 snorkel 询盘 site/sourceSite，取消政策逐字抄首页 Kerama FAQ | ✅ |
| 2026-08-05 | Codex | M0805-17 rev2 修正生产 `/blue-cave/` 集合地错误，FAQPage 增至 5 问，并同步 llms AI 事实 | ✅ |
| 2026-08-05 | Codex | M0805-04 新建 Blue Cave 英文落地页与首页入口；本地校验 JSON-LD mainEntity=4、390px 零横滚、图片 200、robots AI bot Allow 不变 | ✅ |
| 2026-08-05 | Codex | M0805-10 补入两张 Chibishi 对比图片，390px/1280px 零横滚，四图 preview 200，叠推 PR #21 保持 Draft | ✅ |
| 2026-08-05 | Codex | M0805-14 发车前补齐 Article image 四图数组并写入回滚锚，准备 #21 Ready / squash merge / 生产验证 | ✅ |
| 2026-07-31 | Codex | M0731-18 新增三站精确 CORS 门禁、来源绑定、D1 `site` 迁移与 Node 自动测试；未部署 Worker、未写远端 D1、未发送邮件 | ✅ |
| 2026-07-27 | Codex | M0727-14 仅补 Itsuki Person JSON-LD 与 llms.txt #guide 指向，保持 FAQ/价格/正文文案不变 | ✅ |
| 2026-07-27 | Codex | M0727-12 更新 `robots.txt` AI bot 显式 Allow、新增 `images/og-snorkel.jpg` 并补首页 OG/Twitter 元数据；保留 llms.txt 与 FAQ/Person 结构化数据为只读核查 | ✅ |
| 2026-07-25 | Codex | M0724-25 在 PR #17 同分支灌入 FAQ 终稿事实、Itsuki guide 照片与简介，并更新 records/PROGRESS | ✅ |
| 2026-07-25 | Codex | M0724-20 在独立分支更新首页 FAQ/JSON-LD/SEO、`robots.txt`、`llms.txt`，完成本地校验并提交 Draft PR 供 Wan 审核 | ✅ |
| 2026-06-10 | Codex | 日更检查 2026-06-09 的提交与当前工作区；相关提交已记录，未发现除 `records.md` 外的未完成工作 | ✅ |
| 2026-06-09 | Codex | 按 2026-06-08 git 提交补记 SNS 素材新增与图片比例标准化记录，确认当前无未提交工作 | ✅ |
| 2026-06-09 | Codex | 创建并填充此文件 | ✅ |
| 2026-06-09 | Codex | 推送规则初始化提交 | ✅ |
| 2026-06-09 | Codex | 推送中文标识页面修正 | ✅ |
| 2026-06-09 | Codex | 推送旅行保险协调规则 | ✅ |
| 2026-06-09 | Codex | 记录本次 records.md 维护规则更新 | ✅ |
| 2026-06-09 | Codex | 重命名记录文件并同步更新规则引用 | ✅ |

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

## 2026-12-14 · Muse-1214-WHALE10
本批四语新闻内容候选；按839 v3二审改文。未使用照片，无程序或客户数据变更；待实际发布核验。


BR-2026-080 · 2026-12-14：已审定二世古安全新闻及既有入口候选；保留历史公告日期，临发核第3号仍场外关闭。仅内容，无程序/支付/预授权变更，待公网核验。


BR-2026-081 · 2026-12-14：已审定札幌共乘/滑雪巴士新闻及既有卡片候选；官方与运营页面日期、单程巴士票价已复核。仅内容，无程序/支付/预授权变更，待公网核验。


HB-835 · 2026-12-17：按已批准12-17改动表逐字替换现有页面年龄/取消条款，正文与FAQ同步；25组精确文案，原句不匹配按指令保留并在报告列key。现网八页与debce246基线一致；HTML标签/属性/链接、运行脚本、表单、图片均未改，JSON-LD解析和宪法门通过。仅内容，候选待预览及正式核验。

HB-843 2026-12-17: Approved homepage-only copy follow-up to HB-835: fourteen minimum-age mentions, inclusive age-12 child count, and Korean/Thai charter cancellation text in body and FAQ schema. No links, scripts, prices, bookings or payment changes.

HB-853 2026-12-17: Approved idx.g162 pregnancy restriction in four existing homepage translations; FAQ/schema/safety already prohibit participation. Exact text only; links/scripts/prices/bookings/health questionnaire unchanged. Candidate verified, production pending.

HB-854 2026-12-17: Added approved Korean, Thai, German, French, Spanish, Italian, Portuguese, Dutch and Danish UI and static health pages. Shared language choice persists across five main pages. v2 corrects approved timeline text, Chinese-only business card visibility, 12px hero spacing/arrows and inclusive age-8 copy. Source/form protection, 45 mobile page-language views and constitution gate passed. No price, booking request/validation, payment, entitlement or production-data change. Production pending verified release.
