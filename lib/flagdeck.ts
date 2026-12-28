const github = 'https://github.com/starzzangna/flagdeck';
const source = github + '/blob/3fea0db87f06c5c4a1e3e52c9a56523366ce2d69/';
const direct = 194.380;
const indexed = 5.047;
const reduction = ((1 - indexed / direct) * 100).toFixed(1);

export const flagdeck = {
  title: 'Flagdeck',
  detail: '/projects/flagdeck',
  github,
  demo: 'https://starzzangna.github.io/flagdeck/',
  preview: '/images/flagdeck/desktop.png',
  policy: source + 'src/domain.ts',
  store: source + 'src/store.ts',
  tests: source + 'tests/app.spec.ts',
  benchmark: source + 'scripts/benchmark.mjs',
  samples: source + 'docs/benchmark.json',
  direct, indexed,
  result: '반복 판정 연산 시간 ' + reduction + '% 단축',
  // room-compare-v2에서 회원·기기 제한을 두지 않은 두 설정의 실제 집계와 배정값입니다.
  counts: { 35: '3,422', 75: '7,504' },
  visitors: [
    { id: 'guest-00001', slot: 1191 },
    { id: 'guest-00005', slot: 5761 },
    { id: 'guest-00002', slot: 9754 },
  ],
} as const;
