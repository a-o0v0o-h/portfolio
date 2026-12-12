import { careerEntries } from '@/data/career';
import { formatPeriod, toYearsDecimal } from '@/lib/careerPeriod';
import { countMonths, formatYears } from '@/lib/skillYears';

type Entry = (typeof careerEntries)[number];

const kinds = ['学校', '本業', '副業'] satisfies Entry['kind'][];

const Rule = () => {
  return <div className="my-5 border-t-2 border-dashed border-primary/45" />;
};

const ReceiptGroup = ({ name, entries }: { name: string; entries: Entry[] }) => {
  return (
    <>
      <h3 className="mb-4 text-center text-small tracking-label text-primary-text">
        <span aria-hidden="true">― </span>
        {name}
        <span aria-hidden="true"> ―</span>
      </h3>
      <ol className="flex flex-col gap-6">
        {entries.map((entry) => (
          <li key={entry.period[0]} className="flex flex-col">
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2.5">
              <span className="min-w-0 max-sm:order-2">{entry.place}</span>
              <span
                aria-hidden="true"
                className="min-w-4 flex-1 border-b-2 border-dotted border-primary/45 max-sm:hidden"
              />
              <span className="flex-none text-small font-medium tracking-label text-primary-text max-sm:order-1">
                {formatPeriod(entry.period)}
                {entry.period.length === 1 && (
                  <span className="ml-1.5 rounded-full bg-primary px-2 py-0.5 text-xs font-bold tracking-label text-on-primary">
                    NOW
                  </span>
                )}
              </span>
            </div>
            <div className="mt-1 flex flex-col gap-0.5">
              {entry.lines.map((line) => (
                <p key={line} className="text-small text-text-sub">
                  {line}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
};

const SumRow = ({
  label,
  months,
  spoken,
  total = false,
}: {
  label: string;
  months: number;
  spoken: string;
  total?: boolean;
}) => {
  return (
    <p className="flex items-baseline gap-2.5">
      <span
        className={
          total
            ? 'font-bold tracking-label'
            : 'text-small font-bold tracking-label text-primary-text'
        }
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className="min-w-4 flex-1 border-b-2 border-dotted border-primary/45"
      />
      <span aria-hidden="true" className="flex-none">
        <span className={total ? 'text-large font-bold' : 'font-medium'}>
          {toYearsDecimal(months)}
        </span>
        <span className="ml-1 text-small font-bold tracking-label">YRS</span>
      </span>
      <span className="sr-only">
        {spoken} {formatYears(months)}
      </span>
    </p>
  );
};

type Props = {
  today: Date;
};

export const CareerSection = ({ today }: Props) => {
  const monthsOf = (targets: Entry['kind'][]) =>
    countMonths(
      careerEntries.filter((entry) => targets.includes(entry.kind)).map((entry) => entry.period),
      today,
    );
  const researcherMonths = monthsOf(['学校']);
  // 講師もエンジニアとして数える。本業とかぶった月は 1 回だけ数える
  const engineerMonths = monthsOf(['本業', '副業']);

  return (
    <section
      aria-labelledby="career-heading"
      className="mx-auto w-full max-w-xl drop-shadow-receipt"
    >
      <div className="mask-receipt bg-card px-6 py-10 sm:px-10">
        <div className="flex flex-col items-center gap-1 text-center">
          <h2 id="career-heading" className="text-heading">
            経歴
          </h2>
          <p className="text-small font-bold tracking-label text-primary-text">CAREER RECEIPT</p>
        </div>
        {kinds.map((kind) => (
          <div key={kind}>
            <Rule />
            <ReceiptGroup
              name={kind}
              entries={careerEntries.filter((entry) => entry.kind === kind)}
            />
          </div>
        ))}
        <Rule />
        <div className="flex flex-col gap-1">
          <SumRow label="RESEARCHER" months={researcherMonths} spoken="研究者として" />
          <SumRow label="ENGINEER" months={engineerMonths} spoken="エンジニア歴" />
        </div>
        <Rule />
        <SumRow
          label="TOTAL"
          months={researcherMonths + engineerMonths}
          spoken="プログラミング歴の合計"
          total
        />
        <p className="mt-6 text-center text-small font-medium tracking-label text-text-sub">
          THANK YOU!
        </p>
      </div>
    </section>
  );
};
