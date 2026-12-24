// 現在のファイル名から、言語切替リンクの移動先と表示を決める。
// 日本語版は「名前.ja.html」、英語版は「名前.html」という命名を前提にする。
export function updateLanguageLinks() {
  const path = window.location.pathname;
  const filename = path.split('/').pop() || 'index.html';
  const isJapanese = filename.includes('.ja.');

  document.querySelectorAll('.lang-link').forEach((link) => {
    if (isJapanese) {
      link.href = filename.replace('.ja.html', '.html');
      link.textContent = 'EN';
    } else {
      link.href = filename.replace('.html', '.ja.html');
      link.textContent = 'JA';
    }
  });
}

// Timelineページかどうかをbodyのclassへ反映し、狭い画面でサイドバーを隠すCSSを切り替える。
// bodyはページ遷移で入れ替わらないため、遷移のたびに更新する。
export function updateTimelineState() {
  const isTimeline = window.location.href.includes('archive');
  document.body.classList.toggle('is-timeline', isTimeline);
}
