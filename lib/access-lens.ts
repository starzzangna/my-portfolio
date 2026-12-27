const github = 'https://github.com/starzzangna/access-lens';
const source = github + '/blob/4564fed2041a7b4e6b9dec525e73a658d3dc182b/';

export const accessLens = {
  title: 'AccessLens',
  detail: '/projects/access-lens',
  github,
  demo: 'https://starzzangna.github.io/access-lens/',
  worker: source + 'scripts/worker.js',
  comparison: source + 'src/model.ts',
  tests: source + 'tests/extension.spec.ts',
  verification: source + 'docs/verification.md',
  preview: '/images/access-lens/demo.png',
  result: '숙소 예제의 자동 검출 오류 4건 → 0건',
} as const;
