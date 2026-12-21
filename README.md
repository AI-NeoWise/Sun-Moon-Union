# 日月联盟 · Sun-Moon Union

技术交流与商业合作社区官网。主张「产品与知识产权独立、流量共享」：每个团队先成为自己的太阳，再彼此映照。

基于 [Astro](https://astro.build) 构建的纯静态站点，无 UI 框架、无客户端路由，默认输出到 `dist/`。

## 快速开始

```bash
npm install
npm run dev       # 本地开发 http://localhost:4321
npm run build     # 生成静态站点到 dist/
npm run preview   # 本地预览构建产物
npm run check     # Astro + TypeScript 类型检查
```

需要 Node.js 20+（开发时使用 Node 24）。

## 页面

| 路由 | 文件 | 内容 |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | 首页：Hero、双星原则、开源项目 bento、协作方式、适合谁、加入四步、FAQ、CTA |
| `/about/` | `src/pages/about.astro` | 联盟理念、双星原则（`#principles`）、联盟公约（`#charter`）、常见问题（`#faq`） |
| `/projects/` | `src/pages/projects/index.astro` | 开源项目列表（按方向筛选）与开源共建（`#contribute`） |
| `/projects/[slug]/` | `src/pages/projects/[slug].astro` | 项目详情：快速开始、特性、路线图、参与方式、相关项目 |
| `/join/` | `src/pages/join.astro` | 申请条件（`#criteria`）、加入流程（`#process`）、申请表单（`#apply`） |
| `/404.html` | `src/pages/404.astro` | 404 页面 |

## 目录结构

```
projects/         每个开源项目一个目录，README.md 为项目介绍（frontmatter + Markdown 正文）
  oh-my-ppt/README.md
  lumen-ui/README.md
  ...
src/
  content.config.ts  项目内容集合的 schema 与 glob loader（读取 projects/<slug>/README.md）
  components/     Header、Footer、ProjectCard、ProjectArt、HeroNetwork、
                  CollaborationTabs、CTASection、FAQ、CodeWindow、CopyButton 等
  data/
    site.ts       站点信息（邮箱、GitHub、域名、导航）
    projects.ts   从内容集合读取项目的类型与辅助函数（排序、统计）
    content.ts    联盟原则、公约、FAQ、协作方式、加入流程等文案
  layouts/
    BaseLayout.astro  HTML 外壳、SEO、主题切换、移动菜单、滚动 reveal 脚本
  lib/
    paths.ts       withBase / stripBase，用于在子路径部署时改写站内链接
  pages/          各路由页面（含动态生成的 robots.txt）
  styles/
    global.css    设计令牌（浅/深色）、按钮、标签、面板等共享样式
public/
  favicon.svg、og.png
scripts/
  generate-og.mjs 用 sharp 从 SVG 生成 public/og.png
```

## 新增或修改开源项目

每个项目对应 `projects/<slug>/README.md`：

- **frontmatter**：结构化信息，包括 `name`、`tagline`、`summary`、`category`、`tags`、`language`、`license`、`status`、`version`、`updated`、`since`、`accent`、`accentSoft`、`repo`、`install`、`installLang`、`order`（排序，越小越靠前）、`featured`（是否在首页推介）、`highlights`、`roadmap`、`contribute`。
- **正文**：Markdown 格式的项目介绍，渲染在详情页「为什么做它」区块，支持段落、列表、加粗、行内代码与链接。
- 字段校验规则见 `src/content.config.ts`，类型写错时 `npm run build` 会直接报错。
- 新增项目后，在 `src/components/ProjectArt.astro` 中为对应 `slug` 添加封面（或复用现有样式），并视需要更新 `src/data/site.ts` 页脚链接。

## 部署（GitHub Pages）

推送到 `main` 后，`.github/workflows/deploy.yml` 会自动构建并发布到 GitHub Pages：

- 线上地址：<https://ai-neowise.github.io/Sun-Moon-Union/>
- 工作流通过 `SITE_URL` 与 `BASE_PATH` 环境变量设置站点地址与子路径，`astro.config.mjs` 读取后写入 `site` / `base`。
- 如需绑定自定义域名（如 `sunmoonunion.org`），把工作流中的 `SITE_URL` 改为自定义域名、`BASE_PATH` 改为 `/`，并在仓库 Pages 设置中配置 Custom domain。

本地模拟 Pages 构建：

```bash
# PowerShell
$env:SITE_URL="https://ai-neowise.github.io"; $env:BASE_PATH="/Sun-Moon-Union/"; npm run build
```

## 示例数据

仓库内的项目、成员角色、公约条款、FAQ 与统计数字均为**示例内容**，上线前请替换：

- 站点域名、邮箱、GitHub 地址：`src/data/site.ts`（同时修改 `astro.config.mjs` 中的 `site`）
- 开源项目：`projects/<slug>/README.md`（oh-my-ppt 为真实仓库，其余 6 个为示例项目）
- 页面文案与 FAQ：`src/data/content.ts`
- 首页与各页的硬编码文案：对应 `src/pages/*.astro`
- 项目封面为 `ProjectArt.astro` 中的原创 SVG，新增项目时需补充对应 `slug` 的封面或复用现有样式

## 设计说明

- 浅/深双主题，通过 `html[data-theme]` 切换，偏好保存在 `localStorage` 的 `smu-theme`；未设置时跟随系统。
- 字体自托管：`Inter Variable`、`Noto Sans SC Variable`、`Noto Serif SC Variable`、`IBM Plex Mono`。
- 主色为靛蓝 `#4256c9` 与暖阳橙 `#e3952b`；浅色底 `#f6f4ef`，深色底 `#090b13`。
- 交互均为原生脚本：移动菜单、滚动 reveal、协作方式 tabs、项目筛选、复制按钮、申请表单生成 `mailto:`。
- 申请表单不发送任何网络请求，只在本地校验并生成邮件内容（`mailto:hl8org@gmail.com`）。

## 重新生成 OG 图

```bash
node scripts/generate-og.mjs
```

修改脚本中的 SVG 后可重新生成 `public/og.png`。
