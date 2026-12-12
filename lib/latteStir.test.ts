import { describe, expect, it } from 'vitest';

import { isResting, pushBlob, restingBlob, settleBlob, stepsFor } from '@/lib/latteStir';

const center = { x: 100, y: 100 };

describe('pushBlob', () => {
  it('指が届く範囲なら、指の動いた向きへ押す', () => {
    const blob = pushBlob(restingBlob, center, { x: 110, y: 100 }, { x: 20, y: -10 }, 200);
    expect(blob.vx).toBeGreaterThan(0);
    expect(blob.vy).toBeLessThan(0);
  });

  it('指に近い泡ほど強く押す', () => {
    const near = pushBlob(restingBlob, center, { x: 110, y: 100 }, { x: 20, y: 0 }, 200);
    const far = pushBlob(restingBlob, center, { x: 250, y: 100 }, { x: 20, y: 0 }, 200);
    expect(near.vx).toBeGreaterThan(far.vx);
  });

  it('指が届かない泡は動かさない', () => {
    const blob = pushBlob(restingBlob, center, { x: 400, y: 100 }, { x: 20, y: 0 }, 200);
    expect(blob).toEqual(restingBlob);
  });
});

describe('settleBlob', () => {
  it('押された泡は、しばらくすると元の場所で止まる', () => {
    let blob = pushBlob(restingBlob, center, center, { x: 60, y: 30 }, 200);
    blob = settleBlob(blob);
    expect(blob.x).toBeGreaterThan(0);
    for (let frame = 0; frame < 600 && !isResting(blob); frame += 1) {
      blob = settleBlob(blob);
    }
    expect(isResting(blob)).toBe(true);
  });

  it('どれだけ強く押しても、元の場所から離れすぎない', () => {
    let blob = { x: 0, y: 0, vx: 5000, vy: -5000 };
    for (let frame = 0; frame < 5; frame += 1) {
      blob = settleBlob(blob);
      expect(Math.abs(blob.x)).toBeLessThanOrEqual(140);
      expect(Math.abs(blob.y)).toBeLessThanOrEqual(140);
    }
  });
});

describe('isResting', () => {
  it('止まっている泡だけを止まっているとみなす', () => {
    expect(isResting(restingBlob)).toBe(true);
    expect(isResting({ x: 10, y: 0, vx: 0, vy: 0 })).toBe(false);
    expect(isResting({ x: 0, y: 0, vx: 2, vy: 0 })).toBe(false);
  });
});

describe('stepsFor', () => {
  it('経った時間を、60Hz の何コマぶんかに直す', () => {
    expect(stepsFor(1000 / 60, 0).steps).toBe(1);
    expect(stepsFor(50, 0).steps).toBe(3);
  });

  it('120Hz の画面では、2 回に 1 回だけ進める', () => {
    const first = stepsFor(1000 / 120, 0);
    const second = stepsFor(1000 / 120, first.carry);
    expect(first.steps + second.steps).toBe(1);
  });

  it('長く止まっていても、一気に進めすぎない', () => {
    expect(stepsFor(5000, 0)).toEqual({ steps: 10, carry: 0 });
  });
});
