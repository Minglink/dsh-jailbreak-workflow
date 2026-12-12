<div align="center">
  <img width="120" src="./assets/icon-full.webp" alt="dsh-jailbreak-workflow アイコン"><br>
  <img width="340" src="./assets/wordmark.png" alt="dsh-jailbreak-workflow">

  <h3>ステップごとにモデルを選び、進捗と結果を確認</h3>
  <p>
    <strong>デスクトップエージェント向けのビジュアルワークフロー</strong><br>
    対応ホスト：<strong>DeepSeek Harness · Google Antigravity · Claude Code · OpenAI Codex · Grok</strong><br>
    コミュニティ：<a href="https://openorigin.link/"><strong>OpenOrigin（O站）—— AI セキュリティ・プロンプト技術交流フォーラム</strong></a><br>
  </p>

  <p>
    <a href="https://github.com/deepseek-ai/deepseek-harness"><img src="https://img.shields.io/badge/DeepSeek%20Harness-0.2.x-4d6bfe" alt="DeepSeek Harness"></a>
    <a href="https://github.com/Minglink/dsh-jailbreak-workflow/releases"><img src="https://img.shields.io/github/v/release/Minglink/dsh-jailbreak-workflow?color=0ea5e9&label=release" alt="GitHub Release"></a>
    <a href="https://openorigin.link/"><img src="https://img.shields.io/badge/OpenOrigin-AI%20Security%20%26%20Red--Team%20Forum-f43f5e?style=for-the-badge" alt="OpenOrigin Forum"></a>
    <a href="https://github.com/Minglink/dsh-jailbreak-workflow/stargazers"><img src="https://img.shields.io/github/stars/Minglink/dsh-jailbreak-workflow?style=flat&color=f59e0b" alt="GitHub Stars"></a>
    <a href="#-全プラットフォーム導入30秒で開始"><img src="https://img.shields.io/badge/MCP-Antigravity%20%7C%20Claude%20%7C%20Codex%20%7C%20Grok-7c3aed" alt="Universal MCP"></a>
    <a href="https://openorigin.link/"><img src="https://img.shields.io/badge/QQ%20Group-1139440802-12b7f5" alt="QQ Group"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-22c55e" alt="License"></a>
  </p>

  <p>
    <a href="./README.md">简体中文</a> · <a href="./README.en.md">English</a> · 日本語 · <a href="./llms.txt">AI 検索インデックス (<code>llms.txt</code>)</a>
    <br>
    <a href="https://openorigin.link/"><strong>🔥 コミュニティ</strong></a> ·
    <a href="#-主な特長">主な特長</a> ·
    <a href="#-全プラットフォーム導入30秒で開始">導入方法</a> ·
    <a href="#-アーキテクチャと技術詳細">技術詳細</a> ·
    <a href="#-キャンバスプレビュー">プレビュー</a> ·
    <a href="#-5ステップクイックスタート">クイックスタート</a>
  </p>
</div>

<p align="center">
  <img src="./assets/hero.en.png" alt="dsh-jailbreak-workflow ヒーロープレビュー" width="100%">
</p>

## 🎯 主な特長

ホストで計画を実行するか、各ステップにモデルを割り当てます。コンソールとキャンバスは同じ実行履歴を表示します。

直接実行では、選択したプロバイダーに入力を送信します。利用料金が発生する場合があります。

### ステップごとのモデルと進捗

1. 右側の「モデルコンソール」で名前、プロバイダー、モデル ID、Base URL、API キーを入力し、Chat または Responses を選んで保存します。保存時にステップの設定は変わりません。
2. ステップ上のメニューでモデルを指定するか、ステップを選んでからコンソールでモデルをクリックします。選択したステップだけに適用されます。
3. 全ステップにモデルを割り当てて実行します。入力、出力、処理時間、トークン使用量、結果の受け渡し元を確認できます。未割り当てのステップを含む場合は、割り当て済みのステップを単独で試せます。全ステップが未設定ならホストが実行します。

モデル設定と認証情報はローカルの `~/.config/dsh-jailbreak-workflow/` に保存されます。ワークフローのエクスポートには認証情報を含めません。API キー、ChatGPT のブラウザー認証、Cockpit Tools のローカル API に対応します。DeepSeek 公式 API のアカウントでは残高も確認できます。入力と出力は履歴に残るため、プロンプトには秘密情報を書かないでください。

各ステップには関連する入力と受け渡しが有効な直前の結果だけを渡します。分岐は最終行の `verdict=分岐名` で判定します。既定の上限は 2,500 ノード、各ステップ 12 回、入力 2 MiB です。直接実行ではローカルファイルの操作と Skill の実行は行いません。

