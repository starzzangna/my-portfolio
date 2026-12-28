const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { root, readData } = require('./content-data.cjs');

// 클라이언트 라우팅 전에 열리는 링크를 확인한다. 빌드 환경과 같은 접두 경로를 사용한다.
const pages = process.env.GITHUB_PAGES === '1';
const prefix = (process.env.NEXT_PUBLIC_BASE_PATH ?? (pages ? '/my-portfolio' : '')).replace(/\/+$/, '');
const dir = path.join(root, pages ? 'out' : '.next/server/app');
const fileFor = url => path.join(dir, pages || url === '/' ? url + '/index.html' : url + '.html');
const home = fs.readFileSync(fileFor('/'), 'utf8');
const projects = readData('feProjects');
const paths = ['/', '/projects', '/projects/fe', '/projects/publish', '/projects/personal', '/projects/relay', '/projects/gittrend-studio',
  '/projects/traceview', '/projects/flagdeck', '/projects/access-lens', '/projects/forma-ui', '/projects/stayflow', '/projects/canvas-studio', '/projects/classflow', '/projects/campaign-lab', '/projects/fleetops', '/projects/commerce-admin', '/projects/rateflow', '/projects/trip-canvas', '/projects/reviewdesk', ...projects.map(item => '/projects/fe/' + item.slug)];
