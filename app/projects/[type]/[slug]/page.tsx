import type { Metadata } from 'next';
import { ArrowDown, ExternalLink } from 'lucide-react';
import { notFound } from 'next/navigation';

import { CaseOverview } from '@/components/case-overview';
import { MetricText } from '@/components/metric-text';
import { DocumentLink } from '@/components/document-link';
import { ProjectDetailGallery } from '@/components/project-detail-gallery';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { feProjects, getProjectDetail, getProjectsByType, workAreas } from '@/lib/site-data';
import type { ProjectType } from '@/lib/types';

function isProjectType(value: string): value is ProjectType {
  return value === 'fe' || value === 'publish';
}

export function generateStaticParams() {
  const types: ProjectType[] = ['fe', 'publish'];
  const params: { type: string; slug: string }[] = [];

  for (const type of types) {
    const projects = getProjectsByType(type);
    for (const project of projects) {
      params.push({ type, slug: project.slug });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string; slug: string }>;
}): Promise<Metadata> {
  const { type, slug } = await params;

  if (!isProjectType(type)) {
    return {};
  }

  const project = getProjectDetail(type, slug);

  if (!project) {
    return {};
  }

  return {
    title: `${project.title} | ${project.company}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ type: string; slug: string }>;
}) {
  const { type, slug } = await params;

  if (!isProjectType(type)) {
    notFound();
  }

  const project = getProjectDetail(type, slug);

  if (!project) {
    notFound();
  }

  const related = project.type === 'fe'
    ? feProjects.filter(item => item.area === project.area && item.slug !== project.slug).slice(0, 2)
    : [];
  const study = project.type === 'fe' ? project.caseStudy : null;
  const highlight = project.type === 'fe' ? project.spotlight ?? project.serviceCase : null;

  return (
    <article className="section-shell work-detail py-5 sm:py-7">
      <div className="case-heading">
        <p className="case-meta">
          <strong>{project.company}</strong>
          <span>{project.period}</span>
          {project.type === 'fe' && <span>프론트엔드 개발</span>}
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">{highlight?.name ?? project.title}</h1>
        {project.type === 'fe' ? (
          <dl className="case-role">
            <div><dt>담당</dt><dd>{project.scope}</dd></div>
            {project.collaboration && (
              <div>
                <dt>협업</dt>
                <dd>{project.collaboration}{project.jointTask && ` · ${project.jointTask}`}</dd>
              </div>
            )}
          </dl>
        ) : (
          <>
            <p className="mt-4">{project.summary}</p>
            {project.accessibilityCertified && <p className="mt-2 font-bold text-[var(--accent)]">마크업과 심사 대응으로 웹 접근성 인증 획득</p>}
            {project.contribution !== 'N/A' && <p className="mt-2 font-semibold">퍼블리싱 기여도 {project.contribution}</p>}
          </>
        )}
      </div>

      {project.type === 'fe' && (
        <nav aria-label="사례 바로가기" className="case-nav">
          <a className="all-projects" href="#troubleshooting">기술 선택과 이유 <ArrowDown size={16} aria-hidden="true" /></a>
          {project.detailGallery?.length ? (
            <a className="all-projects" href="#gallery">화면 자료 <ArrowDown size={16} aria-hidden="true" /></a>
          ) : null}
          <a className="all-projects" href="#stack">사용 기술 <ArrowDown size={16} aria-hidden="true" /></a>
        </nav>
      )}

      {study && <CaseOverview {...study} />}

      {study && project.type === 'fe' && (
        <section aria-labelledby="troubleshooting">
          <h2 id="troubleshooting" tabIndex={-1}>기술 선택과 이유</h2>
          <div className="case-decisions">
            {study.decisions.map(item => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.reason}</p>
              </div>
            ))}
          </div>
          {study.scenario && (
            <div className="case-scenario">
              <h3 id="scenario">{study.scenario.title}</h3>
              <dl aria-labelledby="scenario">
                {study.scenario.examples.map(({ condition, response }) => (
                  <div key={condition}>
                    <dt>{condition}</dt>
                    <dd>{response}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <details className="case-extra">
            <summary>구현 중 해결한 문제 {project.troubleshooting.length}건</summary>
            {project.troubleshooting.map(item => (
              <div className="case-issue" key={item.problem}>
                <h3>{item.problem}</h3>
                <p><MetricText text={item.solution} /></p>
              </div>
            ))}
          </details>
          <details className="case-extra">
            <summary>세부 구현과 적용 범위</summary>
            {study.implementation.map(line => {
              const [label, ...body] = line.split(': ');
              return (
                <div key={line} className="case-issue">
                  {body.length > 0 && <h3>{label}</h3>}
                  <p><MetricText text={body.length ? body.join(': ') : line} /></p>
                </div>
              );
            })}
            {study.results.map(line => <p className="my-4" key={line}>{line}</p>)}
          </details>
        </section>
      )}

      {project.type === 'fe' && project.detailGallery?.length ? (
        <div id="gallery" tabIndex={-1}>
          <ProjectDetailGallery
            images={project.detailGallery}
            heading={project.detailGalleryHeading}
            dialogTitle={`${project.title} — 화면 갤러리`}
          />
        </div>
      ) : null}

      <section>
        <h2 id="stack" tabIndex={-1}>사용 기술</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
        </div>
        {project.type === 'fe' && project.note && (
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">{project.note}</p>
        )}
      </section>
      {project.type === 'fe' && related.length > 0 && (
        <section aria-labelledby="related">
          <h2 id="related">{workAreas[project.area]} 관련 사례</h2>
          <div className="case-related">
            {related.map(item => (
              <DocumentLink key={item.slug} href={`/projects/fe/${item.slug}`}>
                <strong>{item.spotlight?.name ?? item.serviceCase?.name ?? item.title}</strong>
                <span>{item.scope}</span>
              </DocumentLink>
            ))}
          </div>
        </section>
      )}
      <div className="flex flex-wrap justify-between gap-3 border-t pt-5">
        <DocumentLink className="all-projects" href="/#projects">대표 실무 프로젝트로 돌아가기</DocumentLink>
        <Button asChild variant="outline">
          <DocumentLink href={`/projects/${project.type}`}>목록으로</DocumentLink>
        </Button>
        {project.type === 'publish' && project.externalUrl && (
          <Button asChild>
            <DocumentLink href={project.externalUrl} target="_blank" rel="noopener noreferrer">
              원본 사이트 보기 <ExternalLink className="size-4" />
            </DocumentLink>
          </Button>
        )}
      </div>
    </article>
  );
}
