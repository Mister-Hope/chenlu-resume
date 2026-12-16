export interface PersonalInfo {
  name: string;
  age: number;
  gender?: string;
  politicalStatus: string;
  targetPosition?: string;
  university: string;
  degreeSummary: string;
  phone: string;
  wechat: string;
  email: string;
  /** 住址，科研简历展示用 */
  address?: string;
  certificates: string[];
  /** 证件照地址，未提供时回退到内置默认头像 */
  photoUrl?: string;
  schoolBadges: string[];
  /** 校徽地址，未提供时回退到内置默认校徽 */
  schoolLogoUrl?: string;
}

export interface EducationItem {
  id: string;
  period: string;
  school: string;
  major: string;
  degree: string;
}

export interface AwardCategory {
  category: string;
  /** 奖项名称。以「 ×N」结尾表示该奖项获得过 N 次（例如「优秀学生干部奖学金 ×2」）， 渲染时会把 ×N 高亮成主题蓝加粗，用于突出重复获奖。 */
  items: string[];
  /** 需要用红字突出的奖项名（不含「 ×N」后缀），例如教师简历中的国家奖学金 */
  highlight?: string[];
}

export interface TeachingExperienceItem {
  id: string;
  institution: string;
  role: string;
  period: string;
  description: string;
}

/** 论文 / 成果的级别，仅用于决定右侧标签的配色 */
export type PaperLevel = "top" | "q2" | "q3" | "excellent" | "conference";

/** 论文发表状态，科研简历据此统计「已发表 / 在投」篇数 */
export type PaperStatus = "published" | "reviewing" | "submitted";

export interface ResearchPaper {
  id: string;
  /** 作者署名情况，直接作为标签文案渲染。常见值：「第一作者」「共同一作」「第二作者」「通讯作者」等， 不限定枚举，方便后续补充其它署名位次。 */
  authorship: string;
  journal: string;
  /** 展示用的级别文案，例如「中科院一区 TOP」「卓越期刊」 */
  tier: string;
  /** 级别的语义标识，与 tier 的文案解耦，避免改文案导致样式错位 */
  level: PaperLevel;
  /** 教师简历用的简短说明；科研简历改为展示论文标题与期刊说明 */
  description?: string;
  /** 论文标题，科研简历展示用 */
  title?: string;
  /** 发表状态，科研简历用于统计「已发表 / 在投」篇数 */
  status?: PaperStatus;
}

/** 科研简历里不再逐条列出的参与作者论文说明 */
export interface PublicationSummary {
  /** 参与作者部分的说明原文 */
  text: string;
}

/** 科研简历的毕业课题与研究亮点 */
export interface ResearchProfile {
  thesis: string;
  directions: string[];
  highlights: string[];
}

/** 学术会议 / 论坛经历 */
export interface ConferenceItem {
  id: string;
  name: string;
  period?: string;
  location?: string;
  role?: string;
}

export interface StudentWorkItem {
  id: string;
  period: string;
  organization?: string;
  role: string;
  department?: string;
}

/** 三种简历预设：教师岗、高校科研岗与不含装饰的极简预设 */
export type ResumeVariant = "teaching" | "research" | "minimal";

interface ResumeDataBase {
  personalInfo: PersonalInfo;
  education: EducationItem[];
  awards: AwardCategory[];
  researchPapers: ResearchPaper[];
  studentWork: StudentWorkItem[];
  selfEvaluation: string[];
}

export interface TeachingResumeData extends ResumeDataBase {
  variant: "teaching";
  teachingExperience: TeachingExperienceItem[];
  otherPublications: string;
}

export interface ResearchResumeData extends ResumeDataBase {
  variant: "research";
  researchProfile: ResearchProfile;
  /** 学术成果板块的概述段 */
  publicationIntro: string;
  /** 参与作者论文的合并展示；为空的论文仍逐条列在 researchPapers 中 */
  publicationSummary?: PublicationSummary;
  conferences: ConferenceItem[];
}

/** 极简预设的联系方式与个人信息，正文只取自对应的 Word 文档 */
export interface MinimalPersonalInfo {
  name: string;
  age: number;
  gender: string;
  politicalStatus: string;
  targetPosition: string;
  phone: string;
  wechat: string;
  email: string;
  certificates: string[];
}

/** 极简预设的研究领域：成果句中的期刊名单独保存，渲染时使用斜体 */
export interface MinimalResearchField {
  focus: string;
  publicationLead: string;
  publicationJournal: string;
  publicationTail: string;
}

/** 极简预设的论文条目，标题与引用信息按 Word 原文保留 */
export interface MinimalPublication {
  id: string;
  title: string;
  citation: string;
  journal: string;
  note: string;
}

/** 极简预设的学术会议条目 */
export interface MinimalConferenceItem {
  id: string;
  name: string;
  role: string;
  location: string;
  period: string;
}

/** 极简预设：只展示 Word 中的纯文字内容，不引入头像、校徽、二维码与图标 */
export interface MinimalResumeData {
  variant: "minimal";
  personalInfo: MinimalPersonalInfo;
  education: EducationItem[];
  researchField: MinimalResearchField;
  publicationIntro: string;
  publications: MinimalPublication[];
  conferences: MinimalConferenceItem[];
  awards: AwardCategory[];
  selfEvaluation: string[];
}

export type ResumeData = TeachingResumeData | ResearchResumeData | MinimalResumeData;
