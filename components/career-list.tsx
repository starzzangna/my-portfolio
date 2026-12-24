'use client';

import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  Trophy,
  Zap,
} from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { MetricText } from '@/components/metric-text';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Badge } from '@/components/ui/badge';
import {
  isServiceGroup,
  parseProjectGroup,
} from '@/lib/career-parse';
import type { CareerItem } from '@/lib/types';
import { feProjects } from '@/lib/site-data';

function resolveProjectHref(title: string) {
  const project = feProjects.find((item) => item.title === title);
  return project ? `/projects/fe/${project.slug}` : null;
}

export function CareerList({ items }: { items: CareerItem[] }) {
  return (
    <div className="divide-y rounded-2xl border bg-[var(--card)]">
      {items.slice(0, 2).map(item => <Company key={item.company} item={item} />)}
      {items.length > 2 && (
        <details className="group/earlier">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline">
            이전 경력 {items.length - 2}개사
            <span className="group-open/earlier:hidden">더보기</span>
            <span className="hidden group-open/earlier:inline">접기</span>
            <ChevronDown aria-hidden="true" className="size-4 group-open/earlier:rotate-180" />
          </summary>
          <div className="divide-y border-t">
            {items.slice(2).map(item => <Company key={item.company} item={item} />)}
          </div>
        </details>
      )}
    </div>
  );
}

function Company({ item }: { item: CareerItem }) {
  return (
    <Collapsible className="group/company">
      <div className="company-row">
        <div>
          <h3 className="text-lg font-bold">{item.company}</h3>
          <p className="text-sm tabular-nums text-[var(--muted-foreground)]">{item.period}</p>
        </div>
        <div className="company-role">
          <p className="font-semibold text-[var(--accent)]">{item.role}</p>
          <p className="mt-1 text-[0.94rem] leading-relaxed">{item.highlight ?? item.summary}</p>
        </div>
        <CollapsibleTrigger aria-label={`${item.company} 상세 업무 내역`} className="inline-flex min-h-11 items-center justify-self-end gap-1 rounded-lg border px-3 text-sm font-semibold hover:bg-[var(--surface)]">
          상세 업무
          <ChevronDown aria-hidden="true" className="size-4 group-data-[state=open]/company:rotate-180" />
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <div className="space-y-6 border-t bg-[var(--background)] p-3 sm:p-6">
          {item.highlight && <p>{item.summary}</p>}
          {item.skills?.length ? (
            <div className="flex flex-wrap gap-1.5">
              {item.skills.map(skill => <Badge key={skill} className="bg-[var(--surface)] text-[var(--foreground)]">{skill}</Badge>)}
            </div>
          ) : null}
          {item.responsibilities.length ? (
            <div className="flex items-center gap-2">
              <Briefcase className="size-5 text-[var(--accent)]" />
              <span className="text-sm font-bold uppercase tracking-widest text-[var(--foreground)]">
                주요 업무
              </span>
            </div>
          ) : null}
          {item.responsibilities.map((group) => {
            if (isServiceGroup(group)) {
              return (
                <Collapsible
                  key={group.title}
                  className="group/service space-y-4"
                >
                  <CollapsibleTrigger className="flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] px-5 py-4 text-left transition-colors hover:bg-[var(--surface)]">
                    <div className="flex min-w-0 items-center gap-2">
                      <Briefcase className="size-5 shrink-0 text-[var(--accent)]" />
                      <span className="text-sm font-bold uppercase tracking-widest text-[var(--foreground)]">
                        {group.title}
                      </span>
                      <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] font-semibold text-[var(--muted-foreground)]">
                        {group.items.length}건
                      </span>
                    </div>
                    <ChevronDown className="size-4 shrink-0 text-[var(--muted-foreground)] transition-transform group-data-[state=open]/service:rotate-180" />
                  </CollapsibleTrigger>

                  <CollapsibleContent>
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
                      <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
                        {group.items.map((entry) => (
                          <li
                            key={entry}
                            className="flex items-start gap-3 leading-7"
                          >
                            <span className="mt-2 size-1.5 rounded-full bg-[var(--accent)]" />
                            <span>{entry}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              );
            }

            const parsed = parseProjectGroup(group);
            const projectHref = resolveProjectHref(group.title);

            return (
              <section key={group.title} className="space-y-4">
                <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2">
                      <h4 className="text-lg font-bold leading-7 text-[var(--foreground)]">
                        {group.title}
                      </h4>
                      {projectHref ? (
                        <DocumentLink
                          href={projectHref}
                          aria-label={`${group.title} 관련 프로젝트로 이동`}
                          className="inline-flex size-6 shrink-0 items-center justify-center self-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          <ArrowUpRight className="size-3.5" />
                        </DocumentLink>
                      ) : null}
                    </div>
                    {parsed.period ? (
                      <span className="text-sm font-semibold text-[var(--accent)]">
                        {parsed.period}
                      </span>
                    ) : null}
                  </div>
                  {parsed.summary.length ? (
                    <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
                      {parsed.summary.map((entry) => (
                        <li key={entry} className="flex gap-3 leading-7">
                          <span aria-hidden="true" className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span className="min-w-0 flex-1">
                            {/^(해결 과제|담당 업무|품질 개선):/.test(entry) ? (
                              <>
                                <strong className="font-semibold text-[var(--foreground)]">{entry.slice(0, entry.indexOf(':'))}</strong>
                                {entry.slice(entry.indexOf(':'))}
                              </>
                            ) : entry}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {parsed.outcomes.length ? (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Trophy className="size-4 text-[var(--accent)]" />
                        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
                          성과
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {parsed.outcomes.map((entry) => (
                          <div
                            key={entry}
                            className="flex items-center gap-2 rounded-lg border border-[color:color-mix(in_oklab,var(--accent)_20%,var(--border))] bg-[color:color-mix(in_oklab,var(--accent)_8%,var(--card))] px-4 py-2"
                          >
                            <Zap className="size-4 text-[var(--accent)]" />
                            <span className="text-sm font-medium text-[var(--foreground)]">
                              <MetricText text={entry} />
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </section>
            );
          })}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
