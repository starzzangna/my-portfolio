const github = 'https://github.com/starzzangna/fleetops';
const source = github + '/blob/ccf3493cc90f6587dcd1ad30b224e7f58b51d9e6';

export const fleetOps = {
  title: 'FleetOps',
  detail: '/projects/fleetops',
  github,
  demo: 'https://fleetops-starzzangna.onrender.com/',
  dashboard: '/images/fleetops/dashboard.png',
  history: '/images/fleetops/history.png',
  samples: source + '/docs/sql-results.json',
  benchmark: source + '/scripts/bench.ts',
  store: source + '/server/store.ts',
  stream: source + '/shared/stream.ts',
  checks: source + '/tests/live.spec.ts',
  median: ['3.7393ms', '0.0179ms'],
  p95: ['4.6138ms', '0.0191ms'],
} as const;
