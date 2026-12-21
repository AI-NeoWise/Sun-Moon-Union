export type ProjectCategory = "AI 基础设施" | "开发者工具" | "应用基础";
export type ProjectStatus = "活跃" | "孵化中" | "稳定";

export interface RoadmapItem {
  label: string;
  state: "done" | "now" | "next";
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  tags: string[];
  language: string;
  license: string;
  status: ProjectStatus;
  version: string;
  updated: string;
  since: string;
  accent: string;
  accentSoft: string;
  repo: string;
  install: string;
  installLang: string;
  why: string;
  highlights: { title: string; body: string }[];
  roadmap: RoadmapItem[];
  contribute: string[];
  featured?: boolean;
}

export const categories: ("全部" | ProjectCategory)[] = [
  "全部",
  "AI 基础设施",
  "开发者工具",
  "应用基础",
];

export const projects: Project[] = [
  {
    slug: "oh-my-ppt",
    name: "oh-my-ppt",
    tagline: "极简、优雅、可定制的 HTML 演示工具",
    summary:
      "用一份 config.ts 定义整份演示文稿，单文件 HTML 自带放映、可视化编辑、TTS 旁白与录屏，双击即可演示。",
    category: "开发者工具",
    tags: ["TypeScript", "React", "演示工具"],
    language: "TypeScript",
    license: "学习交流",
    status: "活跃",
    version: "0.1.0",
    updated: "2026-08-23",
    since: "2026",
    accent: "#3f8fe0",
    accentSoft: "#e3f1fe",
    repo: "https://github.com/AI-NeoWise/oh-my-ppt",
    install: "npm install && npm run dev",
    installLang: "bash",
    why: "做演示不该在排版软件里反复拖拽，也不该把内容锁在某个 SaaS 里。oh-my-ppt 把整份演示文稿收敛成一个 config.ts：页型、图表、动画、旁白与主题都由配置描述，构建出的单个 HTML 文件双击即可放映，也方便 AI 直接读写与修改。",
    highlights: [
      {
        title: "10 种页型，配置即幻灯片",
        body: "cover、section、content、quote、code、chart、table 等 10 种页型全部由 config.ts 驱动；零依赖 SVG 图表与自研代码高亮，改内容就是改一个文件。",
      },
      {
        title: "可视化编辑器与演讲者视图",
        body: "按 E 进入三栏编辑器，拖拽排序、50 步撤销重做、实时预览；按 S 打开演讲者视图，跨窗口同步当前页、下一页、备注与计时。",
      },
      {
        title: "单文件交付，AI 可读写",
        body: "build:single 产出约 276 KB 的自包含 HTML，JS/CSS 全部内联，file:// 双击可开；文档以明文 JSON 嵌入，可通过 getDoc/loadDoc 与 AI 往返编辑。",
      },
    ],
    roadmap: [
      { label: "10 种页型、SVG 图表与单文件构建", state: "done" },
      { label: "可视化编辑器与 AI round-trip 体验打磨", state: "now" },
      { label: "主题模板库与协作评审", state: "next" },
    ],
    contribute: [
      "在真实汇报场景中试用，反馈页型、主题与导出问题。",
      "贡献新的主题预设、页型模板与使用示例。",
      "改进中文文档、快捷键说明与 AI 编辑规范。",
    ],
    featured: true,
  },
  {
    slug: "lumen-ui",
    name: "Lumen UI",
    tagline: "为中文产品而生的开源组件库",
    summary:
      "40 余个可访问、可组合的基础组件，默认适配中文排版与移动端触控，复制到项目里即可使用，不锁定框架。",
    category: "开发者工具",
    tags: ["TypeScript", "UI", "设计系统"],
    language: "TypeScript",
    license: "MIT",
    status: "活跃",
    version: "2.3.0",
    updated: "2026-12-18",
    since: "2024",
    accent: "#4a5bd4",
    accentSoft: "#e9ebff",
    repo: "https://github.com/sun-moon-union/lumen-ui",
    install: "npx lumen-ui@latest add button dialog",
    installLang: "bash",
    why: "中文产品的界面，不该只是在英文组件上换一套字体。Lumen UI 从中文排版、键盘可达性与克制的动效出发，提供一套真正适合本土产品团队的组件基线。它不要求你迁移框架，也不把你锁在某个设计工具里。",
    highlights: [
      {
        title: "45+ 可访问组件",
        body: "遵循 WAI-ARIA 实践，默认支持键盘操作与读屏，交互细节经过真实产品验证。",
      },
      {
        title: "中文排版优先",
        body: "标点挤压、行高节奏与数字字距都有预设，让中文界面不再像翻译过来的英文稿。",
      },
      {
        title: "开放令牌系统",
        body: "色彩、圆角、间距与动效全部由令牌驱动，可整体替换，也可只取其中一个组件。",
      },
    ],
    roadmap: [
      { label: "45 个基础组件与文档站", state: "done" },
      { label: "数据表格与复杂表单套件", state: "now" },
      { label: "多主题预设与设计变量同步", state: "next" },
    ],
    contribute: [
      "从带有 good first issue 标签的任务开始，认领一个组件或一篇文档。",
      "提交新组件前先开 issue 对齐 API 设计，避免重复实现。",
      "设计稿、可访问性测试与中文文案优化同样计入贡献。",
    ],
    featured: true,
  },
  {
    slug: "relay",
    name: "Relay",
    tagline: "一个端点，连接所有大模型",
    summary:
      "兼容 OpenAI 协议的开源模型网关：统一接入、智能路由、语义缓存、限流与用量观测，一个二进制即可自托管。",
    category: "AI 基础设施",
    tags: ["AI 网关", "Go", "自托管"],
    language: "Go",
    license: "Apache-2.0",
    status: "活跃",
    version: "0.9.4",
    updated: "2026-12-15",
    since: "2025",
    accent: "#e08a2c",
    accentSoft: "#fdf0de",
    repo: "https://github.com/sun-moon-union/relay",
    install: "docker run -p 8080:8080 sunmoonunion/relay",
    installLang: "bash",
    why: "模型会变，供应商会变，但应用不该被某一家接口绑死。Relay 把多模型调用收口成一层可观测、可替换的基础设施，让小团队也能拥有自己的 AI 网关，而不必从零造一套。",
    highlights: [
      {
        title: "OpenAI 兼容协议",
        body: "现有 SDK 通常只需改一个 base URL，就能接入 Relay 并切换上游模型。",
      },
      {
        title: "路由与自动降级",
        body: "按成本、延迟与可用性选择上游，失败时自动重试或切换到备用模型。",
      },
      {
        title: "缓存、限流与观测",
        body: "语义缓存降低重复调用成本，团队级配额保护上游额度，调用链路完整可查。",
      },
    ],
    roadmap: [
      { label: "多上游路由、重试与熔断", state: "done" },
      { label: "语义缓存与团队级配额", state: "now" },
      { label: "评测回放与提示词版本管理", state: "next" },
    ],
    contribute: [
      "为新模型供应商补充适配器，并按模板提交测试用例。",
      "报告兼容性问题时附上最小复现与上游响应日志。",
      "完善部署、观测与成本优化相关的实践文档。",
    ],
    featured: true,
  },
  {
    slug: "tide",
    name: "Tide",
    tagline: "把团队知识变成可对话的文档站",
    summary:
      "Markdown 优先的静态文档站，内置本地搜索、AI 问答与 llms.txt 输出。文档写一次，人和 AI 都能读。",
    category: "应用基础",
    tags: ["文档", "Astro", "RAG"],
    language: "TypeScript",
    license: "MIT",
    status: "孵化中",
    version: "0.4.0",
    updated: "2026-12-10",
    since: "2026",
    accent: "#1f8a9e",
    accentSoft: "#dff4f5",
    repo: "https://github.com/sun-moon-union/tide",
    install: "npm create tide-docs@latest",
    installLang: "bash",
    why: "知识散落在群聊、网盘和过时的 Wiki 里，最后等于不存在。Tide 让文档回归 Markdown，同时默认对搜索引擎与 AI 友好：部署一次，长期可用，内容随时可以带走。",
    highlights: [
      {
        title: "Markdown 优先",
        body: "内容是可迁移的纯文本，目录即导航；不被平台锁定，也不需要维护一套重型 CMS。",
      },
      {
        title: "搜索与问答",
        body: "本地索引开箱即用，需要问答时再接入任意模型，每个回答都带原文引用。",
      },
      {
        title: "面向 AI 可读",
        body: "构建时生成 llms.txt 与每页 Markdown 镜像，让文档同时服务读者与智能体。",
      },
    ],
    roadmap: [
      { label: "静态构建、本地搜索与版本化", state: "done" },
      { label: "文档问答与引用溯源", state: "now" },
      { label: "多语言内容同步工作流", state: "next" },
    ],
    contribute: [
      "在实际项目中试用并反馈构建、搜索与部署问题。",
      "贡献主题、内容组件与搜索适配器。",
      "帮助完善中文技术文档的写作模板与示例。",
    ],
    featured: true,
  },
  {
    slug: "atlas",
    name: "Atlas",
    tagline: "小团队的轻量发布面板",
    summary:
      "用一个二进制管理应用部署：Git 推送触发构建、预览环境、回滚与证书自动续期，数据留在自己的服务器。",
    category: "开发者工具",
    tags: ["DevOps", "自托管", "Go"],
    language: "Go",
    license: "Apache-2.0",
    status: "活跃",
    version: "1.6.2",
    updated: "2026-12-12",
    since: "2024",
    accent: "#b85a2c",
    accentSoft: "#f8e7dc",
    repo: "https://github.com/sun-moon-union/atlas",
    install: "docker run -p 3000:3000 sunmoonunion/atlas",
    installLang: "bash",
    why: "小团队不需要一整套平台工程。Atlas 把 80% 的常见发布需求做成开箱即用的默认项：单二进制、内嵌数据库、清晰的回滚路径，让两个人也能像十个人一样稳定交付。",
    highlights: [
      {
        title: "单二进制自托管",
        body: "无外部数据库依赖，SQLite 即可运行；备份就是复制一个文件。",
      },
      {
        title: "分支预览环境",
        body: "每次推送自动获得可分享的预览地址，评审与验收不再排队等环境。",
      },
      {
        title: "版本与一键回滚",
        body: "保留最近版本与构建产物，发布出错时可以在分钟级恢复上一个稳定版本。",
      },
    ],
    roadmap: [
      { label: "Git 构建、零停机发布与回滚", state: "done" },
      { label: "多节点部署与权限模型", state: "now" },
      { label: "对象存储与异地备份", state: "next" },
    ],
    contribute: [
      "在测试服务器验证新版本，反馈安装与升级中的问题。",
      "贡献常见语言的部署模板与示例仓库。",
      "改进迁移指南与故障排查手册。",
    ],
  },
  {
    slug: "prism",
    name: "Prism",
    tagline: "给 AI 应用的遥测清洗与路由层",
    summary:
      "兼容 OpenTelemetry 的采集管线：在 traces 离开你的网络之前完成脱敏、采样与多后端路由，让可观测性不再泄露隐私。",
    category: "AI 基础设施",
    tags: ["可观测性", "Rust", "OpenTelemetry"],
    language: "Rust",
    license: "MIT",
    status: "孵化中",
    version: "0.3.1",
    updated: "2026-12-08",
    since: "2026",
    accent: "#7b5bd6",
    accentSoft: "#eee9ff",
    repo: "https://github.com/sun-moon-union/prism",
    install: "docker run -p 4318:4318 sunmoonunion/prism",
    installLang: "bash",
    why: "调试 AI 应用需要完整上下文，但上下文里往往混着用户隐私。Prism 把脱敏和路由放到采集端：既保留可观测性，也守住数据边界，团队不必在调试效率与合规之间二选一。",
    highlights: [
      {
        title: "OTLP 原生接入",
        body: "兼容 OpenTelemetry 协议与 Collector 生态，现有探针无需改造。",
      },
      {
        title: "声明式脱敏",
        body: "按字段规则遮蔽个人信息与敏感内容，再发送到分析平台，规则可版本化审查。",
      },
      {
        title: "多后端路由",
        body: "同一份遥测按需分发到不同存储：调试数据、审计日志与成本分析各取所需。",
      },
    ],
    roadmap: [
      { label: "OTLP 接收、字段脱敏与路由", state: "done" },
      { label: "采样策略与规则调试器", state: "now" },
      { label: "成本看板与团队策略库", state: "next" },
    ],
    contribute: [
      "贡献常见业务场景的脱敏规则模板。",
      "用真实流量压测并反馈吞吐、延迟与内存问题。",
      "改进规则语法设计、错误提示与文档示例。",
    ],
  },
  {
    slug: "orbit",
    name: "Orbit",
    tagline: "够用就好的定时任务与工作流引擎",
    summary:
      "以 cron 为起点，支持 DAG 编排、失败重试、人工审批与运行历史。单进程可跑，SQLite 或 PostgreSQL 持久化。",
    category: "应用基础",
    tags: ["工作流", "TypeScript", "自动化"],
    language: "TypeScript",
    license: "MIT",
    status: "稳定",
    version: "1.2.0",
    updated: "2026-12-05",
    since: "2025",
    accent: "#2f7d5b",
    accentSoft: "#e1f3e9",
    repo: "https://github.com/sun-moon-union/orbit",
    install: "npm install @sun-moon-union/orbit",
    installLang: "bash",
    why: "不是每个定时任务都需要一套重型编排平台。Orbit 用一个小而稳的引擎覆盖常见自动化场景：让运维脚本有地方安家，让失败的任务有人管，让关键步骤可以等人确认。",
    highlights: [
      {
        title: "cron 与 DAG 一体",
        body: "从单任务定时执行，到多步骤依赖编排，配置方式保持一致，可平滑演进。",
      },
      {
        title: "失败重试与告警",
        body: "指数退避、超时控制与 Webhook 通知，所有运行历史可检索、可回放。",
      },
      {
        title: "人工审批节点",
        body: "关键步骤可以暂停等待确认后继续，适合发布、对账与数据导出等场景。",
      },
    ],
    roadmap: [
      { label: "cron 调度、重试与运行历史", state: "done" },
      { label: "DAG 可视化与审批节点", state: "now" },
      { label: "分布式 worker 与租户隔离", state: "next" },
    ],
    contribute: [
      "报告调度边界与并发场景下的问题，附上运行记录。",
      "贡献通知渠道集成与常见工作流示例。",
      "完善从脚本迁移到 Orbit 的实践指南。",
    ],
  },
];

export const getProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);

export const featuredProjects = projects.filter((project) => project.featured);

export const projectStats = {
  total: projects.length,
  languages: new Set(projects.map((project) => project.language)).size,
  licenses: new Set(projects.map((project) => project.license)).size,
  active: projects.filter((project) => project.status === "活跃").length,
};
