---
name: "Relay"
tagline: "一个端点，连接所有大模型"
summary: "兼容 OpenAI 协议的开源模型网关：统一接入、智能路由、语义缓存、限流与用量观测，一个二进制即可自托管。"
category: "AI 基础设施"
tags: ["AI 网关", "Go", "自托管"]
language: "Go"
license: "Apache-2.0"
status: "活跃"
version: "0.9.4"
updated: "2026-12-15"
since: "2025"
accent: "#e08a2c"
accentSoft: "#fdf0de"
repo: "https://github.com/sun-moon-union/relay"
install: "docker run -p 8080:8080 sunmoonunion/relay"
installLang: "bash"
order: 3
featured: true
highlights:
  - title: "OpenAI 兼容协议"
    body: "现有 SDK 通常只需改一个 base URL，就能接入 Relay 并切换上游模型。"
  - title: "路由与自动降级"
    body: "按成本、延迟与可用性选择上游，失败时自动重试或切换到备用模型。"
  - title: "缓存、限流与观测"
    body: "语义缓存降低重复调用成本，团队级配额保护上游额度，调用链路完整可查。"
roadmap:
  - label: "多上游路由、重试与熔断"
    state: "done"
  - label: "语义缓存与团队级配额"
    state: "now"
  - label: "评测回放与提示词版本管理"
    state: "next"
contribute:
  - "为新模型供应商补充适配器，并按模板提交测试用例。"
  - "报告兼容性问题时附上最小复现与上游响应日志。"
  - "完善部署、观测与成本优化相关的实践文档。"
---

模型会变，供应商会变，但应用不该被某一家接口绑死。Relay 把多模型调用收口成一层可观测、可替换的基础设施，让小团队也能拥有自己的 AI 网关，而不必从零造一套。

- **一个端点**：兼容 OpenAI 协议，现有 SDK 通常只需改一个 base URL。
- **路由与降级**：按成本、延迟与可用性选择上游，失败时自动重试或切换。
- **自托管优先**：单个二进制即可运行，密钥、日志与用量数据都留在自己的网络里。
