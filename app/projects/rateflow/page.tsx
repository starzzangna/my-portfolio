import type { Metadata } from 'next';
import Image from 'next/image';
import { CaseOverview } from '@/components/case-overview';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { rateflow } from '@/lib/rateflow';

export const metadata: Metadata = {
  title: 'RateFlow · 호텔 요금 관리 ERP',
  description: '여행사 운영자가 엑셀 10만 행을 검토하고 정상 요금과 재고만 승인할 수 있도록 설계한 개인 프로젝트입니다.',
};

export default function RateFlowPage() {
  return (
    <article className="section-shell personal-case py-8 sm:py-12">
      <header className="grid items-center gap-6 pb-6 lg:grid-cols-2">
        <div>
          <p className="font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 공개 · 1인 설계 및 개발</p>
          <h1 className="mt-2 text-balance text-3xl font-bold tracking-tight sm:text-4xl">RateFlow · 호텔 요금 관리 ERP</h1>
          <p className="mt-3">
            여행사 운영자가 공급사 엑셀을 받아 객실별 요금과 판매 가능한 수량을 바꾸는 과정을 구현했습니다.
            파일 검증부터 오류 수정, 승인과 복원까지 한 화면에서 처리합니다.
          </p>
          <p className="mt-4 font-bold"><strong className="text-[var(--accent)]">엑셀 10만 행 · 요금표 표시까지 {rateflow.elapsed}</strong></p>
          <p className="text-sm">합성 XLSX 가져오기 확정 시점부터 측정 · 로컬 Chrome 3회 중앙값</p>
          <p className="my-4 text-sm">React · TypeScript · Web Worker · TanStack Virtual · PGlite</p>
          <PersonalLinks project={rateflow} />
          <p className="mt-3 text-sm">데모에서 ‘10만 행 체험’을 선택하면 브라우저가 예제 XLSX를 만들어 다시 읽습니다. 승인자 전환은 모의 절차이며 실제 예약 시스템과 연결되지 않습니다.</p>
        </div>
        <a target="_blank" rel="noopener noreferrer" href={withBasePath(rateflow.rates)} className="block rounded-xl" aria-label="요금표 크게 보기 (새 창)">
          <Image priority src={withBasePath(rateflow.rates)} width={1440} height={930}
            alt="요금표 10만 행의 변경 예정 59,120건, 오류 3,307건과 중복 2,104건"
            sizes="(max-width: 1023px) 95vw, 580px" className="w-full rounded-xl border" />
          <span className="all-projects mt-1 text-sm">요금표 크게 보기</span>
        </a>
      </header>
      <CaseOverview
        problem="같은 객실의 같은 날짜에 서로 다른 가격이 있으면 어느 값을 적용할지 알 수 없습니다. 오류가 섞인 파일을 통째로 거절하면 정상 요금까지 처리가 늦어집니다."
        decision="입력 오류와 중복은 별도로 고칠 수 있게 남기고, 승인 대상은 파일 전체에서 요금이나 재고가 실제로 달라진 정상 행으로 정했습니다."
        action="호텔명·객실명·적용일을 묶어 중복을 찾고, 승인할 때 버전을 다시 확인한 뒤 기준 요금과 재고, 변경 이력을 한 트랜잭션에 저장했습니다."
        effect="합성 요금표의 정상 변경분 59,120건을 승인했습니다. 승인 전으로 복원한 뒤 원본 70만 셀을 대조해 모두 일치하는 것을 확인했습니다."
      />
      <section className="border-t py-7">
        <h2>엑셀 처리 중 화면이 멈추는 구간을 분리했습니다</h2>
        <p className="mt-3">
          메인 스레드에서 파일을 동기 파싱하고 검증하면 중앙값 1.354초 동안 한 작업이 이어졌습니다.
          XLSX 읽기와 검증, 필터링을 Web Worker로 옮기고 React에는 집계 결과와 스크롤 위치 주변의 행만 전달했습니다.
        </p>
        <dl className="my-5 grid gap-3 sm:grid-cols-3">
          {[
            ['가져오기 확정 → 표 표시', rateflow.elapsed, '저장과 렌더링 포함'],
            ['메인 스레드의 긴 작업', '0건', '50ms 이상 · 가져오기 3회 모두'],
            ['렌더링한 데이터 행', '15 · 25 · 16행', '첫 화면 · 중간 · 마지막 위치'],
          ].map(([label, result, note]) => (
            <div key={label} className="rounded-lg border p-4">
              <dt className="text-sm">{label}</dt>
              <dd className="mt-1 text-xl font-bold tabular-nums text-[var(--accent)]">{result}</dd>
              <dd className="mt-1 text-sm">{note}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm">로컬 Chrome 1440 × 900, 메모리 PGlite, 합성 XLSX 9.02MB로 3회 측정했습니다.
          동기 파싱 시간에는 저장과 렌더링이 빠져 있어 두 측정값으로 속도 개선율을 계산하지 않았습니다.</p>
        <div className="flex flex-wrap gap-x-6">
          <a className="all-projects" href={rateflow.report}>성능 측정 방법</a>
          <a className="all-projects" href={rateflow.data}>회차별 측정값</a>
        </div>
      </section>
      <section className="grid items-center gap-5 border-t py-7 md:grid-cols-[1fr_15rem]">
        <div>
          <h2>오류 한 건을 고치면 승인 대상은 어떻게 바뀔까요?</h2>
          <ol className="mt-4 grid list-decimal gap-3 pl-5">
            <li><strong>검증</strong> · 실제 날짜인지, 요금과 재고가 허용 범위의 정수인지 검사합니다. 같은 호텔에서 객실과 적용일이 겹치면 해당 행을 모두 보류합니다.</li>
            <li><strong>수정</strong> · 예제 4행의 변경 요금을 −5,000원에서 185,000원으로 고치면 오류는 3,307건에서 3,306건으로 줄고 승인 대상은 59,121건으로 늘어납니다.</li>
            <li><strong>승인</strong> · 오류만 보고 있어도 파일 전체의 반영·제외 건수를 다시 보여 줍니다. 승인 대기 중에는 편집을 잠그고, 반려하면 사유와 수정안을 남깁니다.</li>
            <li><strong>복원</strong> · 승인하면 4행의 기준 요금이 163,000원에서 185,000원으로 바뀝니다. 다음 변경을 저장하기 전에 되돌리면 기준 요금은 163,000원으로 돌아오고 수정안은 남습니다.</li>
          </ol>
          <a className="all-projects mt-3" href={rateflow.logic}>승인·반려·복원 처리 코드</a>
        </div>
        <figure className="mx-auto max-w-60">
          <Image src={withBasePath(rateflow.approval)} width={390} height={780} sizes="240px"
            alt="수정 전 정상 변경분 59,120건과 오류·중복·동일 행의 제외 건수를 구분하는 승인 요청 창"
            className="w-full rounded-xl border" />
          <figcaption className="mt-2 text-center text-sm">4행 수정 전의 승인 범위</figcaption>
        </figure>
      </section>
      <section className="border-t py-7">
        <h2>두 탭이 같은 요금을 수정하면 먼저 저장한 값을 보호합니다</h2>
        <p className="mt-3">승인자는 파일 전체를 검토하므로 행 하나가 바뀌어도 승인 범위가 달라집니다.
          파일 단위로 버전을 관리하고 저장 직전에 같은 트랜잭션 안에서 비교합니다. 서로 다른 행을 수정해도 이전 버전이면 다시 불러와야 합니다.</p>
        <p className="mt-3">같은 버전의 두 탭에서 첫 객실을 각각 196,000원과 197,000원으로 수정했습니다.
          첫 탭에서 196,000원을 저장하자 두 번째 탭에는 충돌 안내가 표시됐습니다. 요금표를 다시 불러오니 먼저 저장한 196,000원이 유지됐습니다.</p>
        <p className="mt-3 text-sm">로컬 서버는 PGlite에 저장합니다. 공개 데모는 IndexedDB를 사용하므로 같은 브라우저 프로필의 탭에서 충돌을 재현할 수 있습니다. 다른 기기와는 동기화되지 않습니다.</p>
        <a className="all-projects mt-2" href={rateflow.tests}>동시 수정과 승인 복원 테스트</a>
      </section>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-5">
        <DocumentLink href="/#rateflow" className="all-projects">RateFlow 카드로 돌아가기</DocumentLink>
        <PersonalLinks project={rateflow} />
      </div>
      <div className="mt-3 flex flex-wrap gap-x-6">
        <DocumentLink href="/projects/commerce-admin" className="all-projects">주문 취소와 재고 복원 · Commerce Admin</DocumentLink>
        <DocumentLink href="/projects/trip-canvas" className="all-projects">여행 일정 편집과 지도 연동 · TripCanvas</DocumentLink>
        <DocumentLink href="/projects/stayflow" className="all-projects">객실 비교와 예약 복구 · StayFlow</DocumentLink>
      </div>
    </article>
  );
}
