'use client';

import { useState } from 'react';

import { Badge } from '@/components/badge';
import type { LikeMotion } from '@/data/profile';

const motionClassNames: Record<LikeMotion, string> = {
  dance: 'animate-like-dance',
  hop: 'animate-like-hop',
  squish: 'animate-like-squish',
  steam: '',
};

const steamClassNames = [
  'left-1/4 animate-steam-1',
  'left-1/2 animate-steam-2',
  'left-3/4 animate-steam-3',
];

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
        {/* 湯気は上の段のバッジの文字にかからないよう、バッジの後ろを通す */}
        {playing &&
          motion === 'steam' &&
          steamClassNames.map((steamClassName) => (
            <span
              key={steamClassName}
              aria-hidden
              data-steam
              className={`absolute bottom-full -z-10 mb-0.5 h-4 w-1.5 -translate-x-1/2 rounded-full bg-text-sub/40 motion-reduce:hidden ${steamClassName}`}
            />
          ))}
      </span>
    </button>
  );
};
