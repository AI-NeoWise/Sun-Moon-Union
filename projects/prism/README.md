---
name: "Prism"
tagline: "给 AI 应用的遥测清洗与路由层"
summary: "兼容 OpenTelemetry 的采集管线：在 traces 离开你的网络之前完成脱敏、采样与多后端路由，让可观测性不再泄露隐私。"
category: "AI 基础设施"
tags: ["可观测性", "Rust", "OpenTelemetry"]
language: "Rust"
license: "MIT"
status: "孵化中"
version: "0.3.1"
updated: "2026-12-08"
since: "2026"
accent: "#7b5bd6"
accentSoft: "#eee9ff"
repo: "https://github.com/sun-moon-union/prism"
install: "docker run -p 4318:4318 sunmoonunion/prism"
installLang: "bash"
order: 6
featured: false
highlights:
  - title: "OTLP 原生接入"
    body: "兼容 OpenTelemetry 协议与 Collector 生态，现有探针无需改造。"
  - title: "声明式脱敏"
    body: "按字段规则遮蔽个人信息与敏感内容，再发送到分析平台，规则可版本化审查。"
  - title: "多后端路由"
    body: "同一份遥测按需分发到不同存储：调试数据、审计日志与成本分析各取所需。"
roadmap:
  - label: "OTLP 接收、字段脱敏与路由"
    state: "done"
  - label: "采样策略与规则调试器"
    state: "now"
  - label: "成本看板与团队策略库"
    state: "next"
contribute:
  - "贡献常见业务场景的脱敏规则模板。"
  - "用真实流量压测并反馈吞吐、延迟与内存问题。"
  - "改进规则语法设计、错误提示与文档示例。"
---

调试 AI 应用需要完整上下文，但上下文里往往混着用户隐私。Prism 把脱敏和路由放到采集端：既保留可观测性，也守住数据边界，团队不必在调试效率与合规之间二选一。

- **OTLP 原生**：兼容 OpenTelemetry 协议与 Collector 生态，现有探针无需改造。
- **声明式脱敏**：按字段规则遮蔽敏感内容，规则可版本化审查。
- **多后端路由**：同一份遥测按需分发到调试、审计与成本分析等不同存储。
