import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { traceview } from '@/lib/traceview';

export function TraceViewProject() {
  return (
    <article id="traceview" tabIndex={-1} className="personal-project scroll-mt-24" aria-labelledby="traceview-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · React · TypeScript · Web Worker</p>
        <h2 id="traceview-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={traceview.detail}>TraceView · 네트워크 성능 진단</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          브라우저의 네트워크 기록(HAR)을 Web Worker에서 분석하고, 요청별 대기와 수신 시간을 타임라인에 표시했습니다.
          두 번째 파일이 손상돼도 첫 기록을 유지해 바로 비교를 재개할 수 있습니다.
        </p>
        <p className="mt-3 font-bold text-[var(--accent)]">{traceview.result}</p>
        <p className="text-sm text-[var(--muted-foreground)]">Node.js 로컬 7회 중앙값 · 파일 읽기와 화면 표시 제외</p>
        <DocumentLink href={traceview.detail} className="all-projects my-1">
          요청 타임라인 전후 비교와 복구 설계 보기 <ArrowRight size={16} aria-hidden="true" />
        </DocumentLink>
        <PersonalLinks project={traceview} />
      </div>
      <Image src={withBasePath(traceview.preview)} width={1440} height={1288} sizes="(max-width: 850px) 95vw, 500px"
        className="w-full rounded-lg border" alt={traceview.alt} />
    </article>
  );
}
