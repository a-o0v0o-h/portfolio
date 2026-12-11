import { describe, expect, it } from 'vitest';

import { cn } from '@/lib/cn';

describe('cn', () => {
  it('クラス名を空白 1 つでつなぐ', () => {
    expect(cn('rounded-card', 'bg-glass')).toBe('rounded-card bg-glass');
  });

  it('false・null・undefined・空の文字を飛ばす', () => {
    expect(cn('a', false, null, undefined, '', '  ', 'b')).toBe('a b');
  });

  it('前後の空白をとる', () => {
    expect(cn(' a ', 'b  ')).toBe('a b');
  });

  it('何もなければ空の文字を返す', () => {
    expect(cn()).toBe('');
  });
});
