// 作った順（古い順）に並べる
export const works = [
  {
    id: 'wedding-reception',
    name: '結婚式受付アプリ',
    period: '2025.01-03',
    kind: 'Web アプリ',
    summary: '受付も案内もスマホで！結婚式用のアプリ',
    description:
      '結婚式に来てくれる人が、自分のスマホで当日の流れ・席・料理・泊まるホテルの案内を見られるアプリ。受付では芳名帳の代わりに、一人ひとりの QR コードを読み取って、来た人を記録します。',
    tech: ['Next.js', 'Prisma', 'Supabase', 'Yamada UI', 'Jotai', 'SWR'],
    image: {
      src: '/images/works/weddingReception.jpg',
      alt: '結婚式受付アプリの画面。スタッフの受付画面、ゲストの受付用 QR コード、席次表が並んでいる',
    },
  },
  {
    id: 'stellar-diary',
    name: 'Stellar Diary',
    period: '2026.03-04',
    kind: 'Web アプリ',
    summary: '気持ちを星空に変える日記アプリ',
    description:
      'つぶやきを星空で見せる日記アプリ。書いた気持ちを AI が読み取り、ポジティブ度・エネルギー・感情の強さを、星の位置・大きさ・明るさに変えます。書いた内容はブラウザの中だけに保存します。',
    tech: ['Next.js', 'Tailwind CSS', 'OpenAI API', 'Vitest', 'Playwright'],
    url: 'https://stellar-diary-neon.vercel.app',
    image: {
      src: '/images/works/stellarDiary.jpg',
      alt: 'Stellar Diary の画面。夜空に星が浮かび、ひとことを書く欄と気持ちの数値が出ている',
    },
  },
  {
    id: 'wepico',
    name: 'Wepico',
    period: '2026.11-',
    kind: 'Web アプリ',
    summary: 'みんなで候補をスワイプして決めるアプリ',
    description:
      'お店や旅行先、誰かへのプレゼントなど、みんなで決めたいものを投票で決められるアプリ。お題を作ってリンクを送ると、もらった人はアプリを入れずにブラウザで候補を出し、スワイプでアリ・ナシをつけられます。',
    tech: ['Expo', 'React Native', 'Supabase', 'Vitest', 'Playwright'],
    image: {
      src: '/images/works/wepico.jpg',
      alt: 'Wepico の画面。候補の「箱根」にアリをつけるカードと、決まった候補の一覧が出ている',
    },
  },
  {
    id: 'portfolio',
    name: 'ポートフォリオ',
    period: '2026.12',
    kind: 'Web サイト',
    summary: 'このサイト',
    description:
      'このポートフォリオサイト。はらちゃんが好きなカフェとカフェラテをイメージしています。AI 開発では人間のレビューがボトルネックになっているとの考えから、開発とコードのレビューを AI に任せ、成果物（画面）のみを人がレビューする進め方を実験的に試しました。そのぶん、テスト・CI・脆弱性のチェックは入念にしています。',
    tech: ['Next.js', 'Tailwind CSS', 'Vitest', 'Playwright', 'Claude Code'],
    image: {
      src: '/images/works/portfolio.jpg',
      alt: 'このポートフォリオの画面。PC ではプロフィール、スマホでは個人開発の一覧が出ている',
    },
  },
];

export type Work = (typeof works)[number];

// 期間の終わりが空いている（「2026.11-」のような）作品は、まだ作っている途中
export const isInProgress = (work: Work) => work.period.endsWith('-');
