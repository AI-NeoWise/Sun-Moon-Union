---
name: "Atlas"
tagline: "小团队的轻量发布面板"
summary: "用一个二进制管理应用部署：Git 推送触发构建、预览环境、回滚与证书自动续期，数据留在自己的服务器。"
category: "开发者工具"
tags: ["DevOps", "自托管", "Go"]
language: "Go"
license: "Apache-2.0"
status: "活跃"
version: "1.6.2"
updated: "2026-12-12"
since: "2024"
accent: "#b85a2c"
accentSoft: "#f8e7dc"
repo: "https://github.com/sun-moon-union/atlas"
install: "docker run -p 3000:3000 sunmoonunion/atlas"
installLang: "bash"
order: 5
featured: false
highlights:
  - title: "单二进制自托管"
    body: "无外部数据库依赖，SQLite 即可运行；备份就是复制一个文件。"
  - title: "分支预览环境"
    body: "每次推送自动获得可分享的预览地址，评审与验收不再排队等环境。"
  - title: "版本与一键回滚"
    body: "保留最近版本与构建产物，发布出错时可以在分钟级恢复上一个稳定版本。"
roadmap:
  - label: "Git 构建、零停机发布与回滚"
    state: "done"
  - label: "多节点部署与权限模型"
    state: "now"
  - label: "对象存储与异地备份"
    state: "next"
contribute:
  - "在测试服务器验证新版本，反馈安装与升级中的问题。"
  - "贡献常见语言的部署模板与示例仓库。"
  - "改进迁移指南与故障排查手册。"
---

小团队不需要一整套平台工程。Atlas 把 80% 的常见发布需求做成开箱即用的默认项：单二进制、内嵌数据库、清晰的回滚路径，让两个人也能像十个人一样稳定交付。

- **零外部依赖**：SQLite 即可运行，备份就是复制一个文件。
- **分支预览**：每次推送自动获得可分享的预览地址，评审不再排队等环境。
- **可回滚**：保留最近版本与构建产物，发布出错时分钟级恢复上一个稳定版本。
