import type { PaperLevel } from "../types";

/** 成果级别 → 标签样式：一区 TOP 用金色突出，二区用主题蓝，其余保持中性 */
export const PAPER_LEVEL_BADGE_STYLE: Record<PaperLevel, string> = {
  top: "bg-amber-50 text-amber-900 border border-amber-300 font-bold",
  q2: "bg-nenu-tint text-nenu-dark border border-nenu-line font-semibold",
  q3: "bg-neutral-50 text-neutral-700 border border-neutral-200 font-medium",
  excellent: "bg-neutral-50 text-neutral-700 border border-neutral-200 font-medium",
  conference: "bg-neutral-50 text-neutral-700 border border-neutral-200 font-medium",
};

/** 科研版已发表成果的轻量等级标签：去掉描边，用柔和底色降低对论文题目的干扰 */
export const PUBLICATION_BADGE_STYLE: Record<PaperLevel, string> = {
  top: "bg-amber-50 text-amber-900 font-semibold",
  q2: "bg-nenu-tint text-nenu-dark font-medium",
  q3: "bg-emerald-50 text-emerald-800 font-medium",
  excellent: "bg-violet-50 text-violet-800 font-medium",
  conference: "bg-rose-50 text-rose-800 font-medium",
};

/** 科研版在审 / 在投的成果：仅使用中性灰，不按级别着色 */
export const PENDING_PUBLICATION_BADGE_STYLE = "bg-neutral-100 text-neutral-500 font-medium";
