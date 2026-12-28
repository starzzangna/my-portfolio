import type { Metadata } from 'next';
import { ArrowDown, ArrowLeft } from 'lucide-react';
import { DocumentLink } from '@/components/document-link';
import { PersonalActivity } from '@/components/personal-activity';
import { personalProjects } from '@/lib/personal-picks';
import { AccessLensProject } from '@/components/access-lens-project';
import { FormaProject } from '@/components/forma-project';
import { CampaignLabProject } from '@/components/campaign-lab-project';
import { TraceViewProject } from '@/components/traceview-project';
import { FlagdeckProject } from '@/components/flagdeck-project';
import { ReviewDeskProject } from '@/components/reviewdesk-project';
import { FleetOpsProject } from '@/components/fleetops-project';
import { ClassFlowProject } from '@/components/classflow-project';
import { CanvasProject } from '@/components/canvas-project';
import { TripCanvasProject } from '@/components/trip-canvas-project';
import { RateFlowProject } from '@/components/rateflow-project';
import { CommerceAdminProject } from '@/components/commerce-admin-project';
import { StayFlowProject } from '@/components/stayflow-project';
import { GitTrendProject } from '@/components/gittrend-project';
import { RelayProject } from '@/components/relay-project';

export const metadata: Metadata = {
  title: '개인 프로젝트',
  description: '직접 설계하고 구현한 개인 프로젝트의 문제 해결 과정과 검증 결과, 데모 및 소스 코드를 소개합니다.',
};

const examples = {
  traceview: TraceViewProject,
  flagdeck: FlagdeckProject,
  reviewdesk: ReviewDeskProject,
  fleetops: FleetOpsProject,
  classflow: ClassFlowProject,
  relay: RelayProject,
  'trip-canvas': TripCanvasProject,
  rateflow: RateFlowProject,
  'commerce-admin': CommerceAdminProject,
  stayflow: StayFlowProject,
  'gittrend-studio': GitTrendProject,
  'access-lens': AccessLensProject,
  'forma-ui': FormaProject,
  'campaign-lab': CampaignLabProject,
  'canvas-studio': CanvasProject,
} satisfies Record<keyof typeof personalProjects, React.ComponentType>;

const slugs = Object.keys(examples) as (keyof typeof examples)[];

export default function PersonalProjectsPage() {
  return (
    <div className="section-shell personal-list py-7 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h1 id="personal-projects" tabIndex={-1} className="text-2xl font-bold tracking-tight sm:text-4xl">
          개인 프로젝트 <span className="text-[var(--accent)]">{slugs.length}건</span>
        </h1>
        <DocumentLink href="/#personal-projects" className="all-projects">
          <ArrowLeft size={16} aria-hidden="true" /> 분야별 추천으로
        </DocumentLink>
      </div>
      <p className="text-sm text-[var(--muted-foreground)] sm:mt-3">
        <time dateTime="2026-12">2026.12 공개</time> · 1인 설계 및 개발
      </p>
      <nav aria-label="개인 프로젝트 바로가기" className="my-6 grid grid-cols-2 gap-x-4 border-y py-2 sm:grid-cols-3 lg:grid-cols-4">
        {slugs.map(slug => (
          <a key={slug} href={'#' + slug} className="flex min-h-11 items-center justify-between gap-1 text-sm font-semibold hover:underline">
            {personalProjects[slug][0]} <ArrowDown size={15} aria-hidden="true" className="shrink-0 text-[var(--accent)]" />
          </a>
        ))}
      </nav>
      <div className="grid gap-5">
        {slugs.map(slug => {
          const Example = examples[slug];
          return <Example key={slug} />;
        })}
      </div>
      <PersonalActivity />
    </div>
  );
}
