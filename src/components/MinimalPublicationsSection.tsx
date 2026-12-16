import type { ReactElement } from "react";

import type { MinimalPublication } from "../types";
import { MinimalSectionTitle } from "./MinimalSectionTitle";

interface MinimalPublicationsSectionProps {
  intro: string;
  papers: MinimalPublication[];
}

/** 极简预设的学术成果：论文标题不斜体，引用信息与期刊名保留斜体 */
export const MinimalPublicationsSection = ({
  intro,
  papers,
}: MinimalPublicationsSectionProps): ReactElement => (
  <section>
    <MinimalSectionTitle>学术成果</MinimalSectionTitle>
    <p className="text-[12px] leading-[1.7] text-neutral-700">{intro}</p>
    <ul className="mt-2 list-disc space-y-2 pl-[1.15em] marker:text-[0.85em] marker:text-nenu">
      {papers.map((paper) => (
        <li key={paper.id}>
          <p className="text-[11.5px] font-medium leading-[1.5] text-neutral-800">{paper.title}</p>
          <div className="mt-0.5 flex flex-wrap items-baseline gap-x-3 gap-y-0.5 text-[10.5px] leading-[1.5] text-neutral-500">
            <span className="italic">{paper.citation}</span>
            <span className="font-serif-sc text-[11px] font-semibold italic text-nenu-dark">
              {paper.journal}
            </span>
            <span>{paper.note}</span>
          </div>
        </li>
      ))}
    </ul>
  </section>
);
