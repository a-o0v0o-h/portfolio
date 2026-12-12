const toDot = (yearMonth: string) => yearMonth.replace('-', '.');

// 終わりのない期間は、今も続いているので終わりを書かない（画面では NOW のラベルを添える）
export const formatPeriod = ([from, to]: [string] | [string, string]) => {
  return to ? `${toDot(from)} – ${toDot(to)}` : `${toDot(from)} –`;
};

// レシートの金額のように、年数を小数 2 けたで書く（81 か月 → 6.75）
export const toYearsDecimal = (months: number) => (months / 12).toFixed(2);
