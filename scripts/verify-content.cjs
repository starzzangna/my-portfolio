const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');
const { root, readData, resumeMarkdown } = require('./content-data.cjs');
const careers = readData('careers');
const projects = readData('feProjects');
const featuredSlugs = readData('featuredFeProjectSlugs');
assert.equal(featuredSlugs.length, 6, '홈 FE 대표 프로젝트는 6개여야 합니다.');
assert.equal(new Set(featuredSlugs).size, 6);
for (const slug of featuredSlugs) assert.ok(projects.some(project => project.slug === slug), `대표 프로젝트 누락: ${slug}`);
const decisionTitles = new Set();
const areas = Object.keys(readData('workAreas'));
for (const area of areas) assert.ok(projects.filter(p => p.area === area).length >= 3, area);
assert.equal(new Set(projects.map(project => project.slug)).size, projects.length, '상세 경로는 중복될 수 없습니다.');
for (const project of projects) {
  const group = careers[0].responsibilities.find(item => item.title === project.title);
  assert.ok(group, `경력 연결 누락: ${project.slug}`);
  for (const image of project.detailGallery ?? []) {
    assert.ok(image.alt?.trim(), '갤러리 대체 텍스트 누락 ' + image.src);
    assert.ok(fs.existsSync(path.join(root, 'public', image.src)), '갤러리 파일 누락 ' + image.src);
  }
  assert.ok(areas.includes(project.area) && careers[0].company.includes(project.company), project.slug);
  assert.equal(careers[0].responsibilities.filter(g => g.title === project.title).length, 1, project.slug);
  if (project.collaboration !== undefined) assert.ok(project.collaboration.trim(), project.slug);
  assert.ok(project.scope.trim(), '담당 범위 누락 ' + project.slug);
  const overview = ['problem', 'decision', 'action', 'effect'].map(field => project.caseStudy[field]);
  assert.ok(overview.every(text => typeof text === 'string' && text.trim()), '4단계 요약 누락 ' + project.slug);
  assert.equal(new Set(overview).size, 4, '같은 문장을 다른 단계에 재사용 ' + project.slug);
  for (const field of ['decisions', 'implementation', 'results']) {
    assert.ok(project.caseStudy[field].length > 0, '세부 기술 근거 누락 ' + project.slug);
  }
  assert.equal(project.caseStudy.decisions.length, 2, project.slug);
  for (const { title, reason } of project.caseStudy.decisions) {
    assert.ok(title.trim() && reason.length > 30 && !overview.includes(reason), '기술 판단 누락 또는 반복 ' + project.slug);
    assert.ok(!decisionTitles.has(title), '반복 제목 ' + title);
    decisionTitles.add(title);
  }
  assert.ok(!project.caseStudy.results.includes(project.caseStudy.effect), '결과·효과의 동일 문장 반복 ' + project.slug);
  assert.ok(project.caseStudy.implementation.length >= 2, `상세 구현 보강 누락: ${project.slug}`);
  assert.ok(project.troubleshooting.length > 0, `문제 해결 사례 누락: ${project.slug}`);
  project.troubleshooting.forEach(item => assert.ok(item.problem.trim() && item.solution.trim()));
  assert.equal(group.items[0], project.period, '경력과 상세 기간이 일치해야 합니다.');
  // 경력은 요약, 상세는 판단·구현 과정으로 구분하되 동일한 항목 구성을 유지한다.
  assert.ok(group.items[1].startsWith('해결 과제: ') && group.items[1].length > 7);
  assert.ok(group.items[2].startsWith('담당 업무: '));
  assert.ok(group.items[3].startsWith('품질 개선: '));
  assert.equal(group.items.length, 5, `경력은 기간과 4개 항목으로 구성: ${project.slug}`);
  assert.ok(group.items[4].startsWith('성과 : ') && group.items[4].length > 6);
  const rateSet = text => [...new Set(text.match(/\d+(?:\.\d+)?%/g) || [])].sort();
  assert.deepEqual(rateSet(group.items[4]), rateSet(project.outcomes.join(' ')), `요약·상세 성과 수치 불일치: ${project.slug}`);
  assert.ok(!/close|대조하지 못|구분해 기록|\b[A-Z]{2,8}-\d+\b/.test(JSON.stringify(project)), '공개 설명에 내부 검토 문구를 포함하면 안 됩니다.');
  // 전후 원자료가 없는 비율은 실무 요약과 상세에 다시 노출하지 않는다.
  assert.doesNotMatch(JSON.stringify([project, group]), /\d+(?:\.\d+)?%/, project.slug);
  const publicCopy = [project.summary, project.cardDecision, ...Object.values(project.caseStudy).flat(), ...project.caseStudy.decisions.flatMap(d => [d.title, d.reason])].join(' ');
  assert.ok(!/\b(?:[a-zA-Z][\w-]*[/\\])+[\w.-]+\.(?:js|jsx|ts|tsx|css)\b|[a-z]+(?:[A-Z][a-z]+){2,}\b|템플릿 ID→/.test(publicCopy), `이력서 본문에 코드 식별자 노출: ${project.slug}`);
}
// 공개용 경력과 도식에 운영 주기나 인증 세부 정보가 다시 들어오지 않도록 확인한다.
const privateDetails = /\d+(?:\.\d+)?\s*(?:초|시간)(?:간|마다|씩|[^가-힣]|$)|(?:로그|세션)\s*ID|비밀번호|서명\s*URL|백업\s*경로|재인증\s*세션/i;
assert.doesNotMatch(JSON.stringify([projects, careers[0]]), privateDetails, '실무 설명에 내부 운영·인증 정보가 포함됐습니다.');
for (const image of projects.flatMap(project => project.detailGallery ?? [])) {
  if (image.src.endsWith('.svg')) {
    assert.doesNotMatch(fs.readFileSync(path.join(root, 'public', image.src), 'utf8'), privateDetails, image.src);
  }
}
const estimate = projects.find(project => project.slug === 'package-estimate-board');
// 분야별 대표 목록이 바뀌어도 여섯 실무 사례의 예외 처리와 책임 범위는 유지한다.
const scenarios = {
  'promotion-deployment-platform': /수신 재개.*조회.*멈/,
  'ai-builder': /생성 실패.*템플릿.*백업.*복원/,
  'figma-email-builder': /플러그인.*링크.*HTML/,
  'hotel-room-review-improvement': /사진만 누락.*요금.*예약 가능한 객실 없음.*제외/,
  'package-estimate-board': /같은 탭.*연락처.*입력 오류.*본인 확인/,
  'common-ui-design-system': /가격만.*배지·평점/,
};
for (const [slug, pattern] of Object.entries(scenarios)) {
  const project = projects.find(item => item.slug === slug);
  const scenario = project?.caseStudy.scenario;
  assert.ok(scenario?.title.trim() && scenario.examples.length >= 2, slug);
  assert.equal(Boolean(project.jointTask?.trim()), Boolean(project.collaboration), slug);
  const conditions = new Set();
  for (const { condition, response } of scenario.examples) {
    assert.ok(condition.trim() && response.trim() && !conditions.has(condition), slug);
    conditions.add(condition);
  }
  assert.match(JSON.stringify(scenario.examples), pattern, slug);
}
assert.equal(projects.find(p => p.slug === 'promotion-deployment-platform').collaboration, '백엔드 1명');
assert.equal(projects.find(p => p.slug === 'hotel-room-review-improvement').collaboration, '기획·개발·QA');
assert.equal(projects.find(p => p.slug === 'ai-builder').collaboration, undefined);
assert.match(estimate.caseStudy.action, /본인 확인/);
assert.equal(fs.readFileSync(path.join(root, 'docs/resume-v2.md'), 'utf8').replace(/\r\n/g, '\n'), resumeMarkdown(careers), '이력서 파일을 다시 생성해야 합니다.');
function loadTs(relative, imports = {}) {
  const text = fs.readFileSync(path.join(root, relative), 'utf8');
  const { outputText } = ts.transpileModule(text, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 } });
  const loadedModule = { exports: {} };
  vm.runInNewContext(outputText, { module: loadedModule, exports: loadedModule.exports, URLSearchParams, require: name => {
    if (!(name in imports)) throw new Error(`허용되지 않은 import: ${name}`);
    return imports[name];
  } });
  return loadedModule.exports;
}
const featured = Array.from(featuredSlugs, slug => projects.find(item => item.slug === slug));
const highlights = featured.slice(0, 3);
assert.deepEqual(highlights.map(item => item.slug), ['promotion-deployment-platform', 'ai-builder', 'hotel-room-review-improvement']);
assert.deepEqual(highlights.map(item => item.impact.value), ['2개 브랜드', '빌드 검증', '객실 비교']);
assert.match(highlights[0].caseStudy.effect, /투어비스와 프리비아/);
assert.match(highlights[0].caseStudy.action, /연결.*기록.*중복/);
assert.match(highlights[2].caseStudy.decision, /요금.*그룹만 제외/);
assert.match(highlights[1].spotlight.solution, /생성과 반영.*빌드 검증/);
assert.match(highlights[2].spotlight.solution, /누락된 항목.*3개 객실/);
assert.doesNotMatch(JSON.stringify([projects, careers]), /재정 여건|전담 디자이너|프론트엔드 매니저/);
assert.equal(readData('profile').role, careers[0].role);
assert.equal(careers[0].role, 'Frontend Developer');
assert.equal(careers[0].period, '2021.08 - 2026.08.31');
for (const {spotlight, impact, detailGallery} of highlights) {
  assert.ok(spotlight.problem && spotlight.solution && spotlight.result);
  assert.ok(detailGallery.some(image => image.src === spotlight.preview));
  assert.ok(fs.existsSync(path.join(root, 'public', spotlight.preview)));
  assert.ok(impact.value && impact.label);
}
const parser = loadTs('lib/career-parse.ts');
const legacy = parser.parseProjectGroup({ title: '기존 문제 해결 형식', items: ['이슈 : 배치 충돌', '해결 : 공통 배치 적용', '성과 : 화면 일관성 개선'] });
assert.equal(legacy.troubles[0].solution, '공통 배치 적용');
assert.equal(parser.parseProjectGroup({ title: '새 경력 형식', items: ['해결 과제: 배치 충돌', '담당 업무: 공통 배치 적용', '품질 개선: 예외 보완'] }).summary.length, 3);
const { sortProjectsByDate } = loadTs('lib/project-sort.ts');
const publishRows = require('../lib/publish-projects.json');
const { getProjectsByType, getProjectDetail } = loadTs('lib/site-data.ts', {
  '@/lib/project-sort': { sortProjectsByDate },
  '@/lib/publish-projects.json': { default: publishRows },
});
const publishing = getProjectsByType('publish');
assert.ok(publishing.length > 0, '퍼블리싱 목록이 비어 있습니다.');
assert.equal(publishing.length, publishRows.length, '퍼블리싱 데이터 일부가 목록에서 누락됐습니다.');
assert.equal(new Set(publishing.map(item => item.slug)).size, publishing.length, '퍼블리싱 상세 주소 중복');
for (const item of publishing) {
  assert.ok(item.slug && item.title.trim() && item.period.trim(), '퍼블리싱 제목 또는 기간 누락');
  assert.ok(fs.existsSync(path.join(root, 'public', item.image)), '퍼블리싱 이미지 누락 ' + item.image);
  if (item.externalUrl) assert.match(new URL(item.externalUrl).protocol, /^https?:$/);
  assert.equal(getProjectDetail('publish', item.slug)?.title, item.title, '퍼블리싱 상세 연결 오류');
}
assert.equal(getProjectDetail('publish', ''), null);

