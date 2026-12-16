import type { ReactElement } from "react";

import type { MinimalPersonalInfo } from "../types";

interface MinimalResumeHeaderProps {
  info: MinimalPersonalInfo;
}

/** 极简预设抬头：居中的姓名、求职信息与联系方式，不使用头像、校徽或二维码 */
export const MinimalResumeHeader = ({ info }: MinimalResumeHeaderProps): ReactElement => (
  <header className="text-center">
    <h1 className="pl-[0.32em] font-serif-sc text-[34px] font-bold leading-none tracking-[0.32em] text-nenu-dark">
      {info.name}
    </h1>
    <div className="mx-auto mt-3.5 h-px w-8 bg-nenu/45" aria-hidden="true" />
    <div className="mt-4 flex flex-wrap items-baseline justify-center gap-x-5 gap-y-1 text-[12px] leading-[1.6] text-neutral-700">
      <span>
        {info.gender} / {info.age} 岁 / {info.politicalStatus}
      </span>
      <span className="font-medium text-nenu-dark">求职意向：{info.targetPosition}</span>
    </div>
    <div className="mt-2 flex flex-wrap items-baseline justify-center gap-x-7 gap-y-1 text-[11.5px] leading-[1.65] text-neutral-700">
      <span>
        <span className="text-neutral-500">电话：</span>
        {info.phone}
      </span>
      <span>
        <span className="text-neutral-500">微信：</span>
        {info.wechat}
      </span>
      <span>
        <span className="text-neutral-500">邮箱：</span>
        {info.email}
      </span>
    </div>
    <p className="mt-1.5 text-[11px] leading-[1.7] text-neutral-600">
      <span className="text-neutral-500">资格证书：</span>
      {info.certificates.join("　")}
    </p>
  </header>
);
