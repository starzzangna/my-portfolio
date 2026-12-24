'use client';

import { usePortfolioFocus } from '@/components/portfolio-focus';
import activity from '@/lib/personal-activity.json';

export function PersonalActivity() {
  const focus = usePortfolioFocus();
  const months = [
    ['09', activity.september],
    ['10', activity.october[focus]],
    ['11', activity.november[focus]],
  ];

  return (
    <details id="personal-activity" className="case-extra mt-6 text-sm">
      <summary>2026.09~11 개인 개발 활동</summary>
      <dl className="divide-y border-y leading-relaxed">
        {months.map(([month, summary]) => (
          <div key={month} className="grid gap-1 py-3 sm:grid-cols-[7rem_1fr]">
            <dt className="font-semibold tabular-nums text-[var(--accent)]">
              <time dateTime={`2026-${month}`}>2026.{month}</time>
            </dt>
            <dd className="break-keep">{summary}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
