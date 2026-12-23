import type { Metadata } from 'next';
import Image from 'next/image';

import { CaseOverview } from '@/components/case-overview';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { recoveryCount, reviewDesk } from '@/lib/reviewdesk';

export const metadata: Metadata = {
  title: 'ReviewDesk · 숙소 리뷰 답변 검토',
  description: '리뷰 원문과 인용을 대조하고, 담당자의 편집본을 보존하면서 모의 장애 150건을 복구한 과정입니다.',
};

export default function ReviewDeskPage() {
  return (
    <article className="section-shell personal-case py-8 sm:py-12">
      <header className="grid items-center gap-6 pb-6 lg:grid-cols-2">
        <div>
          <p className="font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 공개 · 1인 설계 및 개발</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">ReviewDesk · 숙소 리뷰 답변 검토</h1>
          <p className="mt-3">
            숙소 운영자가 리뷰에서 먼저 답할 불편 사항을 찾고, 근거 문장과 초안을 대조해 답변을 승인하는 도구입니다.
            데스크톱에서는 목록과 편집기를 나란히 두고, 모바일에서는 한 건씩 검토하도록 구성했습니다.
          </p>
          <p className="my-4 text-sm">React · TypeScript · Forma UI · Node.js · SQLite</p>
          <PersonalLinks project={reviewDesk} />
          <p className="mt-3 text-sm">공개 데모는 외부 AI를 끄고 브라우저에서 분류기와 문구 템플릿을 실행합니다. 답변은 고객에게 발송되지 않습니다.</p>
        </div>
        <Image priority src={withBasePath(reviewDesk.inbox)} width={1440} height={960}
          alt="리뷰함에서 복합 감성으로 분류한 후기를 선택하고 소음 관련 문장과 답변 초안을 비교하는 화면"
          sizes="(max-width: 1023px) 95vw, 580px" className="w-full rounded-xl border" />
      </header>
      <CaseOverview
        problem="답변이 원문에 없는 내용을 인용하거나, 뒤늦게 도착한 제안이 담당자의 편집 내용을 덮어쓸 수 있었습니다."
        decision="원문 일치는 코드로 확인하고, 답변이 실제 불편을 다루는지는 담당자가 판단하도록 역할을 나눴습니다."
        action="검증을 통과한 제안만 편집본과 분리해 표시했습니다. 다른 리뷰를 열면 요청을 취소하고 늦게 도착한 결과를 무시했습니다."
        effect={`합성 리뷰 30건에 오류 5종을 각각 주입한 결과, 모의 장애 ${recoveryCount}건 모두 실패 원인을 구분하고 로컬 대체 초안을 복구했습니다.`}
      />
      <section className="border-t py-7">
        <h2>원문과 일치해도 해석이 틀릴 수 있습니다</h2>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <div>
            <h3 className="font-bold">코드로 확인한 범위</h3>
            <p className="mt-2">
              한글을 두 글자씩 묶어 주제별 예문과의 유사도를 계산하고, 불편을 나타내는 표현에 가중치를 줬습니다.
              답변이 인용한 문장은 문장부호까지 원문 한 문장과 일치해야 합니다. 일부만 잘라낸 인용과 허용 목록 밖의 분류도 거부했습니다.
            </p>
            <a href={reviewDesk.validation} className="all-projects mt-2">분류와 인용 검증 코드</a>
          </div>
          <div>
            <h3 className="font-bold">검토가 필요했던 평가 사례</h3>
            <blockquote className="my-3 border-l-4 border-[var(--accent)] pl-4 font-semibold">
              “경치가 좋은데 옆방에서 밤새 떠들었어요.”
            </blockquote>
            <p>
              평가 27번에서 문장은 정확히 찾았지만 주제는 전망, 감성은 부정으로 분류했습니다.
              기대한 결과는 소음과 복합 감성이었습니다. 규칙 수정 후 추가한 10건 중 핵심 문장은 10건, 주제와 감성은 각각 9건이 일치했습니다.
            </p>
          </div>
        </div>
      </section>
      <section className="grid items-center gap-6 border-t py-7 md:grid-cols-[1fr_15rem]">
        <div>
          <h2>담당자가 선택한 답변만 승인합니다</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5">
            <li><strong>비교와 수정</strong> · 다시 생성해도 편집본은 유지됩니다. 담당자가 ‘제안 적용’ 또는 ‘기존 유지’를 선택할 때까지 승인을 잠급니다.</li>
            <li><strong>검토 확인</strong> · 보상 약속이나 연락처 등 제한 표현을 검사합니다. 담당자가 원문과 답변을 확인했다는 스위치를 켜야 ‘승인 확정’이 활성화됩니다.</li>
            <li><strong>저장과 재검토</strong> · 저장에 실패하면 승인 완료로 바꾸지 않습니다. 저장한 승인본은 새로고침 후에도 읽기 전용이며 ‘재검토’를 눌러 수정할 수 있습니다.</li>
          </ol>
          <p className="mt-4 text-sm">승인 상태와 처리 이력은 현재 브라우저에만 저장합니다. 키보드로 확인 창을 닫으면 초점이 원래 버튼으로 돌아갑니다.</p>
          <a href={reviewDesk.approval} className="all-projects mt-2">초안 비교와 승인 구현</a>
        </div>
        <Image src={withBasePath(reviewDesk.mobile)} width={390} height={996} sizes="240px"
          alt="모바일 리뷰 상세에서 근거 문장과 답변 편집기, 보류와 승인하기 버튼을 세로로 배치한 모습"
          className="mx-auto w-full max-w-60 rounded-xl border" />
      </section>
      <section className="border-t py-7">
        <h2>모의 장애 {recoveryCount}건의 복구 기준</h2>
        <p className="mt-3">
          주입한 오류와 반환된 실패 사유가 같고, 검증을 통과한 대체 문안이 해당 리뷰의 로컬 초안과 일치할 때만 복구로 집계했습니다.
          외부 모델이나 실제 고객 트래픽을 사용하지 않은 로컬 실험입니다.
        </p>
        <table className="my-5 w-full text-right text-sm tabular-nums sm:text-base">
          <caption className="pb-2 text-left font-semibold">합성 리뷰 30건에 같은 조건으로 오류 5종 주입</caption>
          <thead><tr className="border-y"><th scope="col" className="py-3 text-left">오류 유형</th><th scope="col">주입</th><th scope="col">복구</th></tr></thead>
          <tbody>{reviewDesk.failures.map(reason => (
            <tr key={reason} className="border-b">
              <th scope="row" className="py-2 text-left font-medium">{reason}</th>
              <td>{reviewDesk.sampleCount}건</td><td>{reviewDesk.sampleCount}건</td>
            </tr>
          ))}</tbody>
          <tfoot><tr className="font-bold text-[var(--accent)]"><th scope="row" className="py-3 text-left">합계</th><td>{recoveryCount}건</td><td>{recoveryCount}건</td></tr></tfoot>
        </table>
        <div className="flex flex-wrap gap-x-6">
          <a className="all-projects" href={reviewDesk.samples}>평가 원본과 오분류 사례</a>
          <a className="all-projects" href={reviewDesk.evaluation}>오류 주입과 집계 코드</a>
          <a className="all-projects" href={reviewDesk.checks}>브라우저 테스트</a>
        </div>
        <h3 className="mt-5 font-bold">데모에서 복구 과정 확인하기</h3>
        <p className="mt-2">
          답변을 수정한 뒤 상단 ‘로컬 데모’에서 ‘원문 근거 누락’을 선택하고 ‘다시 생성’을 누르세요.
          편집한 문안이 그대로 남고 대체 초안이 표시됩니다. 상단 설정을 ‘정상 응답’으로 바꾼 뒤 ‘재시도’를 누르면 새 제안과 비교할 수 있습니다.
        </p>
      </section>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-5">
        <DocumentLink href="/#reviewdesk" className="all-projects">포트폴리오의 ReviewDesk로 돌아가기</DocumentLink>
        <PersonalLinks project={reviewDesk} />
      </div>
    </article>
  );
}
