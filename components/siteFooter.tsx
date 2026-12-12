// いちばん下の層（濃いめのミルク）の終わりの色をそのまま敷いて、層と地続きにする。
// 補助の文字色だとこの色の上でコントラストが足りないので、本文の色にする。
// 層だけが止まる位置だと、いちばん下まで回しても層の終わりに引き戻されて隠れるので、フッターの下端も止まる位置にする
export const SiteFooter = () => {
  return (
    <footer className="flex snap-end justify-center bg-layer-milk-deep px-6 pt-8 pb-10 text-text">
      <small className="text-small">© 2026 hara-chan</small>
    </footer>
  );
};
