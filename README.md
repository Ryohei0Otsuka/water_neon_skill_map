# Water Neon Skill Map 2026

水とネオンをモチーフに、課題の検知から構造化、改善、共有、実装までの考え方と、実務経験・個人開発を可視化するポートフォリオです。

[Portfolio を見る](https://ryohei0otsuka.github.io/water_neon_skill_map/)

## 代表作品

- [TROUBLE DINER](https://github.com/Ryohei0Otsuka/trouble-diner) — 運用対応・改善のPoC
- [KNOT FOUND](https://github.com/Ryohei0Otsuka/knot-found) — Web保守・リンク切れ検査
- [CSVjoiner](https://github.com/Ryohei0Otsuka/CSVjoiner) — CSV結合・分割・整形
- [CardHub](https://github.com/Ryohei0Otsuka/CardHub) — 入力・確認導線の改善
- Workflow Maps — [Pathless Map](https://github.com/Ryohei0Otsuka/pathless-map) / [Staff Guard Map](https://github.com/Ryohei0Otsuka/staff-guard-map) / [Stuck Map](https://github.com/Ryohei0Otsuka/stuck-map)
- [NEPENTHE](https://github.com/Ryohei0Otsuka/NEPENTHE) — 開発中のリアルタイム映像・音声配信システム（紹介用README）

実務経験と個人開発を区別して掲載します。個人開発では生成AIを開発支援に活用しています。

## 構成

- HTML / CSS / Vanilla JavaScript
- `js/data.js` — スキル・作品のデータ
- `js/cards.js` — PC / モバイルの共通カード描画・操作
- `js/desktop.js` — PC用のCanvas・Three.js描画
- `js/mobile.js` — モバイル用の軽量表示
- GitHub Pages（静的ホスティング）

JavaScriptのモジュールを利用するため、ローカルではHTTPサーバーで開いてください。

```sh
python -m http.server 8000
```

ブラウザで `http://localhost:8000` を開きます。Three.jsが読み込めない場合や動きを抑える設定では、CSSによる表示に切り替えます。

## 回帰確認

Node.js 22以降でカードのデータ・操作ロジックを確認できます（ブラウザ描画試験とは別です）。

```sh
node --test tests/cards.test.mjs
```
