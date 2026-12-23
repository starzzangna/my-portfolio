const github = 'https://github.com/starzzangna/reviewdesk';
const source = github + '/blob/2b83ca28aab491542698aa5dbdb1fed547ed367b';

export const reviewDesk = {
  title: 'ReviewDesk',
  detail: '/projects/reviewdesk',
  github,
  demo: 'https://starzzangna.github.io/reviewdesk/',
  inbox: '/images/reviewdesk/inbox.png',
  mobile: '/images/reviewdesk/detail.png',
  validation: source + '/shared/analysis.ts',
  approval: source + '/src/Detail.tsx',
  samples: source + '/docs/evaluation.json',
  evaluation: source + '/scripts/evaluate.ts',
  checks: source + '/tests/ui.spec.ts',
  failures: ['응답 형식 오류', '원문에 없는 인용', '시간 초과', '예산 초과', '연결 실패'],
  sampleCount: 30,
} as const;

export const recoveryCount = reviewDesk.failures.length * reviewDesk.sampleCount;
