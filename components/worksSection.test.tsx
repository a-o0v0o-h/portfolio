import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { WorksSection } from '@/components/worksSection';
import { isInProgress, works } from '@/data/works';

const html = renderToStaticMarkup(<WorksSection />);

describe('WorksSection', () => {
  it('「個人開発」を見出しにして、セクションの名前にもする', () => {
    expect(html).toMatch(/<section aria-labelledby="works-heading"[ >]/);
    expect(html).toMatch(/<h2 id="works-heading"[^>]*>個人開発<\/h2>/);
  });

  it('見出しの下に、英語で「HOMEMADE」と添える', () => {
    expect(html).toMatch(/<\/h2><p lang="en"[^>]*>HOMEMADE<\/p>/);
  });

  it('作ったものを、データの順に番号・種類・名前・ひとことつきのカードで出す', () => {
    const cards = [...html.matchAll(/<button [^>]*aria-haspopup="dialog"[^>]*>(.*?)<\/button>/g)];
    expect(cards).toHaveLength(works.length);
    works.forEach((work, index) => {
      const card = cards[index];
      expect(card[0]).toContain(`aria-label="${work.name}をくわしく見る"`);
      expect(card[1]).toContain(`No.0${index + 1} ・ ${work.kind}`);
      expect(card[1]).toContain(`>${work.name}</span>`);
      expect(card[1]).toContain(`>${work.summary}</span>`);
    });
  });

  it('作っている途中の作品のカードだけ、種類の横に「開発中」と出す', () => {
    const cards = [...html.matchAll(/<button [^>]*aria-haspopup="dialog"[^>]*>(.*?)<\/button>/g)];
    works.forEach((work, index) => {
      const label = new RegExp(`${work.kind}</span><span [^>]*>開発中</span>`);
      if (isInProgress(work)) expect(cards[index][1]).toMatch(label);
      else expect(cards[index][1]).not.toContain('開発中');
    });
  });

  it('カードの写真は詳細で説明するので、カードでは読み上げない', () => {
    const cards = [...html.matchAll(/<button [^>]*aria-haspopup="dialog"[^>]*>(.*?)<\/button>/g)];
    for (const card of cards) {
      expect(card[1]).toMatch(/<img [^>]*alt=""/);
    }
  });

  it('作ったもののあとに、押せない「COMING SOON」のカードを置く', () => {
    expect(html).toMatch(
      /<\/li><li [^>]*><div [^>]*><span aria-hidden="true"[^>]*><\/span><p lang="en"[^>]*>COMING SOON<\/p>/,
    );
    expect(html).toContain('>次の個人開発</span>');
    expect(html).toContain('>ただいま仕込み中…</span>');
    expect([...html.matchAll(/<li /g)]).toHaveLength(works.length + 1);
  });

  it('詳細は 1 つだけ用意して、開いたカードの作品を出す', () => {
    expect([...html.matchAll(/<dialog /g)]).toHaveLength(1);
  });
});