let checked = 0;
for (const url of paths) {
  const html = fs.readFileSync(fileFor(url), 'utf8');
  const breadcrumb = html.match(/<nav aria-label="현재 위치"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.equal(Boolean(breadcrumb), url !== '/', '현재 위치 표시 오류 ' + url);
  if (url.startsWith('/projects/') && !['/projects/fe', '/projects/publish', '/projects/personal'].includes(url)) {
    const overview = html.match(/<dl class="case-overview"[^>]*>([\s\S]*?)<\/dl>/)?.[1];
    assert.ok(overview, '문제 해결 과정 누락 ' + url);
    assert.deepEqual([...overview.matchAll(/<dt>(.*?)<\/dt>/g)].map(x => x[1]), ['문제','판단','구현','성과'], url);
    const project = projects.find(p => '/projects/fe/' + p.slug === url);
    if (!project) {
      assert.ok(html.includes('개인 프로젝트 · 2026.12 공개 ·'), url + ' 공개 시점 누락');
      const index = breadcrumb.indexOf('href="' + prefix + '/projects"');
      const list = breadcrumb.indexOf('href="' + prefix + '/projects/personal#' + url.split('/').pop() + '"');
      assert.ok(index >= 0 && index < list && list < breadcrumb.indexOf('aria-current="page"'), '개인 프로젝트 경로 순서 오류 ' + url);
    }
    if (project) {
      const header = html.slice(html.indexOf('class="case-heading"'), html.indexOf('class="case-overview"'));
      assert.ok([project.company, project.period, '프론트엔드 개발', project.scope].every(s => header.includes(s)), '담당 정보 누락 ' + url);
      assert.equal(header.includes('<dt>협업</dt>'), Boolean(project.collaboration), url);
      if (project.collaboration) assert.ok(header.includes(project.collaboration), url);
      if (project.jointTask) assert.ok(header.includes(project.jointTask), '협업 범위 누락 ' + url);
      assert.ok(header.includes('href="#troubleshooting"') && header.includes('href="#stack"'), url);
      const content = overview.replace(/<[^>]+>/g, '');
      for (const key of ['problem','decision','action','effect']) assert.ok(content.includes(project.caseStudy[key]), url + ' ' + key);
      const visible = html.slice(html.indexOf('id="troubleshooting"'), html.indexOf('<details'));
      for (const {title, reason} of project.caseStudy.decisions) {
        assert.ok(visible.includes(title) && visible.includes(reason), '기술 선택 근거가 접혀 있거나 누락됨 ' + url);
      }
      const { scenario } = project.caseStudy;
      assert.equal(visible.includes('class="case-scenario"'), Boolean(scenario), url);
      if (scenario) {
        assert.ok(visible.includes(`<h3 id="scenario">${scenario.title}</h3>`), url);
        assert.ok(visible.includes('<dl aria-labelledby="scenario">'), url);
        for (const {condition, response} of scenario.examples) {
          assert.ok(visible.includes(`<dt>${condition}</dt><dd>${response}</dd>`), '조건과 실제 동작 연결 누락 ' + url);
        }
      }
      assert.ok(html.includes('구현 중 해결한 문제') && html.includes('세부 구현과 적용 범위'), url);
      assert.equal(header.includes('href="#gallery"'), Boolean(project.detailGallery?.length), url);
      for (const image of project.detailGallery ?? []) assert.ok(html.includes(image.alt + ' 크게 보기'), image.src);
      const related = html.match(/<div class="case-related">([\s\S]*?)<\/div>/)?.[1] ?? '';
      const destinations = [...related.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
      assert.equal(new Set(destinations).size, 2, url);
      for (const href of destinations) assert.ok(projects.some(p => p.area === project.area && p.slug !== project.slug && href === prefix + '/projects/fe/' + p.slug), href);
    }
  }
  if (url === '/projects/fe') {
    assert.ok(!html.includes('id="personal-activity"') && !html.includes('class="personal-project'));
    const cards = [...html.matchAll(/<article class="work">([\s\S]*?)<\/article>/g)];
    assert.equal(cards.length, projects.length);
    for (const item of projects) {
      const card = cards.find(m => m[1].includes('href="' + prefix + '/projects/fe/' + item.slug + '"'))?.[1];
      assert.ok(card, item.slug);
      verifyWorkCard(card, item, false);
    }
  }
  if (url === '/' || url === '/projects/personal') {
    const activity = html.indexOf('id="personal-activity"');
    const released = html.indexOf('dateTime="2026-12"');
    const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, '');
    assert.equal(visible.match(/2026\.12 공개/g)?.length, 1, url);
    assert.ok(released > 0 && activity > released, url);
    for (const month of ['09', '10', '11']) {
      const time = html.indexOf('dateTime="2026-' + month + '"');
      assert.ok(activity < time, url + ' 활동 월 누락 ' + month);
    }
    if (url === '/') {
      const order = ['profile', 'careers', 'selected-work', 'other-work', 'skills', 'personal-projects', 'personal-activity'];
      let previous = -1;
      for (const id of order) {
        const index = html.indexOf('id="' + id + '"');
        assert.ok(index > previous, '홈 섹션 순서 오류 ' + id);
        previous = index;
      }
      const profile = html.slice(html.indexOf('id="profile"'), html.indexOf('id="careers"'));
      assert.ok(profile.includes('href="#careers"') && profile.includes('href="#projects"'));
      assert.equal(profile.split('href="' + prefix + '/projects/fe/').length - 1, 3);
      assert.ok(!profile.includes('개인 프로젝트'));
      const careers = html.slice(html.indexOf('id="careers"'), html.indexOf('id="selected-work"'));
      for (const [index, item] of readData('careers').entries()) {
        assert.ok(careers.includes(item.company) && careers.includes(item.period));
        assert.equal(careers.indexOf(item.company) < careers.indexOf('<details'), index < 2);
        if (index < 2) assert.ok(careers.includes(item.highlight));
      }
      const picks = html.slice(html.indexOf('id="personal-projects"'), activity);
      assert.ok(picks.includes('href="' + prefix + '/projects/personal"'));
      assert.deepEqual([...picks.matchAll(/<article id="([^"]+)"/g)].map(match => match[1]),
        ['commerce-admin', 'reviewdesk', 'forma-ui']);
      assert.ok(!html.includes('class="personal-project"'));
    } else {
      assert.equal(html.match(/class="personal-project(?: |")/g)?.length, 15);
      assert.ok(released < html.indexOf('class="personal-project'));
      assert.ok(!html.includes('<article class="work">'));
      const shortcuts = html.match(/<nav aria-label="개인 프로젝트 바로가기"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
      assert.equal(shortcuts?.match(/<a href="#[^"]+"[^>]*>/g)?.length, 15);
      for (const path of paths.filter(item => /^\/projects\/[^/]+$/.test(item) && !['/projects/fe', '/projects/publish', '/projects/personal'].includes(item))) {
        const slug = path.split('/').pop();
        assert.ok(shortcuts.includes('href="#' + slug + '"'), path);
        assert.ok(html.includes('<article id="' + slug + '"'), path);
        assert.ok(html.includes('href="' + prefix + path + '"'), path);
      }
    }
  }
  if (url === '/projects/personal' || url === '/projects/traceview') {
    const detail = url === '/projects/traceview';
    const repo = 'https://github.com/starzzangna/traceview';
    const links = [repo, 'https://starzzangna.github.io/traceview/', prefix + (detail ? '/projects/personal#traceview' : '/projects/traceview')];
    const text = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, '');
    const src = '/images/traceview/desktop.png';
    assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    assert.ok(html.includes('src="' + prefix + src + '"') || html.includes('url=' + encodeURIComponent(prefix + src)), src);
    assert.ok(text.includes('합성 요청 5만 건 파싱·분석 68.02ms'));
    if (detail) {
      links.push(prefix + src);
      assert.equal(html.match(/<button [^>]*disabled=""[^>]*aria-pressed="(?:true|false)"[^>]*>변경 (?:전|후)<\/button>/g)?.length, 2, '초기 로딩 중 비교 버튼 상태');
      for (const file of ['src/domain.ts', 'src/reader.ts', 'src/main.tsx', 'tests/app.spec.ts', 'docs/benchmark.json', 'scripts/benchmark.mjs']) {
        links.push(repo + '/blob/0ee561d298efe3066807a9c785146068e34c0c96/' + file);
      }
      for (const term of ['Web Worker', '변경 전', '변경 후', '327.42', 'HTTP 503', '전체 요청 비교', '389.95 ms', '161.61 ms', '76.61 ms', '8.53 KB', '7.51ms', '7회', '렌더링', '15초', '재시도']) assert.ok(text.includes(term), term);
    }
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + ' 링크 누락 ' + link);
  }
  if (url === '/projects/personal' || url === '/projects/flagdeck') {
    const detail = url === '/projects/flagdeck';
    const repo = 'https://github.com/starzzangna/flagdeck';
    const links = [repo, 'https://starzzangna.github.io/flagdeck/', prefix + (detail ? '/projects/personal#flagdeck' : '/projects/flagdeck')];
    const text = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, '');
    assert.ok(text.includes('반복 판정 연산 시간 97.4% 단축'));
    const src = '/images/flagdeck/desktop.png';
    assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    assert.ok(html.includes('src="' + prefix + src + '"') || html.includes('url=' + encodeURIComponent(prefix + src)), src);
    if (detail) {
      links.push(prefix + src);
      for (const file of ['src/domain.ts', 'src/store.ts', 'tests/app.spec.ts', 'docs/benchmark.json', 'scripts/benchmark.mjs']) {
        links.push(repo + '/blob/3fea0db87f06c5c4a1e3e52c9a56523366ce2d69/' + file);
      }
      for (const term of ['57.61%', '194.380ms', '5.047ms', '101단계', '9회', '렌더링', 'IndexedDB', 'v5로 복원']) assert.ok(text.includes(term), term);
    }
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + ' 링크 누락 ' + link);
  }
  if (url === '/projects/personal' || url === '/projects/access-lens') {
    const repo = 'https://github.com/starzzangna/access-lens';
    const detail = url === '/projects/access-lens';
    const links = [repo, 'https://starzzangna.github.io/access-lens/', prefix + (detail ? '/projects/personal#access-lens' : '/projects/access-lens')];
    const text = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, '');
    assert.ok(text.includes('숙소 예제의 자동 검출 오류 4건 → 0건'));
    if (detail) {
      links.push(prefix + '/images/access-lens/demo.png');
      for (const file of ['scripts/worker.js', 'tests/extension.spec.ts', 'src/model.ts', 'docs/verification.md']) {
        links.push(repo + '/blob/4564fed2041a7b4e6b9dec525e73a658d3dc182b/' + file);
      }
      for (const term of ['activeTab', 'chrome.action.onClicked', 'axe-core', '규칙 ID', '판정 보류', '16가지', '수동 검토']) assert.ok(text.includes(term), term);
    }
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + ' 링크 누락 ' + link);
    for (const file of detail ? ['demo.png', 'panel.png', 'compare.png'] : ['demo.png']) {
      const src = '/images/access-lens/' + file;
      assert.ok(html.includes('src="' + prefix + src + '"') || html.includes('url=' + encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  if (url === '/projects/personal' || url === '/projects/trip-canvas') {
    const repo = 'https://github.com/starzzangna/trip-canvas';
    const detail = url === '/projects/trip-canvas';
    const expected = [repo, 'https://starzzangna.github.io/trip-canvas/', prefix + (detail ? '/projects/personal#trip-canvas' : '/projects/trip-canvas')];
    const text = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, '');
    assert.ok(text.includes('MapLibre 요청 1건 → 0건'));
    if (detail) {
      expected.push(prefix + '/images/trip-canvas/desktop.png', prefix + '/projects/stayflow', prefix + '/projects/rateflow');
      for (const file of ['docs/before-prefetch-fix.json', 'docs/benchmark.json', 'docs/performance.md', 'domain/trip.ts', 'tests/trip.spec.ts']) {
        expected.push(repo + '/blob/c9daef0680b81dbdad859fa92168680e1fb702ee/' + file);
      }
      for (const term of ['Vue 3', 'Nuxt 4', '자정 초과', '사본', '1,057,305바이트', '390×844', '98,000원']) assert.ok(text.includes(term), term);
    }
    for (const link of expected) assert.ok(html.includes('href="' + link + '"'), url + ' 링크 누락 ' + link);
    for (const file of detail ? ['desktop.png', 'mobile.png'] : ['desktop.png']) {
      const src = '/images/trip-canvas/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  if (url === '/projects/personal' || url === '/projects/rateflow') {
    const repo = 'https://github.com/starzzangna/rateflow';
    const detail = url === '/projects/rateflow';
    const expected = [repo, 'https://starzzangna.github.io/rateflow/', prefix + (detail ? '/projects/personal#rateflow' : '/projects/rateflow')];
    if (detail) {
      expected.push(prefix + '/images/rateflow/rates.png');
      for (const file of ['docs/benchmark.json', 'docs/performance.md', 'shared/transition.ts', 'tests/workflow.spec.ts']) {
        expected.push(repo + '/blob/3fe712fbaa1c8f025a33caab1344d010e61e1098/' + file);
      }
      for (const term of ['59,120건', '59,121건', '70만 셀', '196,000원', 'IndexedDB', 'Web Worker']) {
        assert.ok(html.replace(/<[^>]+>/g, '').includes(term), term);
      }
    }
    for (const link of expected) assert.ok(html.includes('href="' + link + '"'), url + ' 링크 누락 ' + link);
    assert.ok(html.includes('1.864초'));
    for (const file of detail ? ['rates.png', 'approval.png'] : ['rates.png']) {
      const src = '/images/rateflow/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  if (url === '/projects/stayflow' || url === '/projects/commerce-admin') {
    const destination = url === '/projects/stayflow' ? 'commerce-admin' : 'stayflow';
    const target = 'href="' + prefix + '/projects/' + destination + '"';
    assert.ok(html.match(/<a [^>]*data-portfolio-document[^>]*>/g)?.some(tag => tag.includes(target)), target);
  }
  if (['/projects/personal', '/projects/commerce-admin'].includes(url)) {
    const detail = url === '/projects/commerce-admin';
    const repo = 'https://github.com/starzzangna/commerce-admin';
    const links = [repo, 'https://starzzangna.github.io/commerce-admin/', prefix + (detail ? '/#commerce-admin' : '/projects/commerce-admin')];
    const text = html.replace(/<[^>]+>/g, '');
    assert.ok(text.includes('88.1%'));
    if (detail) {
      links.push(prefix + '/projects/stayflow');
      for (const file of ['docs/validation.md', 'scripts/bench.ts', 'shared/store.ts', 'tests/workflow.spec.ts']) {
        links.push(repo + '/blob/e1f20946b20d0853b48565de4e330e9836d70f8b/' + file);
      }
      for (const term of ['129,000원', '실패 1건만 재시도', '98.9%']) assert.ok(text.includes(term), term);
    } else {
      assert.equal(html.match(/<article id="commerce-admin"/g)?.length, 1);
      assert.ok(html.indexOf('id="commerce-admin"') < html.indexOf('id="stayflow"'));
    }
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 Commerce Admin 링크 누락 ' + link);
    for (const file of detail ? ['orders.png', 'retry.png'] : ['orders.png']) {
      const src = '/images/commerce-admin/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  if (['/projects/personal', '/projects/reviewdesk'].includes(url)) {
    const detail = url === '/projects/reviewdesk';
    const repo = 'https://github.com/starzzangna/reviewdesk';
    const links = [repo, 'https://starzzangna.github.io/reviewdesk/', prefix + (detail ? '/#reviewdesk' : '/projects/reviewdesk')];
    if (detail) {
      for (const file of ['docs/evaluation.json', 'scripts/evaluate.ts', 'shared/analysis.ts', 'src/Detail.tsx', 'tests/ui.spec.ts']) {
        links.push(repo + '/blob/2b83ca28aab491542698aa5dbdb1fed547ed367b/' + file);
      }
      for (const term of ['평가 27번', '승인 확정', '재검토', '저장에 실패']) assert.ok(html.includes(term), term);
    } else {
      assert.equal(html.match(/<article id="reviewdesk"/g)?.length, 1);
    }
    const text = html.replace(/<[^>]+>/g, '');
    for (const term of ['모의 장애 150건', '합성 리뷰 30건', '오류 5종', '외부 AI']) assert.ok(text.includes(term), term);
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 ReviewDesk 링크 누락 ' + link);
    for (const file of detail ? ['inbox.png', 'detail.png'] : ['inbox.png']) {
      const src = '/images/reviewdesk/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  if (['/projects/personal', '/projects/fleetops'].includes(url)) {
    const detail = url === '/projects/fleetops';
    const repo = 'https://github.com/starzzangna/fleetops';
    const links = [repo, 'https://fleetops-starzzangna.onrender.com/', prefix + (detail ? '/projects/personal#fleetops' : '/projects/fleetops')];
    if (detail) {
      for (const file of ['docs/sql-results.json', 'scripts/bench.ts', 'server/store.ts', 'shared/stream.ts', 'tests/live.spec.ts']) {
        links.push(repo + '/blob/ccf3493cc90f6587dcd1ad30b224e7f58b51d9e6/' + file);
      }
      for (const term of ['4.6138ms', '0.0191ms', '36건', '409', '#1310']) assert.ok(html.includes(term), term);
    } else {
      assert.equal(html.match(/<article id="fleetops"/g)?.length, 1);
    }
    for (const term of ['3.7393ms', '0.0179ms', '로컬 메모리 SQLite', 'WebSocket', '51회']) assert.ok(html.includes(term), term);
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 FleetOps 링크 누락 ' + link);
    for (const file of detail ? ['dashboard.png', 'history.png'] : ['dashboard.png']) {
      const src = '/images/fleetops/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  if (['/projects/personal', '/projects/campaign-lab'].includes(url)) {
    const repo = 'https://github.com/starzzangna/campaign-lab';
    const detail = url === '/projects/campaign-lab';
    const links = [repo, 'https://starzzangna.github.io/campaign-lab/', prefix + (detail ? '/projects/personal#campaign-lab' : '/projects/campaign-lab')];
    if (detail) {
      for (const file of ['docs/measurements.json', 'scripts/measure.mjs', 'src/components/Campaign.vue', 'src/campaign.css', 'tests/editor.spec.ts']) {
        links.push(repo + '/blob/555063dcd8e7989d97586dd6ea0d0ac0a28cba43/' + file);
      }
      for (const text of ['570,870', '79,300', '2,348', '1,380', 'Morrow', 'Nuage', '620px']) assert.ok(html.includes(text), text);
    } else {
      assert.equal(html.match(/<article id="campaign-lab"/g)?.length, 1);
    }
    for (const text of ['86.1%', '41.2%', 'Vue 3', '로컬', '4Mbps']) assert.ok(html.includes(text), text);
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 Campaign Lab 링크 누락 ' + link);
    for (const file of ['morrow-1440', 'nuage-1440', 'morrow-390', 'nuage-390']) {
      const src = '/images/campaign-lab/' + file + '.webp';
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
      if (file === 'morrow-1440' || (detail && file === 'morrow-390')) {
        assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      }
    }
  }
  if (['/projects/personal', '/projects/classflow'].includes(url)) {
    const repo = 'https://github.com/starzzangna/classflow';
    const detail = url === '/projects/classflow';
    const links = [repo, 'https://classflow.starzzangna.chatgpt.site/', prefix + (detail ? '/projects/personal#classflow' : '/projects/classflow')];
    if (detail) {
      for (const file of ['src/media.ts', 'src/useClass.ts', 'shared/room.ts', 'tests/recovery.spec.ts', 'tests/class.spec.ts']) {
        links.push(repo + '/blob/e0160ae6cb5c9cbf6043010ea682a91a07a9afaf/' + file);
      }
      for (const term of ['16,380', '2,940', 'replaceTrack', '출석', 'D1']) assert.ok(html.includes(term), term);
    } else {
      assert.equal(html.match(/<article id="classflow"/g)?.length, 1);
    }
    for (const term of ['82.1%', '로컬', '30회', 'WebRTC', '복귀 키']) assert.ok(html.includes(term), term);
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 ClassFlow 링크 누락 ' + link);
    for (const file of detail ? ['lesson.webp', 'attendance.webp'] : ['lesson.webp']) {
      const src = '/images/classflow/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  if (['/projects/personal', '/projects/canvas-studio'].includes(url)) {
    const repo = 'https://github.com/starzzangna/canvas-studio';
    const links = [repo, 'https://starzzangna.github.io/canvas-studio/'];
    const files = ['edited.webp'];
    if (url === '/projects/canvas-studio') {
      links.push(prefix + '/projects/personal#canvas-studio', prefix + '/projects/forma-ui', repo + '/actions/runs/50275595370');
      files.push('conflict.webp', 'layers.webp', 'export.webp');
      for (const proof of ['60건', '1단계', '22건 통과', '위반 0건', 'IndexedDB', '9종']) assert.ok(html.includes(proof), proof);
    } else {
      links.push(prefix + '/projects/canvas-studio');
      assert.equal(html.match(/<article id="canvas-studio"/g)?.length, 1);
    }
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 Canvas Studio 링크 누락 ' + link);
    for (const file of files) {
      const src = '/images/canvas-studio/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  if (['/projects/personal', '/projects/stayflow'].includes(url)) {
    const repo = 'https://github.com/starzzangna/stayflow';
    const links = [repo, 'https://starzzangna.github.io/stayflow/'];
    const files = ['desktop.webp'];
    if (url === '/projects/stayflow') {
      for (const file of ['docs/verification.md', 'tests/recovery.spec.ts', 'docs/image-samples.json']) {
        links.push(repo + '/blob/main/' + file);
      }
      files.push('compare.webp', 'recover.webp');
      assert.ok(html.includes('60.3%') && html.includes('IndexedDB'));
    } else {
      links.push(prefix + '/projects/stayflow');
      assert.equal(html.match(/<article id="stayflow"/g)?.length, 1);
    }
    assert.ok(html.includes('76.4%'));
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 StayFlow 링크 누락 ' + link);
    for (const file of files) {
      const src = '/images/stayflow/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  if (['/projects/personal', '/projects/forma-ui'].includes(url)) {
    const repo = 'https://github.com/starzzangna/forma-ui';
    const demo = 'https://starzzangna.github.io/forma-ui/';
    const links = [repo, demo, demo + 'storybook/index.html'];
    const files = ['stayflow.webp'];
    if (url === '/projects/forma-ui') {
      links.push(demo + '#examples', repo + '/blob/main/tests/forma.spec.ts', repo + '/blob/main/docs/accessibility.md', repo + '/actions/runs/50252030397');
      files.push('canvas.webp', 'retry.webp');
    } else {
      links.push(prefix + '/projects/forma-ui');
      assert.equal(html.match(/<article id="forma-ui"/g)?.length, 1);
    }
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 Forma UI 링크 누락 ' + link);
    for (const file of files) {
      const src = '/images/forma-ui/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  const detail = '/projects/gittrend-studio';
  if (['/projects/personal', detail].includes(url)) {
    const repo = 'https://github.com/starzzangna/gittrend-studio';
    const demo = 'https://starzzangna.github.io/gittrend-studio/';
    const links = [repo, demo, 'https://starzzangna.github.io/starzzangna/gittrend-studio/'];
    const images = ['desktop.png'];
    if (url === detail) {
      images.push('compare.png', 'mobile-compare.png');
      links.push(repo + '/actions/runs/50026677954', repo + '/blob/main/tests/studio.spec.ts',
        repo + '/blob/main/docs/architecture.md',
        repo + '/blob/d7efb868569768fb0532a77d6808486f2b065de9/scripts/measure.ts',
        repo + '/blob/d7efb868569768fb0532a77d6808486f2b065de9/docs/verification.md',
        demo + '?week=2026-12-14&v=691b0aceb439ce17&base=84223509e52c7145&pick=mksglu%2Fcontext-mode%2CRinDig%2Ficm-architect&compare=1');
    } else links.push(prefix + detail);
    for (const text of ['76.9', '212,079 B', '49,036 B', '압축 전']) assert.ok(html.includes(text), url + ' 근거 누락 ' + text);
    for (const link of links) {
      assert.ok(html.includes('href="' + link.replaceAll('&', '&amp;') + '"'), url + '에서 GitTrend Studio 링크 누락 ' + link);
    }
    for (const file of images) {
      const src = '/images/gittrend-studio/' + file;
      assert.ok(html.includes('src="' + prefix + src + '"') || html.includes('url=' + encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src + ' 누락');
    }
  }
  if (['/projects/personal', '/projects/relay'].includes(url)) {
    const repo = 'https://github.com/starzzangna/relay-deploy-monitor';
    const links = [repo, 'https://relay-deploy-monitor.starzzangna.chatgpt.site/', 'https://starzzangna.github.io/starzzangna/relay/'];
    if (url === '/projects/relay') {
      for (const file of ['docs/architecture.md', 'tests/dashboard.spec.ts', 'docs/benchmark.json']) {
        links.push(repo + '/blob/main/' + file);
      }
    } else {
      links.push(prefix + '/projects/relay');
    }
    for (const link of links) {
      assert.ok(html.includes('href="' + link + '"'), url + '에서 Relay 링크 누락 ' + link);
    }
    for (const file of url === '/projects/relay' ? ['dashboard.png', 'mobile.png'] : ['dashboard.png']) {
      const src = '/images/relay/' + file;
      assert.ok(html.includes('src="' + prefix + src + '"') || html.includes('url=' + encodeURIComponent(prefix + src)), url + ' 이미지 경로 오류 ' + src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src + ' 누락');
    }
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)) {
    if (url === '/projects/traceview' && href === prefix + '/images/traceview/desktop.png') continue;
    if (url === '/projects/flagdeck' && href === prefix + '/images/flagdeck/desktop.png') continue;
    if (url === '/projects/access-lens' && href === prefix + '/images/access-lens/demo.png') continue;
    if (url === '/projects/trip-canvas' && href === prefix + '/images/trip-canvas/desktop.png') continue;
    if (url === '/projects/rateflow' && href === prefix + '/images/rateflow/rates.png') continue;
    if (!/^[/#]/.test(href) || href.startsWith('//')) continue;
    const [address, anchor] = href.split('#');
    const [pathname, query] = address.split('?');
    if (query) assert.match(query, /^focus=(platform|commerce|publishing)$/);
    if (pathname) assert.ok(pathname.startsWith(prefix + '/'), href);
    const target = pathname ? pathname.slice(prefix.length).replace(/\/$/, '') || '/' : url;
    assert.ok(paths.includes(target), url + ' → ' + href);
    if (anchor) assert.ok(fs.readFileSync(fileFor(target), 'utf8').includes('id="' + anchor + '"'), href);
    checked++;
  }
}
// 담당과 판단, 성과를 시각 자료보다 먼저 읽을 수 있어야 한다.
function verifyWorkCard(html, item, preview) {
  const summary = item.spotlight ?? item.serviceCase;
  const parts = [item.period, summary?.name ?? item.title, '<dt>담당</dt>', item.scope,
    '<dt>기술적 판단</dt>', item.cardDecision, '<dt>성과</dt>', summary?.result ?? item.caseStudy.effect,
    'aria-label="사용 기술"'];
  let last = -1;
  for (const text of parts) {
    const pos = html.indexOf(text, last + 1);
    assert.ok(pos > last, item.slug + ' 카드 순서 또는 내용 오류 ' + text);
    last = pos;
  }
  assert.equal(html.match(/<li>/g)?.length, Math.min(4, item.skills.length), item.slug);
  assert.equal(html.includes('<img '), preview, item.slug);
  if (preview) {
    const image = prefix + item.spotlight.preview;
    assert.ok(html.indexOf('<img ') > last, item.slug);
    assert.ok(html.includes('src="' + image + '"') || html.includes('url=' + encodeURIComponent(image)), item.slug + ' 미리보기 경로 오류');
    assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), item.spotlight.preview)), item.slug);
  }
}
const cards = [...home.matchAll(/<article class="work">([\s\S]*?)<\/article>/g)];
const featured = readData('featuredFeProjectSlugs');
assert.equal(cards.length, featured.length);
featured.forEach((slug, index) => {
  const html = cards[index][1];
  assert.ok(html.includes('href="' + prefix + '/projects/fe/' + slug + '"'), slug);
  verifyWorkCard(html, projects.find(item => item.slug === slug), index < 3);
});
for (const key of Object.keys(readData('focusSelections'))) {
  assert.ok(home.includes('href="' + prefix + '/?focus=' + key + '"'));
}
for (const item of projects.filter(item => item.spotlight)) {
  if (featured.includes(item.slug)) assert.ok(home.includes(item.spotlight.result));
  assert.ok(!fs.readFileSync(fileFor('/projects/fe/' + item.slug), 'utf8').includes('class="case-lead"'), '카드 성과가 별도 제목으로 반복됩니다.');
  assert.ok(fs.readFileSync(fileFor('/projects/fe/' + item.slug), 'utf8').includes('href="#troubleshooting"'));
}
console.log('초기 HTML ' + paths.length + '개, 내부 링크 ' + checked + '개 검증 통과 (' + (prefix || '/') + ')');
