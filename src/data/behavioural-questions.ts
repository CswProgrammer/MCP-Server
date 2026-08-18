export type StarExample = {
  action: string;
  result: string;
  situation: string;
  task: string;
};

export type BehaviouralQuestion = {
  category: string;
  id: string;
  pitfalls: string[];
  question: string;
  recommendedAnswer: string;
  starExample?: StarExample;
  tags: string[];
  tips: string[];
  title: string;
};

export const interviewGuidelines = [
  "HR 有较大话语权，沟通态度要稳妥、专业，避免对抗式表达。",
  "回答时突出：个人成长与团队目标、公司项目目标是一致的。",
  "涉及缺点、前公司、前领导时谨慎表达，先给结论再给补救动作。",
  "行为面试优先用 STAR（背景-任务-行动-结果）讲具体案例。",
];

export const behaviouralQuestions: BehaviouralQuestion[] = [
  {
    id: "self-intro",
    title: "个人介绍",
    category: "基础",
    question: "请做一个 1 分钟左右的自我介绍。",
    tags: ["自我介绍", "开场", "履历"],
    tips: [
      "控制在 1 分钟内，语气自然。",
      "按「履历 → 业务领域 → 技术栈」顺序组织。",
      "全面但不展开细节，保证条理清晰。",
    ],
    recommendedAnswer:
      "我近年在 xxx 公司担任前端工程师，主要负责 B 端/ C 端 xxx 方向。参与过 xxx 项目，负责核心模块开发与性能优化。技术栈以 React/TypeScript 为主，也熟悉工程化与协作流程。希望在新平台继续提升复杂项目交付能力。",
    pitfalls: ["过短像背简历", "过长陷入技术细节", "缺少主线逻辑"],
  },
  {
    id: "leave-reason",
    title: "离职原因",
    category: "动机",
    question: "你为什么离开上一家公司？",
    tags: ["离职", "动机", "跳槽"],
    tips: [
      "常规表达：希望到更大平台继续成长。",
      "若被裁员，可如实说明行业环境，不必过度渲染。",
    ],
    recommendedAnswer:
      "我希望在业务复杂度更高、技术挑战更大的团队继续成长。上一家公司经历对我帮助很大，当前阶段我更关注 xxx 方向的机会，因此选择投递贵司。",
    pitfalls: ["只谈涨薪", "抱怨前公司或前领导", "表达不稳定"],
  },
  {
    id: "gap-period",
    title: "空窗期",
    category: "动机",
    question: "你的空窗期为什么这么久？",
    tags: ["空窗期", "裁员", "求职"],
    tips: [
      "强调对匹配度的要求，而非能力问题。",
      "避免「纯休息」「纯旅游」「只学习不求职」等表述。",
    ],
    recommendedAnswer:
      "这段时间我主要在筛选更匹配的机会，希望岗位方向、技术栈和团队阶段都更契合。期间也持续复盘项目经验并补齐面试准备，现在状态已准备好快速进入工作。",
    pitfalls: ["说在休息", "说出去玩了", "说学习暴露能力短板"],
  },
  {
    id: "why-company",
    title: "为何选择我们公司",
    category: "动机",
    question: "你为什么选择我们公司？",
    tags: ["动机", "公司", "JD"],
    tips: [
      "提前了解公司业务、产品和 JD。",
      "结合具体项目/技术/岗位匹配点回答。",
    ],
    recommendedAnswer:
      "我关注到贵司在 xxx 业务上的积累，尤其是 xxx 项目的技术方向与我的经验高度匹配。岗位要求的 React/工程化/协作能力也是我近期重点方向，因此希望加入并贡献价值。",
    pitfalls: ["因为你们在招聘", "空泛夸公司", "未做功课"],
  },
  {
    id: "job-expectation",
    title: "对工作的期许",
    category: "规划",
    question: "你对这份工作有什么期许？",
    tags: ["规划", "成长", "价值观"],
    tips: ["个人成长要和服务项目目标绑定。", "强调承担更多职责的意愿。"],
    recommendedAnswer:
      "希望通过参与核心项目与团队协作，在 xxx 技术方向继续深化，同时承担更完整的模块责任。能力提升了，也能更稳定地支撑产品交付质量。",
    pitfalls: ["只谈个人收益", "与岗位无关的目标"],
  },
  {
    id: "team-leader-preference",
    title: "喜欢的团队和领导",
    category: "协作",
    question: "你喜欢什么样的团队和领导？",
    tags: ["团队", "领导", "协作"],
    tips: ["强调技术氛围、复盘与协作。", "最终落到产品质量与交付。"],
    recommendedAnswer:
      "我偏好有技术讨论氛围、能开放沟通的团队。领导如果能帮助对齐目标、协调资源并推动复盘，团队会更容易保证代码质量与上线稳定性。",
    pitfalls: ["要求过多个人自由", "否定管理价值"],
  },
  {
    id: "career-plan",
    title: "未来 3-5 年规划",
    category: "规划",
    question: "你未来 3-5 年的规划是什么？",
    tags: ["规划", "职业发展"],
    tips: ["结构：技术成长 + 更大职责 + 服务公司项目。"],
    recommendedAnswer:
      "短期希望在当前岗位把 xxx 方向做深，能独立负责模块并稳定交付；中期希望承担跨模块协作和一定技术决策职责，持续为团队效率和产品稳定性贡献。",
    pitfalls: ["规划与岗位无关", "过于空泛"],
  },
  {
    id: "overtime-view",
    title: "如何看待加班",
    category: "价值观",
    question: "你如何看待加班？",
    tags: ["加班", "价值观"],
    tips: [
      "当前环境下更稳妥的表达是认可阶段性加班。",
      "可补充：关键节点可投入，但希望有清晰优先级与目标。",
    ],
    recommendedAnswer:
      "我理解项目关键阶段需要额外投入。若目标明确、优先级清楚，我愿意配合阶段性加班；同时也希望通过更好的计划与协作，减少无效加班。",
    pitfalls: ["完全拒绝加班", "只强调个人生活优先"],
  },
  {
    id: "strengths",
    title: "你的优点",
    category: "自我认知",
    question: "你的优点是什么？",
    tags: ["优点", "自我认知"],
    tips: [
      "优先硬技能：技术领域、业务领域、交付能力。",
      "也可补充软技能：沟通、责任心、学习能力。",
    ],
    recommendedAnswer:
      "我比较擅长在复杂需求下做前端模块拆分与交付，能在 React/TypeScript 栈里保证可维护性；同时沟通比较直接，遇到问题会主动同步风险和对齐方案。",
    pitfalls: ["过度谦虚说没有优点", "空泛形容词无例子"],
  },
  {
    id: "weaknesses",
    title: "你的缺点",
    category: "自我认知",
    question: "你的缺点是什么？",
    tags: ["缺点", "陷阱题", "自我认知"],
    tips: [
      "这是常见陷阱题，不要暴露致命短板。",
      "说「可改进点 + 正在补救的动作」。",
    ],
    recommendedAnswer:
      "我在 xxx 方向（如性能治理/跨团队推动）还有提升空间。最近通过 xxx 学习与实践补齐，计划在 xxx 时间内达到可独立负责相关任务的水平。",
    pitfalls: ["说真实致命缺点", "只说缺点无改进计划"],
  },
  {
    id: "conflict-with-leader",
    title: "与领导的分歧",
    category: "冲突处理",
    question: "你是否和前领导有过冲突？如何解决的？",
    tags: ["冲突", "STAR", "领导"],
    tips: ["用 STAR 讲具体案例。", "冲突要对事不对人。", "不要贬低前领导。"],
    recommendedAnswer:
      "有过方案优先级分歧。我们共同目标是按期上线，于是拉上核心成员与客户对齐任务清单，重新划分优先级并确认计划，最终按期交付且沟通机制更清晰。",
    starExample: {
      situation: "项目中我与领导对优先级判断不一致。",
      task: "目标是在 deadline 前稳定上线并满足客户核心需求。",
      action: "组织核心成员与客户开会对齐任务，重排优先级并明确分工。",
      result: "项目按期上线，团队协作效率提升。",
    },
    pitfalls: ["人身攻击前领导", "没有具体案例", "冲突原因不客观"],
  },
  {
    id: "conflict-with-colleague",
    title: "与同事的分歧",
    category: "冲突处理",
    question: "你是否和同事有过冲突？如何解决的？",
    tags: ["冲突", "STAR", "同事"],
    tips: ["与同事冲突时，通常需要领导协同确认方向。"],
    recommendedAnswer:
      "曾在接口定义上与同事有分歧。我先整理影响范围与备选方案，同步领导后一起评审，最终选定兼顾交付与维护成本的方案，避免后续返工。",
    pitfalls: ["推责", "没有升级沟通机制"],
  },
  {
    id: "scope-creep",
    title: "需求蔓延",
    category: "项目管理",
    question: "如果 PM 不断加需求，你如何应对？",
    tags: ["需求蔓延", "PM", "范围管理"],
    tips: [
      "先与领导沟通评估工作量。",
      "必要时走正式变更流程（邮件/评审）。",
    ],
    recommendedAnswer:
      "我会先评估影响并与领导同步。若变更较小且领导认可可纳入；若影响工期和质量，会建议走需求变更流程，明确范围、优先级和交付时间，保证项目可控。",
    pitfalls: ["直接硬拒或无条件接受", "绕过领导私自承诺"],
  },
  {
    id: "tight-deadline",
    title: "紧急 deadline",
    category: "项目管理",
    question: "如果项目 deadline 很紧，你会怎么做？",
    tags: ["deadline", "STAR", "加班", "优先级"],
    tips: ["关键词：沟通、优先级、计划、协同资源、阶段性加班。"],
    recommendedAnswer:
      "先与领导对齐范围与优先级，必要时协调测试等资源；团队内明确分工和里程碑，过程高频同步，关键阶段集中攻坚，确保核心功能按时上线。",
    starExample: {
      situation: "某版本上线时间提前，范围不变。",
      task: "确保核心功能按期可用且质量可控。",
      action: "拆分需求优先级，协调测试资源，建立日报机制并联调攻坚。",
      result: "核心功能按时上线，缺陷率在可接受范围。",
    },
    pitfalls: ["只会说加班", "没有范围管理和协同"],
  },
  {
    id: "recent-project",
    title: "最近项目介绍",
    category: "项目经验",
    question: "介绍一个你最近做过的项目。",
    tags: ["项目", "经验", "前端"],
    tips: [
      "结构：背景功能 → 技术栈 → 个人角色 → 结果与成长。",
      "对 HR 少讲过深细节，突出贡献与结果。",
    ],
    recommendedAnswer:
      "最近参与 xxx 项目，服务 xxx 用户，包含 a/b/c 模块。技术栈是 React + TypeScript。我负责 xxx 模块开发与性能优化，将关键页面加载时间降低 xx%，并沉淀了组件规范。",
    pitfalls: ["只讲技术不讲业务价值", "说不清个人贡献"],
  },
  {
    id: "achievement",
    title: "最有成就感的事",
    category: "项目经验",
    question: "说一件最让你有成就感的事情。",
    tags: ["成就感", "STAR"],
    tips: ["必须与工作相关。", "强调难度、行动、结果、能力沉淀。"],
    recommendedAnswer:
      "在 xxx 项目中我负责攻克 xxx 难点（如性能/复杂交互/稳定性），通过 xxx 方案解决关键问题，最终指标改善并支撑业务目标，我也因此提升了 xxx 能力。",
    pitfalls: ["讲生活琐事", "没有结果量化"],
  },
  {
    id: "failure",
    title: "最失败的事",
    category: "项目经验",
    question: "说一件最让你感觉失败的事情。",
    tags: ["失败", "复盘", "STAR"],
    tips: ["承认失败但强调复盘与改进。", "最终回到能力提升。"],
    recommendedAnswer:
      "某次因评估不足导致上线风险偏高，虽然最终修复，但过程被动。我复盘后建立了更严格的风险清单和预发布检查流程，后续类似问题明显减少。",
    pitfalls: ["推责他人", "没有改进动作"],
  },
  {
    id: "three-words",
    title: "三个词概括自己",
    category: "自我认知",
    question: "请用三个词概括你自己。",
    tags: ["标签", "自我认知"],
    tips: ["可选：计划性、执行力、沟通、专注、学习力等。"],
    recommendedAnswer: "计划性、执行力、沟通协作。",
    pitfalls: ["三个词互相矛盾", "与工作无关"],
  },
  {
    id: "peer-review",
    title: "同事如何评价你",
    category: "自我认知",
    question: "你的同事/领导如何评价你？",
    tags: ["评价", "他人视角"],
    tips: ["每条评价尽量配一个简短例子。"],
    recommendedAnswer:
      "同事常说我沟通直接、推进问题比较主动；领导认为我在复杂需求下交付稳定，能在压力下保持代码质量。比如 xxx 项目中我主动对齐风险，避免了返工。",
    pitfalls: ["只有形容词没有例子"],
  },
  {
    id: "hobbies",
    title: "业余爱好",
    category: "基础",
    question: "你业余有什么兴趣爱好？",
    tags: ["爱好", "生活"],
    tips: ["常见即可：游戏、电影、音乐。", "避免强调长期旅行等影响投入的表达。"],
    recommendedAnswer:
      "平时会看电影、听音乐，也会关注一些技术社区内容，保持学习和放松的平衡。",
    pitfalls: ["强调长期离线爱好", "与岗位价值观冲突"],
  },
];
