import { portfolioFocuses } from './portfolio-focus';

// 정적 문서가 보인 뒤 React가 연결되기 전에도 Enter와 클릭이 같은 분야를 이어 가도록 한다.
// 주소 전체를 복사하지 않고 허용한 분야 하나만 내부 문서 링크에 전달한다.
export const earlyFocus = `(() => {
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[data-portfolio-document]');
    if (!link || link.origin !== location.origin || link.search) return;
    const values = new URLSearchParams(location.search).getAll('focus');
    if (values.length !== 1 || !${JSON.stringify(portfolioFocuses.filter(key => key !== 'all'))}.includes(values[0])) return;
    link.search = '?focus=' + values[0];
  }, true);
})();`;
