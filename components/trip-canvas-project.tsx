import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { tripCanvas } from '@/lib/trip-canvas';

export function TripCanvasProject() {
  return (
    <article id="trip-canvas" tabIndex={-1} className="personal-project scroll-mt-24" aria-labelledby="trip-canvas-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · Vue 3 · Nuxt 4 · Pinia · MapLibre</p>
        <h2 id="trip-canvas-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={tripCanvas.detail}>TripCanvas · 여행 일정과 지도</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          여행자가 방문지를 옮기면 지도 번호와 이동 시간, 날짜별 경비를 다시 계산합니다.
          공유 링크는 별도 사본으로 열어 기기에 저장된 일정을 보호했습니다.
        </p>
        <p className="mt-3 text-balance font-bold text-[var(--accent)]">{tripCanvas.result}</p>
        <p className="text-sm text-balance text-[var(--muted-foreground)]">로컬 Chrome 390×844 · 목록 마운트 후 1초간 측정</p>
        <DocumentLink href={tripCanvas.detail} className="all-projects my-1">
          일정 검증과 지도 지연 로딩 과정 <ArrowRight size={16} aria-hidden="true" />
        </DocumentLink>
        <PersonalLinks project={tripCanvas} />
      </div>
      <Image src={withBasePath(tripCanvas.desktop)} width={1366} height={840}
        alt="경복궁에서 광장시장까지 네 곳의 시간표와 같은 순서로 연결된 서울 지도"
        sizes="(max-width: 850px) 95vw, 500px" className="w-full rounded-lg border" />
    </article>
  );
}
