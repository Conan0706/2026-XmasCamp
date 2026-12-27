# Christmas Card

Life is Tech! Xmas Camp のクリスマスカードガチャWebです。スマホ向けにカードを大きく表示します。

## 機能

- ページを開くと自動抽選
- ノーマル50%、レア30%、スーパーレア20%（毎回独立して抽選）
- 再抽選とカード画像の保存
- 全カード共通メッセージ「世界で一番最高なクリスマスを。」

## ローカルでの確認

```sh
python3 -m http.server 4173
```

ブラウザで http://localhost:4173 を開きます。

## ファイル構成

リポジトリ直下に公開用ファイルを配置しています。ビルドは不要です。

```text
index.html
style.css
app.js
assets/
  normal.png
  rare.png
  super-rare.png
```

## GitHub Pages

リポジトリの Settings → Pages で、Source を「Deploy from a branch」、ブランチを `main`、フォルダを `/ (root)` に設定して保存してください。
