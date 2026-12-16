import type { ResearchResumeData } from "../types.ts";

/** 科研方向简历：面向高校教职与科研岗位，突出研究方向、论文与学术会议 */
export const researchResume: ResearchResumeData = {
  variant: "research",
  personalInfo: {
    name: "陈璐",
    age: 27,
    gender: "女",
    politicalStatus: "中共党员",
    targetPosition: "高校教师",
    university: "东北师范大学",
    degreeSummary: "凝聚态物理博士研究生（硕博连读）",
    phone: "15604480425",
    wechat: "Mistress-Hope",
    email: "chenl987@nenu.edu.cn",
    address: "沈阳市浑南区新明街1号",
    certificates: ["普通话等级二级甲等", "大学英语六级（CET-6）"],
    schoolBadges: ["教育部直属高校", "国家“双一流”建设高校"],
  },
  education: [
    {
      id: "edu-1",
      period: "2021.09 — 2027.06",
      school: "东北师范大学",
      major: "凝聚态物理",
      degree: "硕博连读·推免保送",
    },
    {
      id: "edu-2",
      period: "2017.09 — 2021.06",
      school: "东北师范大学",
      major: "物理学（师范/理学）",
      degree: "理学学士",
    },
  ],
  awards: [
    {
      category: "奖学金",
      highlight: ["国家奖学金"],
      items: [
        "国家奖学金",
        "二等奖学金",
        "三等奖学金",
        "优秀学生干部奖学金 ×2",
        "创新创业专项奖学金 ×2",
      ],
    },
    {
      category: "荣誉称号",
      items: ["校级优秀学生干部", "校五四优秀团员", "校五四红旗团干部"],
    },
    {
      category: "竞赛与学术",
      items: [
        "“互联网+”省级铜奖",
        "“挑战杯”吉林省三等奖",
        "中央高校基本科研业务费重点培育项目（负责人）",
      ],
    },
  ],
  researchProfile: {
    thesis: "储能发光材料中上转换激发充能的设计及其在光存储领域的应用",
    directions: ["固体光学", "功能光材料"],
    highlights: [
      "上转换非线性充能：可见光写入，实现快速、高分辨率光学存储；",
      "稀土陷阱调控与波长设计：构建深陷阱信息的近红外读取路径；",
      "UCL紫外发射与能量传递：发展安全防伪与多级信息加密。",
    ],
  },
  publicationIntro:
    "依托集成光电子学国家重点实验室（院士团队）平台开展功能光材料研究，完善上转换充能动力学模型，构建光信息读取与存储动力学方程，实现快速写入与按需读出；基于上转换发光实现紫外光学防伪，发展声子辅助近红外充能方法。成果发表于Light、Physical Review Research等期刊，并被《中国光学》、《发光学报》等报道，具体科研成果如下：",
  researchPapers: [
    {
      id: "paper-1",
      authorship: "第一作者",
      status: "published",
      title:
        "Unlocking the potential of up-conversion charging for rapid and high-resolution optical storage with phosphors",
      journal: "Light: Science & Applications",
      tier: "光学领域国际顶级期刊，卓越行动计划领军期刊",
      level: "top",
    },
    {
      id: "paper-2",
      authorship: "第一作者",
      status: "published",
      title:
        "Unlocking deep-trap data: Photonically engineered trap transfer strategy for secure phosphor memory",
      journal: "Physical Review Research",
      tier: "APS 综合物理期刊",
      level: "q2",
    },
    {
      id: "paper-3",
      authorship: "第一作者",
      status: "published",
      title:
        "Advanced UV anti-counterfeiting strategy enabled by white-light-powered upconversion of Ho3+-doped phosphors",
      journal: "Journal of Materials Chemistry C",
      tier: "RSC 光电功能材料权威期刊",
      level: "q3",
    },
    {
      id: "paper-4",
      authorship: "第一作者",
      status: "published",
      title:
        "From Photons to Persistent Memory: Optically Controlled Trap Engineering Enables Secure, Hierarchical Optical Storage",
      journal: "National Materials",
      tier: "卓越行动计划高起点新刊",
      level: "excellent",
    },
    {
      id: "paper-5",
      authorship: "第一作者",
      status: "reviewing",
      title:
        "Threshold-controlled upconversion charging in storage phosphors resolves ambient noise in film-encapsulated displays",
      journal: "Laser Photonics Reviews",
      tier: "在审",
      level: "q3",
    },
    {
      id: "paper-6",
      authorship: "第一作者",
      status: "submitted",
      title:
        "Phonon-Assisted Near-Infrared Up-conversion Charging Enables NIR-Keyed, Hierarchically Encrypted Anti-counterfeiting",
      journal: "Advanced Optical Materials",
      tier: "在投",
      level: "q3",
    },
  ],
  publicationSummary: {
    text: "另以合作作者身份在 Laser Photonics Reviews、Advanced Optical Materials、Applied Physics Letters 等期刊发表论文 5 篇。",
  },
  conferences: [
    {
      id: "conf-1",
      name: "Advanced Photonics Congress 2023",
      location: "韩国·釜山",
    },
    {
      id: "conf-2",
      name: "2024“光·未来”新材料研究生学术论坛",
      location: "吉林·长春",
    },
    {
      id: "conf-3",
      name: "Light Conference 2024",
      location: "吉林·长春",
    },
    {
      id: "conf-4",
      name: "中国稀土学会 2026 学术年会",
      location: "江苏·苏州",
    },
  ],
  studentWork: [
    {
      id: "work-1",
      period: "2021 — 2023",
      role: "研究生年级负责人",
    },
    {
      id: "work-2",
      period: "2019 — 2020",
      role: "学生会秘书长",
    },
    {
      id: "work-3",
      period: "2017 — 2021",
      role: "本科年级长",
    },
    {
      id: "work-4",
      period: "2017 — 2021",
      role: "朋辈辅导员",
    },
  ],
  selfEvaluation: [
    "东北师范大学物理学本硕博贯通培养，中共党员，数学物理基础扎实，具备较强科研能力，并具备讲授高等数学、大学物理等相关课程的知识基础与教学能力；",
    "主持中央高校基本科研业务费重点培育项目，负责选题立项、方案设计、实验实施与结项验收，具备项目统筹与表达能力；",
    "热爱高校教学与科研，愿将科研训练融入课堂、指导学生开展创新实验，恪守学术规范，深耕发光材料与光学存储方向。",
  ],
};
