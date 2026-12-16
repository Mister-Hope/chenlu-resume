import type { ReactElement } from "react";

import { MinimalSectionTitle } from "./MinimalSectionTitle";

interface MinimalEvaluationSectionProps {
  paragraphs: string[];
}

/** 极简预设的自我评价：简短的项目符号列表 */
export const MinimalEvaluationSection = ({
  paragraphs,
}: MinimalEvaluationSectionProps): ReactElement => (
  <section>
    <MinimalSectionTitle>自我评价</MinimalSectionTitle>
    <ul className="list-disc space-y-1.5 pl-[1.15em] text-[11.5px] leading-[1.7] text-neutral-700 marker:text-[0.85em] marker:text-nenu">
      {paragraphs.map((paragraph) => (
        <li key={paragraph}>{paragraph}</li>
      ))}
    </ul>
  </section>
);
