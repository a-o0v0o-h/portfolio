import Link from 'next/link';

const linkClassName =
  'inline-flex min-h-11 items-center text-small text-text-sub underline underline-offset-4';

// いちばん下の層（ミルク）の色をそのまま敷いて、層と地続きにする。
// 層だけが止まる位置だと、いちばん下まで回しても層の終わりに引き戻されて隠れるので、フッターの下端も止まる位置にする
export const SiteFooter = () => {
  return (
    <footer className="flex snap-end flex-col items-center gap-1 bg-layer-milk px-6 pt-6 pb-10 text-text">
      <nav aria-label="サイトについて" className="flex gap-6">
        <Link href="/privacy" className={linkClassName}>
          プライバシーポリシー
        </Link>
        <Link href="/contact" className={linkClassName}>
          お問い合わせ
        </Link>
      </nav>
      <small className="text-small">© 2026 hara-chan</small>
    </footer>
  );
};
