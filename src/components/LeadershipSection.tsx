import { Users } from "lucide-react";
import type { ReactElement } from "react";

import type { StudentWorkItem } from "../types";
import { ResumeSectionHeader } from "./ResumeSectionHeader";

interface LeadershipSectionProps {
  items: StudentWorkItem[];
  /** 列数：科研简历按 Word 排成双列，教师简历保持单列 */
  columns?: 1 | 2;
  /** 科研版：学生工作职务用主题蓝适度强调 */
  emphasize?: boolean;
}

export const LeadershipSection = ({
  items,
  columns = 1,
  emphasize = false,
}: LeadershipSectionProps): ReactElement => (
  <div className="mb-2">
    <ResumeSectionHeader icon={<Users className="w-3.5 h-3.5" />} title="主要学生工作" />

    <div
      className={
        columns === 2 ? "grid grid-cols-2 gap-x-4 gap-y-1 text-[12px]" : "space-y-1 text-[12px]"
      }
    >
      {items.map((item) => (
        <div key={item.id} className="py-0.5">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span
                className={
                  emphasize
                    ? "font-semibold text-nenu-dark text-[12.5px]"
                    : "font-bold text-neutral-900 text-[12.5px]"
                }
              >
                {item.role}
              </span>
              {item.organization ? (
                <>
                  <span className="text-neutral-300">｜</span>
                  <span className="text-neutral-800 font-medium">{item.organization}</span>
                </>
              ) : null}
            </div>
            <span className="text-[11.5px] font-medium text-neutral-500 font-mono-date flex-shrink-0 tracking-tight">
              {item.period}
            </span>
          </div>
          {item.department && (
            <p className="font-serif-sc font-medium text-neutral-800 text-[11.5px] tracking-wide leading-[1.35] pl-1">
              {item.department}
            </p>
          )}
        </div>
      ))}
    </div>
  </div>
);
