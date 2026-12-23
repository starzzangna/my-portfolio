import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { recoveryCount, reviewDesk } from '@/lib/reviewdesk';

export function ReviewDeskProject() {
  return (
    <article id="reviewdesk" tabIndex={-1} className="personal-project scroll-mt-24" aria-labelledby="reviewdesk-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · React · TypeScript · Forma UI</p>
        <h2 id="reviewdesk-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={reviewDesk.detail}>ReviewDesk · 숙소 리뷰 답변 검토</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          리뷰 원문에 없는 문장을 근거로 든 답변은 걸러냈습니다. 담당자가 작성한 답변은 그대로 두고,
          새 제안과 비교해 직접 선택한 뒤 검토를 확인해야 승인할 수 있게 했습니다.
        </p>
        <p className="mt-3 font-bold text-[var(--accent)]">모의 장애 {recoveryCount}건 모두 로컬 대체 초안으로 복구</p>
        <p className="text-sm text-[var(--muted-foreground)]">
          합성 리뷰 30건에 오류 5종을 각각 주입했습니다. 공개 데모는 외부 AI 호출과 고객 발송 없이 동작합니다.
        </p>
        <DocumentLink href={reviewDesk.detail} className="all-projects my-1">
          근거 검증과 승인 절차 보기 <ArrowRight size={16} aria-hidden="true" />
        </DocumentLink>
        <PersonalLinks project={reviewDesk} />
      </div>
      <Image src={withBasePath(reviewDesk.inbox)} width={1440} height={960}
        alt="ReviewDesk에서 옆방 소음에 관한 원문을 강조하고 담당자가 수정할 답변 초안을 표시한 화면"
        sizes="(max-width: 850px) 95vw, 500px" className="w-full rounded-lg border" />
    </article>
  );
}
