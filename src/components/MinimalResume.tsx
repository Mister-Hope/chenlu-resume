import type { ReactElement } from "react";

import type { MinimalResumeData } from "../types";
import { MinimalAwardsSection } from "./MinimalAwardsSection";
import { MinimalConferencesSection } from "./MinimalConferencesSection";
import { MinimalEducationSection } from "./MinimalEducationSection";
import { MinimalEvaluationSection } from "./MinimalEvaluationSection";
import { MinimalPublicationsSection } from "./MinimalPublicationsSection";
import { MinimalResearchSection } from "./MinimalResearchSection";
import { MinimalResumeHeader } from "./MinimalResumeHeader";

interface MinimalResumeProps {
  data: MinimalResumeData;
}

/**
 * 极简预设：只展示 Word 中的文字内容，去掉头像、校徽、二维码与图标装饰。
 *
 * 内容区保持整页 flex 布局，用 `justify-between` 均匀分配各板块间的留白。
 */
export const MinimalResume = ({ data }: MinimalResumeProps): ReactElement => (
  <article className="flex h-full flex-col justify-between font-sans-modern text-neutral-800">
    <MinimalResumeHeader info={data.personalInfo} />
    <MinimalEducationSection education={data.education} />
    <MinimalResearchSection field={data.researchField} />
    <MinimalPublicationsSection intro={data.publicationIntro} papers={data.publications} />
    <MinimalConferencesSection conferences={data.conferences} />
    <MinimalAwardsSection awards={data.awards} />
    <MinimalEvaluationSection paragraphs={data.selfEvaluation} />
  </article>
);
