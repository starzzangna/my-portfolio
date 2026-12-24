'use client';

import { useEffect } from 'react';
import { withBasePath } from '@/lib/app-path';
import { personalProjects } from '@/lib/personal-picks';
import { readFocus, withFocus } from '@/lib/portfolio-focus';

// 이전에 공유된 프론트엔드 목록의 개인 프로젝트 주소도 같은 항목으로 연결한다.
export function LegacyPersonalAnchor() {
  useEffect(() => {
    function redirect() {
      const { hash, search } = window.location;
      const id = hash.slice(1);
      if (!Object.hasOwn(personalProjects, id) && id !== 'personal-projects' && id !== 'personal-activity') return;
      window.location.replace(withBasePath(withFocus('/projects/personal' + hash, readFocus(search))));
    }
    redirect();
    window.addEventListener('hashchange', redirect);
    return () => window.removeEventListener('hashchange', redirect);
  }, []);
  return null;
}
