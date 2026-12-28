const github = 'https://github.com/starzzangna/traceview';
const source = github + '/blob/0ee561d298efe3066807a9c785146068e34c0c96/';

export const traceview = {
  title: 'TraceView',
  detail: '/projects/traceview',
  demo: 'https://starzzangna.github.io/traceview/',
  github,
  preview: '/images/traceview/desktop.png',
  alt: '제주 숙소 검색 샘플에서 대표 이미지 요청을 선택하고 응답 대기와 수신 시간을 확인하는 화면',
  result: '합성 요청 5만 건 파싱·분석 68.02ms',
  benchmark: source + 'docs/benchmark.json',
  method: source + 'scripts/benchmark.mjs',
  reader: source + 'src/reader.ts',
  analysis: source + 'src/domain.ts',
  recovery: source + 'src/main.tsx',
  tests: source + 'tests/app.spec.ts',
} as const;

// 같은 로컬 페이지를 두 번 기록한 HAR에서 집계와 대표 요청만 추렸다. 시간 단위는 ms다.
export const traces = [
  {
    label: '변경 전', span: 389.949, p95: 327.949, bytes: 65881, errors: 1,
    rows: [
      { name: 'booking.js', start: 20, wait: 21.984, receive: 19.193, duration: 42.909, status: 200 },
      { name: 'rooms', start: 62, wait: 327.423, receive: 0.526, duration: 327.949, status: 200 },
      { name: 'offers', start: 62, wait: 45.291, receive: 0.677, duration: 45.968, status: 503 },
    ],
  },
  {
    label: '변경 후', span: 161.608, p95: 76.608, bytes: 8530, errors: 0,
    rows: [
      { name: 'booking.js', start: 56, wait: 24.091, receive: 3.088, duration: 27.179, status: 200 },
      { name: 'rooms', start: 85, wait: 76.129, receive: 0.479, duration: 76.608, status: 200 },
      { name: 'offers', start: 85, wait: 45.044, receive: 0.774, duration: 45.818, status: 200 },
    ],
  },
] as const;
