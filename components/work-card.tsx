import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { DocumentLink } from '@/components/document-link';
import { withBasePath } from '@/lib/app-path';
import type { FeProjectItem } from '@/lib/types';

export function WorkCard({ project, preview = false }: { project: FeProjectItem; preview?: boolean }) {
  const { slug, company, period, spotlight, serviceCase, scope, cardDecision, caseStudy, skills } = project;
  const summary = spotlight ?? serviceCase;
  const image = preview && spotlight?.preview;

  return (
    <article className="work">
      <div className="work-body">
        <p className="work-meta">{company === 'Tidesquare' ? '타이드스퀘어' : company} · {period}</p>
        <h3>
          <DocumentLink href={`/projects/fe/${slug}`}>
            {summary?.name ?? project.title}
            <ArrowUpRight aria-hidden="true" size={20} className="shrink-0" />
          </DocumentLink>
        </h3>
        <dl className="work-facts">
          <div><dt>담당</dt><dd>{scope}</dd></div>
          <div><dt>기술적 판단</dt><dd>{cardDecision}</dd></div>
          <div className="work-result"><dt>성과</dt><dd>{summary?.result ?? caseStudy.effect}</dd></div>
        </dl>
        <ul className="work-skills" aria-label="사용 기술">
          {skills.slice(0, 4).map(skill => <li key={skill}>{skill}</li>)}
        </ul>
      </div>
      {image && (
        <div className="work-preview">
          <Image src={withBasePath(image)} alt="" fill
            sizes="(max-width: 600px) 95vw, (max-width: 1023px) 30vw, (max-width: 1280px) 32vw, 386px"
            className={image.endsWith('.svg') ? 'object-contain' : 'object-cover object-top'} />
        </div>
      )}
    </article>
  );
}
