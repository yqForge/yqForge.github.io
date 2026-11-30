export type AchievementMetric = {
  value: string;
  label: string;
};

export type Achievement = {
  slug: string;
  category: string;
  period: string;
  title: string;
  summary: string;
  impact: string;
  points: string[];
  tags: string[];
  featured?: boolean;
};

export const achievementMetrics: AchievementMetric[] = [
  { value: "101 / 134", label: "5 个月闭环研发任务" },
  { value: "10+ 款", label: "覆盖商用终端机型" },
  { value: "3 条", label: "RK 芯片平台分支维护" },
  { value: "20+ 场", label: "技术 / 接口 / 发版评审" },
];

export const achievements: Achievement[] = [
  {
    slug: "incfs-superblock-kernel-crash",
    category: "内核与系统稳定性",
    period: "2026.10",
    title: "Linux 内核级崩溃根因定位：incfs superblock 错误复用排查",
    summary:
      "定位商用终端 user 版本增量安装组件后系统卡死在开机界面的疑难故障，从 user/userdebug 镜像差异追查至 Linux 内核 incfs/VFS 源码与 AOSP 上游提交，推动芯片厂商底层修复。",
    impact: "定位内核级根因并推动芯片厂商修复；独立撰写技术方案并主导联席评审通过",
    points: [
      "对比 user 与 userdebug 预置应用差异，确认 userdebug 签名校验拦截绕过崩溃路径，快速排除构建配置干扰",
      "深入 kernel/fs/incfs/vfs.c，定位 incfs_test_super() 与 sget() 在已有 incfs 时错误复用旧 superblock 导致空指针与启动卡死",
      "通过 git blame 溯源并逐行比对 AOSP 上游修复，推动 Rockchip 底层修复并沉淀内核排障范式",
    ],
    tags: ["Linux Kernel", "incfs", "VFS", "superblock", "AOSP", "git blame"],
    featured: true,
  },
  {
    slug: "recovery-rescueparty-root-cause",
    category: "内核与系统稳定性",
    period: "2026.10",
    title: "Android 异常重启进 Recovery 全链路归因与知识沉淀",
    summary:
      "完整拆解系统进程反复崩溃触发 PackageWatchdog 与 RescueParty 逐级自救直至进入 Recovery 的底层链路，定位权限白名单、存储清理与 AMS 进程管理三处核心缺陷。",
    impact: "定位 Framework 三处核心实现缺陷，沉淀《设备异常重启进入 recovery 归因分析》团队文档",
    points: [
      "还原 SELinux 域异常导致 persistent system 进程持续上报 PackageWatchdog 并触发 RescueParty 逐级自救链路",
      "明确权限白名单缺少 isSystem() 与共享 UID 防护、存储清理误杀整个 android.uid.system 进程、AMS 清理未排除 MY_PID 三处缺陷",
    ],
    tags: ["AMS", "PackageManager", "SELinux", "RescueParty", "PackageWatchdog"],
    featured: true,
  },
  {
    slug: "eu-metrology-checksum-delivery",
    category: "合规与版本交付",
    period: "2026.11",
    title: "欧盟计量认证合规交付：系统完整性 checksum 防篡改校验",
    summary:
      "面向出海商用终端的欧盟计量法规要求，设计并落地关键系统文件防篡改校验机制，覆盖前端霸屏展示、周期轮询、证书比对与异常告警全链路。",
    impact: "按期随海外认证 ROM 正式发版，独立输出研发自测文档并保障打包与测试方案落地",
    points: [
      "在霸屏条新增系统文件 checksum 展示，建立每 3 分钟轮询任务实时校验 7 个关键系统文件",
      "实时校验值与内置证书基准比对，任一异常即刻触发界面告警，满足可审计与防篡改法规要求",
    ],
    tags: ["欧盟计量认证", "Checksum 防篡改", "Kiosk 霸屏", "ROM 发版"],
  },
  {
    slug: "platform-sdk-aidl-network-monitor",
    category: "平台接口与架构",
    period: "2026.09 — 2026.11",
    title: "商用平台化 SDK 接口治理、AIDL 系统服务扩展与网络监控",
    summary:
      "系统治理对外 SDK 接口空指针与空实现缺陷，补全 SystoolManager 与 AIDL 定义，并全流程主导旗舰机 GMS / 非 GMS 双版本网络监控接口定义、评审与底层适配。",
    impact: "闭环数十项平台化接口任务，完成多机型行为基线对齐与双轨网络监控交付",
    points: [
      "集中修复 CaptivePortal、NTP Server、ADB 白名单等高频接口 null 参数异常及霸屏导航栏、状态栏落盘等交互缺陷",
      "补全 SystoolManager 系统服务与 AIDL 定义，主导双版本网络监控接口评审、底层集成与邻居表/ARP 清理评审",
    ],
    tags: ["AIDL", "Binder", "SystemService", "SDK 治理", "GMS 双轨"],
  },
  {
    slug: "ai-framework-softpos-integration",
    category: "AI 与金融场景",
    period: "2026.09 — 2026.11",
    title: "金融双目活体检测、AI 感知服务与 SoftPOS 场景 ROM 集成",
    summary:
      "面向金融支付与智能零售场景，完成某股份制银行双目摄像头活体检测 ROM 适配、旗舰终端 AI 感知服务双版本接入，以及 SoftPOS 埋点与金融级时间同步落地。",
    impact: "打通活体检测、AI 感知、SoftPOS 埋点与金融时间同步四大核心场景",
    points: [
      "完成双屏终端双目摄像头活体检测系统层适配与 Demo 验收，并在替换 AI Framework 组件后完成整编回归",
      "落地 GMS / 非 GMS 双轨 SoftPOS 支付数据埋点与某头部支付平台时间同步机制导入",
    ],
    tags: ["AI Framework", "双目活体检测", "SoftPOS", "金融时间同步"],
  },
  {
    slug: "wireless-adb-rk-governance-peripheral",
    category: "多分支治理与外设排障",
    period: "2026.09 — 2026.11",
    title: "无线 ADB 专题攻坚、RK 多分支治理与 USB/485 链路分层诊断",
    summary:
      "根治海外无线调试关联缺陷群并同步治理 RK3566 / RK3568 等 3 条芯片分支；完成 MSR 读卡器、NFC 适配，并通过 dumpsys 与 klog 1 天内精准界定多 USB 外设客诉的软硬件边界。",
    impact: "2 天内连续交付 3 项海外安全定制需求；1 天内完成复杂客诉分层定责避免无效排查",
    points: [
      "清零无线 ADB 配对空白与重连异常，2 天内交付某海外支付客户 AppOps 预授权等 3 项定制安全需求",
      "结合 dumpsys usb 与 klog 定位 EHCI/OHCI/xHCI 的 error -71/-110 同步掉线现象，精准指向 5V 供电/485 干扰根因",
    ],
    tags: ["ADB over Wi-Fi", "RK3566/3568", "AppOps", "dumpsys / klog", "USB / NFC / MSR"],
  },
];

export const engineeringHighlights: string[] = [
  "参与/主导 20+ 场需求排期、SDK 接口评审、提测评审、缺陷复盘与发版方案评审，独立撰写内核崩溃技术方案并评审通过。",
  "沉淀《设备异常重启进入 recovery 归因分析》《海外认证研发自测文档》及中期述职报告，形成团队可复用排障资产。",
  "作为平台组成员向多个兄弟项目组输出技术答疑，支援解决 OTA 升级失败、整编构建阻塞与系统定位服务客诉分析。",
];
