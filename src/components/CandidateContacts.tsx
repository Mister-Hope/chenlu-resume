import { Mail, MessageSquare, Phone } from "lucide-react";
import type { ReactElement } from "react";

import type { PersonalInfo } from "../types";

interface CandidateContactsProps {
  info: PersonalInfo;
}

/** 联系方式：电话、微信、邮箱 */
export const CandidateContacts = ({ info }: CandidateContactsProps): ReactElement => (
  <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-0.5 text-[12px] text-neutral-800 pt-0.5">
    <div className="flex items-center gap-1">
      <Phone className="w-3.5 h-3.5 text-nenu flex-shrink-0" />
      <span className="font-bold text-neutral-900">电话：</span>
      <span className="font-medium tracking-wide">{info.phone}</span>
    </div>
    <div className="flex items-center gap-1">
      <MessageSquare className="w-3.5 h-3.5 text-nenu flex-shrink-0" />
      <span className="font-bold text-neutral-900">微信：</span>
      <span className="font-medium">{info.wechat}</span>
    </div>
    <div className="flex items-center gap-1">
      <Mail className="w-3.5 h-3.5 text-nenu flex-shrink-0" />
      <span className="font-bold text-neutral-900">邮箱：</span>
      <span className="font-medium">{info.email}</span>
    </div>
  </div>
);
