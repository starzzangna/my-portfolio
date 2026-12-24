"use client";

import { WorkCard } from "@/components/work-card";
import { useState } from "react";

import { DocumentLink } from "@/components/document-link";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { FeProjectItem, PublishProjectItem } from "@/lib/types";

export function ProjectTabs({
  feProjects,
  publishProjects,
}: {
  feProjects: FeProjectItem[];
  publishProjects: PublishProjectItem[];
}) {
  const [activeTab, setActiveTab] = useState<"fe" | "publish">("fe");
  const moreHref = activeTab === "fe" ? "/projects/fe" : "/projects/publish";

  return (
    <Tabs
      defaultValue="fe"
      className="w-full"
      value={activeTab}
      onValueChange={(value) => setActiveTab(value as "fe" | "publish")}
    >
      <div className="flex items-center justify-between gap-3 md:flex-row md:items-center md:justify-between">
        <TabsList className="w-fit self-start">
          <TabsTrigger value="fe">프론트엔드</TabsTrigger>
          <TabsTrigger value="publish">퍼블리싱</TabsTrigger>
        </TabsList>
        <Button
          asChild
          variant="outline"
          size="sm"
          className="h-9 px-3 text-xs bg-[var(--soft-button-bg)] text-[var(--foreground)] hover:bg-[var(--soft-button-hover-bg)] md:h-10 md:px-5 md:text-sm"
        >
          <DocumentLink href={moreHref}>더 보기</DocumentLink>
        </Button>
      </div>
      <TabsContent value="fe" className="mt-5">
        <div className="work-grid">
          {feProjects.map(project => <WorkCard key={project.slug} project={project} />)}
        </div>
      </TabsContent>
      <TabsContent value="publish">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {publishProjects.length ? (
            publishProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))
          ) : (
            <div className="rounded-[10px] border border-dashed border-[var(--border)] p-8 text-sm text-[var(--muted-foreground)]">
              아직 등록된 퍼블리싱 프로젝트가 없습니다.
            </div>
          )}
        </div>
      </TabsContent>
    </Tabs>
  );
}
