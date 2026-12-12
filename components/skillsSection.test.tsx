import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { SkillsSection } from '@/components/skillsSection';
import { skillGroups } from '@/data/skills';

const html = renderToStaticMarkup(<SkillsSection today={new Date(2026, 11, 12)} />);

const findItem = (name: string) => {
  const item = [...html.matchAll(/<li [^>]*>(.*?)<\/li>/g)].find((match) =>
    match[1].includes(`>${name}</span>`),
  );
  if (!item) throw new Error(`${name} が見つからない`);
  return item[1];
};

describe('SkillsSection', () => {
  it('「スキル」を見出しにして、セクションの名前にもする', () => {
    expect(html).toMatch(/<section aria-labelledby="skills-heading"[ >]/);
    expect(html).toMatch(/<h2 id="skills-heading"[^>]*>スキル<\/h2>/);
  });

  it('見出しの横に、英語で「MENU」と添える', () => {
    expect(html).toMatch(/スキル<\/h2><p lang="en"[^>]*>MENU<\/p>/);
  });

  it('グループを見出しにして、データの順に技術を並べる', () => {
    const headings = [...html.matchAll(/<h3 [^>]*>(.*?)<\/h3>/g)].map((match) => match[1]);
    expect(headings).toEqual(skillGroups.map((group) => group.name));

    const names = [...html.matchAll(/<li [^>]*><span [^>]*>(.*?)<\/span>/g)].map(
      (match) => match[1],
    );
    expect(names).toEqual(skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)));
  });

  it('経験の長さを今日の日付から出して、年数の文字で読めるようにする', () => {
    expect(findItem('JavaScript')).toContain('>4年6か月</span>');
    expect(findItem('Go')).toContain('>3年1か月</span>');
    expect(findItem('React Native')).toContain('>2か月</span>');
  });

  it('豆は 1 年で 1 つ、半端は薄い豆か枠だけの豆にして、読み上げない', () => {
    const go = findItem('Go');
    const beans = go.match(/<span aria-hidden="true" class="flex gap-0.5">(.*?)<\/span><span/);
    expect(beans).not.toBeNull();
    expect([...(beans?.[1] ?? '').matchAll(/<svg /g)]).toHaveLength(4);
    expect(beans?.[1]).toContain('fill="none"');

    const python = findItem('Python');
    expect(python).toContain('opacity-35');
  });
});
