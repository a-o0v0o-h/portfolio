import { describe, expect, it } from 'vitest';

import { countMonths, formatYears, toBeans } from '@/lib/skillYears';

const today = new Date(2026, 11, 12);

describe('countMonths', () => {
  it('今も使っている技術は、始めた月から今月までを数える', () => {
    expect(countMonths([['2020-04']], today)).toBe(81);
  });

  it('いくつかの期間は足して、始めた月と終えた月も 1 か月に数える', () => {
    expect(
      countMonths(
        [
          ['2021-06', '2022-03'],
          ['2024-10', '2026-12'],
        ],
        today,
      ),
    ).toBe(37);
  });

  it('今月は日本時間で決める', () => {
    expect(countMonths([['2026-12']], new Date('2026-11-30T15:00:00Z'))).toBe(1);
    expect(countMonths([['2026-12']], new Date('2026-11-30T14:59:00Z'))).toBe(0);
  });

  it('期間がかぶった月は 1 回だけ数える', () => {
    expect(
      countMonths(
        [
          ['2024-10', '2026-12'],
          ['2025-02', '2026-04'],
        ],
        today,
      ),
    ).toBe(27);
  });

  it('まだ来ていない月は数えない', () => {
    expect(countMonths([['2027-03']], today)).toBe(0);
    expect(countMonths([['2026-10', '2027-05']], today)).toBe(3);
  });
});

describe('toBeans', () => {
  it('1 年で豆 1 つ。ちょうどの年数なら足さない', () => {
    expect(toBeans(36)).toEqual(['full', 'full', 'full']);
  });

  it('残りが半年以上なら薄い豆、半年未満なら枠だけの豆を足す', () => {
    expect(toBeans(18)).toEqual(['full', 'part']);
    expect(toBeans(17)).toEqual(['full', 'frame']);
    expect(toBeans(2)).toEqual(['frame']);
  });
});

describe('formatYears', () => {
  it('年と月で書き、0 の方は書かない', () => {
    expect(formatYears(81)).toBe('6年9か月');
    expect(formatYears(24)).toBe('2年');
    expect(formatYears(8)).toBe('8か月');
  });
});
