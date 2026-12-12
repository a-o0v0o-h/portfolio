'use client';

import { useState } from 'react';

import { Badge } from '@/components/badge';
import type { LikeMotion } from '@/data/profile';

const motionClassNames: Record<LikeMotion, string> = {
  dance: 'animate-like-dance',
  hop: 'animate-like-hop',
  squish: 'animate-like-squish',
  heart: '',
  puff: 'animate-like-puff',
};

type Props = {
  label: string;
  motion: LikeMotion;
};

export const LikeBadge = ({ label, motion }: Props) => {
  const [playCount, setPlayCount] = useState(0);
  const playing = playCount > 0;

  return (
    <button
      type="button"
      onClick={() => setPlayCount((count) => count + 1)}
      className="relative block cursor-pointer rounded-full"
    >
      {/* 押すたびに key を変えて作り直し、動いている途中でも最初から動かす */}
      <span
        key={playCount}
        className={`block ${playing ? motionClassNames[motion] : ''} motion-reduce:animate-none`}
      >
        <Badge>{label}</Badge>
        {/* ラテアートは上の段のバッジに隠れないよう手前に出す */}
        {playing && motion === 'heart' && (
          <span
            aria-hidden
            data-latte-heart
            className="absolute bottom-full left-1/2 z-10 mb-0.5 grid size-6 -translate-x-1/2 animate-latte-heart place-items-center rounded-full bg-tape-cocoa motion-reduce:hidden"
          >
            <svg viewBox="0 0 16 16" className="size-3.5 text-foam">
              <path
                d="M8 14 C3 10.5 1 8 1 5.2 C1 3 2.8 1.5 4.7 1.5 C6.1 1.5 7.3 2.3 8 3.5 C8.7 2.3 9.9 1.5 11.3 1.5 C13.2 1.5 15 3 15 5.2 C15 8 13 10.5 8 14 Z"
                fill="currentColor"
              />
            </svg>
          </span>
        )}
      </span>
    </button>
  );
};
