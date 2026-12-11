import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { ProfileSection } from '@/components/profileSection';
import { profile } from '@/data/profile';

const html = renderToStaticMarkup(<ProfileSection />);

describe('ProfileSection', () => {
  it('名前を見出しにして、セクションの名前にもする', () => {
    expect(html).toContain('<section aria-labelledby="profile-name">');
    expect(html).toMatch(/<h1 id="profile-name"[^>]*>はらちゃん<\/h1>/);
  });

  it('肩書きを出す', () => {
    expect(html).toMatch(/<p [^>]*>エンジニア<\/p>/);
  });

  it('ひとことは出さない', () => {
    expect(html).not.toContain('ほっと');
  });

  it('出身・居住地・MBTI を、ラベルと中身の組で表に出す', () => {
    expect(profile.facts.map(({ label }) => label)).toEqual(['出身', '居住地', 'MBTI']);
    for (const { label, value } of profile.facts) {
      expect(html).toMatch(new RegExp(`<dt [^>]*>${label}</dt><dd>${value}</dd>`));
    }
  });

  it('好きなものを、すべてバッジのリストで出す', () => {
    expect(html).toMatch(/<dt [^>]*>好きなもの<\/dt><dd><ul /);
    expect(profile.likes).toHaveLength(5);
    for (const like of profile.likes) {
      expect(html).toMatch(new RegExp(`<li><span [^>]*>${like}</span></li>`));
    }
  });

  it('細かい住所は出さず、居住地は都道府県まで', () => {
    const residence = profile.facts.find(({ label }) => label === '居住地');
    expect(residence?.value).toMatch(/^.+[都道府県]$/);
  });
});
