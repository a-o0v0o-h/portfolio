'use client';

import { useEffect } from 'react';

import { pickBarLayer } from '@/lib/barLayer';

// iPhone の Safari は theme-color を使わず body の背景色を上と下のバーに塗るので、
// 画面の上に見えている層を body に書いて、その層の色に切り替える
export const BrowserBarColor = () => {
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const layers = [...document.querySelectorAll<HTMLElement>('[data-latte-layer]')].map(
        (element) => ({
          layer: element.dataset.latteLayer ?? '',
          top: element.getBoundingClientRect().top,
        }),
      );
      const layer = pickBarLayer(layers);
      if (layer && document.body.dataset.bar !== layer) {
        document.body.dataset.bar = layer;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return null;
};
