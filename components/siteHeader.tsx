import { sectionLinks } from '@/data/sections';

export const SiteHeader = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-10 px-3 pt-3">
      <div className="mx-auto flex h-12 max-w-3xl items-center justify-between gap-2 rounded-full border border-glass-line bg-glass-strong pr-1.5 pl-4 sm:pr-2 sm:pl-5 shadow-glass backdrop-blur-glass backdrop-saturate-160 not-supports-[backdrop-filter:blur(0)]:bg-card">
        <a href="#profile" className="flex-none font-bold whitespace-nowrap sm:tracking-label">
          はらちゃん
        </a>
        <nav aria-label="ページ内のセクション">
          <ul className="flex">
            {sectionLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="flex h-10 items-center rounded-full px-1.5 text-small whitespace-nowrap text-primary-text hover:bg-frame sm:px-3 sm:tracking-label"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};
