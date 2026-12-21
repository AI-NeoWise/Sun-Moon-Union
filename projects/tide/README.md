---
name: "Tide"
tagline: "把团队知识变成可对话的文档站"
summary: "Markdown 优先的静态文档站，内置本地搜索、AI 问答与 llms.txt 输出。文档写一次，人和 AI 都能读。"
category: "应用基础"
tags: ["文档", "Astro", "RAG"]
language: "TypeScript"
license: "MIT"
status: "孵化中"
version: "0.4.0"
updated: "2026-12-10"
since: "2026"
accent: "#1f8a9e"
accentSoft: "#dff4f5"
repo: "https://github.com/sun-moon-union/tide"
install: "npm create tide-docs@latest"
installLang: "bash"
order: 4
featured: true
highlights:
  - title: "Markdown 优先"
    body: "内容是可迁移的纯文本，目录即导航；不被平台锁定，也不需要维护一套重型 CMS。"
  - title: "搜索与问答"
    body: "本地索引开箱即用，需要问答时再接入任意模型，每个回答都带原文引用。"
  - title: "面向 AI 可读"
    body: "构建时生成 llms.txt 与每页 Markdown 镜像，让文档同时服务读者与智能体。"
roadmap:
  - label: "静态构建、本地搜索与版本化"
    state: "done"
  - label: "文档问答与引用溯源"
    state: "now"
  - label: "多语言内容同步工作流"
    state: "next"
contribute:
  - "在实际项目中试用并反馈构建、搜索与部署问题。"
  - "贡献主题、内容组件与搜索适配器。"
  - "帮助完善中文技术文档的写作模板与示例。"
---

知识散落在群聊、网盘和过时的 Wiki 里，最后等于不存在。Tide 让文档回归 Markdown，同时默认对搜索引擎与 AI 友好：部署一次，长期可用，内容随时可以带走。

- **Markdown 即源文件**：目录就是导航，不被平台锁定，也不需要维护重型 CMS。
- **搜索与问答**：本地索引开箱即用，需要问答时再接入任意模型，回答附带原文引用。
- **对 AI 可读**：构建时生成 `llms.txt` 与每页 Markdown 镜像，同时服务读者与智能体。
