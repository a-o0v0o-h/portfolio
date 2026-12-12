import { cacheLife } from 'next/cache';

import { ProfileSection } from '@/components/profileSection';
import { SkillsSection } from '@/components/skillsSection';
import { WorksSection } from '@/components/worksSection';

// 経験の長さは今日の日付から出すので、1 日ごとに作り直す
// eslint-disable-next-line @typescript-eslint/require-await -- "use cache" は async の関数にしか付けられない
const DailySkillsSection = async () => {
  'use cache';
  cacheLife('days');
  return <SkillsSection today={new Date()} />;
};

const Home = () => {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-8 px-6 py-24">
      <ProfileSection />
      <WorksSection />
      <DailySkillsSection />
    </main>
  );
};

export default Home;
