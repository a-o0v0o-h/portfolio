import { describe, expect, it } from 'vitest';

import { pickBarLayer } from '@/lib/barLayer';

describe('pickBarLayer', () => {
  it('いちばん上にいるときは、最初の層を選ぶ', () => {
    expect(
      pickBarLayer([
        { layer: 'foam', top: 0 },
        { layer: 'espresso', top: 800 },
      ]),
    ).toBe('foam');
  });

  it('次の層の波がまんなかまで上がるまでは、上の層のまま', () => {
    expect(
      pickBarLayer([
        { layer: 'foam', top: -800 },
        { layer: 'espresso', top: -199 },
      ]),
    ).toBe('foam');
  });

  it('次の層の波のまんなかを過ぎたら、その層を選ぶ', () => {
    expect(
      pickBarLayer([
        { layer: 'foam', top: -1000 },
        { layer: 'espresso', top: -200 },
        { layer: 'swirl', top: 900 },
      ]),
    ).toBe('espresso');
  });

  it('層がなければ、何も選ばない', () => {
    expect(pickBarLayer([])).toBeUndefined();
  });
});
