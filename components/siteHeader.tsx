import { sectionLinks } from '@/data/sections';

// リンクの幅だけのガラスのカプセルを、まんなかに浮かせる。
// 外枠は画面の幅いっぱいにあるので、カプセルの横でも下のページを押せるよう、押せるのはカプセルだけにする
export const SiteHeader = () => {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-10 flex justify-center px-3 pt-3">
      <nav
        aria-label="ページ内のセクション"
        className="pointer-events-auto rounded-full border border-glass-line bg-glass-strong p-1 shadow-glass backdrop-blur-glass backdrop-saturate-160 not-supports-[backdrop-filter:blur(0)]:bg-card"
      >
        <ul className="flex">
          {sectionLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="flex h-10 items-center rounded-full px-3 text-small whitespace-nowrap text-primary-text hover:bg-frame sm:px-4 sm:tracking-label"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
