import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { fleetOps } from '@/lib/fleetops';

export function FleetOpsProject() {
  return (
    <article id="fleetops" tabIndex={-1} className="personal-project scroll-mt-24" aria-labelledby="fleetops-title">
      <div>
        <p className="text-sm font-semibold text-[var(--accent)]">개인 프로젝트 · React · TypeScript · SQLite</p>
        <h2 id="fleetops-title" className="mt-1 text-2xl font-bold">
          <DocumentLink href={fleetOps.detail}>FleetOps · 실시간 차량 관제</DocumentLink>
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          WebSocket 연결이 끊기면 마지막 위치를 유지하고, 재접속 시 빠진 신호를 순서대로 반영했습니다.
          두 탭에서 같은 경보를 동시에 확인해도 처리 이력은 한 건만 남도록 설계했습니다.
        </p>
        <p className="mt-3 font-bold text-[var(--accent)]">차량별 기간 집계 SQL 중앙값 {fleetOps.median.join(' → ')}</p>
        <p className="text-sm text-[var(--muted-foreground)]">
          로컬 메모리 SQLite에 가상 신호 12만 건을 저장하고 복합 인덱스 적용 전후를 각 51회 측정했습니다.
        </p>
        <DocumentLink href={fleetOps.detail} className="all-projects my-1">
          SQL 실행 계획과 경보 처리 과정 보기 <ArrowRight size={16} aria-hidden="true" />
        </DocumentLink>
        <PersonalLinks project={fleetOps} />
      </div>
      <Image src={withBasePath(fleetOps.dashboard)} width={1366} height={850}
        alt="가상 차량 24대의 운행 상태, 서울권 위치 지도와 차량별 속도를 함께 표시한 FleetOps 관제 화면"
        sizes="(max-width: 850px) 95vw, 500px" className="w-full rounded-lg border" />
    </article>
  );
}
