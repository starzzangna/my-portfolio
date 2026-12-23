'use client';

import { BackToTopButton } from '@/components/back-to-top-button';
import { SiteBreadcrumb } from '@/components/site-breadcrumb';
import { SiteFooter } from '@/components/site-footer';
import { PortfolioFocusProvider } from '@/components/portfolio-focus';
import { SiteHeader } from '@/components/site-header';

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <PortfolioFocusProvider>
      <SiteHeader />
      <SiteBreadcrumb />
      <main>{children}</main>
      <SiteFooter />
      <BackToTopButton />
    </PortfolioFocusProvider>
  );
}
