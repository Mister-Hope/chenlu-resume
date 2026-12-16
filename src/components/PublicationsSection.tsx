import { FileText } from "lucide-react";
import type { ReactElement } from "react";

import type { PublicationSummary, ResearchPaper } from "../types";
import { PENDING_PUBLICATION_BADGE_STYLE, PUBLICATION_BADGE_STYLE } from "./paperLevelStyles";
import { ResumeSectionHeader } from "./ResumeSectionHeader";

interface PublicationsSectionProps {
  papers: ResearchPaper[];
  intro: string;
  participation?: PublicationSummary;
}

/** 科研简历的「学术成果」：概述、第一作者论文（题目、期刊、级别与状态）及参与作者说明 */
export const PublicationsSection = ({
  papers,
  intro,
  participation,
}: PublicationsSectionProps): ReactElement => {
  const publishedCount = papers.filter((paper) => paper.status === "published").length;
  const pendingCount = papers.filter(
    (paper) => paper.status === "reviewing" || paper.status === "submitted",
  ).length;

  return (
    <div className="mb-2">
      <ResumeSectionHeader icon={<FileText className="w-3.5 h-3.5" />} title="学术成果" />

      <div className="space-y-1">
        {intro ? (
          <p className="font-serif-sc text-[11.5px] leading-[1.4] tracking-wide text-neutral-800">
            {intro}
          </p>
        ) : null}

        {papers.length > 0 ? (
          <div>
            <div className="flex items-center gap-1.5 leading-none">
              <span className="text-[11px] font-bold text-nenu">第一作者</span>
              <span className="text-[10px] font-medium text-neutral-500">
                已发表 {publishedCount} 篇
              </span>
              {pendingCount > 0 ? (
                <span className="text-[10px] font-medium text-neutral-500">
                  在投 {pendingCount} 篇
                </span>
              ) : null}
              <span className="h-px flex-1 bg-neutral-200" />
            </div>

            {papers.map((paper) => (
              <article key={paper.id} className="mt-1">
                <p className="text-[10.5px] font-normal leading-[1.35] tracking-[0.005em] text-neutral-700">
                  {paper.title}
                </p>
                <div className="mt-0.5 flex items-baseline justify-between gap-2">
                  <p className="min-w-0 text-[11.5px] leading-[1.35]">
                    <span className="font-serif font-bold italic leading-none tracking-[0.01em] text-nenu">
                      {paper.journal}
                    </span>
                  </p>
                  <span
                    className={`flex-shrink-0 rounded-[3px] px-1.5 py-px text-[10.5px] leading-[1.35] ${
                      paper.status === "published"
                        ? PUBLICATION_BADGE_STYLE[paper.level]
                        : PENDING_PUBLICATION_BADGE_STYLE
                    }`}
                  >
                    {paper.tier}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : null}

        {participation ? (
          <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 border-t border-dashed border-neutral-200 pt-1">
            <span className="text-[11px] font-bold text-nenu">参与作者</span>
            <span className="text-[10.5px] font-medium leading-[1.4] text-neutral-600">
              {participation.text}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
};
