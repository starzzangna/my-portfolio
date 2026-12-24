'use client';

import { usePortfolioFocus } from '@/components/portfolio-focus';
import activity from '@/lib/personal-activity.json';

export function ActivityMonths() {
  const focus = usePortfolioFocus();
  const months = [
    ['09', activity.september],
    ['10', activity.october[focus]],
    ['11', activity.november[focus]],
  ];

  return (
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
  );
}

export function PersonalActivity() {
  return (
    <section className="mt-12 sm:mt-16" aria-labelledby="personal-activity">
      <h2 id="personal-activity" className="mb-5 text-2xl font-bold">개인 개발 활동</h2>
      <ActivityMonths />
      <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h2 id="personal-projects" tabIndex={-1} className="text-2xl font-bold">개인 프로젝트 <span className="font-medium">· <time dateTime="2026-12">2026.12 공개</time></span></h2>
        <p className="text-sm font-semibold text-[var(--muted-foreground)]">1인 설계 및 개발</p>
      </div>
    </section>
  );
}
