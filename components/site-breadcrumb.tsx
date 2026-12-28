'use client';

import { ChevronRight, Home } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { DocumentLink } from '@/components/document-link';
import { stripPublicBasePath } from '@/lib/app-path';
import { personalProjects } from '@/lib/personal-picks';

const segmentLabels: Record<string, string> = {
  evidence: '검증 근거',
  basis: 'Basis',
  ledger: 'Ledger',
  shelf: 'Shelf',
  folio: 'Folio',
  dadum: '다듬',
  projects: '프로젝트',
  personal: '개인 프로젝트',
  'access-lens': 'AccessLens',
  'campaign-lab': 'Campaign Lab',
  'commerce-admin': 'Commerce Admin',
  'trip-canvas': 'TripCanvas',
  rateflow: 'RateFlow',
  traceview: 'TraceView',
  flagdeck: 'Flagdeck',
  reviewdesk: 'ReviewDesk',
  fleetops: 'FleetOps',
  classflow: 'ClassFlow',
  relay: 'Relay',
  'canvas-studio': 'Canvas Studio',
  stayflow: 'StayFlow',
  'forma-ui': 'Forma UI',
  'gittrend-studio': 'GitTrend Studio',
  fe: '프론트엔드',
  publish: '퍼블리싱',
};

function formatSegment(segment: string) {
  return segmentLabels[segment] ?? decodeURIComponent(segment).replace(/-/g, ' ');
}

export function SiteBreadcrumb() {
  const pathname = usePathname();
  const appPath = stripPublicBasePath(pathname);

  const segments = appPath.split('/').filter(Boolean);
  if (segments[0] !== 'projects') {
    return null;
  }

  const detailLabel = segments.length === 3
    ? { fe: '실무 사례', publish: '작업 상세' }[segments[1]]
    : undefined;
  const items = segments.map((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join('/')}`;
    const isLast = index === segments.length - 1;

    return {
      href,
      label: isLast && detailLabel ? detailLabel : formatSegment(segment),
      isLast,
    };
  });

  if (segments.length === 2 && Object.hasOwn(personalProjects, segments[1])) {
    items.splice(1, 0, {
      href: `/projects/personal#${segments[1]}`,
      label: segmentLabels.personal,
      isLast: false,
    });
  }

  return (
    <div className="section-shell pt-5 sm:pt-6">
      <nav
        aria-label="현재 위치"
        className="rounded-[10px] border border-[var(--border)] bg-[var(--card)] px-4 py-3 shadow-[0_12px_24px_rgba(36,48,68,0.04)]"
      >
        <ol className="flex flex-wrap items-center gap-1 text-xs sm:gap-2 sm:text-sm">
          <li className="flex items-center gap-1 sm:gap-2">
            <DocumentLink
              href="/"
              className="inline-flex min-h-8 items-center gap-2 text-[var(--muted-foreground)] transition hover:text-[var(--foreground)]"
            >
              <Home className="size-4" />
              <span>홈</span>
            </DocumentLink>
          </li>
          {items.map((item) => (
            <li key={item.href} className="flex items-center gap-1 sm:gap-2">
              <ChevronRight className="size-4 text-[var(--border)]" />
              {item.isLast ? (
                <span aria-current="page" className="font-medium text-[var(--foreground)]">{item.label}</span>
              ) : (
                <DocumentLink
                  href={item.href}
                  className="inline-flex min-h-8 items-center text-[var(--muted-foreground)] transition hover:text-[var(--foreground)]"
                >
                  {item.label}
                </DocumentLink>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
