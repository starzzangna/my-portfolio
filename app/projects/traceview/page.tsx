import type { Metadata } from 'next';
import Image from 'next/image';
import { CaseOverview } from '@/components/case-overview';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { TraceViewExample } from '@/components/traceview-example';
import { withBasePath } from '@/lib/app-path';
import { traceview } from '@/lib/traceview';

export const metadata: Metadata = {
  title: 'TraceView · 네트워크 성능 진단',
  description: 'Web Worker로 대용량 HAR를 분석하고 요청별 병목을 진단하는 과정과 두 기록의 비교, 오류 복구 설계를 소개합니다.',
};

export default function TraceViewPage() {
  return (
    <article className="section-shell personal-case py-8 sm:py-12">
      <header className="grid items-center gap-6 pb-7 lg:grid-cols-2">
        <div>
          <p className="font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 공개 · 1인 설계 및 개발</p>
          <h1 className="mt-2 text-balance text-3xl font-bold tracking-tight sm:text-4xl">TraceView · 네트워크 성능 진단</h1>
          <p className="mt-3">
            숙소 검색이 느릴 때 객실 API의 응답을 기다렸는지, 큰 사진을 받는 데 시간이 걸렸는지 구분하려고 만들었습니다.
            브라우저에서 내보낸 네트워크 기록(HAR)을 서버에 보내지 않고 요청별로 분석합니다.
          </p>
          <p className="mt-4"><strong className="text-[var(--accent)]">{traceview.result}</strong></p>
          <p className="text-sm">Node.js 로컬 7회 중앙값 · 파일 읽기, Worker 통신과 화면 표시 제외</p>
          <p className="my-4 text-sm">React · TypeScript · Web Worker · Playwright</p>
          <PersonalLinks project={traceview} />
        </div>
        <a href={withBasePath(traceview.preview)} target="_blank" rel="noopener noreferrer" className="block rounded-xl">
          <Image priority src={withBasePath(traceview.preview)} width={1440} height={1288} className="w-full rounded-xl border"
            sizes="(max-width: 1023px) 95vw, 580px" alt={traceview.alt} />
          <span className="all-projects mt-1 text-sm">숙소 검색 샘플 크게 보기 (새 창)</span>
        </a>
      </header>

      <section className="grid items-center gap-6 border-t py-7 lg:grid-cols-2">
        <div>
          <h2>객실 조회 328ms 중 327ms는 응답 대기였습니다</h2>
          <p className="mt-3">
            같은 시점에 시작한 두 요청 중 rooms는 응답 대기에 327.42ms, 수신에 0.53ms를 썼습니다.
            본문을 더 줄이기보다 서버 처리 시간과 네트워크 왕복 시간을 먼저 확인할 근거입니다.
            먼저 끝난 offers는 HTTP 503으로 실패해 속도와 성공 여부를 따로 표시했습니다.
          </p>
          <p className="mt-3">
            변경 전과 후를 전환하면 같은 시간축에서 각 요청의 시작점과 길이가 바뀝니다. 표에는 두 기록의 전체 요청을 나란히 표시했습니다.
            병렬 요청이 겹치므로 첫 요청의 시작부터 마지막 요청이 끝날 때까지를 기록 구간으로 계산했습니다.
          </p>
          <p className="mt-3 text-sm">
            지연 시간과 실패 응답, 스크립트 크기를 의도적으로 바꾼 로컬 테스트의 실제 HAR 두 개에서 대표 요청 3건씩을 추렸습니다.
            이 수치는 운영 서비스의 개선 성과나 화면 로딩 시간이 아닙니다.
          </p>
        </div>
        <TraceViewExample />
      </section>

      <section className="border-t py-7">
        <h2>대용량 파일 분석과 화면 갱신을 분리했습니다</h2>
        <CaseOverview
          problem="큰 HAR를 화면과 같은 스레드에서 해석하면 분석이 끝날 때까지 취소 입력도 처리하기 어렵습니다."
          decision="민감한 헤더가 담길 수 있는 원본은 브라우저 안에 두고, 파일마다 독립적으로 종료할 수 있는 Web Worker를 사용했습니다."
          action="Worker에서 파일을 읽고 JSON 파싱, HTTP 요청 검증, 시간순 정렬과 집계를 수행했습니다. 화면은 한 페이지에 12행만 그려 키보드로 탐색할 범위를 제한했습니다."
          effect="브라우저에서 합성 요청 5만 건을 불러와 마지막 항목까지 검색했습니다. 별도 연산 측정에서 파싱·분석은 68.02ms, 검색·필터·정렬은 7.51ms였습니다."
        />
        <p className="text-sm">약 10.28MB의 합성 JSON을 Node.js 24에서 예열 후 7회 측정한 중앙값입니다. 파일 읽기, Worker 생성과 메시지 복사, React 렌더링은 제외했습니다.</p>
        <div className="mt-2 flex flex-wrap gap-x-5">
          <a className="all-projects" href={traceview.reader}>Worker 코드</a>
          <a className="all-projects" href={traceview.method}>측정 방법</a>
          <a className="all-projects" href={traceview.benchmark}>측정 원본 7회</a>
        </div>
      </section>

      <section className="border-t py-7">
        <h2>크기를 알 수 없는 요청은 용량 비교를 보류합니다</h2>
        <p className="mt-3">
          호출 순서나 주소가 달라지는 요청을 임의로 짝지으면 비교가 어긋납니다. 데모에서는 두 기록의 요청 시간 95백분위(P95), 실패 수와 유형별 응답 본문 합계를 비교합니다.
          크기가 누락됐거나 -1이면 해당 용량의 변화율을 숨겨 절감량이 부풀려지지 않도록 했습니다.
        </p>
        <p className="mt-3">검색이나 필터를 바꿔도 비교 기준은 전체 요청으로 유지합니다. 내려받는 JSON은 출처 구분과 집계만 담아 요청 주소, 쿠키와 응답 내용을 제외했습니다.</p>
        <a className="all-projects mt-2" href={traceview.analysis}>집계와 보고서 생성 코드</a>
      </section>

      <section className="border-t py-7">
        <h2>비교 파일을 읽지 못해도 기준 기록은 남습니다</h2>
        <ol className="mt-4 grid gap-5 md:grid-cols-3">
          <li><strong className="block">1. 불러오기 전 검사</strong>
            파일은 한 번에 하나씩 받습니다. 25 MiB를 넘으면 읽기 전에 중단하고, 요청이 5만 건을 넘으면 개별 요청 분석을 시작하지 않습니다.</li>
          <li><strong className="block">2. 실패한 작업만 종료</strong>
            JSON 오류, 사용자 취소 또는 15초 시간 초과 시 해당 Worker를 종료합니다. 새 분석이 성공할 때만 기존 결과를 교체합니다.</li>
          <li><strong className="block">3. 같은 파일로 재시도</strong>
            Worker 응답을 의도적으로 멈춘 뒤 정상 동작으로 되돌려 같은 파일의 재분석을 검증했습니다. 파일 자체가 손상됐다면 정상 파일을 다시 선택합니다.</li>
        </ol>
        <div className="mt-3 flex flex-wrap gap-x-5">
          <a className="all-projects" href={traceview.recovery}>작업 취소와 결과 교체 코드</a>
          <a className="all-projects" href={traceview.tests}>시간 초과와 재시도 테스트</a>
        </div>
      </section>
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">
        <DocumentLink href="/#traceview" className="all-projects">TraceView 카드로 돌아가기</DocumentLink>
        <PersonalLinks project={traceview} />
      </footer>
    </article>
  );
}
