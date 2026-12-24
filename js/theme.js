// 選んだテーマを保存するlocalStorageのキー。base.njkの先読みscriptも同じキーを読む。
const STORAGE_KEY = 'theme';

// 保存済みのテーマを返す。まだなければOSの配色設定に合わせる。
export function getPreferredTheme() {
  const storedTheme = window.localStorage.getItem(STORAGE_KEY);
  if (storedTheme) return storedTheme;

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

// テーマをhtml要素のdata-themeへ反映して保存し、切替ボタンのアイコンと読み上げ用の状態もそろえる。
// CSSはdata-themeを見て配色を切り替える。
export function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  window.localStorage.setItem(STORAGE_KEY, theme);

  const lightIcon = document.getElementById('theme-icon-light');
  const darkIcon = document.getElementById('theme-icon-dark');

  if (lightIcon) {
    lightIcon.style.display = theme === 'light' ? 'inline-block' : 'none';
  }
  if (darkIcon) {
    darkIcon.style.display = theme === 'dark' ? 'inline-block' : 'none';
  }

  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.setAttribute('aria-pressed', String(theme === 'dark'));
  });
}

// 切替ボタンにlightとdarkを入れ替える処理を付ける。
// ページ遷移のたびに呼ばれるため、重複して登録されないonclickへ代入する。
export function bindThemeToggles() {
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.onclick = () => {
      const currentTheme = window.localStorage.getItem(STORAGE_KEY) || 'light';
      const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
      applyTheme(nextTheme);
    };
  });
}
