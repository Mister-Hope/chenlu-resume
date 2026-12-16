import type { ReactElement } from "react";

import type { MinimalConferenceItem } from "../types";
import { MinimalSectionTitle } from "./MinimalSectionTitle";

interface MinimalConferencesSectionProps {
  conferences: MinimalConferenceItem[];
}

/** 极简预设的学术会议：名称、报告角色、地点与时间按列对齐 */
export const MinimalConferencesSection = ({
  conferences,
}: MinimalConferencesSectionProps): ReactElement => (
  <section>
    <MinimalSectionTitle>学术会议</MinimalSectionTitle>
    <div className="grid grid-cols-[minmax(0,1fr)_auto_auto_auto] items-baseline gap-x-5 gap-y-1.5 text-[11.5px] leading-[1.65]">
      {conferences.map((conference) => (
        <div key={conference.id} className="contents">
          <span className="font-medium text-neutral-800">{conference.name}</span>
          <span className="text-neutral-600">{conference.role}</span>
          <span className="text-neutral-500">{conference.location}</span>
          <span className="whitespace-nowrap font-mono-date text-[10px] text-neutral-500">
            {conference.period}
          </span>
        </div>
      ))}
    </div>
  </section>
);
