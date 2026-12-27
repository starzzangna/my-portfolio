import type { Metadata } from 'next';
import Image from 'next/image';
import { CaseOverview } from '@/components/case-overview';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { accessLens } from '@/lib/access-lens';
import { withBasePath } from '@/lib/app-path';

export const metadata: Metadata = {
  title: 'AccessLens · Chrome 웹 접근성 검사 도구',
  description: 'Chrome 확장 프로그램의 탭별 접근 권한 문제를 해결하고 axe-core로 오류를 찾아 수정 전후를 비교한 과정입니다.',
};

export default function AccessLensPage() {
  return (
    <article className="section-shell personal-case py-8 sm:py-12">
      <header className="grid items-center gap-6 lg:grid-cols-2">
        <div>
          <p className="font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 공개 · 1인 설계 및 개발</p>
          <h1 className="mt-2 text-balance text-3xl font-bold tracking-tight sm:text-4xl">AccessLens · 웹 접근성 검사 도구</h1>
          <p className="mt-3">
            숙소 사진에 대체 텍스트를 넣은 뒤, 그 사진의 오류가 사라졌는지 바로 확인할 수 있도록 Chrome 확장 프로그램을 만들었습니다.
            사이드 패널에서 오류를 고르면 페이지에 해당 요소를 표시하고, 다시 검사하면 처음 결과와 비교합니다.
          </p>
          <p className="mt-4 text-balance font-bold"><strong className="text-[var(--accent)]">{accessLens.result}</strong></p>
          <p className="mt-1 text-sm">웹 데모에서 설치 없이 예제 수정과 비교를 체험할 수 있습니다.</p>
          <p className="my-4 text-sm">Manifest V3 · React · TypeScript · axe-core · Playwright</p>
          <PersonalLinks project={accessLens} />
        </div>
        <a href={withBasePath(accessLens.preview)} target="_blank" rel="noopener noreferrer" className="block rounded-xl">
          <Image priority src={withBasePath(accessLens.preview)} width={1440} height={1111} className="w-full rounded-xl border"
            sizes="(max-width: 1023px) 95vw, 580px" alt="대체 텍스트 오류를 선택하자 숙소 사진에 빨간 테두리가 표시된 화면" />
          <span className="all-projects mt-1 text-sm">웹 데모 화면 크게 보기 (새 창)</span>
        </a>
      </header>

      <h2 className="mt-8">패널이 열려도 검사를 시작할 수 없었던 이유</h2>
      <CaseOverview
        problem="확장 아이콘을 눌러도 권한 안내가 반복됐습니다. 미리 권한을 준 테스트에서는 재현되지 않아, 새 Chromium 프로필에서 배포용 확장 프로그램을 실행했습니다."
        decision="패널은 열렸지만 현재 탭의 URL을 읽지 못했습니다. 모든 사이트에 상시 접근할 필요가 없어, 사용자가 아이콘을 누른 탭에서만 임시 권한(activeTab)을 쓰기로 했습니다."
        action="패널 자동 열기를 끄고 서비스 워커의 chrome.action.onClicked에서 해당 창의 chrome.sidePanel.open을 즉시 호출했습니다. 검사 시작을 누르면 현재 문서에 검사 엔진을 주입합니다."
        effect="1.0.1에서 아이콘을 누른 탭은 검사할 수 있었고 같은 주소의 새 탭은 차단됐습니다. 다른 출처로 이동하면 권한이 회수되고 다시 아이콘을 눌러 검사를 재개하는 과정까지 회귀 테스트로 확인했습니다."
      />
      <div className="mb-6 flex flex-wrap gap-x-5">
        <a className="all-projects" href={accessLens.worker}>아이콘 클릭 처리 코드</a>
        <a className="all-projects" href={accessLens.tests}>탭별 권한 회귀 테스트</a>
      </div>

      <section className="grid items-center gap-6 border-t py-7 lg:grid-cols-2">
        <div>
          <h2>오류 수가 같아도 같은 문제인지 확인합니다</h2>
          <p className="mt-3">
            실제 페이지의 스타일과 DOM을 기준으로 검사하기 위해 해당 문서에서 axe-core를 실행했습니다.
            React 패널에는 오류 규칙과 요소 선택자 등 진단 정보만 전달했습니다.
          </p>
          <p className="mt-3">
            같은 페이지에서 규칙 ID와 선택자가 모두 일치하면 유지, 새로 나타나면 신규로 분류합니다.
            이전 오류가 자동 판정 보류로 바뀌면 해소 건수에서 제외합니다. 선택자가 바뀌거나 요소가 삭제돼도 기존 오류가 사라질 수 있어 대상 위치를 함께 표시했습니다.
          </p>
          <p className="mt-3">
            예를 들어 숙소 사진에 대체 텍스트만 추가하면 1건이 해소되고 버튼 이름, ARIA 속성값, 명도 대비 오류 3건은 남습니다.
          </p>
          <a className="all-projects mt-2" href={accessLens.comparison}>수정 전후 비교 코드</a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <figure>
            <figcaption className="mb-2 text-center font-semibold">수정 전 · 오류 위치와 예시</figcaption>
            <Image src={withBasePath('/images/access-lens/panel.png')} width={360} height={667} className="mx-auto w-full max-w-72 rounded-xl border"
              alt="Chrome 사이드 패널에서 사진의 대체 텍스트 누락을 선택하고 alt 속성 예시를 확인하는 모습" />
          </figure>
          <figure>
            <figcaption className="mb-2 text-center font-semibold">수정 후 · 최초 검사와 비교</figcaption>
            <Image src={withBasePath('/images/access-lens/compare.png')} width={360} height={667} className="mx-auto w-full max-w-72 rounded-xl border"
              alt="숙소 예제 전체 수정 후 해소 4건, 신규 0건, 유지 0건, 판정 보류 전환 0건으로 표시된 비교 창" />
          </figure>
        </div>
      </section>

      <section className="border-t py-7">
        <h2>자동 검사와 키보드 검증을 구분했습니다</h2>
        <p className="mt-3">
          웹 데모에서 네 오류를 각각 수정하거나 남기는 16가지 조합을 만들어, 매번 검출된 규칙이 남겨 둔 오류와 일치하는지 확인했습니다.
          예제의 예상 포커스 순서도 실제 Tab 이동 대상 5개와 대조했습니다.
        </p>
        <p className="mt-3">
          자동 오류 0건은 숙소 예제를 모두 수정한 뒤의 검사 결과입니다. 대체 텍스트가 사진의 의미를 전달하는지, 키보드로 작업을 끝낼 수 있는지는 수동 검토 항목으로 남겼습니다.
        </p>
        <a className="all-projects mt-2" href={accessLens.verification}>예제와 확장 프로그램 검증 기록</a>
      </section>
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">
        <DocumentLink href="/#access-lens" className="all-projects">AccessLens 카드로 돌아가기</DocumentLink>
        <PersonalLinks project={accessLens} />
      </footer>
    </article>
  );
}
