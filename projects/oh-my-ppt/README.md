---
name: "oh-my-ppt"
tagline: "极简、优雅、可定制的 HTML 演示工具"
summary: "用一份 config.ts 定义整份演示文稿，单文件 HTML 自带放映、可视化编辑、TTS 旁白与录屏，双击即可演示。"
category: "开发者工具"
tags: ["TypeScript", "React", "演示工具"]
language: "TypeScript"
license: "学习交流"
status: "活跃"
version: "0.1.0"
updated: "2026-08-23"
since: "2026"
accent: "#3f8fe0"
accentSoft: "#e3f1fe"
repo: "https://github.com/AI-NeoWise/oh-my-ppt"
install: "npm install && npm run dev"
installLang: "bash"
order: 1
featured: true
highlights:
  - title: "10 种页型，配置即幻灯片"
    body: "cover、section、content、quote、code、chart、table 等 10 种页型全部由 config.ts 驱动；零依赖 SVG 图表与自研代码高亮，改内容就是改一个文件。"
  - title: "可视化编辑器与演讲者视图"
    body: "按 E 进入三栏编辑器，拖拽排序、50 步撤销重做、实时预览；按 S 打开演讲者视图，跨窗口同步当前页、下一页、备注与计时。"
  - title: "单文件交付，AI 可读写"
    body: "build:single 产出约 276 KB 的自包含 HTML，JS/CSS 全部内联，file:// 双击可开；文档以明文 JSON 嵌入，可通过 getDoc/loadDoc 与 AI 往返编辑。"
roadmap:
  - label: "10 种页型、SVG 图表与单文件构建"
    state: "done"
  - label: "可视化编辑器与 AI round-trip 体验打磨"
    state: "now"
  - label: "主题模板库与协作评审"
    state: "next"
contribute:
  - "在真实汇报场景中试用，反馈页型、主题与导出问题。"
  - "贡献新的主题预设、页型模板与使用示例。"
  - "改进中文文档、快捷键说明与 AI 编辑规范。"
---

做演示不该在排版软件里反复拖拽，也不该把内容锁在某个 SaaS 里。oh-my-ppt 把整份演示文稿收敛成一个 `config.ts`：页型、图表、动画、旁白与主题都由配置描述，构建出的单个 HTML 文件双击即可放映，也方便 AI 直接读写与修改。

它适合这些场景：

- **技术分享与项目汇报**：用代码写幻灯片，内容可 diff、可 review。
- **AI 生成演示**：把文档 JSON 交给模型改写，再通过 `getDoc` / `loadDoc` 热预览。
- **离线分发**：产出一个自包含 HTML，拷进 U 盘或作为邮件附件即可播放。

设计上坚持三条原则：配置驱动、算法优于色表、零后端。主题色只需一个种子 hex，OKLCH 会推导出整套界面变量；图表与代码高亮全部手写，不引入重型依赖。
