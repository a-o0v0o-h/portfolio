import { ProfileSection } from '@/components/profileSection';
import { WorksSection } from '@/components/worksSection';

const Home = () => {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-8 px-6 py-24">
      <ProfileSection />
      <WorksSection />
    </main>
  );
};

export default Home;
