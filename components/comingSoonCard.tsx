type Props = {
  tape: string;
  className?: string;
};

// まだ見せる作品はないので、押せないただの写真として置く
export const ComingSoonCard = ({ tape, className = '' }: Props) => {
  return (
    <div className={`relative rounded-md bg-card px-3 pt-3 pb-4 shadow-print ${className}`}>
      <span
        aria-hidden="true"
        className={`absolute -top-3 left-1/2 h-6 w-23 -translate-x-1/2 -rotate-4 border border-glass-line ${tape}`}
      />
      <p
        lang="en"
        className="flex aspect-1200/630 w-full items-center justify-center rounded-xs border border-dashed border-divider bg-accent text-large tracking-widest text-primary-text"
      >
        COMING SOON
      </p>
      <p className="flex flex-col gap-1 px-1 pt-3">
        <span className="text-large">次の個人開発</span>
        <span className="text-small text-text-sub">ただいま仕込み中…</span>
      </p>
    </div>
  );
};
