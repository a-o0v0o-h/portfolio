// 期間は [始めた月, 終えた月] で書く。今も使っているものは終えた月を書かない
// 会社で使っていた技術は 2026-12 で終わりにする
export const skillGroups = [
  {
    name: '言語',
    skills: [
      { name: 'JavaScript', periods: [['2020-04']] },
      { name: 'TypeScript', periods: [['2023-04']] },
      {
        name: 'Go',
        periods: [
          ['2021-06', '2022-03'],
          ['2024-10', '2026-12'],
        ],
      },
      {
        name: 'Python',
        periods: [['2020-12', '2020-12'], ['2026-06']],
      },
    ],
  },
  {
    name: 'フレームワーク・ライブラリ',
    skills: [
      { name: 'React', periods: [['2021-06']] },
      {
        name: 'Next.js',
        periods: [['2021-06', '2022-03'], ['2023-04', '2024-09'], ['2025-01']],
      },
      { name: 'React Native', periods: [['2026-11']] },
      { name: 'Expo', periods: [['2026-11']] },
      { name: 'Tailwind CSS', periods: [['2026-03']] },
      { name: 'Redux Toolkit', periods: [['2024-10', '2026-12']] },
      { name: 'styled-components', periods: [['2024-10', '2026-12']] },
      { name: 'Storybook', periods: [['2024-10', '2026-12']] },
    ],
  },
  {
    name: 'データベース・サービス',
    skills: [
      { name: 'MySQL', periods: [['2024-10', '2026-12']] },
      { name: 'BigQuery', periods: [['2024-10', '2026-12']] },
      // Supabase のデータベースも PostgreSQL なので、PostgreSQL には Supabase の期間も入れる
      { name: 'PostgreSQL', periods: [['2021-06', '2022-03'], ['2025-01']] },
      { name: 'Supabase', periods: [['2025-01']] },
      { name: 'Prisma', periods: [['2025-01']] },
    ],
  },
  {
    name: 'その他',
    skills: [
      { name: 'Git / GitHub', periods: [['2020-04']] },
      { name: 'Jest', periods: [['2024-10']] },
      { name: 'Vitest', periods: [['2026-03']] },
      { name: 'Playwright', periods: [['2026-03']] },
      { name: 'OpenAI API', periods: [['2026-03']] },
      { name: 'Claude Code', periods: [['2026-02']] },
    ],
  },
] satisfies {
  name: string;
  skills: { name: string; periods: ([string] | [string, string])[] }[];
}[];
