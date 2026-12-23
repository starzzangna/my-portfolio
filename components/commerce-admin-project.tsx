import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { commerceAdmin, reduction } from '@/lib/commerce-admin';

export function CommerceAdminProject() {
  const { batch } = commerceAdmin;
  return (
    <article id="commerce-admin" tabIndex={-1} className="personal-project scroll-mt-24" aria-labelledby="commerce-admin-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · React · TypeScript · SQLite</p>
        <h2 id="commerce-admin-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={commerceAdmin.detail}>Commerce Admin · 주문 관리</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          부분 취소 전에 모의 환불액과 복원할 재고를 보여 주고, 확정하면 주문과 재고를 함께 갱신합니다.
          두 탭에서 수정이 겹치면 덮어쓰기를 막습니다. 일괄 처리에서는 일시 실패한 주문만 재시도합니다.
        </p>
        <p className="mt-3 font-bold text-[var(--accent)]">주문 10건 처리 시간 중앙값 {reduction(batch)} 단축</p>
        <p className="text-sm text-[var(--muted-foreground)]">
          로컬 HTTP 순차 요청 10회 → 일괄 요청 1회 · {batch.before.toFixed(2)}ms → {batch.after.toFixed(2)}ms ({batch.pairs}쌍)
        </p>
        <DocumentLink href={commerceAdmin.detail} className="all-projects my-1">
          부분 취소와 실패 건 복구 과정 <ArrowRight size={16} aria-hidden="true" />
        </DocumentLink>
        <PersonalLinks project={commerceAdmin} />
      </div>
      <Image src={withBasePath(commerceAdmin.orders)} width={1440} height={900}
        alt="Commerce Admin에서 판매처와 상태로 주문 2만 건을 조회하고 처리 대상을 선택하는 화면"
        sizes="(max-width: 850px) 95vw, 500px" className="w-full rounded-lg border" />
    </article>
  );
}
