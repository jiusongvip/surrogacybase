# 未提交改动盘点

生成时间：2026-12-04｜分支 `main`｜远程 `jiusongvip/surrogacybase`

## 结论先行

工作区现在有 **97 个文件**未提交（87 个修改、10 个新增）。这不是“一次首屏改动”，是**一整轮改版**：设计系统换色、导航重排、新增 `/costs` 栏目、首页重写、60 篇指南标题重写。我这两轮的首屏改动只占其中 3 个文件的一小部分。

可以上线，但有三处要先处理（见文末）。

## 分组

| 组 | 主要文件 | 改了什么 | 风险 |
|---|---|---|---|
| 设计系统 | `styles/tokens.css` 209 行、`styles/global.css` 99 行 | 配色从墨绿加铁锈改为白底、暖米、深海军蓝、青蓝（注释写的是 Option C: Spring Fertility 方向） | 全站视觉一次性改变，必须整站回归 |
| 导航与全局文案 | `i18n/ui.ts` 482 行、`SiteHeader` 43 行、`SiteFooter` 2 行 | 新增「费用与报价 /costs」；About 改名 How We Help；去掉 Tools 一级项；CTA 改为 Free 1-on-1 Q&A | 页脚仍保留 All tools 入口，确认是有意保留 |
| 新栏目 | `pages/costs.astro`、`pages/zh/costs.astro`、`components/pages/CostsHubPage.astro`、`data/costs-hub.ts`（均未跟踪） | 新增 `/costs` 落地页 | 不提交就 404，导航和首页都指向它 |
| 首页 | `Home.astro` 478 行、`data/home.ts` 311 行、`DecisionPath` 64 行、`Faq` 13 行 | 首屏改为眉标加服务句加数据条；三步路径与 FAQ 文案重写 | 本轮重点 |
| 指南内容 | 60 个 md（30 EN + 30 ZH），479 增 479 删 | 标题与小标题逐条重写，例：「代孕要花多少钱」改为「代孕要准备多少预算」 | 纯文案，结构未动，双语仍对齐 |
| 页面组件 | `DestinationsIndex` 552 行、`AboutPage` 285 行、`ArticlesIndex` 282 行、`AdmissionTable` 33 行、`ConsultForm` 73 行 | 目录页、关于页、文章页重排 | 改动量大，要逐页看 |
| 数据文件 | `tool-pages` 248、`destination-notes` 160、`checklists` 124、`home-guide` 104、`policy-pages` 94、`home-evidence` 80、`service-pages` 52、`destination-comparison` 48、`intake` 26、`next-steps` 22、`tools` 8 | 文案与字段调整 | 与页面组件联动，改一处要连带看 |
| 小改 | `404.astro` 13 行、`zh-routes.json` 1 行 | 文案与路由 | 低 |
| 设计资料 | `.agents/`、`DESIGN.md`、`design-concepts.html`、`design-references/`、`docs/` | 设计稿与工作文件 | 不参与构建，是否入库由你定 |

## 必须先处理的三件

1. **`src/components/home/HeroFinder.astro` 是死文件。** 首屏改版后我移除了它的引用，全仓库已无调用。它现在是未跟踪状态，提交进去就是一段没人用的代码。删掉或明确留档。
2. **`/costs` 四个文件都是未跟踪。** 导航和首屏的「看费用」都指向它，不一起提交就是 404。
3. **`.env.example` 没有乱码。** 上一轮我说它乱码，是我看错了，那是 PowerShell 控制台的编码显示问题，文件本身正常。

## 建议的提交拆分

**第一笔｜设计与导航**
`tokens.css`、`global.css`、`i18n/ui.ts`、`SiteHeader`、`SiteFooter`、`404.astro`

**第二笔｜新栏目与页面**
`costs` 四件、`DestinationsIndex`、`AboutPage`、`ArticlesIndex`、`AdmissionTable`、`data/` 下的数据文件

**第三笔｜首页与内容**
`Home.astro`、`home.ts`、`DecisionPath`、`Faq`、`ConsultForm`、`intake.ts`、60 篇指南、`docs/`

这样出问题时能定位到哪一笔回滚，不用整包退。

## 上线前检查

- [x] `pnpm build` 通过，105 页
- [x] `pnpm audit:site` 两项均退出 0
- [ ] 逐页看：`/`、`/zh/`、`/costs`、`/zh/costs`、`/destinations`、`/about`、`/guides`、404
- [ ] 手机端首屏（表单要在九国表之前）
- [ ] Cloudflare Pages 环境变量：表单推送靠 `FEISHU_*` 或 `WECOM_*`
- [ ] `/tools` 仍能从页脚到达，没有变成孤岛

## 备注

Git 提示 `LF will be replaced by CRLF`。这是 Windows 换行符提示，不影响构建；介意的话加一个 `.gitattributes` 固定为 `text=auto eol=lf`。
