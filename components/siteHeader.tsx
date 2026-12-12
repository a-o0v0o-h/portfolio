'use client';

import { useEffect, useRef, useState } from 'react';

import { sectionLinks } from '@/data/sections';
import { judgeHeader } from '@/lib/headerVisibility';

// リンクの幅だけのガラスのカプセルを、まんなかに浮かせる。
// 外枠は画面の幅いっぱいにあるので、カプセルの横でも下のページを押せるよう、押せるのはカプセルだけにする。
// 読んでいる文にかぶらないよう、下へ読み進めたら上にしまい、上へ戻したら出す
export const SiteHeader = () => {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  // しまうのは、見ている人が自分で読み進めたときだけにする。
  // ページを開いた直後やリンクで飛んだあとは、ブラウザが動かすスクロール（なめらかなスクロール・スナップ・
  // 印の付いた URL・位置の復元）がいつまで届くか決まらないので、また自分で操作しはじめるまで見送る
  const jumping = useRef(true);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (jumping.current) {
        lastY.current = y;
        return;
      }
      const judge = judgeHeader(lastY.current, y);
      if (judge === 'keep') return;
      lastY.current = y;
      setHidden(judge === 'hide');
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const endJump = () => {
      jumping.current = false;
    };
    const userInputs: (keyof WindowEventMap)[] = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    lastY.current = window.scrollY;
    window.addEventListener('scroll', schedule, { passive: true });
    for (const type of userInputs) window.addEventListener(type, endJump, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      for (const type of userInputs) window.removeEventListener(type, endJump);
    };
  }, []);

  return (
    <header
      data-hidden={hidden}
      className="pointer-events-none fixed inset-x-0 top-0 z-10 flex justify-center px-3 pt-3 transition-transform duration-300 ease-in-out motion-reduce:transition-none data-[hidden=true]:not-focus-within:-translate-y-28"
    >
      <nav
        aria-label="ページ内のセクション"
        className="pointer-events-auto rounded-full border border-glass-line bg-glass-strong p-1 shadow-glass backdrop-blur-glass backdrop-saturate-160 not-supports-[backdrop-filter:blur(0)]:bg-card"
      >
        <ul className="flex">
          {sectionLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => {
                  jumping.current = true;
                }}
                className="flex h-10 items-center rounded-full px-3 text-small whitespace-nowrap text-primary-text hover:bg-frame sm:px-4 sm:tracking-label"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
