import { WorksList } from '@/components/worksList';

// カフェの壁に写真を貼ったように、カードに入れずエスプレッソの層にじかに並べる。
// 見出しも、壁にマステで留めたメモの紙にする
export const WorksSection = () => {
  return (
    <section aria-labelledby="works-heading" className="flex flex-col gap-10 sm:gap-14">
      <div className="relative mx-auto flex -rotate-3 flex-col items-center gap-1 rounded-xs bg-card px-7 pt-4 pb-3 text-center shadow-memo">
        <span
          aria-hidden="true"
          className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-4 border border-glass-line bg-accent/85"
        />
        <h2 id="works-heading" className="text-heading">
          作ったもの
        </h2>
        <p lang="en" className="text-small font-bold tracking-label text-primary-text">
          HOMEMADE
        </p>
      </div>
      <WorksList />
    </section>
  );
};
