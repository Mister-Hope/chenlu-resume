import type { ReactElement } from "react";

import type { AwardCategory } from "../types";
import { MinimalSectionTitle } from "./MinimalSectionTitle";

interface MinimalAwardsSectionProps {
  awards: AwardCategory[];
}

/** 极简预设的个人荣誉：仅用文字层级呈现，不添加彩色徽标或高亮底色 */
export const MinimalAwardsSection = ({ awards }: MinimalAwardsSectionProps): ReactElement => (
  <section>
    <MinimalSectionTitle>个人荣誉</MinimalSectionTitle>
    <div className="grid grid-cols-[4.9em_minmax(0,1fr)] gap-y-1.5 text-[11.5px] leading-[1.65]">
      {awards.map((award) => (
        <div key={award.category} className="contents">
          <span className="whitespace-nowrap font-medium text-neutral-800">{award.category}：</span>
          <span className="text-neutral-700">{award.items.join("，")}</span>
        </div>
      ))}
    </div>
  </section>
);
