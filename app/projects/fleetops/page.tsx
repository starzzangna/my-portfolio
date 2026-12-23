import type { Metadata } from 'next';
import Image from 'next/image';

import { CaseOverview } from '@/components/case-overview';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { fleetOps } from '@/lib/fleetops';

export const metadata: Metadata = {
  title: 'FleetOps · 실시간 차량 관제',
  description: '차량별 SQL 집계의 실행 계획을 개선하고, WebSocket 신호 누락과 두 탭의 경보 중복 처리를 검증한 과정입니다.',
};

export default function FleetOpsPage() {
  return (
    <article className="section-shell personal-case py-8 sm:py-12">
      <header className="grid items-center gap-6 pb-6 lg:grid-cols-2">
        <div>
          <p className="font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 공개 · 1인 설계 및 개발</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">FleetOps · 실시간 차량 관제</h1>
          <p className="mt-4">
            담당자가 지도에서 연료 부족이나 과속 차량을 찾고 조치 여부를 다음 담당자에게 넘기는 관제 화면입니다.
            가상 차량 24대의 실시간 위치부터 경보 확인, 차량별 이력 조회까지 구현했습니다.
          </p>
          <p className="my-4 text-sm">React · TypeScript · Forma UI · WebSocket · Node.js · SQLite</p>
          <PersonalLinks project={fleetOps} />
          <p className="mt-3 text-sm">무료 서버가 절전 상태면 첫 연결에 약 1분이 걸릴 수 있습니다. 재시작하면 이력이 초기화됩니다.</p>
        </div>
        <Image priority src={withBasePath(fleetOps.dashboard)} width={1366} height={850}
          alt="운행 중·대기 중·경보 차량 수와 서울권의 차량 위치를 보여 주는 관제 지도 및 검색 목록"
          sizes="(max-width: 1023px) 95vw, 580px" className="w-full rounded-xl border" />
      </header>
      <CaseOverview
        problem="차량을 한 대만 선택해도 여러 차량의 신호를 읽었습니다. 이력을 넘기는 동안 새 신호가 쌓이면 페이지 경계도 바뀔 수 있었습니다."
        decision="지도는 최신 위치를 계속 보여 주고, 이력은 조회를 시작할 때의 마지막 순번과 기간을 기준으로 고정했습니다."
        action="차량 번호와 수신 시각으로 검색 범위를 좁히고 다음 페이지에서는 직전 페이지의 마지막 순번보다 작은 기록만 불러왔습니다."
        effect={`12만 건을 넣은 로컬 메모리 SQLite에서 동일한 집계 결과를 유지하며 SQL 실행 시간 중앙값을 ${fleetOps.median[0]}에서 ${fleetOps.median[1]}로 줄였습니다.`}
      />
      <section className="border-t py-7">
        <h2>한 대의 운행 이력을 찾는 데 왜 다른 차량까지 읽었을까?</h2>
        <p className="mt-3">
          실행 계획을 확인하니 SQLite가 이벤트 순번을 기준으로 읽은 뒤 차량과 시각을 걸러냈습니다.
          차량 번호, 수신 시각, 순번, 이벤트 유형 순으로 복합 인덱스를 구성하자 차량과 기간을 먼저 좁히고
          경보 여부까지 인덱스에서 읽었습니다. 속도는 해당 순번의 위치 기록에서 가져왔습니다.
        </p>
        <table className="my-5 w-full text-right text-sm tabular-nums sm:text-base">
          <caption className="pb-2 text-left font-semibold">차량 한 대의 기간별 집계 · 각 51회</caption>
          <thead>
            <tr className="border-y">
              <th scope="col" className="py-3 text-left">실행 시간</th>
              <th scope="col">적용 전</th><th scope="col">적용 후</th>
            </tr>
          </thead>
          <tbody>
            {[['중앙값', ...fleetOps.median], ['95백분위', ...fleetOps.p95]].map(([label, before, after]) => (
              <tr className="border-b" key={label}>
                <th scope="row" className="py-3 text-left">{label}</th>
                <td>{before}</td><td className="font-bold text-[var(--accent)]">{after}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-sm">
          가상 차량 1,000대의 신호 12만 건 중 같은 차량의 56건을 집계해 수신 건수, 평균·최고 속도, 경보 발생 수가 일치하는지 확인했습니다.
          차량용 인덱스 두 개를 함께 추가했고, 기간 집계에는 by_vehicle_period가 사용됐습니다.
          조건별 예열 5회와 디스크·네트워크·화면 표시 시간은 측정에서 제외했습니다.
        </p>
        <div className="mt-2 flex flex-wrap gap-x-6">
          <a className="all-projects" href={fleetOps.samples}>실행 계획과 측정 원본 102개</a>
          <a className="all-projects" href={fleetOps.benchmark}>SQL 측정 코드</a>
        </div>
      </section>
      <section className="border-t py-7">
        <h2>위치가 과거로 돌아가거나 신호가 빠지지 않도록</h2>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <div>
            <h3 className="font-bold">수신 순서가 틀어지면</h3>
            <p className="mt-2">
              마지막으로 반영한 순번이 100이면 100 이하는 무시합니다. 101이 오기 전에 102가 도착하면
              102를 적용하지 않고 서버에 100 다음부터 다시 요청합니다. 누락이 2,000건을 넘거나 서버의 데이터가 초기화되면 전체 상태를 새로 받습니다.
            </p>
            <a className="all-projects mt-2" href={fleetOps.stream}>신호 순번 판별과 병합 코드</a>
          </div>
          <div>
            <h3 className="font-bold">연결이 끊기면</h3>
            <p className="mt-2">
              마지막 위치와 수신 시각을 유지하고 경보 확인 버튼을 잠급니다. 공개 데모에서 연결을 중단했다가 다시 연결하자
              빠진 신호 36건이 반영됐습니다. 브라우저 테스트에서는 수신 중 소켓을 강제로 닫고 자동 재접속과 후속 신호 수신까지 검증했습니다.
            </p>
            <a className="all-projects mt-2" href={fleetOps.checks}>공개 데모 복구·동시 처리 테스트</a>
          </div>
        </div>
      </section>
      <section className="grid items-center gap-6 border-t py-7 md:grid-cols-[1fr_15rem]">
        <div>
          <h2>두 탭에서 같은 경보를 확인하면 한 건만 남습니다</h2>
          <p className="mt-3">
            같은 차량에서도 경보가 다시 발생할 수 있어 차량 번호 대신 경보가 발생한 순번을 확인 기록의 기본 키로 정했습니다.
            서버는 현재 경보와 요청의 순번을 대조하고 확인 기록과 차량 상태를 한 트랜잭션에 저장한 뒤 모든 탭에 알립니다.
          </p>
          <p className="mt-3">
            공개 데모의 FL-1008 과속 경보에 두 요청을 동시에 보냈습니다. 먼저 처리한 요청은 HTTP 200, 뒤따른 요청은 409를 반환했습니다.
            SQL 이력에는 확인 기록 #1310 한 건만 추가됐습니다. 담당자의 확인과 다음 위치 신호에서의 정상화는 별도 이벤트로 구분했습니다.
          </p>
          <a className="all-projects mt-2" href={fleetOps.store}>SQLite 트랜잭션과 이력 조회 코드</a>
          <h3 className="mt-5 font-bold">데모에서 직접 확인하기</h3>
          <p className="mt-2">
            ‘실시간 연결’에서 ‘연결 중단’을 누른 뒤 몇 초 후 다시 연결하면 복구 건수가 표시됩니다.
            ‘미확인 경보’에서 차량을 선택해 확인한 뒤 ‘이 차량의 이력 보기’에서 ‘경보 확인’만 골라 보세요.
            모든 방문자가 같은 가상 차량을 공유합니다.
          </p>
        </div>
        <Image src={withBasePath(fleetOps.history)} width={390} height={844} sizes="240px"
          alt="모바일 SQLite 이력에서 FL-1008의 과속 확인 #1310과 FL-1003의 연료 부족 확인 #937을 조회한 화면"
          className="mx-auto w-full max-w-60 rounded-xl border" />
      </section>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-5">
        <DocumentLink href="/#fleetops" className="all-projects">포트폴리오의 FleetOps로 돌아가기</DocumentLink>
        <PersonalLinks project={fleetOps} />
      </div>
    </article>
  );
}
