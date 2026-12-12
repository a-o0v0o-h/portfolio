import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { WorkDialog } from '@/components/workDialog';
import { isInProgress, works } from '@/data/works';

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const render = (index: number) =>
  renderToStaticMarkup(
    <WorkDialog
      dialogRef={createRef()}
      work={works[index]}
      number={index + 1}
      total={works.length}
      prevName="前の名前"
      nextName="次の名前"
      onPrev={() => {}}
      onNext={() => {}}
    />,
  );

describe('WorkDialog', () => {
  it('名前を見出しにして、横に開発期間を添え、説明と写真と閉じるボタンを出す', () => {
    works.forEach((work, index) => {
      const html = render(index);
      expect(html).toMatch(/<dialog [^>]*aria-labelledby="work-dialog-title"/);
      expect(html).toMatch(new RegExp(`<h3 id="work-dialog-title"[^>]*>${escape(work.name)}</h3>`));
      expect(html).toMatch(
        new RegExp(`<p [^>]*><span class="sr-only">開発期間 </span>${escape(work.period)}</p>`),
      );
      expect(html).toContain(`<p class="text-text-sub">${work.description}</p>`);
      expect(html).toMatch(new RegExp(`<img [^>]*alt="${escape(work.image.alt)}"`));
      expect(html).toMatch(/<button [^>]*aria-label="閉じる"/);
    });
  });

  it('作っている途中の作品だけ、開発期間の横に「開発中」と出す', () => {
    works.forEach((work, index) => {
      const html = render(index);
      const label = new RegExp(`${escape(work.period)}</p><span [^>]*>開発中</span>`);
      if (isInProgress(work)) expect(html).toMatch(label);
      else expect(html).not.toContain('開発中');
    });
  });

  it('使った技術をすべてバッジのリストで出す', () => {
    works.forEach((work, index) => {
      const list = render(index).match(/<ul aria-label="使った技術"[^>]*>(.*?)<\/ul>/);
      expect(list).not.toBeNull();
      if (!list) return;
      const items = [...list[1].matchAll(/<li><span [^>]*>(.*?)<\/span><\/li>/g)].map(
        (item) => item[1],
      );
      expect(items).toEqual(work.tech);
    });
  });

  it('公開している作品だけ、新しいタブで開くリンクを出す', () => {
    works.forEach((work, index) => {
      const link = render(index).match(/<a [^>]*>/);
      if (!('url' in work)) {
        expect(link).toBeNull();
        return;
      }
      expect(link).not.toBeNull();
      if (!link) return;
      expect(link[0]).toContain(`href="${work.url}"`);
      expect(link[0]).toContain('target="_blank"');
      expect(link[0]).toContain('rel="noopener noreferrer"');
      expect(link[0]).toContain('aria-label="アプリを開く（新しいタブで開く）"');
    });
  });

  it('前後の作品へ移るボタンに、行き先の名前をつけ、何番目かを知らせる', () => {
    const html = render(1);
    expect(html).toMatch(/<button [^>]*aria-label="前の作品（前の名前）"/);
    expect(html).toMatch(/<button [^>]*aria-label="次の作品（次の名前）"/);
    expect(html).toContain(`>2 / ${works.length}</p>`);
    expect(html).toContain(
      `<p aria-live="polite" class="sr-only">${works[1].name}（2 / ${works.length}）</p>`,
    );
  });
});
