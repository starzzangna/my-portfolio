# 프론트엔드 개발 포트폴리오

React, Next.js, TypeScript로 제작한 개인 포트폴리오입니다. 여행 서비스와 운영 도구를 개발하면서 해결한 문제, 기술을 선택한 이유, 검증 결과를 프로젝트별로 정리했습니다.

[포트폴리오 보기](https://portfolio-haseon.vercel.app/) · GitHub Pages 배포 시 주소 `https://starzzangna.github.io/my-portfolio/`

## 분야별 포트폴리오

| 분야 | 이력서 연결 주소 | 대표 실무 프로젝트 | 메인 하단 개인 프로젝트 |
| --- | --- | --- | --- |
| 플랫폼·자동화 | [A형](https://portfolio-haseon.vercel.app/?focus=platform) | 프로모션 배포 관리자, AI Builder, 이메일 제작 자동화 도구 | TraceView, Flagdeck, ReviewDesk |
| 여행·커머스 | [B형](https://portfolio-haseon.vercel.app/?focus=commerce) | 프리비아 호텔 객실 비교, 맞춤여행 견적, USJ 상담 | TripCanvas, StayFlow, RateFlow |
| 퍼블리싱·UI | [C형](https://portfolio-haseon.vercel.app/?focus=publishing) | 공통 UI 디자인 시스템, 투어비스 공통 메뉴, 이메일 제작 자동화 도구 | AccessLens, Forma UI, Campaign Lab |

C형은 웹 접근성 인증을 받은 두 사이트와 배포 관리자의 키보드 탐색 개선을 구분해 소개합니다. 첫 화면에서 인증 성과를 선택하면 해당 사례로 이동합니다. 상품 카드와 공통 메뉴 그림은 구현 내용을 설명하기 위한 예시와 구조도입니다. C형 이력서의 개별 프로젝트 링크에도 `?focus=publishing`을 붙여 상세 페이지에서 C형 홈으로 돌아올 수 있습니다.

홈에서 실무 성과와 경력의 흐름을 함께 볼 수 있도록 프로필 바로 아래에 최근 두 회사의 기간, 역할, 성과를 배치했습니다. 이전 세 회사와 각 회사의 상세 업무는 펼쳐 볼 수 있습니다. 대표 실무 프로젝트와 기술 다음에 [분야별 개인 프로젝트](lib/personal-picks.ts) 세 건을 소개합니다. 종합 화면에는 Commerce Admin, ReviewDesk, Forma UI가 표시됩니다.

타이드스퀘어 경력의 **실무 사례 16건**을 열면 운영 도구·제작 자동화 6건, 여행 검색·예약·고객 상담 6건, 공통 UI·퍼블리싱 4건을 볼 수 있습니다. 선택한 분야를 먼저 표시하며, 여러 분야에 걸친 작업은 주요 과제를 기준으로 한 번만 분류했습니다. 별도 상세가 없는 퍼블리싱 업무 두 건은 같은 경력 아래에 남겨 두었습니다.

[실무 상세](app/projects/%5Btype%5D/%5Bslug%5D/page.tsx)에서는 담당 범위와 기록이 있는 협업 정보를 먼저 보여 줍니다. 문제·판단·구현·성과 요약 다음에 기술 선택의 이유 두 가지를 바로 읽을 수 있고, 세부 이슈와 적용 범위는 필요할 때 펼칠 수 있습니다. [실무 데이터](lib/site-data.ts)에서 기술 선택의 제목과 설명을 한 쌍으로 관리합니다. 화면 자료에는 재구성 여부와 예시 설명을 표시하고, 같은 분야의 다른 실무 사례 두 건으로 연결합니다.

[실무 카드](components/work-card.tsx)는 담당 범위, 기술적 판단, 성과 순서로 구성했습니다. 대표 카드에서는 설명 다음에 화면 예시를 배치하고, 프론트엔드 전체 목록에서는 16건의 실무 경험을 글로 비교할 수 있습니다. 퍼블리싱 카드에는 담당 범위와 기록이 남아 있는 기여도 및 웹 접근성 인증 성과를 이미지 위에 표시합니다.

2026년 12월은 개인 프로젝트 15건의 공개 시점입니다. 전체 보기를 선택하면 [개인 프로젝트 전용 페이지](app/projects/personal/page.tsx)에서 프로젝트 이름으로 원하는 항목에 바로 이동할 수 있습니다. 이전에 공유한 `/projects/fe#프로젝트명` 형식의 개인 프로젝트 링크도 새 목록의 같은 항목으로 연결됩니다. 기존 홈 복귀 링크가 가리키는 프로젝트가 현재 분야의 세 건에 포함되지 않으면 전체 목록의 해당 항목으로 연결합니다. 2026년 9~11월의 [개인 개발 활동](lib/personal-activity.json)은 홈 하단에서 펼쳐 볼 수 있습니다. 주소의 `focus` 값은 홈, 목록, 상세 화면 사이를 이동할 때 유지됩니다. 값이 없거나 잘못되었거나 중복되면 종합 화면을 표시합니다. 외부 데모와 GitHub 주소는 그대로 사용합니다.

GitHub Pages 정적 배포와 기존 상세 주소를 함께 지원하기 위해 브라우저에서 URL을 읽습니다. 초기 HTML은 종합 화면이며 자바스크립트 실행 후 선택한 분야를 반영합니다. 이전 방문의 선택이 다른 이력서에 영향을 주지 않도록 쿠키나 로컬 저장소에는 저장하지 않습니다. 로컬에서는 `/?focus=platform`, `/?focus=commerce`, `/?focus=publishing`을 각각 열고 대표 카드, 상세 페이지의 홈 링크, 새로고침과 뒤로 가기를 확인합니다.

## TraceView · 네트워크 성능 진단

[요청 타임라인 전후 비교와 장애 복구](https://portfolio-haseon.vercel.app/projects/traceview?focus=platform) · [데모 실행](https://starzzangna.github.io/traceview/) · [GitHub 저장소](https://github.com/starzzangna/traceview)

Web Worker에서 HAR 파일을 처리하고 요청별 응답 대기와 수신 시간을 구분했습니다. 비교 파일 분석에 실패하면 기존 결과를 유지하고, 15초 시간 초과 시 작업을 종료한 뒤 재시도할 수 있습니다. 합성 요청 5만 건의 파싱·분석은 [로컬 Node.js 7회 중앙값 68.02ms](https://github.com/starzzangna/traceview/blob/0ee561d298efe3066807a9c785146068e34c0c96/docs/benchmark.json)였습니다. 파일 읽기와 화면 표시 시간은 제외했습니다. 상세 페이지의 전후 비교는 로컬 서버 응답 조건을 바꿔 기록한 예시입니다.

## Flagdeck · 기능 공개 관리 도구

[단계적 공개와 충돌 복구](https://portfolio-haseon.vercel.app/projects/flagdeck?focus=platform) · [데모 실행](https://starzzangna.github.io/flagdeck/) · [GitHub 저장소](https://github.com/starzzangna/flagdeck)

기능 키와 사용자 ID로 배정값을 고정해 공개 비율을 높일 때 기존 사용자를 유지했습니다. 가상 사용자 1만 명의 101단계 반복 판정에 누적 집계표를 적용해 연산 시간을 97.4% 단축했습니다([로컬 9회 중앙값 194.380ms → 5.047ms](https://github.com/starzzangna/flagdeck/blob/3fea0db87f06c5c4a1e3e52c9a56523366ce2d69/docs/benchmark.json)). 같은 브라우저의 두 탭에서 IndexedDB 버전 검사로 덮어쓰기를 막고, 복원도 새 버전으로 기록합니다.

## AccessLens · Chrome 웹 접근성 검사 도구

[탭 권한 문제와 수정 전후 비교](https://portfolio-haseon.vercel.app/projects/access-lens?focus=publishing) · [웹 데모](https://starzzangna.github.io/access-lens/) · [GitHub 저장소](https://github.com/starzzangna/access-lens)

확장 아이콘을 눌러도 검사 권한 안내가 반복되는 문제를 새 Chromium 프로필에서 재현했습니다. 아이콘 클릭 시 직접 사이드 패널을 열어 현재 탭의 임시 권한으로 검사하도록 변경했습니다. 숙소 예제에서 axe-core가 검출한 오류 4종의 수정 조합 16가지를 검증했습니다. 규칙 ID와 요소 선택자로 결과를 비교하고 자동 판정 보류와 수동 검토를 구분했습니다. [검증 기록](https://github.com/starzzangna/access-lens/blob/4564fed2041a7b4e6b9dec525e73a658d3dc182b/docs/verification.md)

## Campaign Lab · 반응형 캠페인 편집기

Campaign Lab은 C형에 소개하는 개인 프로젝트입니다. 배너와 상품, 신청 폼을 Vue 3로 구현하고 두 브랜드의 타이포그래피와 사진 배치를 비교할 수 있게 구성했습니다.

Morrow에서 모바일용 WebP를 적용해 사진 4장의 응답 본문 합계를 570,870바이트에서 79,300바이트로 86.1% 줄였습니다. LCP 중앙값은 2,348ms에서 1,380ms로 41.2% 단축했습니다. 로컬 Chrome 390px, DPR 1, 4Mbps에서 조건별 5회 측정했습니다.

[브랜드 비교와 측정 조건](https://portfolio-haseon.vercel.app/projects/campaign-lab?focus=publishing) · [데모 실행](https://starzzangna.github.io/campaign-lab/) · [GitHub 저장소](https://github.com/starzzangna/campaign-lab)

## TripCanvas · 여행 일정과 지도

[지도 연동과 일정 검증](https://portfolio-haseon.vercel.app/projects/trip-canvas?focus=commerce) · [공개 데모](https://starzzangna.github.io/trip-canvas/) · [GitHub 저장소](https://github.com/starzzangna/trip-canvas)

Vue 3와 Nuxt 4로 여행자가 방문 순서와 체류 시간을 조정하는 화면을 구현했습니다. 날짜를 옮길 때는 중복과 자정 초과를 먼저 검사합니다. Pinia의 일정에서 MapLibre 마커 번호와 예상 시간, 경비를 계산하고 공유 링크는 별도 사본으로 엽니다. [로컬 Chrome 390×844 측정](https://github.com/starzzangna/trip-canvas/blob/c9daef0680b81dbdad859fa92168680e1fb702ee/docs/performance.md)에서 모바일 목록 마운트 후 1초까지 MapLibre 요청이 1건에서 0건으로 줄었습니다. 지도 탭을 열면 모듈과 배경을 불러옵니다.

## RateFlow · 호텔 요금 관리 ERP

[설계와 검증 과정](https://portfolio-haseon.vercel.app/projects/rateflow?focus=commerce) · [공개 데모](https://starzzangna.github.io/rateflow/) · [GitHub](https://github.com/starzzangna/rateflow)

공급사 요금표에서 호텔·객실·적용일이 겹치는 행과 입력 오류를 제외하고 요금과 재고를 함께 승인합니다. Web Worker로 엑셀 파싱과 검증을 분리하고, 가상 스크롤로 표의 일부만 렌더링했습니다. [로컬 Chrome과 메모리 PGlite에서 측정한 결과](https://github.com/starzzangna/rateflow/blob/3fe712fbaa1c8f025a33caab1344d010e61e1098/docs/performance.md), 합성 XLSX 10만 행을 가져오기로 확정한 시점부터 표가 표시될 때까지 중앙값은 1.864초였습니다. 공개 데모는 IndexedDB에 저장하며 같은 브라우저의 두 탭에서 충돌 처리를 확인할 수 있습니다.

## Commerce Admin · 주문 취소와 재고 관리

[부분 취소와 실패 건 복구](https://portfolio-haseon.vercel.app/projects/commerce-admin?focus=commerce) · [데모 실행](https://starzzangna.github.io/commerce-admin/) · [GitHub 저장소](https://github.com/starzzangna/commerce-admin)

StayFlow는 고객의 객실 예약을, Commerce Admin은 운영자의 주문 처리를 다룹니다. 부분 취소 시 모의 환불액과 재고를 함께 갱신하고, 동시 수정은 최신 주문과 대조할 수 있게 했습니다. 일괄 처리에서는 일시 실패한 주문만 재시도합니다. [로컬 HTTP 비교 21쌍](https://github.com/starzzangna/commerce-admin/blob/e1f20946b20d0853b48565de4e330e9836d70f8b/docs/validation.md)에서 주문 10건의 순차 요청을 일괄 요청으로 바꿔 처리 시간 중앙값을 5.35ms에서 0.64ms로 88.1% 줄였습니다. 공개 데모는 브라우저에서 가상 주문으로 실행하며 실제 결제나 환불은 발생하지 않습니다.

## ReviewDesk · 숙소 리뷰 답변 검토

[근거 검증과 담당자 승인](https://portfolio-haseon.vercel.app/projects/reviewdesk?focus=platform) · [데모 실행](https://starzzangna.github.io/reviewdesk/) · [GitHub 저장소](https://github.com/starzzangna/reviewdesk)

원문에 없는 인용은 거부하고 새 제안을 편집 중인 답변과 분리했습니다. 담당자가 내용을 검토한 뒤 승인하면 현재 브라우저에만 저장합니다. 합성 리뷰 30건에 오류 5종을 각각 주입한 [로컬 평가](https://github.com/starzzangna/reviewdesk/blob/2b83ca28aab491542698aa5dbdb1fed547ed367b/docs/evaluation.json)에서 모의 장애 150건 모두 대체 초안을 복구했습니다. 공개 데모는 외부 AI 호출과 고객 발송 없이 실행됩니다.

## FleetOps · 실시간 차량 관제

[조회 최적화와 경보 처리](https://portfolio-haseon.vercel.app/projects/fleetops?focus=platform) · [데모 실행](https://fleetops-starzzangna.onrender.com/) · [GitHub 저장소](https://github.com/starzzangna/fleetops)

차량별 운행 이력을 조회하는 동안 새 신호가 들어와도 조회 기준 순번을 유지합니다. 로컬 메모리 SQLite에서 가상 신호 12만 건을 대상으로 차량별 기간 집계를 각 51회 측정했습니다. 차량·시각 복합 인덱스를 적용한 뒤 SQL 실행 시간 중앙값이 3.7393ms에서 0.0179ms로 줄었습니다. 공개 데모에서는 연결 중단과 재접속, 두 탭에서 같은 경보를 확인한 뒤 한 건만 저장되는 과정도 확인할 수 있습니다. 무료 서버가 절전 상태면 첫 연결이 늦어질 수 있으며 서버 재시작 시 이력이 초기화됩니다.

## ClassFlow · 실시간 강의실

[재접속과 판서 전송량 측정](https://portfolio-haseon.vercel.app/projects/classflow?focus=platform) · [데모 실행](https://classflow.starzzangna.chatgpt.site/) · [GitHub 저장소](https://github.com/starzzangna/classflow)

WebRTC로 화상·음성과 화면을 공유하고, 재접속할 때 같은 탭의 복귀 키로 출석 기록을 이어갑니다. 로컬 Node.js 서버에서 조절점을 30회 이동했을 때 변경 메시지의 JSON 합계는 2,940바이트로, 매번 전체 상태를 보내는 기준값 16,380바이트보다 82.1% 작았습니다. 공개 데모는 버전이 바뀌면 수업 상태를 다시 받습니다.

## Canvas Studio · 배너 편집기

드래그 중 화면 갱신과 편집 이력을 분리했습니다. Chrome에서 이동 이벤트 60건을 발생시키는 드래그를 5회 반복했고, 매번 저장 1회와 실행 취소 1단계를 확인했습니다. 두 탭의 저장 버전이 다르면 덮어쓰기를 차단하고 작업 파일로 백업할 수 있습니다.

C형에서는 Forma UI 다음에 실제 편집기를 소개합니다. 공통 컴포넌트 9종을 적용하고 키보드로 레이어를 조작하는 과정을 확인했습니다. 데스크톱·모바일 편집기와 모바일 내보내기 화면에서 axe 자동 검사 위반은 0건이었습니다.

[데모 실행](https://starzzangna.github.io/canvas-studio/) · [GitHub 저장소](https://github.com/starzzangna/canvas-studio) · [검증 기록](https://github.com/starzzangna/canvas-studio/blob/ebab08a80fef393e9e42f7de4162898a843d18e3/docs/verification.md)

## Forma UI · React 디자인 시스템

숙소 예약과 시안 편집 예시에 공통으로 쓰는 React 컴포넌트 12종을 만들었습니다. 브랜드별 디자인 토큰을 분리하고 오류 발생 시 입력값을 유지하면서 키보드로 다시 시도할 수 있도록 구현했습니다. Playwright 테스트 33건에는 Storybook 스토리 20개가 포함됩니다. [접근성 검증 기록](https://github.com/starzzangna/forma-ui/blob/main/docs/accessibility.md)에서 자동 검사 범위와 남은 수동 검사 항목을 확인할 수 있습니다.

[설계와 키보드 동작](https://portfolio-haseon.vercel.app/projects/forma-ui?focus=publishing) · [데모 실행](https://starzzangna.github.io/forma-ui/) · [Storybook](https://starzzangna.github.io/forma-ui/storybook/index.html) · [GitHub 저장소](https://github.com/starzzangna/forma-ui)

## GitTrend Studio · GitHub 주간 트렌드 비교

GitHub 인기 프로젝트의 도입 조건을 비교하고, 두 주의 데이터 버전과 필터·후보를 URL로 공유하는 개인 프로젝트입니다. 주간 합계는 색인에서 읽고 비교할 두 주의 상세 자료만 불러옵니다. 6주치 전체를 읽을 때보다 첫 화면에 필요한 압축 전 JSON 용량이 212,079바이트에서 49,036바이트로 76.9% 줄었습니다.

[데모 실행](https://starzzangna.github.io/gittrend-studio/) · [두 도구 비교](https://starzzangna.github.io/gittrend-studio/?week=2026-12-14&v=691b0aceb439ce17&base=84223509e52c7145&pick=mksglu%2Fcontext-mode%2CRinDig%2Ficm-architect&compare=1) · [GitHub 저장소](https://github.com/starzzangna/gittrend-studio) · [측정 근거](https://github.com/starzzangna/gittrend-studio/blob/d7efb868569768fb0532a77d6808486f2b065de9/docs/verification.md)

## Relay · 실시간 배포 모니터링

배포 로그가 끊겼을 때 작업 실패와 통신 지연을 구분하는 개인 프로젝트입니다. 합성 데이터를 사용하며, 데모에서 **연결 중단**과 **연결 복구**를 차례로 선택하면 실시간 연결이 끊긴 동안 새 로그를 어떻게 가져오는지 확인하실 수 있습니다.

[복구 설계와 성능 측정](https://portfolio-haseon.vercel.app/projects/relay) · [데모 실행](https://relay-deploy-monitor.starzzangna.chatgpt.site/) · [GitHub 저장소](https://github.com/starzzangna/relay-deploy-monitor)

## 로컬 실행

```bash
npm ci
npm run dev -- --port 3210
```

개발 서버를 실행한 후 [로컬 포트폴리오](http://localhost:3210/)를 열어 주세요. 아래 명령으로 검증할 때는 같은 포트를 사용하는 개발 서버를 먼저 종료해 주세요.

## 퍼블리싱 프로젝트 관리

[lib/publish-projects.json](lib/publish-projects.json)에서 프로젝트를 추가하거나 수정합니다. 홈에는 최신 8건이, 퍼블리싱 목록에는 전체 프로젝트가 표시됩니다. 빌드할 때 로컬 파일을 읽으므로 별도의 데이터 연결이나 환경 변수는 필요하지 않습니다. 운영 사이트에 변경 사항을 반영하려면 다시 빌드하고 배포하세요.

- 각 항목의 8개 필드는 모두 문자열입니다. `Title`과 `Date`로 상세 주소를 만들므로 두 값을 변경하면 기존 주소가 달라질 수 있습니다.
- `Image`에는 `public/images/portpolio/`에 있는 JPG 파일의 확장자를 제외한 이름을 적습니다. `Link`에는 원본 주소를, `Percent`에는 퍼센트 기호를 제외한 기여도를 적습니다. 값이 없으면 빈 문자열을 사용합니다.
- `Type`에는 프로젝트 유형을, `Text`에는 설명을, `Skill`에는 쉼표나 슬래시로 구분한 기술을 적습니다. 탭 분류는 제목·설명·기술에 포함된 키워드를 사용합니다.

## 검증과 프로덕션 빌드

```bash
npm audit --omit=dev
npm audit
npm run typecheck
npm run lint
npm run test:content
npm run build
node scripts/verify-links.cjs
npm run start -- --port 3210
```

- 종합 화면은 운영 도구와 고객 서비스 개발 경험을 함께 보여 주기 위해 프로모션 배포 관리자·AI Builder·프리비아 호텔 객실 비교를 먼저 소개합니다. 아래 프론트엔드 탭에는 USJ AI 챗봇·이메일 제작 자동화 도구·공통 UI 디자인 시스템을 배치합니다. 두 영역은 `featuredFeProjectSlugs`의 지정 순서를 따릅니다. 퍼블리싱 탭과 전체 목록은 시작일이 최근인 순으로 정렬하고 시작일이 같으면 종료일을 비교합니다.
- 경력별 주요 업무는 시작일이 최근인 순서로 표시합니다. 시작일이 같으면 종료일을 비교합니다.
- 공개 경력과 `docs/resume-v2.md`는 해결 과제·담당 업무·품질 개선·성과 구성을 공유합니다. 문서는 `npm run resume:export`로 갱신합니다.

## 의존성 점검

저장소 루트에서 운영 의존성과 개발 도구를 포함한 전체 의존성을 각각 검사합니다. Vercel은 Next.js 서버와 이미지 최적화를 사용하고, GitHub Pages는 빌드한 정적 파일을 제공합니다. 업데이트 후 두 환경에서 빌드와 링크 검사를 실행하고 대표 이미지, 상세 갤러리, 퍼블리싱 탭, 모바일 메뉴를 확인합니다.

## GitHub Pages

GitHub Pages에서는 `/my-portfolio`를 기본 경로로 사용합니다. PowerShell에서 다음과 같이 설정하면 배포 환경과 같은 경로로 빌드하고 링크를 확인할 수 있습니다.

```powershell
$env:GITHUB_PAGES='1'
$env:NEXT_PUBLIC_BASE_PATH='/my-portfolio'
$env:NEXT_PUBLIC_SITE_URL='https://starzzangna.github.io/my-portfolio'
npm run build
node scripts/verify-links.cjs
```

일반 배포에서는 루트 경로를 사용합니다. 내부 링크와 이미지에만 빌드 설정의 접두 경로를 적용합니다. `node scripts/verify-links.cjs`는 홈, 프로젝트 목록, FE 상세와 개인 프로젝트 15건의 내부 링크와 섹션 이동을 검사합니다. 외부 링크 주소와 이미지 경로도 함께 확인합니다.

정적 산출물은 `out/`에 생성합니다. 이 저장소에는 GitHub Pages 자동 배포 설정이 포함되어 있지 않습니다.

## 화면별 변경 확인

변경 사항에 따라 점검할 화면과 사용자 동작을 [화면 설정](screen-check.json)에 등록합니다. 대표 프로젝트 순서와 탭 전환, 상세 화면 이동을 확인합니다.

## 공개용 이미지와 문서

프로모션 배포 관리자, AI Builder, 이메일 제작 자동화 도구 갤러리는 가상 브랜드와 예시 데이터로 새로 구성했습니다. 이미지와 갤러리 제목에 가상 화면임을 표시했습니다. 이미지를 교체할 때는 `lib/site-data.ts`의 경로와 대체 텍스트를 함께 확인하고 `npm run test:content`로 파일 누락을 검사합니다.

개인 작업 자료와 제출용 문서는 공개 대상에서 제외합니다. 경력 설명에는 맡은 기능과 사용자에게 달라진 점을 적고, 내부 운영 기준과 인증 세부 절차는 생략합니다.
