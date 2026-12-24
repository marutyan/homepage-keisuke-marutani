// OSの「視差効果を減らす」設定を調べ、遷移後のスクロールを滑らかにするかどうかを決める。
function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// 幅900px以下では、遷移後に本文の先頭まで移動する。
// トップページはサイドバーが画面一杯の高さで本文の上に並び、そのままでは本文が見えないため。
// 900pxはCSSが1列表示へ切り替わる幅と同じ値にする。
function scrollToArticleOnMobile() {
  if (window.innerWidth > 900) return;

  const article = document.getElementById('swup-content');
  if (!article) return;

  window.setTimeout(() => {
    const top = article.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, 150);
}

// Swupを使い、サイト内のリンクを再読み込みなしのページ遷移にする。
// 言語切替と別タブのリンクは対象外。Swupを読み込めない場合は通常のリンクとして動く。
export function initPageTransitions({ onContentReplace, onPageView }) {
  if (typeof window.Swup === 'undefined') return null;

  const swup = new window.Swup({
    containers: ['#home'],
    animationSelector: '[class*="transition-"]',
    cache: true,
    linkSelector: 'a[href]:not([target="_blank"]):not([data-no-swup]):not(.lang-link)',
  });

  swup.hooks.on('content:replace', () => {
    onContentReplace();
  });

  swup.hooks.on('page:view', () => {
    onPageView();
    scrollToArticleOnMobile();
  });

  return swup;
}
