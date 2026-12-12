import { describe, expect, it } from 'vitest';

import { formatPeriod, toYearsDecimal } from '@/lib/careerPeriod';

describe('formatPeriod', () => {
  it('始めと終わりの年月を点でつなぐ', () => {
    expect(formatPeriod(['2014-04', '2020-03'])).toBe('2014.04 – 2020.03');
  });

  it('終わりがなければ、始めだけを書く', () => {
    expect(formatPeriod(['2026-06'])).toBe('2026.06 –');
  });
});

describe('toYearsDecimal', () => {
  it('月の数を年にして、小数 2 けたで書く', () => {
    expect(toYearsDecimal(81)).toBe('6.75');
    expect(toYearsDecimal(24)).toBe('2.00');
    expect(toYearsDecimal(82)).toBe('6.83');
  });
});
