import { WorksList } from '@/components/worksList';

// カフェの壁に写真を貼ったように、カードに入れずエスプレッソの層にじかに並べる
export const WorksSection = () => {
  return (
    <section aria-labelledby="works-heading" className="flex flex-col gap-4 sm:gap-8">
      <h2 id="works-heading" className="text-heading text-on-espresso">
        作ったもの
      </h2>
      <WorksList />
    </section>
  );
};
