import type { ResumeData, ResumeVariant } from "../types.ts";
import { minimalResume } from "./minimalResume.ts";
import { researchResume } from "./researchResume.ts";
import { teachingResume } from "./teachingResume.ts";

const resumes: Record<ResumeVariant, ResumeData> = {
  teaching: teachingResume,
  research: researchResume,
  minimal: minimalResume,
};

/**
 * 按构建预设取对应简历数据；教师预设为默认值。
 *
 * @param variant - 教师 / 科研方向 / 极简预设
 * @returns 对应方向的简历数据
 */
export const getResumeData = (variant: ResumeVariant): ResumeData => resumes[variant];
