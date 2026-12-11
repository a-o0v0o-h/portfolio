import { GlassCard } from '@/components/glassCard';

const Home = () => {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-24">
      <GlassCard className="flex flex-col gap-3 p-8">
        <p className="text-small font-bold text-primary-text">Portfolio</p>
        <h1 className="text-heading">はらちゃんのポートフォリオ</h1>
        <p className="text-text-sub">準備中です。</p>
      </GlassCard>
    </main>
  );
};

export default Home;
