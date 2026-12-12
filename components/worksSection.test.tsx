import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { WorksSection } from '@/components/worksSection';
import { works } from '@/data/works';

const html = renderToStaticMarkup(<WorksSection />);

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const dialogOf = (id: string) => {
  const dialog = html.match(
    new RegExp(`<dialog [^>]*aria-labelledby="work-${id}-title"[^>]*>(.*?)</dialog>`),
  );
  expect(dialog).not.toBeNull();
  return dialog ? dialog[1] : '';
};

describe('WorksSection', () => {
  it('「作ったもの」を見出しにして、セクションの名前にもする', () => {
    expect(html).toMatch(/<section aria-labelledby="works-heading"[ >]/);
    expect(html).toMatch(/<h2 id="works-heading"[^>]*>作ったもの<\/h2>/);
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

  it('カードの写真は詳細で説明するので、カードでは読み上げない', () => {
    const cards = [...html.matchAll(/<button [^>]*aria-haspopup="dialog"[^>]*>(.*?)<\/button>/g)];
    for (const card of cards) {
      expect(card[1]).toMatch(/<img [^>]*alt=""/);
    }
  });

  it('作ったものごとに、名前を見出しにして、横に開発期間を添えた詳細を用意する', () => {
    for (const work of works) {
      const dialog = dialogOf(work.id);
      expect(dialog).toMatch(
        new RegExp(`<h3 id="work-${work.id}-title"[^>]*>${escape(work.name)}</h3>`),
      );
      expect(dialog).toMatch(
        new RegExp(`<p [^>]*><span class="sr-only">開発期間 </span>${escape(work.period)}</p>`),
      );
      expect(dialog).toContain(`<p class="text-text-sub">${work.description}</p>`);
      expect(dialog).toMatch(new RegExp(`<img [^>]*alt="${escape(work.image.alt)}"`));
      expect(dialog).toMatch(/<button [^>]*aria-label="閉じる"/);
    }
  });

  it('詳細には、使った技術をすべてバッジのリストで出す', () => {
    for (const work of works) {
      const dialog = dialogOf(work.id);
      const list = dialog.match(/<ul aria-label="使った技術"[^>]*>(.*?)<\/ul>/);
      expect(list).not.toBeNull();
      if (!list) return;
      const items = [...list[1].matchAll(/<li><span [^>]*>(.*?)<\/span><\/li>/g)].map(
        (item) => item[1],
      );
      expect(items).toEqual(work.tech);
    }
  });

  it('公開している作品だけ、新しいタブで開くリンクを出す', () => {
    for (const work of works) {
      const dialog = dialogOf(work.id);
      const link = dialog.match(/<a [^>]*>/);
      if (!('url' in work)) {
        expect(link).toBeNull();
        continue;
      }
      expect(link).not.toBeNull();
      if (!link) return;
      expect(link[0]).toContain(`href="${work.url}"`);
      expect(link[0]).toContain('target="_blank"');
      expect(link[0]).toContain('rel="noopener noreferrer"');
      expect(link[0]).toContain('aria-label="アプリを開く（新しいタブで開く）"');
    }
  });
});
