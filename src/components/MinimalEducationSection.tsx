import type { ReactElement } from "react";

import type { EducationItem } from "../types";
import { MinimalSectionTitle } from "./MinimalSectionTitle";

interface MinimalEducationSectionProps {
  education: EducationItem[];
}

/** 极简预设的教育背景：学校、专业、学位与时间排成四列 */
export const MinimalEducationSection = ({
  education,
}: MinimalEducationSectionProps): ReactElement => (
  <section>
    <MinimalSectionTitle>教育背景</MinimalSectionTitle>
    <div className="grid grid-cols-[6.5em_9.4em_minmax(0,1fr)_auto] items-baseline gap-x-2 gap-y-1.5 text-[12px] leading-[1.55]">
      {education.map((item) => (
        <div key={item.id} className="contents">
          <span className="font-medium text-neutral-900">{item.school}</span>
          <span className="text-neutral-700">{item.major}</span>
          <span className="text-neutral-800">{item.degree}</span>
          <span className="whitespace-nowrap text-right font-mono-date text-[10px] text-neutral-500">
            {item.period}
          </span>
        </div>
      ))}
    </div>
  </section>
);
