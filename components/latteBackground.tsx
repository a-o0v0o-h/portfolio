'use client';

import { useEffect, useRef } from 'react';

import {
  type Blob,
  type Point,
  isResting,
  pushBlob,
  restingBlob,
  settleBlob,
  stepsFor,
} from '@/lib/latteStir';

// place は置き場所と大きさで、指でかき混ぜるとこの外側ごと動く。look は色とゆっくり漂う動き
const blobs = [
  { place: 'h-64 w-80 sm:h-110 sm:w-130 -left-15 top-1/16', look: 'bg-foam animate-drift-1' },
  { place: 'h-72 w-60 sm:h-115 sm:w-95 -right-30 top-1/4', look: 'bg-coffee animate-drift-2' },
  {
    place: 'h-64 w-76 sm:h-100 sm:w-120 left-1/16 top-3/5',
    look: 'bg-foam-soft animate-drift-3',
  },
  {
    place: 'h-64 w-56 sm:h-105 sm:w-90 -right-10 bottom-1/20',
    look: 'bg-coffee-soft animate-drift-4',
  },
  { place: 'h-40 w-48 sm:h-65 sm:w-75 -left-20 -bottom-10', look: 'bg-espresso animate-drift-5' },
];

export const LatteBackground = () => {
  const places = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let states: Blob[] = blobs.map(() => restingBlob);
    let lastPoint: Point | null = null;
    let frame = 0;
    let lastTime: number | null = null;
    let carry = 0;

    // 画面の書き換えの速さ（60Hz・120Hz）や重さで戻る速さが変わらないよう、経った時間のぶんだけ進める
    const draw = (time: number) => {
      const next = stepsFor(lastTime === null ? 0 : time - lastTime, carry);
      carry = next.carry;
      lastTime = time;
      for (let step = 0; step < next.steps; step += 1) states = states.map(settleBlob);
      states.forEach((state, index) => {
        const element = places.current[index];
        if (element) element.style.transform = `translate3d(${state.x}px, ${state.y}px, 0)`;
      });
      if (states.every(isResting)) {
        frame = 0;
        lastTime = null;
        carry = 0;
        return;
      }
      frame = requestAnimationFrame(draw);
    };

    const stir = (point: Point) => {
      if (lastPoint) {
        const moved = { x: point.x - lastPoint.x, y: point.y - lastPoint.y };
        states = states.map((state, index) => {
          const element = places.current[index];
          if (!element) return state;
          const rect = element.getBoundingClientRect();
          const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
          return pushBlob(state, center, point, moved, Math.max(rect.width, rect.height));
        });
        if (!frame) frame = requestAnimationFrame(draw);
      }
      lastPoint = point;
    };

    // 指で触ったときは、画面のスクロールを止めないように touch の方で受ける
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') stir({ x: event.clientX, y: event.clientY });
    };
    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) stir({ x: touch.clientX, y: touch.clientY });
    };
    const forgetPoint = () => {
      lastPoint = null;
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', forgetPoint);
    document.documentElement.addEventListener('pointerleave', forgetPoint);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', forgetPoint);
      document.documentElement.removeEventListener('pointerleave', forgetPoint);
    };
  }, []);

  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-latte">
      {blobs.map(({ place, look }, index) => (
        <div
          key={place}
          ref={(element) => {
            places.current[index] = element;
          }}
          data-latte-blob
          className={`absolute will-change-transform ${place}`}
        >
          <div
            className={`size-full rounded-blob blur-blob will-change-transform motion-reduce:animate-none ${look}`}
          />
        </div>
      ))}
    </div>
  );
};
