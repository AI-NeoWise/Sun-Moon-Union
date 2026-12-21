export const site = {
  name: "日月联盟",
  nameEn: "Sun-Moon Union",
  shortName: "SMU",
  tagline: "各自发光，彼此照亮。",
  description:
    "日月联盟（Sun-Moon Union）是一个技术交流与商业合作社区。我们主张产品与知识产权独立、流量共享，连接独立开发者、开源项目与小产品团队。",
  url: "https://sunmoonunion.org",
  email: "hl8org@gmail.com",
  github: "https://github.com/sun-moon-union",
  ogImage: "/og.png",
} as const;

export const nav = [
  { label: "联盟理念", href: "/about/" },
  { label: "开源项目", href: "/projects/" },
  { label: "协作方式", href: "/#collaborate" },
] as const;

export const footerColumns = [
  {
    title: "联盟",
    links: [
      { label: "联盟理念", href: "/about/" },
      { label: "双星原则", href: "/about/#principles" },
      { label: "联盟公约", href: "/about/#charter" },
      { label: "常见问题", href: "/about/#faq" },
    ],
  },
  {
    title: "开源",
    links: [
      { label: "全部项目", href: "/projects/" },
      { label: "oh-my-ppt", href: "/projects/oh-my-ppt/" },
      { label: "Lumen UI", href: "/projects/lumen-ui/" },
      { label: "Relay", href: "/projects/relay/" },
      { label: "Tide", href: "/projects/tide/" },
    ],
  },
  {
    title: "参与",
    links: [
      { label: "申请加入", href: "/join/" },
      { label: "协作方式", href: "/#collaborate" },
      { label: "开源共建", href: "/projects/#contribute" },
      { label: "写信给我们", href: "mailto:hl8org@gmail.com" },
    ],
  },
] as const;
