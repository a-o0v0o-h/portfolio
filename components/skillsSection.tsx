import { GlassCard } from '@/components/glassCard';
import { skillGroups } from '@/data/skills';
import { countMonths, formatYears, toBeans } from '@/lib/skillYears';

const Bean = () => {
  return (
    <svg width="12" height="16" viewBox="0 0 12 16" className="block">
      <ellipse cx="6" cy="8" rx="5.5" ry="7.5" className="fill-primary" />
      <path
        d="M6 1.5c-2 2.5 2 5 0 6.5s2 4 0 6.5"
        fill="none"
        strokeWidth="1.2"
        strokeLinecap="round"
        className="stroke-latte-center"
      />
    </svg>
  );
};

const BeanFrame = () => {
  return (
    <svg width="12" height="16" viewBox="0 0 12 16" className="block">
      <ellipse
        cx="6"
        cy="8"
        rx="5"
        ry="7"
        fill="none"
        strokeWidth="1.2"
        className="stroke-primary/55"
      />
    </svg>
  );
};

type Props = {
  today: Date;
};

export const SkillsSection = ({ today }: Props) => {
  return (
    <section aria-labelledby="skills-heading">
      <GlassCard className="flex flex-col gap-7 p-6 sm:p-10">
        <div className="flex items-baseline gap-3">
          <h2 id="skills-heading" className="text-heading">
            スキル
          </h2>
          <p lang="en" className="text-small font-bold tracking-label text-primary-text">
            MENU
          </p>
        </div>
        <div className="grid gap-y-7 sm:grid-cols-2 sm:gap-x-10">
          {skillGroups.map((group) => (
            <div key={group.name} className="flex flex-col gap-2">
              <h3 className="mb-1 border-b border-divider pb-1.5 text-primary-text">
                {group.name}
              </h3>
              <ul className="flex flex-col gap-2">
                {group.skills.map((skill) => {
                  const months = countMonths(skill.periods, today);
                  return (
                    <li key={skill.name} className="flex items-center gap-2.5">
                      <span className="min-w-0 wrap-break-word">{skill.name}</span>
                      <span
                        aria-hidden="true"
                        className="min-w-4 flex-1 translate-y-0.5 border-b-2 border-dotted border-primary/45"
                      />
                      <span className="flex flex-none flex-col items-end">
                        <span aria-hidden="true" className="flex gap-0.5">
                          {toBeans(months).map((bean, index) => {
                            if (bean === 'full') return <Bean key={index} />;
                            if (bean === 'part')
                              return (
                                <span key={index} className="opacity-35">
                                  <Bean />
                                </span>
                              );
                            return <BeanFrame key={index} />;
                          })}
                        </span>
                        <span className="text-xs text-text-sub">{formatYears(months)}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  );
};
