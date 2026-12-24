import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { DocumentLink } from '@/components/document-link';

import { PublishProjectTabs } from '@/components/publish-project-tabs';
import { WorkCard } from '@/components/work-card';
import { LegacyPersonalAnchor } from '@/components/legacy-personal-anchor';
import { SectionHeading } from '@/components/section-heading';
import { Button } from '@/components/ui/button';
import { getProjectsByType } from '@/lib/site-data';
import type { ProjectType, PublishProjectItem } from '@/lib/types';

const copy = {
  fe: {
    title: '프론트엔드 실무 프로젝트',
    description:
      '여행 검색·예약부터 프로모션 배포와 제작 자동화까지, 담당 업무와 기술을 선택한 이유를 프로젝트별로 정리했습니다.',
  },
  publish: {
    title: '퍼블리싱 프로젝트',
    description:
      '구축형 웹사이트 경험을 All, Basic, Responsive, Accessibility, Mobile 탭으로 나누어 확인할 수 있습니다.',
  },
};

function isProjectType(value: string): value is ProjectType {
  return value === 'fe' || value === 'publish';
}

export function generateStaticParams() {
  return [{ type: 'fe' }, { type: 'publish' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string }>;
}): Promise<Metadata> {
  const { type } = await params;

  if (!isProjectType(type)) {
    return {};
  }

  return {
    title: copy[type].title,
    description: copy[type].description,
  };
}

export default async function ProjectTypePage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;

  if (!isProjectType(type)) {
    notFound();
  }

  const projects = getProjectsByType(type);

  return (
    <section className="section-shell py-7 sm:py-10">
      <SectionHeading
        eyebrow={`실무 · ${projects.length}건`}
        title={copy[type].title}
        description={copy[type].description}
      />
      <div className="mt-8 flex flex-wrap gap-3 justify-end">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="bg-[var(--soft-button-bg)] text-[var(--foreground)] hover:bg-[var(--soft-button-hover-bg)]"
        >
          <DocumentLink href="/projects">프로젝트 목록으로</DocumentLink>
        </Button>
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="bg-[var(--soft-button-bg)] text-[var(--foreground)] hover:bg-[var(--soft-button-hover-bg)]"
        >
          <DocumentLink href="/">메인으로</DocumentLink>
        </Button>
      </div>

      {type === 'publish' ? (
        <div className="mt-10">
          {projects.length ? (
            <PublishProjectTabs projects={projects as PublishProjectItem[]} />
          ) : (
            <div className="rounded-[10px] border border-dashed border-[var(--border)] p-8 text-sm text-[var(--muted-foreground)]">
              아직 등록된 퍼블리싱 프로젝트가 없습니다.
            </div>
          )}
        </div>
      ) : (
        <section className="work-list mt-7" aria-label="프론트엔드 실무 사례">
          <LegacyPersonalAnchor />
          <h2 className="sr-only">실무 사례 목록</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map(project => project.type === 'fe' && <WorkCard key={project.slug} project={project} />)}
          </div>
        </section>
      )}
    </section>
  );
}
