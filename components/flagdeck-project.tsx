import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { flagdeck } from '@/lib/flagdeck';

export function FlagdeckProject() {
  return (
    <article id="flagdeck" tabIndex={-1} className="personal-project scroll-mt-24" aria-labelledby="flagdeck-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · React · TypeScript · IndexedDB</p>
        <h2 id="flagdeck-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={flagdeck.detail}>Flagdeck · 기능 공개 관리 도구</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          새 기능을 단계적으로 공개할 때 기존 사용자가 빠지지 않도록 기능별로 각 사용자의 배정값을 고정했습니다.
          두 탭에서 같은 설정을 수정하면 초안을 보존하고, 이전 설정을 복원할 때도 변경 이력을 남깁니다.
        </p>
        <p className="mt-3 font-bold text-[var(--accent)]">{flagdeck.result}</p>
        <p className="text-sm text-[var(--muted-foreground)]">가상 사용자 1만 명 · 공개 비율 101단계 · 로컬 9회 중앙값</p>
        <DocumentLink href={flagdeck.detail} className="all-projects my-1">
          사용자별 노출 비교와 충돌 복구 보기 <ArrowRight size={16} aria-hidden="true" />
        </DocumentLink>
        <PersonalLinks project={flagdeck} />
      </div>
      <Image src={withBasePath(flagdeck.preview)} width={1440} height={930} sizes="(max-width: 850px) 95vw, 500px"
        className="w-full rounded-lg border" alt="객실 비교 개편의 공개 비율 35%와 예상 노출 인원 3,422명을 표시한 운영 화면" />
    </article>
  );
}
