import type { ReactElement } from "react";

import type { MinimalResearchField } from "../types";
import { MinimalSectionTitle } from "./MinimalSectionTitle";

interface MinimalResearchSectionProps {
  field: MinimalResearchField;
}

/** 极简预设的研究领域：成果句中的期刊名使用斜体 */
export const MinimalResearchSection = ({ field }: MinimalResearchSectionProps): ReactElement => (
  <section>
    <MinimalSectionTitle>研究领域</MinimalSectionTitle>
    <div className="space-y-0.5 text-[12px] leading-[1.75] text-neutral-700">
      <p>{field.focus}</p>
      <p>
        {field.publicationLead}
        <span className="mx-1 font-serif-sc font-semibold italic text-nenu-dark">
          {field.publicationJournal}
        </span>
        {field.publicationTail}
      </p>
    </div>
  </section>
);
