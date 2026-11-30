export type ExperienceItem = {
  period: string;
  title: string;
  org?: string;
  location: string;
  summary?: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    period: "2026.07 — 至今",
    title: "Android Framework / ROM 系统开发工程师",
    org: "Sunmi（商米）· 软件研发部 · 台式系统组",
    location: "武汉",
    summary:
      "负责智能收银机、台式 POS、厨显等十余款商用 IoT 终端的 Android 系统层开发与多平台 ROM 维护，覆盖 GMS / 非 GMS 双轨版本与 RK3566 / RK3568 多芯片分支。",
    highlights: [
      "5 个月闭环 101 / 134 项研发任务，覆盖 10+ 款商用终端与 3 条 RK 芯片平台分支",
      "独立定位 Linux incfs superblock 错误复用内核崩溃根因，推动芯片厂商底层修复并主导技术方案评审通过",
      "梳理 PackageWatchdog 与 RescueParty 异常重启进 Recovery 全链路，定位 Framework 三处核心缺陷并沉淀团队文档",
      "主导欧盟计量认证系统完整性 checksum 防篡改校验，随海外认证版本正式发版并输出研发自测文档",
      "系统治理平台化 SDK 接口健壮性，扩展 AIDL 系统服务并主导旗舰机双版本网络监控全流程落地",
      "完成银行双目活体检测、AI 感知服务、SoftPOS 支付埋点与金融级时间同步等前沿场景 ROM 集成",
      "负责 MSR 磁条读卡器、NFC、USB/485 等商用外设适配与分层排障，参与/主导 20+ 场技术与发版评审",
    ],
  },
  {
    period: "2023.03 — 2025.09",
    title: "实验室软件开发组组长 · 国家级大创项目负责人",
    org: "高校软件开发实验室",
    location: "安徽 · 商业与科研项目",
    summary:
      "在校期间统筹团队技术方向、需求拆解与新人培养，主导政务平台与商业小程序交付，并多次带队参加国家级学科竞赛获奖。",
    highlights: [
      "主持国家级大创项目《安庆市人才管家平台》，完成多角色政策申报全流程开发并获软件著作权 2 项",
      "带队开发商业项目《杭州市桃花湖公园智慧导览小程序》，主导地图导览交互、手绘图叠加与 iOS 高频回调性能优化",
      "中国大学生计算机设计大赛全国总决赛三等奖、全国大学生节能减排社会实践与科技竞赛全国三等奖（软件全栈负责人）",
      "全国大学生数学建模竞赛安徽省一等奖（队长兼编程手，多目标线性规划建模与 Python 求解）",
    ],
  },
];
