export interface Principle {
  key: "sun" | "moon";
  glyph: string;
  kicker: string;
  title: string;
  body: string;
  points: string[];
  footnote: string;
}

export const principles: Principle[] = [
  {
    key: "sun",
    glyph: "日",
    kicker: "日 · 独立创造",
    title: "产品与知识产权独立",
    body: "每个团队都是自己的太阳，光和热来自内部。你的产品、代码、品牌与客户关系，始终归你自己所有。",
    points: [
      "产品方向、品牌与代码 100% 归团队所有",
      "联盟不持股、不控股、不索取知识产权",
      "不强制排他，可自由参与其他合作",
      "退出自由，客户关系与数据可带走",
    ],
    footnote: "先有独立的个体，才有值得合作的对象。",
  },
  {
    key: "moon",
    glyph: "月",
    kicker: "月 · 共享映照",
    title: "流量共享",
    body: "月亮不发光，却让光被看见。成员把各自的内容位、社群与渠道自愿连接起来，让好产品抵达更需要它的人。",
    points: [
      "内容位、社群、活动与渠道自愿互通",
      "每次互推可追踪、可归因、按约结算",
      "不截流、不劫持、不强制捆绑",
      "共享的是机会，决策仍归各自团队",
    ],
    footnote: "共享不是把流量倒进一个池子，而是修一张彼此连通的管网。",
  },
];

export const stats = [
  { value: "0", label: "联盟持有的成员知识产权", tone: "sun" },
  { value: "100%", label: "成员自主经营与产品决策", tone: "ink" },
  { value: "1", label: "份共同的流量共享公约", tone: "moon" },
  { value: "∞", label: "自由组合的协作可能", tone: "sun" },
];

export interface Collaboration {
  id: string;
  index: string;
  title: string;
  titleEn: string;
  tagline: string;
  body: string;
  bullets: string[];
  visual: "roundtable" | "dealroom" | "flowboard";
}

export const collaborations: Collaboration[] = [
  {
    id: "tech",
    index: "01",
    title: "技术交流",
    titleEn: "Tech Exchange",
    tagline: "把踩过的坑，变成大家的捷径。",
    body: "每周一次线上圆桌，每月一次开源共建日。只聊正在解决的问题：架构取舍、性能瓶颈、AI 工程化与开源维护。",
    bullets: [
      "每周技术圆桌：真实案例复盘，不讲场面话",
      "开源共建日：一起认领 issue、评审 PR",
      "架构与代码互审：按需邀请成员交叉评审",
      "分享沉淀：经整理后回到联盟知识库",
    ],
    visual: "roundtable",
  },
  {
    id: "business",
    index: "02",
    title: "商业合作",
    titleEn: "Business Partnership",
    tagline: "各自签合同，一起拿更大的单。",
    body: "联盟把能力互补的成员放到同一张桌子上。联合方案、客户互荐与交付协作，分工和分成由参与方自己约定。",
    bullets: [
      "联合解决方案：围绕同一场景组合产品与服务",
      "线索互荐：客户需要的能力你没有？转给合适的成员",
      "渠道与交付协作：共享渠道资源，互补交付能力",
      "项目制分成：分工、报价与分成事先写清，各自签约",
    ],
    visual: "dealroom",
  },
  {
    id: "traffic",
    index: "03",
    title: "流量共享",
    titleEn: "Traffic Sharing",
    tagline: "好内容，应该被对的人看见。",
    body: "成员自愿开放内容位、社群、活动席位与渠道，按约定互推、按贡献归因。流量带来的是机会，不是控制。",
    bullets: [
      "内容与专题互推：好文章进入联盟专题与成员渠道",
      "社群与活动联办：联合直播、公开课与线下 Meetup",
      "资源位互换：官网、邮件、社群与内容位自愿对接",
      "效果归因：独立追踪链接与定期复盘，不截流、不混算",
    ],
    visual: "flowboard",
  },
];

export const steps = [
  { index: "01", title: "认识交流", body: "参加一次开放日或技术圆桌，先看看彼此在做什么。" },
  { index: "02", title: "双向了解", body: "一次 30 分钟对话，聊清产品、能力与合作期待。" },
  { index: "03", title: "签署公约", body: "确认认同联盟公约，登记成员信息与可共享资源。" },
  { index: "04", title: "开始协作", body: "从一次分享、一次互推或一个联合方案开始。" },
];

export interface Persona {
  icon: string;
  title: string;
  body: string;
  bring: string;
  gain: string;
}

