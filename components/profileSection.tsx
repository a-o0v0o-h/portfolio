import { Badge } from '@/components/badge';
import { GlassCard } from '@/components/glassCard';
import { profile } from '@/data/profile';

const rowClassName =
  'grid grid-cols-[88px_1fr] items-baseline gap-3 border-t border-dashed border-divider py-3 first:border-t-0 first:pt-0 last:pb-0';
const labelClassName = 'text-small tracking-label text-text-sub';

export const ProfileSection = () => {
  return (
    <section aria-labelledby="profile-name">
      <GlassCard className="flex flex-col gap-4 p-6 sm:gap-6 sm:p-8">
        <div className="flex flex-col gap-1">
          <h1 id="profile-name" className="text-heading">
            {profile.name}
          </h1>
          <p className={labelClassName}>{profile.title}</p>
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
