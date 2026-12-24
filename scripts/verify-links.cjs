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
const paths = ['/', '/projects', '/projects/fe', '/projects/publish', '/projects/relay', '/projects/gittrend-studio',
  '/projects/forma-ui', '/projects/stayflow', '/projects/canvas-studio', '/projects/classflow', '/projects/campaign-lab', '/projects/fleetops', '/projects/commerce-admin', '/projects/reviewdesk', ...projects.map(item => '/projects/fe/' + item.slug)];
let checked = 0;
for (const url of paths) {
  const html = fs.readFileSync(fileFor(url), 'utf8');
  if (url.startsWith('/projects/') && !['/projects/fe', '/projects/publish'].includes(url)) {
    const overview = html.match(/<dl class="case-overview"[^>]*>([\s\S]*?)<\/dl>/)?.[1];
    assert.ok(overview, '문제 해결 과정 누락 ' + url);
    assert.deepEqual([...overview.matchAll(/<dt>(.*?)<\/dt>/g)].map(x => x[1]), ['문제','판단','구현','성과'], url);
    const project = projects.find(p => '/projects/fe/' + p.slug === url);
    if (!project) assert.ok(html.includes('개인 프로젝트 · 2026.12 공개 ·'), url + ' 공개 시점 누락');
    if (project) {
      assert.ok(html.includes(project.scope) && html.includes(project.teamSize), '담당·협업 누락 ' + url);
      const content = overview.replace(/<[^>]+>/g, '');
      for (const key of ['problem','decision','action','effect']) assert.ok(content.includes(project.caseStudy[key]), url + ' ' + key);
      assert.ok(html.includes('<summary>기술 선택과 이유</summary>') && html.includes('href="#troubleshooting"'), url);
      if (project.detailGallery?.length) assert.ok(html.includes('href="#gallery"'), url);
    }
  }
  if (url === '/' || url === '/projects/fe') {
    const activity = html.indexOf('id="personal-activity"');
    const released = html.indexOf('dateTime="2026-12"');
    const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, '');
    assert.equal(visible.match(/2026\.12 공개/g)?.length, 1, url);
    const work = html.lastIndexOf('href="' + prefix + '/projects/fe/');
    assert.ok(activity > 0 && released > 0 && work > 0 && work < activity && work < released, url);
    for (const month of ['09', '10', '11']) {
      const time = html.indexOf('dateTime="2026-' + month + '"');
      assert.ok(activity < time && (url === '/' ? released < activity : time < released), url + ' 활동 월 누락 ' + month);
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
      assert.ok(picks.includes('href="' + prefix + '/projects/fe#personal-projects"'));
      assert.deepEqual([...picks.matchAll(/<article id="([^"]+)"/g)].map(match => match[1]),
        ['commerce-admin', 'reviewdesk', 'forma-ui']);
      assert.ok(!html.includes('class="personal-project"'));
    } else {
      assert.equal(html.match(/class="personal-project(?: |")/g)?.length, 10);
      assert.ok(released < html.indexOf('class="personal-project'));
      for (const path of paths.filter(item => /^\/projects\/[^/]+$/.test(item) && !['/projects/fe', '/projects/publish'].includes(item))) {
        assert.ok(html.includes('<article id="' + path.split('/').pop() + '"'), path);
        assert.ok(html.includes('href="' + prefix + path + '"'), path);
      }
    }
  }
  if (url === '/projects/stayflow' || url === '/projects/commerce-admin') {
    const destination = url === '/projects/stayflow' ? 'commerce-admin' : 'stayflow';
    const target = 'href="' + prefix + '/projects/' + destination + '"';
    assert.ok(html.match(/<a [^>]*data-portfolio-document[^>]*>/g)?.some(tag => tag.includes(target)), target);
  }
  if (['/projects/fe', '/projects/commerce-admin'].includes(url)) {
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
      assert.ok(html.indexOf('id="commerce-admin"') > html.lastIndexOf('href="' + prefix + '/projects/fe/'));
      assert.ok(html.indexOf('id="commerce-admin"') < html.indexOf('id="stayflow"'));
    }
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 Commerce Admin 링크 누락 ' + link);
    for (const file of detail ? ['orders.png', 'retry.png'] : ['orders.png']) {
      const src = '/images/commerce-admin/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  if (['/projects/fe', '/projects/reviewdesk'].includes(url)) {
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
      assert.ok(html.indexOf('id="reviewdesk"') > html.lastIndexOf('href="' + prefix + '/projects/fe/'));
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
  if (['/projects/fe', '/projects/fleetops'].includes(url)) {
    const detail = url === '/projects/fleetops';
    const repo = 'https://github.com/starzzangna/fleetops';
    const links = [repo, 'https://fleetops-starzzangna.onrender.com/', prefix + (detail ? '/projects/fe#fleetops' : '/projects/fleetops')];
    if (detail) {
      for (const file of ['docs/sql-results.json', 'scripts/bench.ts', 'server/store.ts', 'shared/stream.ts', 'tests/live.spec.ts']) {
        links.push(repo + '/blob/ccf3493cc90f6587dcd1ad30b224e7f58b51d9e6/' + file);
      }
      for (const term of ['4.6138ms', '0.0191ms', '36건', '409', '#1310']) assert.ok(html.includes(term), term);
    } else {
      assert.equal(html.match(/<article id="fleetops"/g)?.length, 1);
      assert.ok(html.indexOf('id="fleetops"') > html.lastIndexOf('href="' + prefix + '/projects/fe/'));
    }
    for (const term of ['3.7393ms', '0.0179ms', '로컬 메모리 SQLite', 'WebSocket', '51회']) assert.ok(html.includes(term), term);
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 FleetOps 링크 누락 ' + link);
    for (const file of detail ? ['dashboard.png', 'history.png'] : ['dashboard.png']) {
      const src = '/images/fleetops/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  if (['/projects/fe', '/projects/campaign-lab'].includes(url)) {
    const repo = 'https://github.com/starzzangna/campaign-lab';
    const detail = url === '/projects/campaign-lab';
    const links = [repo, 'https://starzzangna.github.io/campaign-lab/', prefix + (detail ? '/projects/fe#campaign-lab' : '/projects/campaign-lab')];
    if (detail) {
      for (const file of ['docs/measurements.json', 'scripts/measure.mjs', 'src/components/Campaign.vue', 'src/campaign.css', 'tests/editor.spec.ts']) {
        links.push(repo + '/blob/555063dcd8e7989d97586dd6ea0d0ac0a28cba43/' + file);
      }
      for (const text of ['570,870', '79,300', '2,348', '1,380', 'Morrow', 'Nuage', '620px']) assert.ok(html.includes(text), text);
    } else {
      assert.equal(html.match(/<article id="campaign-lab"/g)?.length, 1);
      assert.ok(html.indexOf('id="campaign-lab"') > html.lastIndexOf('href="' + prefix + '/projects/fe/'));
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
  if (['/projects/fe', '/projects/classflow'].includes(url)) {
    const repo = 'https://github.com/starzzangna/classflow';
    const detail = url === '/projects/classflow';
    const links = [repo, 'https://classflow.starzzangna.chatgpt.site/', prefix + (detail ? '/projects/fe#classflow' : '/projects/classflow')];
    if (detail) {
      for (const file of ['src/media.ts', 'src/useClass.ts', 'shared/room.ts', 'tests/recovery.spec.ts', 'tests/class.spec.ts']) {
        links.push(repo + '/blob/e0160ae6cb5c9cbf6043010ea682a91a07a9afaf/' + file);
      }
      for (const term of ['16,380', '2,940', 'replaceTrack', '출석', 'D1']) assert.ok(html.includes(term), term);
    } else {
      assert.equal(html.match(/<article id="classflow"/g)?.length, 1);
      assert.ok(html.indexOf('id="classflow"') > html.lastIndexOf('href="' + prefix + '/projects/fe/'));
    }
    for (const term of ['82.1%', '로컬', '30회', 'WebRTC', '복귀 키']) assert.ok(html.includes(term), term);
    for (const link of links) assert.ok(html.includes('href="' + link + '"'), url + '에서 ClassFlow 링크 누락 ' + link);
    for (const file of detail ? ['lesson.webp', 'attendance.webp'] : ['lesson.webp']) {
      const src = '/images/classflow/' + file;
      assert.ok(html.includes(prefix + src) || html.includes(encodeURIComponent(prefix + src)), src);
      assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), src)), src);
    }
  }
  if (['/projects/fe', '/projects/canvas-studio'].includes(url)) {
    const repo = 'https://github.com/starzzangna/canvas-studio';
    const links = [repo, 'https://starzzangna.github.io/canvas-studio/'];
    const files = ['edited.webp'];
    if (url === '/projects/canvas-studio') {
      links.push(prefix + '/projects/fe#canvas-studio', prefix + '/projects/forma-ui', repo + '/actions/runs/50275595370');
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
  if (['/projects/fe', '/projects/stayflow'].includes(url)) {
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
  if (['/projects/fe', '/projects/forma-ui'].includes(url)) {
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
  if (['/projects/fe', detail].includes(url)) {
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
  if (['/projects/fe', '/projects/relay'].includes(url)) {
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
assert.ok(!home.includes('aria-label="Breadcrumb"'), '홈에 불필요한 경로가 노출됩니다.');
// 성과 링크만 있고 카드가 빠진 경우도 잡도록 두 섹션의 실제 카드 순서와 내용을 대조한다.
const cards = [...home.matchAll(/<article\b[^>]*class="work\b([^"]*)"[^>]*>([\s\S]*?)<\/article>/g)];
const featured = readData('featuredFeProjectSlugs');
assert.equal(cards.length, featured.length);
featured.forEach((slug, index) => {
  const [, classes, html] = cards[index];
  const { period, serviceCase, spotlight, scope } = projects.find(item => item.slug === slug);
  const summary = index < 3 ? spotlight : serviceCase ?? spotlight;
  assert.equal(classes.includes('service-case'), index >= 3, slug);
  assert.ok(html.includes('href="' + prefix + '/projects/fe/' + slug + '"'), slug);
  for (const text of [period, scope, summary.name, summary.result, summary.problem, summary.solution]) {
    assert.ok(html.includes(text), slug + ' 카드 내용 누락');
  }
  if (index < 3) {
    const image = prefix + spotlight.preview;
    assert.ok(html.includes('src="' + image + '"') || html.includes('url=' + encodeURIComponent(image)), slug + ' 미리보기 경로 오류');
    assert.ok(fs.existsSync(path.join(pages ? dir : path.join(root, 'public'), spotlight.preview)), slug + ' 이미지 누락');
  }
});
for (const key of Object.keys(readData('focusSelections'))) {
  assert.ok(home.includes('href="' + prefix + '/?focus=' + key + '"'));
}
for (const item of projects.filter(item => item.spotlight)) {
  if (featured.includes(item.slug)) assert.ok(home.includes(item.spotlight.result));
  assert.ok(fs.readFileSync(fileFor('/projects/fe/' + item.slug), 'utf8').includes(item.spotlight.result));
  assert.ok(fs.readFileSync(fileFor('/projects/fe/' + item.slug), 'utf8').includes('href="#troubleshooting"'));
}
console.log('초기 HTML ' + paths.length + '개, 내부 링크 ' + checked + '개 검증 통과 (' + (prefix || '/') + ')');
