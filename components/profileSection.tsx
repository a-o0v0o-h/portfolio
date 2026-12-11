import Image from 'next/image';

import { Badge } from '@/components/badge';
import { GlassCard } from '@/components/glassCard';
import { profile } from '@/data/profile';

const rowClassName =
  'grid grid-cols-label items-baseline gap-3 border-t border-dashed border-divider py-3 first:border-t-0 first:pt-0 last:pb-0';
const labelClassName = 'text-small tracking-label text-text-sub';

export const ProfileSection = () => {
  return (
    <section aria-labelledby="profile-name" className="mt-5 lg:mt-14">
      <GlassCard className="relative flex flex-col gap-4 p-6 sm:gap-6 sm:p-8">
        {/* 写真はカードの右上からはみ出させるので、名前は写真の幅と高さのぶん避ける */}
        <div className="flex min-h-17 flex-col gap-1 pr-21 lg:min-h-22 lg:pr-28">
          <h1 id="profile-name" className="text-heading">
            {profile.name}
          </h1>
          <p className={labelClassName}>{profile.title}</p>
        </div>
        {/* 大きく外へ出すと狭い画面で横にはみ出すので、PC の大きさにするのは lg から。
            枠と写真は周期と向きを変えて、形がそろわずにずれ続けるようにする */}
        <div className="absolute -top-5 -right-5 size-32 animate-morph overflow-hidden rounded-blob border border-glass-line bg-frame p-2 motion-reduce:animate-none lg:-top-14 lg:-right-14 lg:size-50">
          <Image
            src="/images/profile.jpg"
            alt="くまのぬいぐるみの写真"
            width={200}
            height={200}
            sizes="(min-width: 1024px) 200px, 128px"
            loading="eager"
            className="size-full animate-morph-alt rounded-blob object-cover motion-reduce:animate-none"
          />
        </div>
        <dl className="flex flex-col">
          {profile.facts.map(({ label, value }) => (
            <div key={label} className={rowClassName}>
              <dt className={labelClassName}>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
          <div className={rowClassName}>
            <dt className={labelClassName}>好きなもの</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {profile.likes.map((like) => (
                  <li key={like}>
                    <Badge>{like}</Badge>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </GlassCard>
    </section>
  );
};
