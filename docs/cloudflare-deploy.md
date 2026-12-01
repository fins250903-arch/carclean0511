# Cloudflare への公開手順（初心者向け）

このサイトは **完成した HTML をそのまま置く静的サイト** です。
Vercel の「サーバーでページを作る」機能は使っていません。

## 今回のエラーは何だったか

ログの途中までは **成功** しています。

1. `npm run build` → 約 1100 ページの生成完了（`Success: Build command completed`）
2. そのあと Cloudflare が `npx wrangler deploy` を実行
3. リポジトリに `wrangler.jsonc` が無かったため、Wrangler が「Astro のサーバー版としてセットアップし直す」と判断
4. `npx astro add cloudflare` が `@astrojs/cloudflare` をインストールしようとして失敗

`@astrojs/cloudflare` は **SSR（アクセスのたびにサーバーで HTML を作る）用** です。
このサイトは `output: 'static'` なので **不要** です。入れると逆に壊れます。

## この PR で入る修正

- `wrangler.jsonc` … `dist/` を静的ファイルとして公開する設定
- `public/_redirects` … 以前 `vercel.json` にあった URL の 301 転送

## Cloudflare ダッシュボードで確認すること

Workers のプロジェクト設定を、次のまま（または次に直して）再デプロイしてください。

| 項目 | 値 |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Output / build directory | `dist` |
| Node.js | 22 |

再デプロイ後のログに、次が出ていれば成功です。

- `Success: Build command completed`
- `Uploaded` / `Deployed`（`astro add cloudflare` は出ない）

次の文言が出たら、まだ古い設定で動いています。この PR が `main` に入っているか確認してください。

- `Configuring project for Astro with "astro add cloudflare"`
- `Error installing dependencies`

## チャットボタン用の3つの値

Cloudflare の **Build variables and secrets**（ビルド変数とシークレット）は使いません。画面に無くて問題ありません。

埋め込みコードの3つは `src/data/chatWidget.ts` に書きます。

| ファイルの欄 | 埋め込みコード |
| --- | --- |
| `projectId` | `project-id` |
| `agentId` | `agent-id` |
| `location` | 通常は `global` |

空のあいだ、チャットボタンは出ません。値を入れて `main` に入ると、大阪・福岡・宮城の乗用車ページだけに小さな「チャット」ボタンが出ます。ボタンを押したときだけ、Dialogflow のスクリプトを読み込みます。

同じ名前の `PUBLIC_DIALOGFLOW_*` をビルド時に渡した場合は、ファイルよりそちらが優先されます。ランタイム変数とシークレットには入れません。

## ダッシュボード側でやらないこと

- 「Astro 用にセットアップしますか？」→ **No / 変更しない**
- `npx astro add cloudflare` を自分で実行しない
- `@astrojs/cloudflare` を `package.json` に足さない

## ドメイン（www と Vercel の旧 URL）

`_redirects` では **ホスト名ごとの転送はできません**。
次は Cloudflare の「Redirect Rules」か DNS で設定します。

- `www.carinteriorcleaning.jp` → `https://carinteriorcleaning.jp/...`
- `*.vercel.app` → 本番ドメイン（Vercel 側のリダイレクトを残してもよい）

## ブログ管理画面（Decap CMS）のログイン

`/admin/` の「GitHub でログイン」は `/api/auth` と `/api/callback` を使います。
ページ本体は静的ファイルのまま、この2つのURLだけ `workers/cms-auth.js` が処理します。

Cloudflare の **Workers & Pages → carclean0511 → Settings → ランタイム変数とシークレット** に、GitHub OAuth App と同じ値を入れてください。Type は **Secret** にし、最後にその欄の **Deploy** を押します。同じ Settings 内の「変数とシークレット」は別の欄です。そこに入れてもログインには届きません。

`wrangler.jsonc` の `keep_vars` は true です。ここに入れた値は、その後の Git デプロイでは消えません。Secret ではなく Text で入れた値が、この設定より前のデプロイで消えていることがあります。そのときは同じ2つを入れ直し、Deploy を押してください。

| 変数名 | 値 |
| --- | --- |
| `GITHUB_CLIENT_ID` | OAuth App の Client ID |
| `GITHUB_CLIENT_SECRET` | OAuth App の Client Secret |

OAuth App の Callback URL は `https://carinteriorcleaning.jp/api/callback` のままです。
変数を保存したあと、もう一度デプロイすると `/admin/#/collections/blog` からログインできます。
