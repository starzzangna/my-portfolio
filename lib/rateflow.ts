const github = 'https://github.com/starzzangna/rateflow';
const source = github + '/blob/3fe712fbaa1c8f025a33caab1344d010e61e1098';

export const rateflow = {
  title: 'RateFlow',
  detail: '/projects/rateflow',
  github,
  demo: 'https://starzzangna.github.io/rateflow/',
  rates: '/images/rateflow/rates.png',
  approval: '/images/rateflow/approval.png',
  report: source + '/docs/performance.md',
  data: source + '/docs/benchmark.json',
  logic: source + '/shared/transition.ts',
  tests: source + '/tests/workflow.spec.ts',
  elapsed: '1.864초',
} as const;
