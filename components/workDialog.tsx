'use client';

import Image from 'next/image';
import { type RefObject, useRef } from 'react';

import { Badge } from '@/components/badge';
import { type Work } from '@/data/works';

type Props = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  work: Work;
  number: number;
  total: number;
  prevName: string;
  nextName: string;
  onPrev: () => void;
  onNext: () => void;
};

const Chevron = ({ direction }: { direction: 'left' | 'right' }) => (
  <svg
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
  </svg>
);

// PC の前後ボタンは、どの作品でも同じ高さに出るよう、画像の真ん中にそろえる。
// 詳細の幅は 640 で決まっているので、上の余白 72 ＋ 画像の高さ 302 の半分で 223
// 縦のスクロールとまちがえないよう、横にはっきり動かしたときだけ移る
const swipeDistance = 50;

const moveButton =
  'flex size-12 flex-none cursor-pointer items-center justify-center rounded-full text-text hover:bg-accent/60 md:absolute md:top-[223px] md:-translate-y-1/2 md:border md:border-glass-line md:bg-card/90 md:shadow-glass md:backdrop-blur-glass';

export const WorkDialog = ({
  dialogRef,
  work,
  number,
  total,
  prevName,
  nextName,
  onPrev,
  onNext,
}: Props) => {
  const titleId = 'work-dialog-title';
  const touchStart = useRef({ x: 0, y: 0 });

  return (
    // PC では左右に前後のボタンを出すため、dialog は透明な枠にして、中の白い地を詳細にする。
    // 作品で詳細の高さがちがっても位置がずれないよう、PC は上の端、スマホは高さを決めておく
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') onPrev();
        if (event.key === 'ArrowRight') onNext();
      }}
      onTouchStart={(event) => {
        const touch = event.touches[0];
        touchStart.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchEnd={(event) => {
        const touch = event.changedTouches[0];
        const dx = touch.clientX - touchStart.current.x;
        const dy = touch.clientY - touchStart.current.y;
        if (Math.abs(dx) < swipeDistance || Math.abs(dx) < Math.abs(dy) * 2) return;
        if (dx < 0) onNext();
        else onPrev();
      }}
      className="m-auto w-full max-w-192 bg-transparent text-text backdrop:bg-text/40 max-md:mb-0 max-md:h-[85dvh] max-md:max-w-none md:mt-[max(1.5rem,calc(50dvh-330px))] md:px-16"
    >
      <div className="relative flex flex-col gap-5 max-md:min-h-full rounded-card border border-glass-line bg-card/90 px-5 pt-17 shadow-glass backdrop-blur-glass max-md:rounded-b-none md:px-8 md:pt-18 md:pb-8">
        <button
          type="button"
          aria-label="閉じる"
          onClick={() => dialogRef.current?.close()}
          className="absolute top-3 right-3 flex size-12 cursor-pointer items-center justify-center rounded-full text-large hover:bg-accent/60"
        >
          <span aria-hidden="true">✕</span>
        </button>
        <Image
          src={work.image.src}
          alt={work.image.alt}
          width={1200}
          height={630}
          sizes="(min-width: 768px) 576px, 100vw"
          className="aspect-1200/630 w-full rounded-frame border border-glass-line object-cover"
        />
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 id={titleId} className="text-large md:text-heading">
              {work.name}
            </h3>
            <p className="text-small text-text-sub">
              <span className="sr-only">開発期間 </span>
              {work.period}
            </p>
          </div>
          {/* 見た目は文字のリンクにして、押せる高さ 48 は上下の余白でとる */}
          {work.url && (
            <a
              href={work.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="アプリを開く（新しいタブで開く）"
              className="group -my-3 inline-flex items-center gap-1 self-start py-3 text-primary-text"
            >
              <span className="underline underline-offset-4 group-hover:no-underline">
                アプリを開く
              </span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        <p className="text-text-sub">{work.description}</p>
        <ul aria-label="使った技術" className="flex flex-wrap gap-2">
          {work.tech.map((name) => (
            <li key={name}>
              <Badge>{name}</Badge>
            </li>
          ))}
        </ul>
        {/* スマホは下の段に並べ、説明が長くてもスクロールせずに押せるよう底に貼りつける。PC は詳細の左右の外に出す */}
        <div className="sticky bottom-0 -mx-5 mt-auto flex items-center justify-between border-t border-glass-line bg-card px-5 pt-2 pb-4 md:contents">
          <button
            type="button"
            aria-label={`前の作品（${prevName}）`}
            onClick={onPrev}
            className={`${moveButton} md:-left-16`}
          >
            <Chevron direction="left" />
          </button>
          <p aria-hidden="true" className="text-small text-text-sub md:hidden">
            {number} / {total}
          </p>
          <button
            type="button"
            aria-label={`次の作品（${nextName}）`}
            onClick={onNext}
            className={`${moveButton} md:-right-16`}
          >
            <Chevron direction="right" />
          </button>
        </div>
        <p aria-live="polite" className="sr-only">
          {work.name}（{number} / {total}）
        </p>
      </div>
    </dialog>
  );
};
