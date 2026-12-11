# portfolio

はらちゃんの自己紹介サイト。Next.js（App Router）+ TypeScript + Tailwind CSS。

## 動かし方

Node 26 を使う（`.nvmrc`）。

```bash
npm install
npm run dev   # http://localhost:3000
npm run build # 本番用にビルド
npm run check  # lint・フォーマット・型チェックをまとめて流す
npm run format # Prettier で整える
```

## フォルダ

- `app/` ページ
- `data/` プロフィール・スキル・作ったものの定数（TypeScript）
- `public/` 画像
- `scripts/` 日本語の全角チェックなど
