# newlifegeorgia.com 对标结论

采样时间：2026-12-04｜对象：https://www.newlifegeorgia.com/｜用途：Georgia 集群的选题、事实与写法参照

---

## 一句话

它是 Georgia 这条线上体量最大、品牌最硬的机构站，但**几乎不提供可被引用的事实**——没有价格、没有结构化数据、没有作者与出处、标题是关键词堆叠。所以它对我们的价值不在"学怎么写"，而在三件事：**给我们一份现成的商业页面地图、一份真实客户问题清单、一组必须被核对和拆解的数字**。

---

## 一、实测底数

| 项 | 实测 |
|---|---|
| 页面（page-sitemap） | 27 |
| 文章（post-sitemap） | 420，其中绝大多数是出生喜报与客户见证，无搜索意图 |
| 单页正文 | 600–1000 词（首页除外） |
| 结构化数据 | **0**（首页及 6 个核心页均无 JSON-LD） |
| hreflang / 多语言 | 0，只有英文站 |
| 页面上的价格 | **0**，只有"one sum""70% cheaper"这类说法 |
| title 模板 | `Georgia IVF Legislation Surrogacy Baby Gender Selection Egg Donation` 式关键词串 |
| meta description | `/georgia-ivf/`、`/surrogacy-legislation/`、`/ivf-success-rate/` 三个页面**完全相同** |
| 导航 | 一级 8 项 + 三个下拉，含 9 个分站域名外链，首页 cookie 弹窗 |
| 站内自相矛盾 | 首页「11000 babies」，优势页「7000 surrogacy babies」 |

---

## 二、能拿来用的五样东西

### 1. 一张现成的"Georgia 商业页面地图"

它的 27 个页面，基本就是全球客户在 Georgia 这件事上会掏钱的问题集合：

- 法律与优势：`surrogacy-legislation`、`georgia-surrogacy-advantages`
- 医疗：`georgia-ivf`、`pgd-pgs`、`ivf-success-rate`、`ivf-guarantees`
- 人选：`surrogate-mother-selection`、`surrogate-mother-care`、`egg-donation`、`traveling-donors`、`baby-gender-selection`、`becoming-egg-donor`
- 商业条款：`guaranteed-surrogacy`、`guaranteed-egg-donation`、`self-cycle-surrogacy-programs`
- 流程与落地：`ivf-faq`、`travel-tips`、`welcome-to-georgia`
- 特殊人群：`surrogacy-hiv-positive-parents`
- 信任：`new-life-founder`、`team`、`testimonials`、媒体与奖项

对照我们：`/destinations/ge/` 一章 + `surrogacy-contracts-in-georgia` 一篇长文，**其余全是跨国汇总页里的一段**。缺的正是这张地图里的四类：商业条款（包成功）、特殊人群（HIV、性别选择）、医疗侧（IVF/PGD/供卵可用性）、落地（飞几次、待多久、护照等多久）。

### 2. 一份真实客户问题清单（最省力的一项）

`/ivf-faq/` 的 12 个问句，是协调员实际被问到的问题，不是关键词工具造出来的：

> 代母怎么分配到我这个项目？第一次移植失败之后怎么办？确认怀孕之后发生什么？代母流产怎么办？一次能取到多少颗卵？整个流程要飞几次 Georgia？父母需要签证吗？

`/guaranteed-surrogacy/` 里更直接，它自己教客户去问销售八个问题：

> 流产或早产时代母补偿谁付？早产儿 NICU 谁付？如果该国禁止代孕，套餐退多少？卵捐者匿名还是可选？项目周期多长？能不能为了一次成功延到 2–3 年？我不想等了怎么办？生出有遗传或非遗传疾病的孩子怎么办？

这八问几乎逐条对应我们 `/guides/surrogacy-refund-guarantee` 和 `/tools/agency-question-checklist` 该有的颗粒度。这是全站对我们最直接的输入。

### 3. 一组必须被核对和拆解的数字

