import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { ProfileSection } from '@/components/profileSection';
import { profile } from '@/data/profile';

const html = renderToStaticMarkup(<ProfileSection />);

describe('ProfileSection', () => {
  it('名前を見出しにして、セクションの名前にもする', () => {
    expect(html).toMatch(/<section aria-labelledby="profile-name"[ >]/);
    expect(html).toMatch(new RegExp(`<h1 id="profile-name"[^>]*>${profile.name}</h1>`));
  });

  it('プロフィール写真を、何の写真かわかる代わりの文と一緒に出す', () => {
    expect(html).toMatch(/<img [^>]*alt="くまのぬいぐるみの写真"[^>]*>/);
    expect(html).toMatch(/<img [^>]*src="[^"]*profile\.jpg[^"]*"/);
  });

  it('GitHub と X へのリンクを、新しいタブで開くことがわかる名前で出す', () => {
    const links = [
      { name: 'GitHub', href: profile.links.github },
      { name: 'X', href: profile.links.x },
    ];
    for (const { name, href } of links) {
      const link = html.match(new RegExp(`<a [^>]*href="${href}"[^>]*>(.*?)</a>`));
      expect(link).not.toBeNull();
      if (!link) return;
      expect(link[0]).toContain('target="_blank"');
      expect(link[0]).toContain('rel="noopener noreferrer"');
      expect(link[0]).toContain(`aria-label="${name}（新しいタブで開く）"`);
      expect(link[1]).toMatch(/^<img [^>]*alt=""/);
    }
  });

  it('肩書きを出す', () => {
    expect(html).toMatch(new RegExp(`<p [^>]*>${profile.title}</p>`));
  });

  it('データにある項目を、すべてラベルと中身の組で表に出す', () => {
    for (const { label, value } of profile.facts) {
      expect(html).toMatch(new RegExp(`<dt [^>]*>${label}</dt><dd>${value}</dd>`));
    }
  });

  it('好きなものは表の最後の行に、すべて押せるバッジのリストで出す', () => {
    expect(html).toMatch(
      /<dt [^>]*>好きなもの<\/dt><dd><ul [^>]*>(<li>.*?<\/li>)+<\/ul><\/dd><\/div><\/dl>/,
    );
    for (const { label } of profile.likes) {
      expect(html).toMatch(
        new RegExp(
          `<li><button type="button"[^>]*><span [^>]*><span [^>]*>${label}</span></span></button></li>`,
        ),
      );
    }
  });

  it('表の行は、項目の数と好きなものの 1 行を足した数だけ出す', () => {
    expect(html.match(/<dt /g)).toHaveLength(profile.facts.length + 1);
  });
});
