import Image from 'next/image';

import { InProgressLabel } from '@/components/inProgressLabel';
import { isInProgress, type Work } from '@/data/works';

type Props = {
  work: Work;
  number: number;
  onOpen: () => void;
  tape: string;
  className?: string;
};

export const WorkCard = ({ work, number, onOpen, tape, className = '' }: Props) => {
  return (
    // 写真の中身は詳細で代わりの文を出すので、カードでは読み上げない
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={`${work.name}をくわしく見る`}
      onClick={onOpen}
      className={`relative block w-full cursor-pointer rounded-md bg-card px-3 pt-3 pb-4 text-left shadow-print transition duration-300 hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute -top-3 left-1/2 h-6 w-23 -translate-x-1/2 -rotate-4 border border-glass-line ${tape}`}
      />
      <Image
        src={work.image.src}
        alt=""
        width={1200}
        height={630}
        sizes="(min-width: 768px) 300px, 384px"
        className="aspect-1200/630 w-full rounded-xs object-cover"
      />
      <span className="flex flex-col gap-1 px-1 pt-3">
        <span className="flex items-center gap-2 text-small text-primary-text">
          <span>
            No.{String(number).padStart(2, '0')} ・ {work.kind}
          </span>
          {isInProgress(work) && <InProgressLabel />}
        </span>
        <span className="text-large">{work.name}</span>
        <span className="text-small text-text-sub">{work.summary}</span>
      </span>
    </button>
  );
};
