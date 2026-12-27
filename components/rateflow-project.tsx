import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { rateflow } from '@/lib/rateflow';

export function RateFlowProject() {
  return (
    <article id="rateflow" tabIndex={-1} className="personal-project scroll-mt-24" aria-labelledby="rateflow-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · React · TypeScript · Web Worker</p>
        <h2 id="rateflow-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={rateflow.detail}>RateFlow · 호텔 요금 관리 ERP</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          호텔 요금표에서 오류와 중복을 분리해 정상 변경분만 승인합니다.
          다른 탭에서 먼저 저장한 값은 보호하고, 잘못 승인한 요금과 재고는 함께 되돌릴 수 있게 했습니다.
        </p>
        <p className="mt-3 font-bold text-[var(--accent)]">엑셀 10만 행을 불러와 표를 표시하기까지 {rateflow.elapsed}</p>
        <p className="text-sm text-[var(--muted-foreground)]">합성 XLSX · 로컬 Chrome과 메모리 PGlite · 3회 중앙값</p>
        <DocumentLink href={rateflow.detail} className="all-projects my-1">
          대량 요금 처리와 승인 복원 설계 <ArrowRight size={16} aria-hidden="true" />
        </DocumentLink>
        <PersonalLinks project={rateflow} />
      </div>
      <Image src={withBasePath(rateflow.rates)} width={1440} height={930}
        alt="호텔 요금표에서 변경 예정, 입력 오류, 중복 항목을 분류하고 기존 요금과 변경 요금을 비교하는 화면"
        sizes="(max-width: 850px) 95vw, 500px" className="w-full rounded-lg border" />
    </article>
  );
}
