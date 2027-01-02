# portfolio

はらちゃんの自己紹介サイト。Next.js（App Router）+ TypeScript + Tailwind CSS。

## 動かし方

Node 26 を使う（`.nvmrc`）。

```bash
npm install
npm run dev   # http://localhost:3000
npm run build # 本番用にビルド
npm run check  # lint・フォーマット・型チェック・テスト・E2E をまとめて流す
npm run test:watch # Vitest を見はりモードで動かす
npm run test:e2e # Playwright で E2E を流す
npm run format # Prettier で整える
```

## 環境変数

お問い合わせ（`/contact`）で使う。Vercel の Environment Variables に入れる。

| 名前                             | 中身                                                                                 |
| -------------------------------- | ------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile のサイトキー。ないとウィジェットを出さず、送れない              |
| `TURNSTILE_SECRET_KEY`           | Turnstile のシークレットキー                                                         |
| `NOTION_CONTACT_TOKEN`           | Notion のインテグレーションのトークン。「ポートフォリオ お問い合わせ」につないでおく |

手元で送るところまで試すときは、Turnstile のテスト用のキー（サイトキー `1x00000000000000000000AA`、シークレット `1x0000000000000000000000000000000AA`）を `.env.local` に入れる。

## E2E

Playwright で、PC（`pc`）とスマホ（`sp`）の幅でページを開いて確かめる。テストは `e2e/` に置く。

```bash
npx playwright install chromium # 初めてのときだけ、ブラウザを入れる
npm run test:e2e
npm run test:e2e -- --project=sp # スマホの幅だけ
npm run test:e2e -- --ui # 画面を見ながら動かす
```

- 手元では開発用のサーバー（`npm run dev`）を立てて開く。すでに動いていればそれを使う
- CI ではビルドしたもの（`npm run start`）を開く。落ちたときの記録は、Actions の `playwright-test-results` から見られる

## フォルダ

- `app/` ページ
- `components/` 画面の部品
- `fonts/` 英字のフォント
- `e2e/` E2E のテスト（Playwright）
- `data/` プロフィール・スキル・作ったものの定数（TypeScript）
- `public/` 画像
- `scripts/` 日本語の全角チェックなど
- `.claude/skills/` Claude のスキル（`/portfolio-review` でブランチの変更をレビューする）
