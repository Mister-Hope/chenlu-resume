import type { MinimalResumeData } from "../types.ts";

/** 极简预设：正文取自《陈璐.docx》，不含照片、校徽、二维码与图标 */
export const minimalResume: MinimalResumeData = {
  variant: "minimal",
  personalInfo: {
    name: "陈璐",
    age: 27,
    gender: "女",
    politicalStatus: "中共党员",
    targetPosition: "高校教师",
    phone: "15604480425",
    wechat: "Mistress-Hope",
    email: "chenl987@nenu.edu.cn",
    certificates: ["普通话二甲", "大学英语六级（CET-6）"],
  },
  education: [
    {
      id: "edu-1",
      period: "2021.09 – 2027.06",
      school: "东北师范大学",
      major: "凝聚态物理",
      degree: "理学博士（硕博连读，推免）",
    },
    {
      id: "edu-2",
      period: "2017.09 – 2021.06",
      school: "东北师范大学",
      major: "物理学（师范/理学）",
      degree: "理学学士",
    },
  ],
  researchField: {
    focus:
      "致力于发光存储研究，依托国家重点实验室院士团队，攻克非线性激发储能与陷阱光调控关键难题；",
    publicationLead: "成果发表于国际顶刊",
    publicationJournal: "Light: Science & Applications",
    publicationTail: "（IF 24），并获国内外权威学术媒体报道",
  },
  publicationIntro:
    "截至2026年12月，发表一作论文4 篇（另有两篇在投）、合著 5 篇。一作论文列表如下：",
  publications: [
    {
      id: "minimal-paper-1",
      title: "Unlocking the potential of up-conversion charging…",
      citation: "（2025，14，107）",
      journal: "Light: Science & Applications",
      note: "（国际顶刊，一区）",
    },
    {
      id: "minimal-paper-2",
      title: "Unlocking deep-trap data: Photonically…",
      citation: "（2026，8，033224）",
      journal: "Physical Review Research",
      note: "（APS权威物理期刊）",
    },
    {
      id: "minimal-paper-3",
      title: "Advanced UV anti-counterfeiting strategy…",
      citation: "（2026，14，16240）",
      journal: "Journal of Materials Chemistry C",
      note: "（材料经典期刊）",
    },
    {
      id: "minimal-paper-4",
      title: "From photons to persistent memory…",
      citation: "（2026，1，16）",
      journal: "National Materials",
      note: "（卓越期刊）",
    },
  ],
  conferences: [
    {
      id: "minimal-conf-1",
      name: "Advanced Photonics Congress 2023",
      role: "英文口头报告",
      location: "韩国·釜山",
      period: "2023.9.16—9.18",
    },
    {
      id: "minimal-conf-2",
      name: "2024“光·未来”研究生论坛",
      role: "优秀报告奖",
      location: "吉林·长春",
      period: "2024.9.16—9.18",
    },
    {
      id: "minimal-conf-3",
      name: "中国稀土学会2026学术年会",
      role: "优秀墙报",
      location: "江苏·苏州",
      period: "2026.9.16—9.18",
    },
  ],
  awards: [
    {
      category: "奖学金",
      items: ["国家奖学金", "学业奖学金×2", "优干奖学金×2", "创新创业专项奖学金×2"],
    },
    {
      category: "荣誉称号",
      items: ["优秀学生干部（校级）", "五四优秀团员（校级）", "五四红旗团干部（校级）"],
    },
    {
      category: "竞赛项目",
      items: ["互联网+（省奖）", "挑战杯（省奖）", "中央高校基本科研项目（负责人）"],
    },
  ],
  selfEvaluation: [
    "科研功底扎实，可承担物理、数学类课程教学工作",
    "历任本科、研究生年级长，擅长组织协调，富有共情力，热心帮扶学生",
    "具备良好科研协作能力，主持中央高校基本科研项目，可独立完成选题、设计与实验实施",
  ],
};