assert.deepEqual(Array.from(publishing.filter(p => p.accessibilityCertified), p => p.title).sort(),
  ['현대자동차 그룹 글로벌 경영연구소', 'KISDI방송뉴미디어 통계정보시스템'].sort());
assert.equal(new Set(projects.map(p => p.cardDecision)).size, projects.length);
for (const item of projects) {
  assert.ok(item.cardDecision?.length > 20 && item.cardDecision.length < 100, item.slug);
  assert.ok(item.skills.length >= 3, item.slug);
}
const services = featured.slice(3);
assert.deepEqual(services.map(item => item.slug), ['usj-ai-chatbot-ui', 'figma-email-builder', 'common-ui-design-system']);
for (const { title, spotlight, serviceCase = spotlight, outcomes } of services) {
  assert.ok(serviceCase && title.startsWith(serviceCase.name), title);
  assert.ok(serviceCase.problem && serviceCase.solution && serviceCase.result, title);
  for (const rate of serviceCase.result.match(/\d+%/g) ?? []) {
    assert.ok(outcomes.some(text => text.includes(rate)), title);
  }
}
assert.match(services[0].spotlight.result, /상품 화면.*티켓 조건/);
const { portfolioFocuses, readFocus, withFocus, isPortfolioDocument } = loadTs('lib/portfolio-focus.ts');
const { personalProjects, personalPicks, returnTarget } = loadTs('lib/personal-picks.ts');
const expectedPicks = {
  all: ['commerce-admin', 'reviewdesk', 'forma-ui'],
  platform: ['traceview', 'flagdeck', 'reviewdesk'],
  commerce: ['trip-canvas', 'stayflow', 'rateflow'],
  publishing: ['access-lens', 'forma-ui', 'campaign-lab'],
};
for (const focus of portfolioFocuses) {
  assert.deepEqual(Array.from(personalPicks[focus]), expectedPicks[focus]);
  assert.ok(personalPicks[focus].every(slug => personalProjects[slug]?.every(Boolean)));
  const search = focus === 'all' ? '' : '?focus=' + focus;
  assert.equal(withFocus('/projects/personal', focus), '/projects/personal' + search);
  for (const slug of Object.keys(personalProjects)) {
    const destination = expectedPicks[focus].includes(slug) ? '/' : '/projects/personal';
    assert.equal(withFocus(returnTarget('/#' + slug, focus), focus), destination + search + '#' + slug);
  }
  assert.equal(returnTarget('/#careers', focus), '/#careers');
}
assert.equal(Object.keys(personalProjects).length, 15);
for (const slug of Object.keys(personalProjects)) {
  assert.ok(fs.existsSync(path.join(root, 'app/projects', slug, 'page.tsx')), '개인 프로젝트 상세 누락 ' + slug);
}
assert.match(careers[0].highlight, /검수와 배포.*이미지 분할과 링크 배치/);
const servicesBuilt = careers[1].responsibilities.find(group => group.title === '구축 서비스');
assert.ok(careers[1].highlight.includes(servicesBuilt.items.length + '건'));
const { earlyFocus } = loadTs('lib/early-focus.ts', { './portfolio-focus': { portfolioFocuses } });
// React가 연결되기 전에도 정적 링크의 경로와 해시는 보존하고 분야만 추가한다.
for (const search of ['?focus=commerce', '?focus=platform', '?focus=publishing', '?focus=bad', '?focus=commerce&focus=platform', '']) {
  const location = new URL('https://example.org/my-portfolio/projects/stayflow/' + search);
  let click;
  vm.runInNewContext(earlyFocus, { location, URLSearchParams, document: {
    addEventListener(type, handler, capture) {
      assert.equal(type, 'click');
      assert.equal(capture, true);
      click = handler;
    },
  } });
  for (const href of ['/projects/commerce-admin', '/#commerce-admin', '/projects/fe?focus=publishing', '/images/photo.png', '#top', 'https://github.com/starzzangna/commerce-admin']) {
    const link = new URL(href.startsWith('/') ? '/my-portfolio' + href : href, location);
    const expected = new URL(link);
    if (isPortfolioDocument(href) && readFocus(search) !== 'all') expected.search = search;
    click?.({ target: { closest: () => isPortfolioDocument(href) ? link : null } });
    assert.equal(link.href, expected.href);
  }
}
const selections = readData('focusSelections');
const expectedFeatured = {
  platform: ['promotion-deployment-platform', 'ai-builder', 'figma-email-builder'],
  commerce: ['hotel-room-review-improvement', 'package-estimate-board', 'usj-ai-chatbot-ui'],
  publishing: ['common-ui-design-system', 'tourvis-common-rerenewal', 'figma-email-builder'],
};
assert.deepEqual(Array.from(portfolioFocuses), ['all', ...Object.keys(expectedFeatured)]);
for (const search of ['', '?focus=', '?focus=unknown', '?focus=platform&focus=commerce', '?focus=publishing&focus=publishing', '?focus=constructor']) {
  assert.equal(readFocus(search), 'all');
}
for (const key of Object.keys(expectedFeatured)) {
  const { featured, more, headline, intro } = selections[key];
  assert.ok(headline && intro && !/개인 프로젝트|%/.test(intro), '실무 소개 누락 또는 실험 수치 혼입 ' + key);
  assert.equal(readFocus('?via=resume&focus=' + key), key);
  assert.equal(withFocus('/#projects', key), '/?focus=' + key + '#projects');
  assert.equal(withFocus('/projects/fe', key), '/projects/fe?focus=' + key);
  for (const path of ['#relay', '/images/test.png', '//host/projects', 'https://example.com/?q=1', '/?focus=platform']) {
    assert.equal(withFocus(path, key), path);
  }
  assert.deepEqual(Array.from(featured), expectedFeatured[key]);
  assert.equal(new Set([...featured, ...more]).size, 6);
  featured.forEach((slug) => {
    const p = projects.find(item => item.slug === slug);
    assert.ok(p.detailGallery.some(image => image.src === p.spotlight.preview));
    assert.ok(fs.existsSync(path.join(root, 'public', p.spotlight.preview)));
    assert.ok(p.impact.value && p.impact.label, slug);
  });
  for (const slug of more) {
    const item = projects.find(p => p.slug === slug);
    assert.ok(item.serviceCase || item.spotlight, slug);
  }
}
const emailTool = services[1];
assert.equal(emailTool.spotlight.name, '이메일 제작 자동화 도구');
assert.match(emailTool.spotlight.result, /이미지 분할·링크 배치 자동화.*검수/);
const emailCareer = careers[0].responsibilities.find(item => item.title === emailTool.title);
assert.doesNotMatch(JSON.stringify([emailTool, emailCareer, careers[0].highlight]), /\d+\s*(?:단계|→|->)/, '이메일 제작 단계 수 노출');
assert.match(projects.find(item => item.slug === 'airline-admin-ui').title, /^항공 서비스 관리자/);
assert.match(projects.find(item => item.slug === 'daum-page-build').serviceCase.result, /재배포 없이 상품 구성 변경/);
assert.match(projects.find(item => item.slug === 'tourvis-common-rerenewal').spotlight.result, /공통 위젯으로 통합/);
assert.match(services[2].spotlight.result, /Storybook.*검수/);
assert.match(emailTool.outcomes.join(' '), /반복 작업을 줄였습니다/);
assert.match(projects.find(item => item.slug === 'package-estimate-board').spotlight.result, /가입 없이.*답변 조회/);
const dated = [
  { title: '날짜 없음', period: '' },
  { title: '먼저 시작', period: '2026.01 - 2026.06' },
  { title: '나중 시작', period: '2026.03 - 2026.06' },
  { title: '최신 완료', period: '2026.07 - 2026.08' },
  { title: '진행 중', period: '2026.01 - 현재' },
];
assert.equal(sortProjectsByDate(dated).map(item => item.title).join(','), '최신 완료,나중 시작,진행 중,먼저 시작,날짜 없음');
assert.equal(dated[0].title, '날짜 없음', '정렬 과정에서 원본을 변경하면 안 됩니다.');
assert.equal(sortProjectsByDate(projects)[0].slug, 'promotion-deployment-platform');
assert.equal(sortProjectsByDate(projects)[1].slug, 'ai-builder');
assert.equal(sortProjectsByDate(projects)[5].slug, 'hotel-room-review-improvement');
// 개인 프로젝트의 실험 결과가 회사 실적이나 경력기술서에 섞이지 않도록 검사한다.
const workContent = JSON.stringify([careers, projects]);
const { traceview, traces } = loadTs('lib/traceview.ts');
assert.doesNotMatch(workContent, /TraceView|traceview|68\.02ms/);
assert.equal(traceview.title, personalProjects.traceview[0]);
assert.equal(withFocus(traceview.detail, 'platform'), '/projects/traceview?focus=platform');
assert.equal(traceview.result, '합성 요청 5만 건 파싱·분석 68.02ms');
assert.deepEqual(Array.from(traces, t => [t.label, t.bytes, t.errors]), [['변경 전', 65881, 1], ['변경 후', 8530, 0]]);
for (const trace of traces) {
  assert.equal(trace.p95, Math.max(...trace.rows.map(r => r.duration)));
  assert.equal(trace.span, Math.max(...trace.rows.map(r => r.start + r.duration)));
  assert.equal(trace.errors, trace.rows.filter(r => r.status >= 400).length);
  assert.ok(trace.rows.every(r => r.wait + r.receive <= r.duration + 0.001));
}
const { flagdeck } = loadTs('lib/flagdeck.ts');
assert.doesNotMatch(workContent, /Flagdeck|flagdeck|97\.4%/);
assert.equal(flagdeck.title, personalProjects.flagdeck[0]);
assert.equal(withFocus(flagdeck.detail, 'platform'), '/projects/flagdeck?focus=platform');
assert.equal(flagdeck.result, '반복 판정 연산 시간 97.4% 단축');
assert.deepEqual([flagdeck.direct, flagdeck.indexed], [194.38, 5.047]);
assert.deepEqual([flagdeck.counts[35], flagdeck.counts[75]], ['3,422', '7,504']);
for (const link of [flagdeck.demo, flagdeck.github, flagdeck.store, flagdeck.samples, flagdeck.policy, flagdeck.benchmark, flagdeck.tests]) {
  assert.equal(withFocus(link, 'platform'), link);
}
const { accessLens } = loadTs('lib/access-lens.ts');
assert.doesNotMatch(workContent, /AccessLens|access-lens/);
assert.equal(accessLens.title, personalProjects['access-lens'][0]);
assert.equal(withFocus(accessLens.detail, 'publishing'), '/projects/access-lens?focus=publishing');
for (const link of [accessLens.demo, accessLens.github, accessLens.worker, accessLens.tests, accessLens.comparison, accessLens.verification]) {
  assert.equal(withFocus(link, 'publishing'), link);
}
const { campaignLab, photos, lcp } = loadTs('lib/campaign-lab.ts');
assert.doesNotMatch(workContent, /Campaign Lab|campaign-lab/);
assert.deepEqual([photos.before, photos.after, photos.reduction], [570870, 79300, '86.1%']);
assert.deepEqual([lcp.before, lcp.after, lcp.reduction], [2348, 1380, '41.2%']);
assert.deepEqual(Array.from(campaignLab.brands, b => b.name), ['Morrow', 'Nuage']);
for (const focus of ['platform', 'publishing', 'commerce']) {
  assert.equal(withFocus(campaignLab.detail, focus), '/projects/campaign-lab?focus=' + focus);
  assert.equal(withFocus('/#campaign-lab', focus), '/?focus=' + focus + '#campaign-lab');
  for (const link of [campaignLab.demo, campaignLab.github]) assert.equal(withFocus(link, focus), link);
}
assert.doesNotMatch(workContent, /RateFlow|rateflow/);
assert.doesNotMatch(workContent, /TripCanvas|trip-canvas/);
const { tripCanvas } = loadTs('lib/trip-canvas.ts');
assert.equal(tripCanvas.detail, '/projects/trip-canvas');
assert.match(tripCanvas.result, /MapLibre 요청 1건 → 0건/);
for (const focus of portfolioFocuses) {
  const suffix = focus === 'all' ? '' : '?focus=' + focus;
  assert.equal(withFocus(tripCanvas.detail, focus), '/projects/trip-canvas' + suffix);
  for (const link of [tripCanvas.github, tripCanvas.demo, tripCanvas.before, tripCanvas.after, tripCanvas.report, tripCanvas.rules, tripCanvas.tests]) {
    assert.equal(withFocus(link, focus), link);
  }
}
const { rateflow } = loadTs('lib/rateflow.ts');
assert.equal(rateflow.detail, '/projects/rateflow');
assert.equal(rateflow.elapsed, '1.864초');
for (const focus of portfolioFocuses) {
  const search = focus === 'all' ? '' : '?focus=' + focus;
  assert.equal(withFocus(rateflow.detail, focus), '/projects/rateflow' + search);
  const target = focus === 'commerce' ? '/' : '/projects/personal';
  assert.equal(withFocus(returnTarget('/#rateflow', focus), focus), target + search + '#rateflow');
  for (const link of [rateflow.github, rateflow.demo, rateflow.report, rateflow.data, rateflow.logic, rateflow.tests]) {
    assert.equal(withFocus(link, focus), link);
  }
}
const { commerceAdmin, reduction: commerceReduction } = loadTs('lib/commerce-admin.ts');
assert.doesNotMatch(workContent, /Commerce Admin|commerce-admin/);
assert.equal(commerceReduction(commerceAdmin.batch), '88.1%');
assert.equal(commerceReduction(commerceAdmin.lookup), '98.9%');
for (const focus of ['platform', 'publishing', 'commerce']) {
  assert.equal(withFocus(commerceAdmin.detail, focus), '/projects/commerce-admin?focus=' + focus);
  assert.equal(withFocus('/#commerce-admin', focus), '/?focus=' + focus + '#commerce-admin');
  for (const link of [commerceAdmin.demo, commerceAdmin.github]) assert.equal(withFocus(link, focus), link);
}
const { reviewDesk, recoveryCount } = loadTs('lib/reviewdesk.ts');
assert.doesNotMatch(workContent, /ReviewDesk|reviewdesk/);
assert.deepEqual([reviewDesk.sampleCount, new Set(reviewDesk.failures).size, recoveryCount], [30, 5, 150]);
for (const focus of ['platform', 'publishing', 'commerce']) {
  assert.equal(withFocus(reviewDesk.detail, focus), '/projects/reviewdesk?focus=' + focus);
  assert.equal(withFocus('/#reviewdesk', focus), '/?focus=' + focus + '#reviewdesk');
  for (const link of [reviewDesk.demo, reviewDesk.github]) assert.equal(withFocus(link, focus), link);
}
const { fleetOps } = loadTs('lib/fleetops.ts');
assert.doesNotMatch(workContent, /FleetOps|fleetops|3\.7393ms/);
assert.deepEqual([...fleetOps.median], ['3.7393ms', '0.0179ms']);
for (const focus of ['platform', 'publishing', 'commerce']) {
  assert.equal(withFocus(fleetOps.detail, focus), '/projects/fleetops?focus=' + focus);
  assert.equal(withFocus('/#fleetops', focus), '/?focus=' + focus + '#fleetops');
  for (const link of [fleetOps.demo, fleetOps.github]) assert.equal(withFocus(link, focus), link);
}
const { classflow, boardReduction } = loadTs('lib/classflow.ts');
assert.doesNotMatch(workContent, /ClassFlow|classflow|82\.1%/);
assert.deepEqual([classflow.full, classflow.delta, boardReduction], [16380, 2940, '82.1%']);
for (const focus of ['platform', 'publishing', 'commerce']) {
  assert.equal(withFocus(classflow.detail, focus), '/projects/classflow?focus=' + focus);
  assert.equal(withFocus('/#classflow', focus), '/?focus=' + focus + '#classflow');
  for (const link of [classflow.demo, classflow.github]) assert.equal(withFocus(link, focus), link);
}
const { canvasStudio } = loadTs('lib/canvas-studio.ts');
assert.doesNotMatch(workContent, /Canvas Studio|canvas-studio/);
assert.equal(canvasStudio.github, 'https://github.com/starzzangna/canvas-studio');
assert.equal(canvasStudio.demo, 'https://starzzangna.github.io/canvas-studio/');
for (const focus of ['platform', 'publishing', 'commerce']) {
  assert.equal(withFocus(canvasStudio.detail, focus), '/projects/canvas-studio?focus=' + focus);
  assert.equal(withFocus('/#canvas-studio', focus), '/?focus=' + focus + '#canvas-studio');
  assert.equal(withFocus(canvasStudio.demo, focus), canvasStudio.demo);
}
const { stayflow, photoReduction } = loadTs('lib/stayflow.ts');
assert.doesNotMatch(workContent, /StayFlow|stayflow|76\.4%/);
assert.equal(withFocus(stayflow.detail, 'commerce'), '/projects/stayflow?focus=commerce');
assert.equal(withFocus('/#stayflow', 'commerce'), '/?focus=commerce#stayflow');
assert.equal(stayflow.github, 'https://github.com/starzzangna/stayflow');
assert.equal(stayflow.demo, 'https://starzzangna.github.io/stayflow/');
assert.equal(stayflow.photos.map(photoReduction).join(','), '76.4%,60.3%');
const { forma } = loadTs('lib/forma-ui.ts');
assert.doesNotMatch(workContent, /Forma UI|forma-ui/);
assert.equal(forma.detail, '/projects/forma-ui');
assert.equal(forma.github, 'https://github.com/starzzangna/forma-ui');
assert.equal(forma.demo, 'https://starzzangna.github.io/forma-ui/');
assert.equal(forma.storybook, forma.demo + 'storybook/index.html');
assert.equal(withFocus(forma.detail, 'publishing'), '/projects/forma-ui?focus=publishing');
assert.equal(withFocus(forma.storybook, 'publishing'), forma.storybook);
const { studio, savedPercent } = loadTs('lib/gittrend-studio.ts');
assert.doesNotMatch(workContent, /GitTrend Studio|76\.9%/);
assert.equal(studio.github, 'https://github.com/starzzangna/gittrend-studio');
assert.equal(studio.demo, 'https://starzzangna.github.io/gittrend-studio/');
assert.equal(studio.detail, '/projects/gittrend-studio');
assert.deepEqual([studio.archiveBytes, studio.initialBytes, savedPercent], [212079, 49036, '76.9']);
const shared = new URL(studio.comparison);
assert.equal(shared.origin + shared.pathname, studio.demo);
assert.deepEqual(['week','v','base','pick','compare'].map(field => shared.searchParams.get(field)),
  ['2026-12-14', '691b0aceb439ce17', '84223509e52c7145', 'mksglu/context-mode,RinDig/icm-architect', '1']);
