import type { Metadata } from 'next';
import Image from 'next/image';
import { CaseOverview } from '@/components/case-overview';
import { DocumentLink } from '@/components/document-link';
import { PersonalLinks } from '@/components/personal-links';
import { withBasePath } from '@/lib/app-path';
import { tripCanvas } from '@/lib/trip-canvas';

export const metadata: Metadata = {
  title: 'TripCanvas · 여행 일정과 지도',
  description: 'Vue와 Nuxt로 구현한 여행 플래너입니다. 날짜별 일정 검증, 공유 링크 복원, 모바일 지도 로딩 최적화 과정을 소개합니다.',
};

export default function TripCanvasPage() {
  return (
    <article className="section-shell personal-case py-8 sm:py-12">
      <header className="grid items-center gap-6 pb-6 lg:grid-cols-2">
        <div>
          <p className="font-semibold text-[var(--accent)]">개인 프로젝트 · 2026.12 공개 · 1인 설계 및 개발</p>
          <h1 className="mt-2 text-balance text-3xl font-bold tracking-tight sm:text-4xl">TripCanvas · 여행 일정과 지도</h1>
          <p className="mt-3">
            여행자가 방문 순서를 바꿀 때 다음 장소에 몇 시에 도착할지, 하루 예산이 얼마나 남을지 확인하는 화면을 만들었습니다.
            목록에서 장소를 옮기거나 지도에서 체류 시간과 비용을 수정할 수 있습니다.
          </p>
          <p className="mt-4 text-balance"><strong className="text-[var(--accent)]">{tripCanvas.result}</strong></p>
          <p className="text-sm text-balance">로컬 Chrome 390×844 · 목록 마운트 후 1초간 측정</p>
          <p className="my-4 text-sm">Vue 3 · Nuxt 4 · TypeScript · Pinia · Vue Query · MapLibre GL JS</p>
          <PersonalLinks project={tripCanvas} />
        </div>
        <a target="_blank" rel="noopener noreferrer" href={withBasePath(tripCanvas.desktop)} className="block rounded-xl" aria-label="서울 일정과 지도 크게 보기 (새 창)">
          <Image priority src={withBasePath(tripCanvas.desktop)} width={1366} height={840}
            alt="경복궁, 북촌한옥마을, 인사동길, 광장시장 순서로 연결된 지도와 첫날 예상 경비 36,000원"
            sizes="(max-width: 1023px) 95vw, 580px" className="w-full rounded-xl border" />
          <span className="all-projects mt-1 text-sm">서울 일정과 지도 크게 보기</span>
        </a>
      </header>
      <CaseOverview
        problem="첫날의 장소를 둘째 날로 옮겼는데 같은 장소가 이미 있으면 이동이 취소돼야 합니다. 첫날 목록에서 먼저 지우면 실패 시 방문지가 사라집니다."
        decision="변경할 두 날짜를 일정 사본에서 먼저 검증하고, 지도와 시간표는 검증을 통과한 한 가지 일정만 읽도록 설계했습니다."
        action="같은 날의 중복 방문과 자정 초과를 검사한 뒤 Pinia 상태를 한 번에 교체했습니다. 방문 순서에서 지도 번호와 도착 시각, 일별 경비를 계산했습니다."
        effect="두 가지 이동 실패 조건에서 양쪽 일정이 그대로 남는지 테스트했습니다. 드래그와 방향키로 순서를 바꾸고, 다른 날로 옮긴 장소를 실행 취소로 되돌렸습니다."
      />
      <section className="border-t py-7">
        <h2>지도를 확대해도 방문 순서와 마커가 맞도록 했습니다</h2>
        <p className="mt-3">
          지도 이동·확대 때마다 MapLibre로 장소의 위경도를 화면 좌표로 변환했습니다.
          같은 좌표에 경로선과 번호 버튼을 배치하고, 버튼을 누르면 목록에서 쓰는 편집창이 열리게 했습니다.
          지도 이미지를 불러오지 못해도 목록에서 편집을 이어가고 지도를 다시 연결할 수 있습니다.
        </p>
        <p className="mt-3 text-sm">공개 데모는 서울 10곳을 브라우저에서 검색합니다. 이동 시간은 직선거리와 시속 4km를 기준으로 추정하며 경비는 예시입니다.</p>
        <a href={tripCanvas.rules} className="all-projects mt-2">이동 검증과 시간 계산 코드</a>
      </section>
      <section className="border-t py-7">
        <h2>공유받은 일정을 열어도 내 계획은 남습니다</h2>
        <p className="mt-3">
          공유 시점의 선택 날짜와 방문지 순서, 체류 시간, 비용, 예산을 URL에 담았습니다.
          링크를 열면 형식 버전과 장소 ID, 시간·비용 범위를 검사하고 유효한 일정만 메모리에 복원합니다.
          저장을 확인하기 전에는 사본 편집 내용이 기기 일정을 덮어쓰지 않습니다.
        </p>
        <p className="mt-3">
          공개 데모에서 첫날에 DDP를 추가해 네 번째로 옮긴 뒤 링크를 만들었습니다.
          원본을 4곳으로 되돌린 뒤에도 새 탭에서는 5곳과 첫날 경비 48,000원, 전체 경비 98,000원이 복원됐습니다.
        </p>
        <a href={tripCanvas.tests} className="all-projects mt-2">사본 분리와 손상된 링크 복구 테스트</a>
      </section>
      <section className="grid items-center gap-6 border-t py-7 md:grid-cols-[1fr_220px]">
        <div>
          <h2>지도 탭을 열기 전에도 내려오던 코드를 찾았습니다</h2>
          <p className="mt-3">
            모바일에서 목록을 먼저 보여주고 지도 초기화를 미뤘지만, 브라우저의 Resource Timing 기록에 MapLibre 파일이 남았습니다.
            Nuxt가 빌드할 때 추가한 미리 불러오기 설정을 지도 모듈에서만 제거하고, 지도 영역이 보일 때 모듈과 배경을 요청하도록 했습니다.
          </p>
          <dl className="my-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border p-4"><dt>수정 전 · Nuxt 3</dt><dd className="mt-1 text-xl font-bold">지도 JS 요청 1건</dd><dd className="text-sm">목록에서 1,057,305바이트 로드</dd></div>
            <div className="rounded-xl border p-4"><dt>수정 후 · Nuxt 4</dt><dd className="mt-1 text-xl font-bold text-[var(--accent)]">지도 JS 요청 0건</dd><dd className="text-sm">지도 탭을 열 때까지 로드 보류</dd></div>
          </dl>
          <p className="text-sm">
            로컬 Chrome 390×844에서 목록을 연 뒤 마운트 후 1초까지 측정했습니다. 용량은 압축 해제 후 본문 크기입니다.
            ‘지도 보기’를 누르면 지도 JS와 배경을 불러옵니다. 이 수치는 지도 파일의 요청 시점을 비교한 결과입니다.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5">
            <a className="all-projects" href={tripCanvas.before}>수정 전 기록</a>
            <a className="all-projects" href={tripCanvas.after}>수정 후 기록</a>
            <a className="all-projects" href={tripCanvas.report}>측정 조건과 한계</a>
          </div>
        </div>
        <Image src={withBasePath(tripCanvas.mobile)} width={390} height={844} sizes="220px"
          className="mx-auto w-full max-w-[220px] rounded-xl border" alt="지도 대신 시간표가 먼저 보이고 하단에서 하루 경비와 지도 보기 버튼을 선택하는 모바일 화면" />
      </section>
      <footer className="border-t pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <DocumentLink href="/#trip-canvas" className="all-projects">TripCanvas 카드로 돌아가기</DocumentLink>
          <PersonalLinks project={tripCanvas} />
        </div>
        <nav aria-label="다른 여행 프로젝트" className="mt-3 flex flex-wrap gap-x-5">
          <DocumentLink href="/projects/stayflow" className="all-projects">StayFlow · 마지막 객실 동시 예약</DocumentLink>
          <DocumentLink href="/projects/rateflow" className="all-projects">RateFlow · 호텔 요금표 검증과 승인</DocumentLink>
        </nav>
      </footer>
    </article>
  );
}
