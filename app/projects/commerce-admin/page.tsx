import type { Metadata } from 'next';
import Image from 'next/image';

import { CaseOverview } from '@/components/case-overview';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { commerceAdmin, reduction } from '@/lib/commerce-admin';
import { stayflow } from '@/lib/stayflow';

export const metadata: Metadata = {
  title: 'Commerce Admin · 주문 관리 백오피스',
  description: '부분 취소 시 환불과 재고를 한 번만 반영하고, 동시 편집 충돌과 일괄 처리 실패를 구분해 복구한 과정입니다.',
};

export default function CommerceAdminPage() {
  const { batch, lookup } = commerceAdmin;
  return (
    <article className="section-shell personal-case py-8 sm:py-12">
      <header className="grid items-center gap-6 pb-6 lg:grid-cols-2">
        <div>
          <p className="font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 공개 · 1인 설계 및 개발</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Commerce Admin · 주문 관리</h1>
          <p className="mt-3">
            여러 판매처의 주문을 관리하는 운영자를 위해 검색부터 출고 준비, 부분 취소와 재고 복원까지 연결했습니다.
            합성 주문 2만 건을 상태·판매처·기간으로 좁히고, 검색 조건과 페이지를 URL에 보존했습니다.
          </p>
          <p className="my-4 text-sm">React · TypeScript · Forma UI · Node.js · SQLite</p>
          <PersonalLinks project={commerceAdmin} />
          <p className="mt-3 text-sm">공개 데모는 브라우저에서 SQLite를 실행합니다. 변경 내용은 현재 브라우저에만 저장되며 결제·환불·배송은 모의 처리합니다.</p>
        </div>
        <Image priority src={withBasePath(commerceAdmin.orders)} width={1440} height={900}
          alt="판매처별 주문 목록과 일괄 처리 데모를 제공하는 Commerce Admin 첫 화면"
          sizes="(max-width: 1023px) 95vw, 580px" className="w-full rounded-xl border" />
      </header>
      <CaseOverview
        problem="부분 취소 직후 응답이 끊기면 운영자가 같은 주문을 다시 처리해 환불액과 재고를 두 번 반영할 수 있습니다."
        decision="저장 여부를 모를 때는 이전 요청의 결과를 확인하고, 다른 사람이 주문을 수정했을 때는 운영자가 변경 내용을 비교하도록 했습니다."
        action="주문별로 요청 키와 버전을 확인하고 취소 수량, 환불액, 재고, 변경 이력을 하나의 트랜잭션에 저장했습니다."
        effect="로컬 서버에서 모의 환불을 저장한 직후 응답을 차단하고 같은 요청을 다시 보냈습니다. 재고는 1개만 늘었고 환불 이력도 1건만 남았습니다."
      />
      <section className="border-t py-7">
        <h2>헤드폰 3개 중 1개만 취소하면 어떻게 될까요?</h2>
        <p className="mt-3">
          주문 ORD-020000에서 ‘취소 · 환불’을 누르면 확정 전에 환불액과 복원할 재고를 확인할 수 있습니다.
          취소 수량과 배송 단계를 따로 관리해 남은 2개는 계속 출고할 수 있습니다.
        </p>
        <dl className="my-5 grid gap-3 sm:grid-cols-3">
          {[
            ['남은 주문 수량', '3개 → 2개', '헤드폰 1개 취소'],
            ['취소 후 결제액', '387,000원 → 258,000원', '129,000원 모의 환불'],
            ['판매 가능 재고', '80개 → 81개', '취소한 1개만 복원'],
          ].map(([label, value, hint]) => (
            <div key={label} className="rounded-lg border p-4">
              <dt className="text-sm">{label}</dt>
              <dd className="mt-1 text-lg font-bold tabular-nums text-[var(--accent)]">{value}</dd>
              <dd className="mt-1 text-sm">{hint}</dd>
            </div>
          ))}
        </dl>
        <p>기존 요청 키와 내용이 같으면 저장된 결과를 돌려줍니다. 같은 키로 수량을 바꾸거나 배송이 시작된 주문을 취소하면 거부합니다.</p>
        <a className="all-projects" href={commerceAdmin.store}>주문 검증과 재고 복원 코드</a>
      </section>
      <section className="grid items-center gap-6 border-t py-7 md:grid-cols-[1fr_15rem]">
        <div>
          <h2>다시 처리할 주문과 직접 검토할 주문을 구분했습니다</h2>
          <h3 className="mt-5 font-bold">두 탭에서 같은 메모를 수정한 경우</h3>
          <p className="mt-2">
            한 탭이 ‘포장 확인’을 저장한 뒤 다른 탭에서 ‘주소 확인’을 저장하면 주문 버전이 달라져 덮어쓰기를 막습니다.
            ‘최신 주문 불러오기’를 눌러도 작성 중인 문구는 남습니다. 운영자는 먼저 저장된 이력과 비교해 초안을 저장하거나 되돌릴 수 있습니다.
          </p>
          <h3 className="mt-5 font-bold">여러 주문 중 일부만 실패한 경우</h3>
          <p className="mt-2">
            HTTP 요청은 하나로 묶고 저장은 주문별로 나눴습니다. 결과 화면에서는 성공한 주문을 유지하고 일시적으로 실패한 주문만 같은 요청 키로 다시 보냅니다.
            버전 충돌과 권한 거부는 재시도 목록에서 제외합니다.
          </p>
          <p className="mt-4 font-semibold">데모에서 ‘일괄 처리 데모’ → ‘3건 처리 시작’ → ‘실패 1건만 재시도’를 선택하면 성공 2건에서 3건으로 바뀝니다.</p>
          <a className="all-projects mt-2" href={commerceAdmin.tests}>응답 유실·충돌·재시도 테스트</a>
        </div>
        <Image src={withBasePath(commerceAdmin.retry)} width={390} height={900} sizes="240px"
          alt="모바일 일괄 처리 결과에서 성공 2건과 실패 1건을 구분하고 실패한 주문만 재시도하는 버튼"
          className="mx-auto w-full max-w-60 rounded-xl border" />
      </section>
      <section className="border-t py-7">
        <h2>주문 10건 처리 시간 중앙값 {reduction(batch)} 단축</h2>
        <p className="mt-3">로컬 Node.js 서버와 인메모리 SQLite에 합성 주문 2만 건을 넣고 측정했습니다. 실제 결제망이나 공개 데모의 화면 응답 시간은 포함하지 않습니다.</p>
        <div className="my-5 grid gap-6 md:grid-cols-2">
          {[
            { label: '주문 10건의 상태 변경', method: 'HTTP 순차 요청 10회 → 일괄 요청 1회', metric: batch },
            { label: '주문번호 단건 SQL 조회', method: '인덱스 없이 전체 순회 → 정수 기본 키 조회', metric: lookup },
          ].map(({ label, method, metric }) => (
            <div key={label} className="border-l-4 border-[var(--accent)] pl-4">
              <h3 className="font-bold">{label} · {reduction(metric)} 단축</h3>
              <p>{method}</p>
              <p className="text-sm tabular-nums">중앙값 {metric.before.toFixed(4)}ms → {metric.after.toFixed(4)}ms · {metric.pairs}쌍</p>
            </div>
          ))}
        </div>
        <p className="text-sm">SQL 비교는 주문번호 한 건을 찾는 쿼리만 측정했습니다. 상품명 검색과 목록 집계, 렌더링은 제외했습니다.</p>
        <div className="flex flex-wrap gap-x-6">
          <a className="all-projects" href={commerceAdmin.report}>측정 환경과 검증 기록</a>
          <a className="all-projects" href={commerceAdmin.bench}>성능 비교 코드</a>
        </div>
      </section>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-5">
        <DocumentLink href="/#commerce-admin" className="all-projects">포트폴리오의 Commerce Admin으로 돌아가기</DocumentLink>
        <PersonalLinks project={commerceAdmin} />
      </div>
      <DocumentLink href={stayflow.detail} className="all-projects mt-3">고객의 객실 비교와 예약 복구 · StayFlow 보기</DocumentLink>
    </article>
  );
}
