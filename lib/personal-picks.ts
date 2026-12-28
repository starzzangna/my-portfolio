import type { PortfolioFocus } from './portfolio-focus';

export const personalProjects = {
  traceview: ['TraceView', 'Web Worker로 HAR 요청 5만 건을 분석하고, 타임라인에서 응답 대기와 수신 시간을 구분해 변경 전후를 비교합니다.'],
  flagdeck: ['Flagdeck', '기존 사용자를 유지하며 공개 대상을 넓히고, 가상 사용자 1만 명의 101단계 반복 판정 시간을 97.4% 줄였습니다.'],
  'trip-canvas': ['TripCanvas', 'Vue·Nuxt로 만든 여행 플래너입니다. 방문지를 옮기면 지도 번호와 경비가 바뀌고, 공유 링크로 일정 사본을 엽니다.'],
  rateflow: ['RateFlow', '호텔 요금 엑셀 10만 행에서 오류와 중복을 걸러내고, 정상 변경분 59,120건만 승인한 뒤 복원했습니다.'],
  'commerce-admin': ['Commerce Admin', '주문을 부분 취소할 때 모의 환불액과 재고를 함께 갱신합니다.'],
  reviewdesk: ['ReviewDesk', '리뷰 원문에 없는 인용을 걸러내고 담당자가 답변을 검토한 뒤 승인합니다.'],
  'access-lens': ['AccessLens', 'Chrome 확장 프로그램으로 웹 접근성 오류를 찾아 화면에 표시하고, 수정 전후를 비교해 남은 오류를 구분합니다.'],
  'forma-ui': ['Forma UI', '예약과 편집 화면에서 키보드 조작과 오류 안내를 공유하는 React 컴포넌트 12종을 만들었습니다.'],
  fleetops: ['FleetOps', '실시간 차량 관제에서 새 신호가 들어와도 같은 기준으로 운행 이력을 조회합니다.'],
  classflow: ['ClassFlow', '화상 수업에 재접속하면 출석을 중복 기록하지 않고 판서와 채팅을 복원합니다.'],
  stayflow: ['StayFlow', '두 탭에서 마지막 객실을 동시에 예약해도 한 건만 확정합니다.'],
  'gittrend-studio': ['GitTrend Studio', '검색 조건과 주간 데이터 버전을 URL에 담아 공유한 비교표를 복원합니다.'],
  'campaign-lab': ['Campaign Lab', 'Vue로 만든 캠페인 편집기에서 두 브랜드의 반응형 화면을 미리 볼 수 있습니다.'],
  'canvas-studio': ['Canvas Studio', '키보드로 레이어를 옮기고 두 탭의 저장 내용이 충돌하면 각 시안을 복구합니다.'],
  relay: ['Relay', '모의 배포 중 연결이 끊기면 누락된 로그를 순서대로 복구합니다.'],
} as const;

type Slug = keyof typeof personalProjects;
export const personalPicks: Record<PortfolioFocus, [Slug, Slug, Slug]> = {
  all: ['commerce-admin', 'reviewdesk', 'forma-ui'],
  platform: ['traceview', 'flagdeck', 'reviewdesk'],
  commerce: ['trip-canvas', 'stayflow', 'rateflow'],
  publishing: ['access-lens', 'forma-ui', 'campaign-lab'],
};

// 현재 홈에 없는 개인 프로젝트는 전체 목록의 같은 카드로 바로 복귀한다.
export function returnTarget(href: string, focus: PortfolioFocus) {
  if (!href.startsWith('/#')) return href;
  const id = href.slice(2);
  return Object.hasOwn(personalProjects, id) && !personalPicks[focus].some(slug => slug === id)
    ? '/projects/personal#' + id
    : href;
}
