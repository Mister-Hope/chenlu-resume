import { UserCheck } from "lucide-react";
import type { ReactElement } from "react";

import { ResumeSectionHeader } from "./ResumeSectionHeader";

interface EvaluationSectionProps {
  paragraphs: string[];
  /** 科研版：项目符号略向左悬挂，减小正文首行缩进 */
  outdentMarker?: boolean;
}

export const EvaluationSection = ({
  paragraphs,
  outdentMarker = false,
}: EvaluationSectionProps): ReactElement => (
  <div className="mb-0">
    <ResumeSectionHeader icon={<UserCheck className="w-3.5 h-3.5" />} title="自我评价" />

    {/* Styled with cultured Noto Serif SC for an elegant, scholarly educator reflection */}
    <div className="font-serif-sc text-[12px] text-neutral-800 leading-[1.45] tracking-wide pl-1 space-y-0.5">
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="flex items-start gap-1.5">
          <span
            className={`text-nenu font-bold text-[10px] mt-0.5 flex-shrink-0 font-sans ${
              outdentMarker ? "-ml-2.5" : ""
            }`}
          >
            ▪
          </span>
          <span className="font-medium">{paragraph}</span>
        </p>
      ))}
    </div>
  </div>
);
