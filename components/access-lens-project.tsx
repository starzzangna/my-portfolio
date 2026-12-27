import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { accessLens } from '@/lib/access-lens';
import { withBasePath } from '@/lib/app-path';

export function AccessLensProject() {
  return (
    <article id="access-lens" tabIndex={-1} className="personal-project scroll-mt-24" aria-labelledby="access-lens-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · Manifest V3 · React · TypeScript · axe-core</p>
        <h2 id="access-lens-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={accessLens.detail}>AccessLens · 웹 접근성 검사 도구</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          Chrome 사이드 패널에서 오류를 선택하면 페이지에 해당 요소를 표시합니다.
          아이콘을 눌러도 검사 권한을 다시 요구하던 문제를 해결하고, 수정한 요소를 다시 검사해 남은 오류를 구분했습니다.
        </p>
        <p className="mt-3 text-balance font-bold text-[var(--accent)]">{accessLens.result}</p>
        <p className="text-sm text-[var(--muted-foreground)]">오류 4종의 수정 조합 16가지를 실제 DOM에서 검증했습니다.</p>
        <DocumentLink href={accessLens.detail} className="all-projects my-1">
          탭 권한 문제와 수정 전후 비교 보기 <ArrowRight size={16} aria-hidden="true" />
        </DocumentLink>
        <PersonalLinks project={accessLens} />
      </div>
      <Image src={withBasePath(accessLens.preview)} width={1440} height={1111} sizes="(max-width: 850px) 95vw, 500px"
        className="w-full rounded-lg border" alt="대체 텍스트가 빠진 숙소 사진을 강조하고 오른쪽에 수정 예시를 표시한 웹 데모" />
    </article>
  );
}
