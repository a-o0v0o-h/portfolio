import { GlassCard } from '@/components/glassCard';
import { WorksList } from '@/components/worksList';

export const WorksSection = () => {
  return (
    <section aria-labelledby="works-heading">
      <GlassCard className="flex flex-col gap-4 p-6 sm:gap-8 sm:p-10 sm:pb-14">
        <h2 id="works-heading" className="text-heading">
          作ったもの
        </h2>
        <WorksList />
      </GlassCard>
    </section>
  );
};
