const github = 'https://github.com/starzzangna/commerce-admin';
const source = github + '/blob/e1f20946b20d0853b48565de4e330e9836d70f8b';

export const commerceAdmin = {
  title: 'Commerce Admin',
  detail: '/projects/commerce-admin',
  github,
  demo: 'https://starzzangna.github.io/commerce-admin/',
  orders: '/images/commerce-admin/orders.png',
  retry: '/images/commerce-admin/retry.png',
  store: source + '/shared/store.ts',
  tests: source + '/tests/workflow.spec.ts',
  report: source + '/docs/validation.md',
  bench: source + '/scripts/bench.ts',
  batch: { before: 5.3516, after: 0.6372, pairs: 21 },
  lookup: { before: 0.1883, after: 0.0020, pairs: 101 },
} as const;

export function reduction({ before, after }: { before: number; after: number }) {
  return ((1 - after / before) * 100).toFixed(1) + '%';
}
