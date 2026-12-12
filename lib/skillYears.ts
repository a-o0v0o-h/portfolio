type Period = [string] | [string, string];

const toMonthIndex = (yearMonth: string) => {
  const [year, month] = yearMonth.split('-').map(Number);
  return year * 12 + month - 1;
};

// サーバーは UTC で動くので、日本時間の年と月を取る
const formatYearMonth = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Tokyo',
  year: 'numeric',
  month: '2-digit',
});

// 始めた月も終えた月も 1 か月として数える。期間がかぶった月は 1 回だけ数える
export const countMonths = (periods: Period[], today: Date) => {
  const current = toMonthIndex(formatYearMonth.format(today));
  const months = new Set<number>();
  for (const [from, to] of periods) {
    const end = Math.min(to ? toMonthIndex(to) : current, current);
    for (let month = toMonthIndex(from); month <= end; month++) months.add(month);
  }
  return months.size;
};

// 1 年で豆 1 つ。残りが半年以上なら薄い豆、半年未満なら枠だけの豆を足す
export const toBeans = (months: number) => {
  const beans: ('full' | 'part' | 'frame')[] = Array.from(
    { length: Math.floor(months / 12) },
    () => 'full',
  );
  const rest = months % 12;
  if (rest >= 6) beans.push('part');
  else if (rest > 0) beans.push('frame');
  return beans;
};

export const formatYears = (months: number) => {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (years === 0) return `${rest}か月`;
  if (rest === 0) return `${years}年`;
  return `${years}年${rest}か月`;
};