| 他们的公开主张 | 我们现在的写法 | 处理建议 |
|---|---|---|
| 「New Life babies 占 Georgia 公共登记处代孕出生登记的 89%」（称引自司法部） | 无 | 这是**市场份额**不是成功率，最容易被读者误读。我们已有 `how-to-read-a-clinic-published-success-rate`，值得加一节讲"登记份额≠你的成功率"，并尝试核司法部原始数据 |
| 「11000 babies」／「7000 surrogacy babies」 | 无 | 自身矛盾，正是我们"每个数字要能指认来源"的反面例 |
| 「80% success rate」「Guaranteed healthy baby or full refund」 | 我们写"成功率不可横向比较" | 用他们的条款语言写"包成功"到底包什么、不包什么（NICU、流产补偿、禁令退款） |
| 「比加拿大/美国便宜 70%」 | 我们给 55,000–85,000 美元（2026 年 3 月学术田野） | 两种口径不冲突但需并列说明：机构套餐价 vs 学术田野总额 |
| 「EU/亚洲客户等护照 4–6 周，UK/US/AU 6–8 周」 | 无 | 这是我们 `bringing-your-child-home` 缺的**时间维度**，需另找官方口径或明确标注"机构说法" |
| 「Georgia 自 1997 年起监管代孕」 | `ge.json` 时间线从 2023 年起 | 值得补一条法源起点（第 143 条所在法律的年代），先核原文 |

### 4. 可直接引用的程序细节

`/surrogacy-legislation/` 是他们全站唯一有信息密度的页面，转述了第 143、144 条与登记规则：

- 出生登记要三份材料：代孕协议、诊所出具的胚胎移植证明、产院出具的分娩证明
- 出生证在出生后两周内签发，不需要请律师
- 登记不需要代母同意；代母与捐卵者不得列为父母
- 出生证与普通孩子无差别，取得后即可带孩子离境

我们的 `ge.json` 讲清了"行政登记而非司法程序""代母与捐者不得列名"，但没有**材料清单与出证时间**。这是能直接补进 `/destinations/ge/` 与 `/zh/destinations/ge/` 的具体事实——前提是我们自己核到 Georgia 公共登记处或司法部的原文，而不是引用他们。

### 5. 一个反面样本，验证了我们的路线

0 结构化数据、模板化 title、重复 meta、420 篇无意图的喜报、把 H2 写成 "JOY OF PARENTHOOD AWAITS"——品牌再大，它在 AI 答案和富媒体结果里都很难被抽出来引用。这正好是我们"每条断言带出处与核对日期"的对照物：**在同一个 SERP 上，我们赢不了品牌，但能赢"可被引用"**。

---

## 三、不能拿来用的三样

1. **不点名当靶子。** 站内不要出现 New Life 的名字做负面案例，改写为不具名写法（"某些机构的公开页面声称…"）。点名批评同业有法律与信任双重风险，且会把我们拖进机构叙事。
2. **不抄语气。** "奇迹""guaranteed healthy baby""conscious conception"这类词，与我们"不承诺结果"的立场直接冲突。
3. **不把它的自述当事实。** 11000 vs 7000、89%、80% 全部是自述，只能作为"市场在这么说"的记录，不能进我们的事实层。

---

## 四、据此要做的五件事（按投入产出排序）

| 优先级 | 动作 | 落点 | 前置 |
|---|---|---|---|
| P0 | 补 Georgia 出生登记的材料清单与出证时间 | `ge.json`、`/destinations/ge/`、`/zh/destinations/ge/` | 核 Georgia 公共登记处/司法部原文 |
| P0 | 把"包成功套餐"八问写实：NICU、流产补偿、禁令退款、延长期、异常儿 | `/guides/surrogacy-refund-guarantee`、`/tools/agency-question-checklist`（中英各一份） | 无 |
| P1 | Georgia 集群补三页：HIV 阳性家庭、性别选择（PGD）、当地供卵可用性 | 新建 `guides/*` 或 `/destinations/ge/` 子节 | 各自核法律与诊所实践 |
| P1 | 在 Georgia 页加"飞几次、待多久、护照等多久"的时间段 | `/destinations/ge/`、`/guides/bringing-your-child-home` | 官方口径优先，机构口径须标注 |
| P2 | 在成功率指南里加"登记份额≠成功率"一节 | `/guides/how-to-read-a-clinic-published-success-rate` | 尝试取司法部登记数据 |

中文侧单独看：Georgia 相关中文内容目前只有 `surrogacy-contracts-in-georgia` 一篇，而对方**没有中文站**。"格鲁吉亚代孕费用/合法吗/选性别/供卵"这组词的中文供给几乎是空的——这是比英文大词更现实的入口。

---

## 五、写之前必须先核的三条

1. 第 143 条的法源年份（他们称 1997 年起），以及 2023 年草案的最终状态——我们现有写法是"未通过但未确认是否撤回"，保持不变即可。
2. 出生登记三份材料与"两周内出证"是否仍为现行做法。
3. 护照/离境等待时间：官方是否有公开时限；没有就写"机构普遍给出的区间"，并注明是市场说法。
