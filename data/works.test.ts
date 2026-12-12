import { describe, expect, it } from 'vitest';

import { isInProgress, works } from '@/data/works';

describe('isInProgress', () => {
  it('期間の終わりが空いている作品だけを、作っている途中とみなす', () => {
    expect(works.filter(isInProgress).map((work) => work.id)).toEqual(['wepico']);
  });
});
