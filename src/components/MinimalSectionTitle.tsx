import type { ReactElement, ReactNode } from "react";

interface MinimalSectionTitleProps {
  children: ReactNode;
}

/** 极简预设的纯文字板块标题：衬线深蓝 + 细分隔线，不使用图标 */
export const MinimalSectionTitle = ({ children }: MinimalSectionTitleProps): ReactElement => (
  <h2 className="mb-2.5 border-b border-nenu/35 pb-1.5 font-serif-sc text-[14px] font-bold leading-none tracking-[0.16em] text-nenu-dark">
    {children}
  </h2>
);
