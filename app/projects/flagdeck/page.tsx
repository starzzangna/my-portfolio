import type { Metadata } from 'next';
import Image from 'next/image';
import { CaseOverview } from '@/components/case-overview';
import { DocumentLink } from '@/components/document-link';
import { FlagdeckExample } from '@/components/flagdeck-example';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { flagdeck } from '@/lib/flagdeck';

export const metadata: Metadata = {
  title: 'Flagdeck · 기능 공개 관리 도구',
  description: '단계적 공개에서 사용자별 노출을 유지하는 방법과 반복 판정 최적화, 두 탭의 충돌 방지와 변경 이력 복원을 소개합니다.',
};

export default function FlagdeckPage() {
  return (
    <article className="section-shell personal-case py-8 sm:py-12">
      <header className="grid items-center gap-6 pb-7 lg:grid-cols-2">
        <div>
          <p className="font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 공개 · 1인 설계 및 개발</p>
          <h1 className="mt-2 text-balance text-3xl font-bold tracking-tight sm:text-4xl">Flagdeck · 기능 공개 관리 도구</h1>
          <p className="mt-3">
            여행 서비스 운영자가 새 객실 비교 화면을 35%에서 75%로 확대하기 전에 누가 새로 보게 되는지 확인하고,
            문제가 생기면 이전 설정으로 돌아갈 수 있도록 설계했습니다.
          </p>
          <p className="mt-4"><strong className="text-[var(--accent)]">{flagdeck.result}</strong></p>
          <p className="text-sm">가상 사용자 1만 명 · 공개 비율 101단계 · 로컬 9회 중앙값</p>
          <p className="my-4 text-sm">React · TypeScript · IndexedDB · BroadcastChannel · Playwright</p>
          <PersonalLinks project={flagdeck} />
        </div>
        <a href={withBasePath(flagdeck.preview)} target="_blank" rel="noopener noreferrer" className="block rounded-xl">
          <Image priority src={withBasePath(flagdeck.preview)} width={1440} height={930} className="w-full rounded-xl border"
            sizes="(max-width: 1023px) 95vw, 580px" alt="기능 6개 중 객실 비교 개편을 선택하고 공개 비율과 회원 유형, 접속 기기를 설정하는 화면" />
          <span className="all-projects mt-1 text-sm">운영 화면 크게 보기 (새 창)</span>
        </a>
      </header>

      <section className="grid items-center gap-6 border-t py-7 lg:grid-cols-2">
        <div>
          <h2>공개 비율을 높여도 기존 사용자는 유지됩니다</h2>
          <p className="mt-3">
            매번 무작위로 뽑으면 새로고침만 해도 화면이 달라집니다. 기능 키와 사용자 ID를 조합해
            0부터 9,999까지의 고정값을 만들었습니다. 기능이 켜져 있고 회원·기기 조건을 충족하면 배정값이 공개 기준보다 작은 사용자를 선택합니다.
          </p>
          <p className="mt-3">
            전체 사용자와 모든 기기를 대상으로 비율만 바꿔 보세요. 11.91%인 사용자는 계속 볼 수 있고,
            57.61%인 사용자는 75%로 올릴 때 새로 포함됩니다. 97.54%인 사용자는 두 경우 모두 제외됩니다.
          </p>
          <p className="mt-3 text-sm">데모의 가상 사용자 세 명과 전체 집계 결과를 사용한 예시입니다. 설정은 저장되지 않습니다.</p>
          <a className="all-projects mt-2" href={flagdeck.policy}>배정과 조건 판정 코드</a>
        </div>
        <FlagdeckExample />
      </section>

      <section className="border-t pt-7 pb-5">
        <h2>슬라이더를 움직일 때마다 1만 명을 다시 계산하던 문제</h2>
        <CaseOverview
          problem="공개 비율을 0%부터 100%까지 1%씩 바꾸면 같은 사용자 1만 명의 배정값과 조건을 101번씩 계산했습니다."
          decision="기능이 같으면 배정값도 같습니다. 최초에 표를 만드는 비용이 들더라도 비율을 연속 조절할 때는 집계 결과를 재사용하는 편이 유리했습니다."
          action="기능을 선택할 때 회원 유형 4종과 기기 조건 3종별로 사용자가 처음 포함되는 비율을 집계했습니다. 각 단계까지의 누적 인원을 저장해 비율을 바꿀 때 해당 값만 읽습니다."
          effect={`직접 판정과 누적 집계 결과가 1,212개 조합에서 일치했습니다. 101단계 연산 시간 중앙값은 ${flagdeck.direct.toFixed(3)}ms에서 ${flagdeck.indexed}ms로 97.4% 줄었습니다.`}
        />
        <p className="text-sm">
          Node.js 24에서 두 방식의 실행 순서를 바꿔 가며 각각 9회 측정했습니다. 누적표 생성 시간을 포함했고 화면 렌더링과 네트워크, 저장 시간은 제외했습니다.
        </p>
        <div className="mt-2 flex flex-wrap gap-x-5">
          <a className="all-projects" href={flagdeck.samples}>측정 원본과 중앙값</a>
          <a className="all-projects" href={flagdeck.benchmark}>벤치마크 코드</a>
        </div>
      </section>

      <section className="border-t py-7">
        <h2>두 탭이 동시에 수정해도 먼저 저장한 설정을 보호합니다</h2>
        <ol className="mt-4 grid gap-5 md:grid-cols-3">
          <li><strong className="block">1. 두 탭에서 v3 편집</strong>
            35%에서 시작해 한 탭은 75%, 다른 탭은 25%로 조정했습니다. 예상 노출은 초안으로 계산하고 목록에는 저장된 35%를 유지했습니다.</li>
          <li><strong className="block">2. v4 저장과 충돌 감지</strong>
            75%가 먼저 저장되면 다른 탭의 25% 초안을 보존하고 차이를 보여줍니다. 탭 간 알림이 끊겨도 IndexedDB 트랜잭션 안에서 버전을 대조해 오래된 저장 요청을 거절합니다.</li>
          <li><strong className="block">3. v3 설정을 v5로 복원</strong>
            75%에서 35%로 돌아갈 때 예상 인원이 7,504명에서 3,422명으로 줄어드는지 확인합니다. 복원 사유와 설정을 새 버전으로 추가해 v4의 변경 기록도 남겼습니다.</li>
        </ol>
        <p className="mt-4 text-sm">같은 브라우저의 두 탭에서 검증했습니다. 데모는 가상 데이터만 사용하며 실제 고객이나 다른 기기의 설정에 영향을 주지 않습니다.</p>
        <div className="mt-2 flex flex-wrap gap-x-5">
          <a className="all-projects" href={flagdeck.store}>저장 트랜잭션 코드</a>
          <a className="all-projects" href={flagdeck.tests}>동시 저장과 복원 테스트</a>
        </div>
      </section>
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">
        <DocumentLink href="/#flagdeck" className="all-projects">Flagdeck 카드로 돌아가기</DocumentLink>
        <PersonalLinks project={flagdeck} />
      </footer>
    </article>
  );
}
