---
name: "Orbit"
tagline: "够用就好的定时任务与工作流引擎"
summary: "以 cron 为起点，支持 DAG 编排、失败重试、人工审批与运行历史。单进程可跑，SQLite 或 PostgreSQL 持久化。"
category: "应用基础"
tags: ["工作流", "TypeScript", "自动化"]
language: "TypeScript"
license: "MIT"
status: "稳定"
version: "1.2.0"
updated: "2026-12-05"
since: "2025"
accent: "#2f7d5b"
accentSoft: "#e1f3e9"
repo: "https://github.com/sun-moon-union/orbit"
install: "npm install @sun-moon-union/orbit"
installLang: "bash"
order: 7
featured: false
highlights:
  - title: "cron 与 DAG 一体"
    body: "从单任务定时执行，到多步骤依赖编排，配置方式保持一致，可平滑演进。"
  - title: "失败重试与告警"
    body: "指数退避、超时控制与 Webhook 通知，所有运行历史可检索、可回放。"
  - title: "人工审批节点"
    body: "关键步骤可以暂停等待确认后继续，适合发布、对账与数据导出等场景。"
roadmap:
  - label: "cron 调度、重试与运行历史"
    state: "done"
  - label: "DAG 可视化与审批节点"
    state: "now"
  - label: "分布式 worker 与租户隔离"
    state: "next"
contribute:
  - "报告调度边界与并发场景下的问题，附上运行记录。"
  - "贡献通知渠道集成与常见工作流示例。"
  - "完善从脚本迁移到 Orbit 的实践指南。"
---

不是每个定时任务都需要一套重型编排平台。Orbit 用一个小而稳的引擎覆盖常见自动化场景：让运维脚本有地方安家，让失败的任务有人管，让关键步骤可以等人确认。

- **cron 与 DAG 一体**：从单任务定时执行到多步骤依赖编排，配置方式保持一致。
- **失败有人管**：指数退避、超时控制与 Webhook 通知，运行历史可检索、可回放。
- **人工审批节点**：关键步骤可以暂停等待确认，适合发布、对账与数据导出。
