import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { SiteHeader } from '@/components/siteHeader';
import { sectionLinks } from '@/data/sections';

const html = renderToStaticMarkup(<SiteHeader />);

describe('SiteHeader', () => {
  it('名前を押すと、いちばん上のプロフィールに戻る', () => {
    expect(html).toMatch(/<a href="#profile"[^>]*>はらちゃん<\/a>/);
  });

  it('ナビに、各セクションへ飛ぶリンクをページの順に並べる', () => {
    expect(html).toContain('<nav aria-label="ページ内のセクション">');
    const links = [...html.matchAll(/<li><a href="#(\w+)"[^>]*>(.*?)<\/a><\/li>/g)].map((match) => [
      match[1],
      match[2],
    ]);
    expect(links).toEqual([
      ['profile', 'プロフィール'],
      ['works', '作ったもの'],
      ['skills', 'スキル'],
      ['career', '経歴'],
    ]);
    expect(links.map(([id]) => id)).toEqual(sectionLinks.map(({ id }) => id));
  });
});
