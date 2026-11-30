export type Project = {
  slug: string;
  title: string;
  category: string;
  period?: string;
  description: string;
  role: string;
  highlights?: string[];
  techStack: string[];
  github?: string;
  liveUrl?: string;
  image?: string;
  sourceNote?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "enterprise-ops",
    title: "企业运营管理系统",
    category: "企业后台 / 全栈",
    description:
      "围绕发货、应收、回款、财务核销和客户经营预警建设的企业运营管理后台，支撑业务全链路数字化协作。",
    role: "全栈开发",
    techStack: [
      "Java 17",
      "Spring Boot",
      "MyBatis-Plus",
      "Sa-Token",
      "Vue 3",
      "TypeScript",
      "Vite",
      "Element Plus",
      "Pinia",
    ],
    image: "/images/enterprise-ops.svg",
    sourceNote: "商业项目不开源",
    featured: true,
  },
  {
    slug: "anqing-talent-platform",
    title: "安庆市人才管家平台",
    category: "政务平台 / 国家级大创",
    period: "2023.06 — 2025.09",
    description:
      "面向全市人才与企事业单位的政务综合服务平台，集成人才引进、政策分类/13 区县筛选及个人/单位/代申报三类申报流程，项目已上线运行并获 2 项软件著作权。",
    role: "国家级大创项目负责人 · 全栈开发",
    highlights: [
      "拓展个人申报、单位申报、单位代申报三类多角色流程，覆盖 13 个区县及功能区政策筛选",
      "完成后台申报指标实时统计、权限控制与前后端联调，获国家级大创结项与软件著作权 2 项",
    ],
    techStack: ["RuoYi", "Spring Boot", "MyBatis-Plus", "MySQL", "Vue"],
    image: "/images/anqing-talent-platform.jpg",
    liveUrl: "https://www.aqrcgj.com/",
    sourceNote: "政务上线项目",
  },
  {
    slug: "taohuahu-smart-guide",
    title: "杭州市桃花湖公园智慧导览小程序",
    category: "智慧文旅 / 小程序",
    period: "2024.02 — 2024.09",
    description:
      "面向景区游客的一站式智慧导览小程序，聚合手绘地图叠加、景点分类筛选、POI 拖拽选点、距离计算与一键导航唤起等功能。",
    role: "前端开发组组长",
    highlights: [
      "基于 addGroundOverlay 叠加景区手绘图并实现拖拽选点 + reverseGeocoder 实时刷新周边 POI",
      "针对 iOS 下 regionchange 高频触发设计节流与状态锁，显著提升地图交互稳定性",
    ],
    techStack: ["uni-app", "Vue", "uView-UI", "地图 JS-SDK", "微信登录"],
    image: "/images/taohuahu-smart-guide.jpg",
    sourceNote: "商业项目不开源",
  },
  {
    slug: "cultural-miniapp",
    title: "文创商品小程序",
    category: "小程序 / 电商运营",
    description:
      "管理端面向运营，覆盖看板统计、商品（多规格 / 富文本）、品牌、订单售后、会员、营销、广告、消息反馈与角色权限；用户端为 uni-app 四 Tab（首页 / 分类 / 购物车 / 个人中心）。管理端使用 ECharts 做数据展示。",
    role: "全栈开发",
    techStack: ["uni-app", "Vue", "ECharts", "Spring Boot"],
    image: "/images/cultural-miniapp.jpg",
    sourceNote: "商业项目不开源",
  },
  {
    slug: "off-work-countdown",
    title: "趣味下班倒计时 APP",
    category: "Android 应用",
    description: "基于 Android 独立开发的趣味下班倒计时应用，提供轻量化日常桌面与提醒体验。",
    role: "独立开发",
    techStack: ["Android", "Kotlin / Java"],
    image: "/images/off-work-countdown.svg",
    github: "https://github.com/yqForge",
    sourceNote: "GitHub 已开源",
  },
];