for (const image of [studio.desktop, studio.mobile, studio.comparisonImage]) {
  assert.ok(fs.existsSync(path.join(root, 'public', image)), 'GitTrend Studio 이미지 누락 ' + image);
}
const { relay, reduction } = loadTs('lib/relay.ts');
assert.doesNotMatch(workContent, /Relay|90\.1%/);
assert.equal(relay.github, 'https://github.com/starzzangna/relay-deploy-monitor');
assert.equal(relay.demo, 'https://relay-deploy-monitor.starzzangna.chatgpt.site/');
assert.equal(relay.benchmark, relay.github + '/blob/main/docs/benchmark.json');
assert.equal(relay.detail, '/projects/relay');
assert.ok(fs.existsSync(path.join(root, 'app', relay.detail, 'page.tsx')));
for (const image of [relay.dashboard, relay.mobile]) {
  assert.ok(fs.existsSync(path.join(root, 'public', image)), 'Relay 이미지 누락 ' + image);
}
assert.deepEqual([relay.normal, relay.virtual, reduction], [312.1, 30.9, '90.1']);
const groups = careers.flatMap(career => career.responsibilities.filter(group => !parser.isServiceGroup(group)));
for (const group of groups) {
  const parsed = parser.parseProjectGroup(group);
  assert.equal(parsed.summary.length, 3, `경력 구성 누락: ${group.title}`);
  ['해결 과제:', '담당 업무:', '품질 개선:'].forEach((label, index) => assert.ok(parsed.summary[index].startsWith(label)));
  assert.deepEqual(Array.from(parsed.summary), Array.from(group.items).filter(line => /^(해결 과제|담당 업무|품질 개선):/.test(line)));
  assert.ok(parsed.outcomes.length === 1 && parsed.outcomes[0].trim(), `경력 성과 누락: ${group.title}`);
}
console.log(`프로젝트 ${projects.length}건·퍼블리싱 ${publishing.length}건·경력 ${groups.length}건 상세 구성과 공개 경력 문서 검증 통과`);
