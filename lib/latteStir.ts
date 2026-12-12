// 背景のラテを指でかき混ぜたときの、泡ひとつぶんの動き。
// 指の近くの泡ほど、指の動いた向きへ強く押され、ばねで元の場所へゆっくり戻る

export type Blob = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

export type Point = {
  x: number;
  y: number;
};

const strength = 0.35;
const spring = 0.04;
const damping = 0.9;
const maxOffset = 140;
const restDistance = 0.3;
const restSpeed = 0.05;

export const restingBlob: Blob = { x: 0, y: 0, vx: 0, vy: 0 };

export const pushBlob = (
  blob: Blob,
  center: Point,
  pointer: Point,
  moved: Point,
  reach: number,
): Blob => {
  const distance = Math.hypot(pointer.x - center.x, pointer.y - center.y);
  if (distance >= reach) return blob;
  const falloff = (1 - distance / reach) ** 2;
  return {
    ...blob,
    vx: blob.vx + moved.x * strength * falloff,
    vy: blob.vy + moved.y * strength * falloff,
  };
};

const clamp = (value: number) => Math.max(-maxOffset, Math.min(maxOffset, value));

export const settleBlob = (blob: Blob): Blob => {
  const vx = (blob.vx - blob.x * spring) * damping;
  const vy = (blob.vy - blob.y * spring) * damping;
  return { x: clamp(blob.x + vx), y: clamp(blob.y + vy), vx, vy };
};

export const isResting = (blob: Blob) =>
  Math.hypot(blob.x, blob.y) < restDistance && Math.hypot(blob.vx, blob.vy) < restSpeed;

// settleBlob は 60Hz の 1 コマぶん進める。経った時間を、何コマぶん進めるかに直す。
// 1 コマに満たない半端な時間は次に持ち越す。久しぶりに戻ったときに一気に飛ばないよう、上限を決める
const frameMs = 1000 / 60;
const maxSteps = 10;

export const stepsFor = (elapsedMs: number, carry: number) => {
  const frames = carry + elapsedMs / frameMs;
  const steps = Math.min(maxSteps, Math.floor(frames));
  return { steps, carry: steps === maxSteps ? 0 : frames - steps };
};
