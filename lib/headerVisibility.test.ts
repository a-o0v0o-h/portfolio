import { describe, expect, it } from 'vitest';

import { judgeHeader } from '@/lib/headerVisibility';

describe('judgeHeader', () => {
  it('下へスクロールしたらしまい、上へ戻したら出す', () => {
    expect(judgeHeader(200, 300)).toBe('hide');
    expect(judgeHeader(300, 200)).toBe('show');
  });

  it('ページの頭のあたりでは、下へスクロールしても出しておく', () => {
    expect(judgeHeader(0, 64)).toBe('show');
    expect(judgeHeader(60, 65)).toBe('hide');
  });

  it('Safari の引っぱりで上にはみ出したときも出す', () => {
    expect(judgeHeader(0, -40)).toBe('show');
  });

  it('4px より小さい動きでは、いまのままにする', () => {
    expect(judgeHeader(300, 303)).toBe('keep');
    expect(judgeHeader(300, 297)).toBe('keep');
    expect(judgeHeader(300, 304)).toBe('hide');
  });
});
