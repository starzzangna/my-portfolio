const github = 'https://github.com/starzzangna/trip-canvas';
const source = github + '/blob/c9daef0680b81dbdad859fa92168680e1fb702ee';

export const tripCanvas = {
  title: 'TripCanvas',
  detail: '/projects/trip-canvas',
  github,
  demo: 'https://starzzangna.github.io/trip-canvas/',
  desktop: '/images/trip-canvas/desktop.png',
  mobile: '/images/trip-canvas/mobile.png',
  rules: source + '/domain/trip.ts',
  tests: source + '/tests/trip.spec.ts',
  before: source + '/docs/before-prefetch-fix.json',
  after: source + '/docs/benchmark.json',
  report: source + '/docs/performance.md',
  result: '모바일에서 지도를 열기 전 MapLibre 요청 1건 → 0건',
} as const;
