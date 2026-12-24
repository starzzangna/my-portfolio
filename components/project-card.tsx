'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { withBasePath } from '@/lib/app-path';
import type { PublishProjectItem } from '@/lib/types';

export function ProjectCard({
  project,
  publishImageMode = 'fixed',
  publishPriority = false,
}: {
  project: PublishProjectItem;
  publishImageMode?: 'fixed' | 'natural';
  publishPriority?: boolean;
}) {
  const imageKey = `${project.image}-${publishImageMode}`;
  const [loadedImageKey, setLoadedImageKey] = useState<string | null>(null);
  const [shouldLoadImage, setShouldLoadImage] = useState(publishPriority);
  const naturalImageWrapperRef = useRef<HTMLDivElement | null>(null);
  const isPublishNaturalCard = publishImageMode === 'natural';
  const imageLoaded = loadedImageKey === imageKey;

  useEffect(() => {
    if (publishPriority || shouldLoadImage) {
      return;
    }

    const node = naturalImageWrapperRef.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldLoadImage(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: '240px 0px' },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [publishPriority, shouldLoadImage]);

  return (
    <Card className="glass-panel group overflow-hidden">
      <CardContent className="p-4">
        <p className="text-[0.8125rem] tabular-nums text-[var(--muted-foreground)]">{project.period}</p>
        <div className="flex items-start justify-between gap-2">
          <h3 className="mt-1 break-keep text-lg font-bold">{project.title}</h3>
          {project.externalUrl && (
            <DocumentLink
              href={project.externalUrl}
              aria-label={`${project.title} 원본 사이트 열기 (새 창)`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-[var(--accent)] hover:bg-[var(--surface)]"
            >
              <ExternalLink aria-hidden="true" className="size-4" />
            </DocumentLink>
          )}
        </div>
        <p className="mt-2 break-keep text-[0.94rem] leading-relaxed">
          {project.summary}
          {project.contribution !== 'N/A' && <strong className="text-[var(--accent)]"> · 기여도 {project.contribution}</strong>}
        </p>
        {project.accessibilityCertified && (
          <p className="mt-2 text-sm font-bold text-[var(--accent)]">마크업과 심사 대응으로 웹 접근성 인증 획득</p>
        )}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.skills.slice(0, 4).map(skill => (
            <Badge key={skill} className="px-2 py-0.5">{skill}</Badge>
          ))}
        </div>
      </CardContent>
      {isPublishNaturalCard ? (
        <div
          ref={naturalImageWrapperRef}
          className="relative min-h-35 overflow-hidden bg-[var(--surface)]"
        >
          {!imageLoaded && (
            <>
              <div className="absolute inset-0 animate-pulse bg-[color:color-mix(in_oklab,var(--surface)_80%,white)]" />
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
                <span className="rounded-full bg-[color:color-mix(in_oklab,var(--card)_88%,white)] px-3 py-1 text-xs font-medium text-[var(--muted-foreground)] shadow-sm">
                  이미지 불러오는 중
                </span>
              </div>
            </>
          )}
          {shouldLoadImage ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={imageKey}
                src={withBasePath(project.image)}
                alt={project.title}
                loading={publishPriority ? 'eager' : 'lazy'}
                fetchPriority={publishPriority ? 'high' : 'auto'}
                onLoad={() => setLoadedImageKey(imageKey)}
                onError={() => setLoadedImageKey(imageKey)}
                className={`block h-auto w-full transition-[opacity,transform] duration-500 group-hover:scale-[1.02] ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                ref={(node) => {
                  if (node?.complete) {
                    setLoadedImageKey(imageKey);
                  }
                }}
              />
            </>
          ) : null}
        </div>
      ) : (
        <div className="relative aspect-[16/10] overflow-hidden bg-[var(--surface)]">
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-[color:color-mix(in_oklab,var(--surface)_80%,white)]" />
          )}
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-[var(--background)]/20 to-transparent" />
          <Image
            key={imageKey}
            src={withBasePath(project.image)}
            alt={project.title}
            fill
            quality={100}
            onLoad={() => setLoadedImageKey(imageKey)}
            onError={() => setLoadedImageKey(imageKey)}
            className={`object-cover object-top transition-[opacity,transform] duration-500 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
    </Card>
  );
}
