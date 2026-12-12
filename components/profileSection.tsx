import Image from 'next/image';

import { GlassCard } from '@/components/glassCard';
import { LikeBadge } from '@/components/likeBadge';
import { profile } from '@/data/profile';

const rowClassName =
  'grid grid-cols-label items-baseline gap-3 border-t border-dashed border-divider py-3 first:border-t-0 first:pt-0 last:pb-0';
const labelClassName = 'text-small tracking-label text-text-sub';

// ロゴは各社の決まりで形と色を変えられないので、公式の SVG をそのまま置いている（X だけ配布の白を黒にした）。
// 形が違うので、見た目の大きさがそろうように GitHub を少し大きくする
const socialLinks = [
  { label: 'GitHub', href: profile.links.github, icon: '/icons/github.svg', size: 22 },
  { label: 'X', href: profile.links.x, icon: '/icons/x.svg', size: 20 },
];

export const ProfileSection = () => {
  return (
    <section aria-labelledby="profile-name" className="mt-5 lg:mt-14">
      <GlassCard className="relative flex flex-col gap-4 p-6 sm:gap-6 sm:p-8">
        {/* 写真はカードの右上からはみ出させるので、名前は写真の幅と高さのぶん避ける。
            リンクはスマホだと名前の横に入りきらないので肩書きの横に、PC では名前の横に置く。
            PC では押せる広さは 48 のまま、名前の行が高くならないように上下を重ねる */}
        <div className="flex min-h-17 flex-wrap items-center gap-x-2 gap-y-1 pr-21 lg:min-h-22 lg:gap-x-4 lg:pr-28">
          <h1 id="profile-name" className="basis-full text-heading lg:basis-auto">
            {profile.name}
          </h1>
          <p className={`${labelClassName} lg:order-last lg:basis-full`}>{profile.title}</p>
          <ul className="flex lg:-my-1.5">
            {socialLinks.map(({ label, href, icon, size }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label}（新しいタブで開く）`}
                  title={label}
                  className="flex size-12 items-center justify-center rounded-full hover:bg-frame"
                >
                  <Image src={icon} alt="" width={size} height={size} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        {/* 大きく外へ出すと狭い画面で横にはみ出すので、PC の大きさにするのは lg から。
            白い地は写真の後ろにひとまわり大きく置き、写真を切らずに形をずらして変える */}
        <div className="absolute -top-4 -right-4 size-30 lg:-top-13 lg:-right-13 lg:size-48">
          <div className="absolute -inset-1 animate-morph rounded-blob border border-glass-line bg-frame motion-reduce:animate-none" />
          <Image
            src="/images/profile.jpg"
            alt="くまのぬいぐるみの写真"
            width={192}
            height={192}
            sizes="(min-width: 1024px) 192px, 120px"
            loading="eager"
            className="relative size-full animate-morph-alt rounded-blob object-cover motion-reduce:animate-none"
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
              <ul className="flex flex-wrap gap-x-2 gap-y-3">
                {profile.likes.map(({ label, motion }) => (
                  <li key={label}>
                    <LikeBadge label={label} motion={motion} />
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
