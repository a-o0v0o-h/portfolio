import { cacheLife } from 'next/cache';

import { CareerSection } from '@/components/careerSection';
import { LatteLayer } from '@/components/latteLayer';
import { ProfileSection } from '@/components/profileSection';
import { SiteFooter } from '@/components/siteFooter';
import { SiteHeader } from '@/components/siteHeader';
import { SkillsSection } from '@/components/skillsSection';
import { WorksSection } from '@/components/worksSection';

// 経験の長さは今日の日付から出すので、1 日ごとに作り直す
// eslint-disable-next-line @typescript-eslint/require-await -- "use cache" は async の関数にしか付けられない
const DailySkillsSection = async () => {
  'use cache';
  cacheLife('days');
  return <SkillsSection today={new Date()} />;
};

// エンジニアの年数も今日の日付から出すので、1 日ごとに作り直す
// eslint-disable-next-line @typescript-eslint/require-await -- "use cache" は async の関数にしか付けられない
const DailyCareerSection = async () => {
  'use cache';
  cacheLife('days');
  return <CareerSection today={new Date()} />;
};

const Home = () => {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col">
        <LatteLayer id="profile" layer="foam">
          <ProfileSection />
        </LatteLayer>
        <LatteLayer id="works" layer="espresso">
          <WorksSection />
        </LatteLayer>
        <LatteLayer id="skills" layer="milk">
          <DailySkillsSection />
        </LatteLayer>
        <LatteLayer id="career" layer="milkDeep">
          <DailyCareerSection />
        </LatteLayer>
      </main>
      <SiteFooter />
    </>
  );
};

export default Home;
