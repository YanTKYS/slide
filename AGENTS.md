# AGENTS.md

iSlide（Marp Markdown をブラウザで編集・プレビュー・出力する静的HTMLツール）をAIが変更するときの固有ルールです。
仕様や手順の詳細は [README.md](README.md) を正本とし、ここには重複して書きません。変更履歴は [CHANGELOG.md](CHANGELOG.md) です。

## 守ること

- **Marp Markdown を正本とする。** 独自の保存形式・中間形式を導入しない（保存は `.md`、出力は Markdown / HTML）。
- **既存の Marp エンジン（`@marp-team/marp-core`）を使い続ける。** 別のレンダラへ置き換えない。
- **利用端末でビルド不要を保つ。** 利用側は `iSlide.html` と `assets/marp-core.bundle.js` だけで動く状態を壊さない。`file://` での起動も維持する。
- **iSlide 自身は外部通信しない。** 外部API・CDN・Webフォント・外部スクリプトを追加しない。
  絵文字画像（twemoji）取得とテーマの `@import` を無効にしている点も維持する（[外部通信について](README.md#外部通信について)）。
- **アプリの実行時依存を増やさない。** 依存はビルド用の `devDependencies` に限る。バンドルに含まれる第三者ライブラリが変わるときは `THIRD-PARTY-NOTICES.txt` も更新する。

## ビルド元と生成物

- `assets/marp-core.bundle.js` は生成物。直接編集せず、`build/` の元ファイルを変更して `npm run build` で再生成する。
- `package.json` / `package-lock.json` の `@marp-team/marp-core` は完全固定。更新手順は [Marp Core の更新](README.md#marp-core-の更新)に従い、Dependabot PR を自動マージしない。
- 配備対象は README の「Webサーバへ配置する」に記載のファイルのみ。`AGENTS.md` は配備対象に加えない。

## 作業の進め方

- 依頼（Issue）の範囲だけを変更する。要件外の再設計、過剰なテスト、追加ルールを入れない。
- 主要な変更をするときは、README の該当箇所と `CHANGELOG.md` を既存の書式で更新する。READMEの内容を他へ複製しない。
- 確認できなかった事項は、PR に未確認として明記する。
- PR を作成し、マージはレビュー後に人が行う。
