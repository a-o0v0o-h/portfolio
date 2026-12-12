// 勤め先の名前は出さず、何をしている会社かで書く
// レシートの小計は、学校を研究でのプログラミング、本業をエンジニアの期間として数える
export const careerEntries = [
  {
    kind: '学校',
    period: ['2018-04', '2020-03'],
    place: '大学院',
    lines: [
      '舞台俳優として活動しながら物理を専攻',
      '研究で分子シミュレーションに取り組み、C と Fortran でプログラミングを始める',
    ],
  },
  {
    kind: '本業',
    period: ['2020-04', '2022-03'],
    place: '事業会社',
    lines: ['サポート・導入、開発、新人教育まで幅広く担当'],
  },
  {
    kind: '本業',
    period: ['2022-04', '2024-09'],
    place: 'メーカー',
    lines: ['自社 EC サイトや、業務効率化ツールを開発'],
  },
  {
    kind: '本業',
    period: ['2024-10', '2026-12'],
    place: '事業会社',
    lines: ['SNS 管理ツールの開発・改善など'],
  },
  {
    kind: '副業',
    period: ['2025-02', '2026-04'],
    place: 'メーカー',
    lines: ['正社員として勤めていた会社を退職後、業務委託としてふたたびジョイン'],
  },
  {
    kind: '副業',
    period: ['2026-06'],
    place: 'プログラミングスクール',
    lines: ['社会人向けに Git・TypeScript・Next.js・Python・Docker・AI 駆動開発などを教える'],
  },
] satisfies {
  kind: '学校' | '本業' | '副業';
  period: [string] | [string, string];
  place: string;
  lines: string[];
}[];
