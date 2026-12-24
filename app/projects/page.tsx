import type { Metadata } from 'next';
import { ArrowRight, Code2, PanelsTopLeft, Layers } from 'lucide-react';

import { DocumentLink } from '@/components/document-link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const metadata: Metadata = {
  title: '프로젝트',
  description:
    '프론트엔드 실무, 퍼블리싱, 개인 프로젝트를 분야별로 살펴볼 수 있습니다.',
};

const projectEntries = [
  {
    href: '/projects/fe',
    eyebrow: '프론트엔드',
    title: '프론트엔드 실무',
    description:
      '여행 검색과 예약, 운영 도구를 개발하며 내린 기술적 판단과 서비스에 반영한 결과를 소개합니다.',
    icon: Code2,
  },
  {
    href: '/projects/publish',
    eyebrow: '퍼블리싱',
    title: '퍼블리싱 프로젝트',
    description:
      '구축형 웹사이트, 운영 퍼블리싱, 반응형 및 접근성 대응 프로젝트를 분리해서 볼 수 있습니다.',
    icon: PanelsTopLeft,
  },
  {
    href: '/projects/personal',
    eyebrow: '개인 개발',
    title: '개인 프로젝트',
    description: '실시간 협업, 예약과 주문 관리, 디자인 시스템을 직접 구현하고 검증한 과정과 데모를 살펴볼 수 있습니다.',
    icon: Layers,
  },
];

export default function ProjectsPage() {
  return (
    <section className="section-shell py-12 sm:py-16">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)] sm:text-sm sm:tracking-[0.28em]">
          프로젝트
        </p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight leading-[125%] sm:mt-4 sm:text-4xl">
          보고 싶은 프로젝트 유형을 선택해 주세요
        </h1>
        <p className="mt-3 max-w-2xl text-[14px] leading-6 text-[var(--muted-foreground)] sm:mt-4 sm:text-lg sm:leading-7">
          회사에서 담당한 개발·퍼블리싱 사례와 직접 설계한 개인 프로젝트를 모았습니다.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {projectEntries.map((entry) => {
          const Icon = entry.icon;

          return (
            <Card key={entry.href} className="h-full">
              <CardContent className="flex h-full flex-col gap-5 p-5 sm:gap-6 sm:p-7">
                <div className="flex size-11 items-center justify-center rounded-[10px] bg-[color:color-mix(in_oklab,var(--accent)_14%,white)] text-[var(--accent)] sm:size-14">
                  <Icon className="size-5 sm:size-7" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-sm sm:tracking-[0.24em]">
                    {entry.eyebrow}
                  </p>
                  <h2 className="mt-3 text-xl font-semibold sm:mt-4 sm:text-2xl">{entry.title}</h2>
                  <p className="mt-3 text-[13px] leading-6 text-[var(--muted-foreground)] sm:mt-4 sm:text-base sm:leading-7">
                    {entry.description}
                  </p>
                </div>
                <div className="mt-auto flex justify-end">
                  <Button
                    asChild
                    size="sm"
                    className="border-[var(--cta-border)] bg-[var(--cta-bg)] !text-white hover:border-[var(--cta-hover-border)] hover:bg-[var(--cta-hover-bg)] hover:!text-white sm:px-5 sm:py-3 sm:text-sm"
                  >
                    <DocumentLink href={entry.href} aria-label={`${entry.title} 들어가기`}>
                      들어가기
                      <ArrowRight className="size-4" />
                    </DocumentLink>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
