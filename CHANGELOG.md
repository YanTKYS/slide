# 変更履歴

iSlide の主要な変更を新しい順に記録します。軽微な修正や全コミットは列挙せず、利用・保守に影響する変更に絞っています。

## 記録の方針

- **バージョン**: アプリのバージョンは `package.json` の `version` です。タグ・GitHub Releases は作成されていないため、リリース日は存在しません。
- **日付**: 各項目の日付は、対応するPRのマージ日（PRが無い場合はコミット日）です。バージョンの範囲ではなく日付で区切っています。
- **依存ライブラリ**: アプリのバージョンとは別に、利用・保守に影響する変更だけを記載します（現在の版は末尾の「[依存ライブラリ](#依存ライブラリ)」を参照）。
- **更新**: 主要な変更（機能・出力・依存・ライセンス・運用に影響するもの）をマージする際に、この文書も更新します。READMEの利用・開発手順とは重複させません。

## 2026-12-27（アプリ version 0.1.1 のまま）

### バンドル内包ライブラリのセキュリティ更新（Issue [#17](https://github.com/YanTKYS/slide/issues/17)）

- Marp Core 4.4.0 / Marpit 3.2.2 のまま、内包する `markdown-it` 14.3.0→14.4.1、`linkify-it` 5.0.2→5.0.4、`js-yaml` 4.3.1→4.3.3、`postcss-selector-parser` 7.1.5→7.1.8 に更新し、バンドルを再生成しました。公開済みの勧告（主に、細工した入力で解析が極端に遅くなるもの）への対応です。
- 描画の変化: 閉じていない `[` の後ろにインラインコードと余ったバッククォートが続く場合に、これまで文字のままだった部分がコードとして表示されます。
- `THIRD-PARTY-NOTICES.txt` の版を更新しました（ライセンス全文は変わりません）。版の一致を確認する `npm test` を追加しました。
- 配備するときは `assets/marp-core.bundle.js` と `THIRD-PARTY-NOTICES.txt` を差し替えてください。`iSlide.html` は変わりません。

## 2026-12-19（アプリ version 0.1.1 のまま）

### GitHub Actions の依存バージョン更新（Issue [#15](https://github.com/YanTKYS/slide/issues/15)）

- workflow が使う公式Actionを更新しました。`actions/checkout` v4→v7、`actions/setup-node` v4→v7、`actions/upload-artifact` v4→v7、`actions/download-artifact` v4→v8（いずれも実行環境は node24）。
- `verify-bundle.yml` の checkout に `persist-credentials: false` を追加しました（読み取り専用jobで認証情報を残さないため）。
- バンドルの生成・検証・実行条件・Node.js のバージョンは変わりません。アプリ・依存・配備対象への影響はありません。

## 2026-12-18（アプリ version 0.1.1 のまま）

### AGENTS.md の追加（Issue [#13](https://github.com/YanTKYS/slide/issues/13)）

- ルートに、AIが作業時に守る固有ルール（Marp Markdown 正本、既存Marpエンジンと外部通信なし・ビルド不要の維持、生成物の扱い、作業範囲）をまとめた `AGENTS.md` を追加しました。詳細はREADMEを参照する短い文書で、アプリ・依存・配備対象は変わりません。

## 2026-12-13（アプリ version 0.1.1 のまま）

### テーマ選択に「与座の水車」の輪を追加（Issue [#11](https://github.com/YanTKYS/slide/issues/11)）

- テーマ選択欄の横に「輪で選ぶ」ボタンを追加しました。押すと default / gaia / uncover を輪状に並べた浮き窓が開き、中心に現在のテーマ名を表示します。
- 輪はテーマ選択欄と同じ値・同じ更新処理（front matter の `theme:` 更新 → 再描画）を使います。出力HTML・印刷・Markdown保存の仕様は変わりません。
- 幅820px以下または高さ420px以下では輪を表示せず、従来の選択欄だけを使います。

## 2026-11-27（アプリ version 0.1.1 のまま）

### ライセンスの整備（[#8](https://github.com/YanTKYS/slide/pull/8)、Issue [#7](https://github.com/YanTKYS/slide/issues/7)）

- ルートに `LICENSE`（MIT License, Copyright (c) 2026 YanTKYS）を追加しました。`package.json` の `"license": "MIT"` とREADMEの表記と整合します。
- `THIRD-PARTY-NOTICES.txt` を追加し、同梱バンドルに含まれる第三者ライブラリの著作権表示とライセンス全文を収録しました。`assets/marp-core.bundle.js` を再配布するときは併せて配布してください。
- 「HTML出力」で生成するHTMLの冒頭に、Marp Core / Marpit（MIT）の原ライセンス全文を埋め込むようにしました。`default` テーマでは github-markdown-css（MIT）、`gaia` テーマでは highlight.js（BSD-3-Clause）の全文も加わります。出力HTMLを配布するときは、このコメントを残してください。
- `iSlide.html` の先頭にMITの表示コメントを追加しました。
- バンドル `assets/marp-core.bundle.js` の変更は、先頭のコメント1行のみです。Marp Core の機能・版は変わりません。

## 2026-08-25（アプリ version 0.1.1）

### README・ソースコメントの整理（[#6](https://github.com/YanTKYS/slide/pull/6)）

- 機能の変更はありません。READMEを現行仕様に合わせて整理し、`iSlide.html` のコメントを簡素化しました。
- READMEから「v0.1.0 で対応しないもの」の節（PPTX出力、独自ファイル形式など未実装機能の一覧）を削除しました。

## 2026-08-18（アプリ version 0.1.1）

### 通常操作で発生する不具合の修正（[#5](https://github.com/YanTKYS/slide/pull/5)）

- プレゼン表示中にキーを連打すると、スライド移動を取りこぼす問題を修正しました。
- 保存した左右の分割幅を狭い画面で復元すると、プレビューが0pxに潰れる問題を修正しました（localStorageに値が残るため、再読み込みしても直らない状態でした）。
- エラー表示に無関係な接頭辞（「Markdownを解析できませんでした:」）が付く問題を修正しました。
- テーマを変更するとエディタのカーソル位置が失われる問題を修正しました。
- スライドが0枚のときの、プレゼン表示の枚数表示を修正しました。

## 2026-08-15（アプリ version 0.1.0 → 0.1.1）

- `package.json` のバージョンを 0.1.0 から 0.1.1 に変更しました（[#3](https://github.com/YanTKYS/slide/pull/3)）。

### Marp Core の更新フローの追加（[#3](https://github.com/YanTKYS/slide/pull/3)、[#4](https://github.com/YanTKYS/slide/pull/4)）

- 依存 `@marp-team/marp-core` を範囲指定（`^4.4.0`）から完全固定（`4.4.0`）に変更しました。ロックファイルの解決版は変わらず 4.4.0 です。同梱バンドルと依存関係を一致させるためです。
- Dependabot（毎週）で `@marp-team/marp-core` と `esbuild` の更新PRを個別に作成する設定を追加しました。
- PR検証workflow（`verify-bundle.yml`）を追加しました。同梱バンドルが `package.json` / `package-lock.json` から再生成した結果と一致しない場合に失敗します。
- バンドル再生成用の手動実行workflow（`update-bundle.yml`）を追加しました。更新PRの自動マージは行いません。
- #4: `update-bundle.yml` のbuildとcommitを別jobに分離しました。書き込み権限を持つjobでは、依存関係のコードを実行しません。

## 2026-08-12（アプリ version 0.1.0）

### 初期実装（コミット `a236932`）

- Marp Markdown をブラウザ上で編集・プレビューする静的HTMLツールとして公開しました。
- 編集・プレビュー: 左にMarkdown、右にプレビュー。入力後に自動更新し、分割幅をドラッグで変更できます。プレビューは iframe 内で描画し、`file://` での起動にも対応します。
- スライド生成: `@marp-team/marp-core` 4.4.0 を使用します。`default` / `gaia` / `uncover` の3つの標準テーマを利用でき、テーマは front matter の `theme` を正本とします。
- 入出力: `.md` の読み込み・保存、単体で閲覧できるHTML出力、ブラウザの印刷機能によるPDF出力、プレゼン表示、localStorage による編集内容の一時保存。
- 配布: ビルド済みバンドル `assets/marp-core.bundle.js` を同梱し、利用端末に Node.js も外部通信も必要としません。外部通信を避けるため、絵文字画像（twemoji）の取得とテーマのWebフォント `@import` のみ無効にしています。

### 初期実装後の修正（[#1](https://github.com/YanTKYS/slide/pull/1)、[#2](https://github.com/YanTKYS/slide/pull/2)）

- #1: `package-lock.json` を `package.json` と整合させました（初期値のまま残っていたパッケージ名・版・ライセンス・依存の種別を修正）。READMEに、外部通信に関する範囲の明確化（iSlide自身は外部へアクセスしない）と、相対パス画像が `iSlide.html` を基準に解決される制約を追記しました。
- #2: `package-lock.json` に、`esbuild` のプラットフォーム別の依存が1つしか記録されていなかった問題を修正し、全プラットフォーム分を含めました。誤って紛れ込んでいた playwright 関連の記録も除きました。

## 依存ライブラリ

2026-08-12（初期実装）から現在まで、直接依存の版は変わっていません。

| ライブラリ | 区分 | 版 | 備考 |
| --- | --- | --- | --- |
| `@marp-team/marp-core` | devDependencies（バンドルへ同梱） | 4.4.0 | スライド生成エンジン。2026-08-15に完全固定 |
| `esbuild` | devDependencies | 0.28.2（`^0.28.2` 指定、ロックファイルの解決版） | バンドル生成のみに使用 |

主な内包ライブラリ（`package.json` には書かず、ロックファイルで固定。全一覧は `THIRD-PARTY-NOTICES.txt`）:

| ライブラリ | 版 | 備考 |
| --- | --- | --- |
| `@marp-team/marpit` | 3.2.2 | スライド変換の基盤 |
| `markdown-it` | 14.4.1 | 2026-12-27に14.3.0から更新 |
| `linkify-it` | 5.0.4 | 2026-12-27に5.0.2から更新 |
| `js-yaml` | 4.3.3 | 2026-12-27に4.3.1から更新 |
| `postcss-selector-parser` | 7.1.8 | 2026-12-27に7.1.5から更新 |

## 履歴から確認できない事項

- タグ・GitHub Releases が無いため、「リリース済み」の版は確認できません。0.1.1 がどの時点の内容を指すかは、`package.json` の変更日（2026-08-15）以外に根拠がありません。2026-08-18 以降の変更も版は 0.1.1 のままです。
- 0.1.0 から 0.1.1 へ変更した理由は、コミットメッセージ・PRに記載がありません。
- 初期実装（`a236932`）に対応するPRは確認できません。
