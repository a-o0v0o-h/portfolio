'use client';

import Image from 'next/image';
import { useRef } from 'react';

import { Badge } from '@/components/badge';
import { type Work } from '@/data/works';

type Props = {
  work: Work;
  number: number;
  className?: string;
};

export const WorkCard = ({ work, number, className = '' }: Props) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = `work-${work.id}-title`;

  return (
    <>
      {/* 写真の中身は詳細で代わりの文を出すので、カードでは読み上げない */}
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`${work.name}をくわしく見る`}
        onClick={() => dialogRef.current?.showModal()}
        className={`relative block w-full cursor-pointer rounded-md bg-card px-3 pt-3 pb-4 text-left shadow-print transition duration-300 hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none ${className}`}
      >
        <span
          aria-hidden="true"
          className="absolute -top-3 left-1/2 h-6 w-21 -translate-x-1/2 -rotate-4 border border-glass-line bg-accent/85"
        />
        <Image
          src={work.image.src}
          alt=""
          width={1200}
          height={630}
          sizes="(min-width: 768px) 220px, 240px"
          className="aspect-1200/630 w-full rounded-xs object-cover"
        />
        <span className="flex flex-col gap-1 px-1 pt-3">
          <span className="text-small text-primary-text">
            No.{String(number).padStart(2, '0')} ・ {work.kind}
          </span>
          <span className="text-large">{work.name}</span>
          <span className="text-small text-text-sub">{work.summary}</span>
        </span>
      </button>
      {/* 中の白い地が全体を覆うので、dialog 自身が押されたときは、まわりの暗いところが押されたとき */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto w-[calc(100%-48px)] max-w-160 rounded-card border border-glass-line bg-card/90 text-text shadow-glass backdrop-blur-glass backdrop:bg-text/40 max-md:mb-0 max-md:w-full max-md:max-w-none max-md:rounded-b-none"
      >
        <div className="relative flex flex-col gap-5 px-5 pt-17 pb-6 md:px-8 md:pt-18 md:pb-8">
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
        </div>
      </dialog>
    </>
  );
};
