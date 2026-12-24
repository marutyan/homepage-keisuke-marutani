// OSの「視差効果を減らす」設定を調べ、動きを省くかどうかの判断に使う。
function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// 動きを付けない場合に、対象の要素を最初から表示済みにする。
function revealImmediately(elements) {
  elements.forEach((element) => element.classList.add('is-visible'));
}

// .scroll-revealの要素を、画面に入ったとIntersectionObserverが判定した時点で一度だけ表示する。
// 0.15は判定の通知を受け取る境目で、15%以上見えていることを表示の条件にはしていない。
// 動きを減らす設定の環境と、IntersectionObserverがない環境ではすぐに表示する。
export function initScrollReveal() {
  const elements = Array.from(document.querySelectorAll('.scroll-reveal'));
  if (!elements.length) return;

  if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
    revealImmediately(elements);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  elements.forEach((element) => observer.observe(element));
}

// ページを開いたときの登場アニメーション（.animate-in）を最初から再生し直す。
export function restartEntryAnimations() {
  if (prefersReducedMotion()) return;

  document.querySelectorAll('.animate-in').forEach((element) => {
    element.style.animation = 'none';
    // ここで再レイアウトを起こさないと、animationの解除と復元がまとめられて再生されない。
    void element.offsetHeight;
    element.style.animation = '';
  });
}

// ページの表示時と遷移時に必要なアニメーションの初期化をまとめて行う。
export function initAnimations() {
  restartEntryAnimations();
  initScrollReveal();
}