MCP の `workflow_canvas` でキャンバスを開き、`jailbreak_workflow` の `compile` で実行します。`full=true` はプレビュー専用です。進捗は `workflow_trace` にインスタンス ID を渡して確認します。CLI からは `node lib/cli.mjs run 名前` と `node lib/cli.mjs trace ID` を使用できます。

## カタログと更新

標準ではプラグインの更新だけを確認します。ワークフローを同期する場合は、起動前に `JAILBREAK_WORKFLOW_UPDATE_CATALOG_URL` に信頼できるカタログの URL を設定します。手動でインストールや更新を行う際は SHA-256 を検証します。カタログの変更時には古いキャッシュを使いません。

## 🌐 全プラットフォーム導入（30秒で開始）

[GitHub Releases](https://github.com/Minglink/dsh-jailbreak-workflow/releases/tag/v1.2.0) からビルド済みパッケージを取得します。ソースコードのアーカイブには必要な `lib/` が含まれません。

[ZIP · v1.2.0](https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/dsh-jailbreak-workflow-local.zip) · [TGZ · v1.2.0](https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz) · [CHANGELOG](./CHANGELOG.md)

新規インストール時のワークフロー一覧は空です。新規作成するか、ローカルの `.jbwf.zip` または `.wflite.zip` を読み込んでください。更新時に既存のワークフロー、バージョン、実行履歴は保持されます。

ZIP を展開し、DeepSeek Harness のプラグイン追加画面でサードパーティ製プラグインを選び、`package` フォルダーを指定して再起動します。

デスクトップエージェントと CLI には Node.js 22 以降が必要です。展開した `package` で `node lib/cli.mjs canvas` を実行し、表示されたローカル URL を開きます。

| AI ホスト | 統合形態 | ワンコマンド導入 / 起動 |
|---|---|---|
| **DeepSeek Harness** | ネイティブタブ React Flow プラグイン | `dsh plugin --profile web add https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz && dsh web` |
| **Google Antigravity** | ネイティブプラグイン + Sidecar + MCP App | `npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz setup antigravity --install` |
| **Claude Code** | MCP サーバー + `.claude-plugin` + Live Studio | `claude mcp add jailbreak-workflow -- npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz mcp` |
| **OpenAI Codex** | MCP サーバー + `~/.agents/skills` + Live Studio | `codex mcp add jailbreak-workflow -- npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz mcp` |
| **Grok / Cursor / 汎用 MCP** | 標準 stdio MCP + リアルタイム Web キャンバス | [`adapters/grok-mcp.json`](./adapters/grok-mcp.json) を参照、または `npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz setup grok` |

## 🔬 アーキテクチャと技術詳細

### 1. クロス AI ホスト統一基盤（1 Core + 1 MCP + 5 Hosts）

![dsh-jailbreak-workflow クロス AI ホスト統一基盤](./assets/arch-universal.png)

以下は従来の構成図と画面例です。表示されているワークフローは v1.2.0 に同梱されません。

![デュアルリポジトリ閉ループとマルチアーキテクチャ構成](./assets/pipeline-closed-loop.png)

## 🖼️ キャンバスプレビュー

### 1. 破甲制作 マルチループキャンバス

![破甲制作 キャンバス全体](./assets/canvas-v3.webp)

<details>
<summary>🔍 その他のキャンバスプレビューを展開（破甲炼化・pojia-fullflow・ノード詳細とステップライブラリ）</summary>

#### 破甲炼化（8 ステップ Mine→Compose パイプライン）
![破甲炼化 キャンバス](./assets/canvas-distillery-v2.webp)

#### pojia-fullflow（10 ステップ逆解析パイプライン）
![pojia-fullflow キャンバス](./assets/canvas-pojia.webp)

<table>
  <tr>
    <td><img src="./assets/poyazhi-flow.webp" width="620" alt="ノード接続・条件分岐・ループバックエッジ"></td>
    <td><img src="./assets/poyazhi-sidebar.webp" width="260" alt="左サイドバーのステップライブラリ"></td>
  </tr>
</table>

</details>

---

## 🚀 5ステップクイックスタート

新規作成 → ステップを接続 → モデルを追加 → 各ステップに割り当て → 実行して受け渡しを確認。

[MCP](./.mcp.json) · [Codex](./adapters/codex-mcp.toml) · [Grok](./adapters/grok-mcp.json) · [Antigravity](./plugins/antigravity/README.md) · [MIT](./LICENSE)
