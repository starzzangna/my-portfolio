'use client';

import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DocumentLink } from '@/components/document-link';
import { ActivityMonths } from '@/components/personal-activity';
import { usePortfolioFocus } from '@/components/portfolio-focus';
import { withBasePath } from '@/lib/app-path';
import { personalPicks, personalProjects, returnTarget } from '@/lib/personal-picks';
import { readFocus, withFocus } from '@/lib/portfolio-focus';

export function PersonalPicks() {
  const focus = usePortfolioFocus();
  const picks = personalPicks[focus];
  const count = Object.keys(personalProjects).length;

  useEffect(() => {
    // 기존 상세 페이지의 복귀 주소와 외부에 공유한 홈 앵커를 모두 지원한다.
    function restoreProject() {
      const id = window.location.hash.slice(1);
      if (focus !== readFocus(window.location.search) || !Object.hasOwn(personalProjects, id)) return;
      const target = returnTarget('/#' + id, focus);
      if (target.startsWith('/projects/')) {
        window.location.replace(withBasePath(withFocus(target, focus)));
        return;
      }
      const card = document.getElementById(id);
      if (!card) return;
      card.focus({ preventScroll: true });
      card.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
    restoreProject();
    window.addEventListener('hashchange', restoreProject);
    return () => window.removeEventListener('hashchange', restoreProject);
  }, [focus]);

  return (
    <section id="personal-projects" tabIndex={-1} aria-labelledby="personal-title" data-focus={focus} className="mt-12 sm:mt-16">
      <div className="flex flex-wrap items-center justify-between gap-x-2">
        <h2 id="personal-title">개인 프로젝트</h2>
        <DocumentLink href="/projects/fe#personal-projects" className="all-projects">
          전체 {count}건 보기 <ArrowRight size={16} aria-hidden="true" />
        </DocumentLink>
      </div>
      <p className="text-sm text-[var(--muted-foreground)]"><time dateTime="2026-12">2026.12 공개</time> · 1인 설계 및 개발</p>
      <div className="my-4 grid gap-3 md:grid-cols-3">
        {picks.map(id => {
          const [title, summary] = personalProjects[id];
          return (
            <article key={id} id={id} tabIndex={-1} className="relative rounded-xl border bg-[var(--card)] p-4 hover:border-[var(--accent)] focus-within:border-[var(--accent)]">
              <h3>
                <DocumentLink href={'/projects/' + id} className="flex items-center justify-between font-bold after:absolute after:inset-0 hover:underline">
                  {title}<ArrowUpRight size={18} aria-hidden="true" className="text-[var(--accent)]" />
                </DocumentLink>
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[var(--muted-foreground)]">{summary}</p>
            </article>
          );
        })}
      </div>
      <details id="personal-activity" className="case-extra text-sm">
        <summary>2026.09~11 개인 개발 활동</summary>
        <ActivityMonths />
      </details>
    </section>
  );
}
