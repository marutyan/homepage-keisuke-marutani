/* 全ページが読み込むJavaScriptの入口。
   テーマ、表示アニメーション、ナビゲーション、ページ遷移、アクセシビリティの各moduleを組み立てる。 */

(function () {
  'use strict';

  // 機能ごとのmoduleを並列に読み込む。通常のscriptとして読まれるため、静的importではなく動的importを使う。
  async function loadModules() {
    const [theme, reveal, navigation, transitions, accessibility] = await Promise.all([
      import('./theme.js'),
      import('./reveal.js'),
      import('./navigation.js'),
      import('./transitions.js'),
      import('./accessibility.js'),
    ]);

    return { theme, reveal, navigation, transitions, accessibility };
  }

  // 最初の表示を初期化し、以後のページ遷移でも同じ初期化が走るように登録する。
  async function start() {
    const { theme, reveal, navigation, transitions, accessibility } = await loadModules();

    // ページ遷移では#homeの中身が入れ替わるため、中の要素に対する設定を毎回やり直す。
    const initializePage = () => {
      theme.applyTheme(theme.getPreferredTheme());
      theme.bindThemeToggles();
      reveal.initAnimations();
      navigation.updateLanguageLinks();
      navigation.updateTimelineState();
      accessibility.bindSkipLinks();
    };

    initializePage();

    transitions.initPageTransitions({
      onContentReplace: initializePage,
      onPageView: navigation.updateTimelineState,
    });
  }

  // 初期化の失敗を握りつぶさず、開発者ツールで原因を追えるようにconsoleへ残す。
  function reportInitializationError(error) {
    console.error('Failed to initialize the portfolio site.', error);
  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      () => {
        start().catch(reportInitializationError);
      },
      { once: true },
    );
  } else {
    start().catch(reportInitializationError);
  }
})();
