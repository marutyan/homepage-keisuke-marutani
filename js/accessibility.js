// 「本文へ移動」リンクを押したとき、画面位置だけでなくキーボードのフォーカスも移動先へ移す。
// ページ遷移のたびに呼ばれるため、重複して登録されないonclickへ代入する。
export function bindSkipLinks() {
  document.querySelectorAll('.skip-link[href^="#"]').forEach((link) => {
    link.onclick = () => {
      const target = document.querySelector(link.hash);
      if (!target) return;

      window.requestAnimationFrame(() => {
        target.focus();
      });
    };
  });
}