export const personas: Persona[] = [
  {
    icon: "code",
    title: "独立开发者",
    body: "一个人做产品、写代码、做增长，清楚每一个取舍的重量。",
    bring: "一线实战经验与真实的产品故事",
    gain: "技术反馈、首批种子用户、互推渠道",
  },
  {
    icon: "git-pull-request",
    title: "开源 Maintainer",
    body: "维护着一个被使用的开源项目，希望它被更多人看见、用起来。",
    bring: "可复用的开源项目与工程判断",
    gain: "共建者、文档与设计支持、落地场景",
  },
  {
    icon: "layers",
    title: "小产品团队",
    body: "2–20 人，产品已经跑通，正在寻找增长与合作。",
    bring: "完整产品、行业客户与交付能力",
    gain: "联合方案、渠道共享、互补的交付伙伴",
  },
  {
    icon: "compass",
    title: "垂直服务团队",
    body: "设计、增长、法务、云服务……你服务同一类客户，做得足够深。",
    bring: "专业交付能力与行业口碑",
    gain: "精准线索、联合提案、更长的客户生命周期",
  },
];

export const faqs = [
  {
    question: "加入日月联盟需要付费吗？",
    answer:
      "联盟本身不收取会员费，也不以股权或知识产权作为加入条件。成员之间的具体合作，例如联合项目、渠道分成或交付协作，由参与方另行约定。",
  },
  {
    question: "联盟会持有我的产品、股权或知识产权吗？",
    answer:
      "不会。产品、品牌、代码、客户关系与知识产权始终归成员自己所有。联盟不持股、不并表，也不要求排他合作。",
  },
  {
    question: "流量共享具体怎么进行？",
    answer:
      "联盟提供内容位、社群、活动与渠道的对接机制。每次互推由参与成员自愿确认，使用独立追踪链接做到可追踪、可归因；具体结算方式写入双方约定，联盟不截留成员流量。",
  },
  {
    question: "加入必须开源自己的产品吗？",
    answer:
      "不必须。开源是联盟鼓励的协作方式，但不是加入前提。你可以只参与技术交流或商业合作，也可以只把其中一部分模块以开源方式共建。",
  },
  {
    question: "可以随时退出吗？",
    answer:
      "可以。退出不影响你已拥有的产品、知识产权、客户关系与数据。未完成的合作按事先约定处理，联盟不设退出壁垒。",
  },
  {
    question: "联盟和孵化器、投资机构有什么不同？",
    answer:
      "我们不投资、不占股、不控制。联盟是一张由成员自愿组成的协作网络：大家共享经验、渠道与机会，但各自经营、各自负责、各自成长。",
  },
];

export const charter = [
  {
    index: "01",
    title: "产权独立",
    body: "成员的产品、代码、品牌、商标、专利与客户数据，始终归成员所有。联盟不主张任何形式的所有权。",
  },
  {
    index: "02",
    title: "不持股、不控制",
    body: "联盟不持有成员股权，不参与成员日常经营与产品决策，不以任何方式干预成员的独立发展。",
  },
  {
    index: "03",
    title: "自愿合作",
    body: "技术交流、商业合作与流量互推均以自愿为前提，不强制排他，不设置不合理的合作门槛。",
  },
  {
    index: "04",
    title: "流量共享",
    body: "成员可自愿开放内容位、社群、活动席位与渠道资源，按事先约定进行互推，共享机会而非让渡控制权。",
  },
  {
    index: "05",
    title: "真实归因",
    body: "共享流量应可追踪、可复盘。不截流、不劫持、不制造虚假流量，不以联盟名义误导用户。",
  },
  {
    index: "06",
    title: "开源共建",
    body: "鼓励将通用能力以开源方式沉淀，尊重许可证与社区规范；是否开源由项目团队自主决定。",
  },
  {
    index: "07",
    title: "商业透明",
    body: "联合项目须事先明确分工、报价、交付与分成。成员各自签约、各自负责，联盟不做隐性抽成。",
  },
  {
    index: "08",
    title: "退出自由",
    body: "成员可随时退出联盟。已归属成员的知识产权、客户关系与数据不受影响，未完成合作按约处理。",
  },
];

export const joinSteps = [
  { index: "01", title: "提交申请", body: "用几分钟介绍你和你的项目，以及希望参与的方向。" },
  { index: "02", title: "一次对话", body: "我们会安排一次 30 分钟的线上交流，彼此了解。" },
  { index: "03", title: "确认公约", body: "双方确认认同联盟公约与协作边界，完成成员登记。" },
  { index: "04", title: "进入联盟", body: "加入社群与工作组，从下一次圆桌或互推开始。" },
];

export const joinCriteria = [
  {
    title: "独立的产品与能力",
    body: "你有正在做、有人用的产品或服务，或者一个认真维护的开源项目。",
  },
  {
    title: "清晰的产权边界",
    body: "产品与知识产权归属明确，认同联盟不持股、不控制、不索取知识产权。",
  },
  {
    title: "开放协作的意愿",
    body: "愿意分享真实经验，也愿意在合适的时候把机会带给其他成员。",
  },
  {
    title: "长期主义的耐心",
    body: "不追求一夜增长，相信信任与口碑需要时间积累。",
  },
];
