# Keisuke Marutani Portfolio

丸谷啓輔の研究、業績、経歴を日本語と英語で紹介する個人サイトです。Eleventyで静的なHTMLを生成し、GitHub Pagesで公開しています。

| ページ | English | 日本語 |
| --- | --- | --- |
| トップ | [index.html](https://marutyan.github.io/homepage-keisuke-marutani/index.html) | [index.ja.html](https://marutyan.github.io/homepage-keisuke-marutani/index.ja.html) |
| 経歴 | [archive.html](https://marutyan.github.io/homepage-keisuke-marutani/archive.html) | [archive.ja.html](https://marutyan.github.io/homepage-keisuke-marutani/archive.ja.html) |

## 仕組み

![サイトの生成と公開の流れ](docs/architecture.png)

5個のJSONに書いた原稿を、Eleventyが共通のテンプレートへ流し込み、日英4ページを`_site/`へ生成します。CSS、JavaScript、画像はそのまま複製します。

生成した`_site/`は、PlaywrightがChromiumのパソコンとスマートフォンの2通りの画面で検査し、合格すると作り直さずにGitHub Pagesへ公開します。公開まで進むのは`master`へのpushと手動実行だけで、Pull Requestでは検査だけを行います。図のページは配置を写した見取り図です。

## 内容を更新する

文章と一覧は`src/_data/`のJSONにあります。日本語と英語の両方を書き換えます。

| 更新したい内容 | ファイル |
| --- | --- |
| 論文、発表 | `publications.json` |
| 奨学金、助成 | `grants.json` |
| 学歴、活動、インターンシップ | `timeline.json` |
| 自己紹介、研究の関心、トップページの説明文 | `home.json` |
| 氏名、所属、連絡先、SNS、Skills | `site.json` |

論文のサムネイルは`images/`に置き、`publications.json`の`thumbnail`にパスと画像の幅、高さを書きます。論文と助成は`year`の新しい順に自動で並びます。

## 手元で表示する

Node.js 22を使います（CIと同じ版）。

```bash
npm ci
npm run build
npm run serve
```

`http://127.0.0.1:4173/index.html`を開きます。ファイルを変えたら`npm run build`をもう一度実行します。

## テスト

最初の一度だけ、テスト用のブラウザを入れます。

```bash
npx playwright install chromium
```

```bash
npm test
```

サイトを生成し直してから、パソコンとスマートフォンの画面幅で、日英ページ、テーマ切替、配置、リンク、検索向けの情報を確かめます。フォントやアイコンを外部から読み込むため、インターネット接続が必要です。

Node.js 26では、ブラウザの導入が展開の途中で止まることを確認しています。

## 公開

`master`へpushするか、GitHub Actionsを手動で実行すると、テストに通った`_site/`がGitHub Pagesへ公開されます。Pull Requestではテストだけを実行します。GitHub Pagesの公開元は「GitHub Actions」に設定します。

## フォルダ構成

| 場所 | 役割 |
| --- | --- |
| `src/*.njk` | 各ページ、`robots.txt`、`sitemap.xml`の出力元 |
| `src/_data/` | サイトに載せる文章と一覧 |
| `src/_includes/` | 共通の枠（`layouts/`）と、サイドバーや本文の部品（`components/`） |
| `css/` | 見た目。`style.css`が他のファイルを読み込む |
| `js/` | テーマ切替、ページ遷移、アニメーション。入口は`main.js` |
| `images/` | プロフィール写真、研究室アイコン、論文のサムネイル |
| `favicon_images/` | ブラウザのタブやホーム画面に出るアイコン |
| `tests/` | Playwrightのテスト |
| `.eleventy.js` | サイト生成の設定 |
| `_site/` | 生成結果。Gitには入れない |
