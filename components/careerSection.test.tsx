import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { CareerSection } from '@/components/careerSection';
import { careerEntries } from '@/data/career';

const html = renderToStaticMarkup(<CareerSection today={new Date(2026, 11, 12)} />);

describe('CareerSection', () => {
  it('「経歴」を見出しにして、セクションの名前にもする', () => {
    expect(html).toMatch(/<section aria-labelledby="career-heading"[ >]/);
    expect(html).toMatch(/<h2 id="career-heading"[^>]*>経歴<\/h2>/);
  });

  it('学校・本業・副業に分けて、データの順に場所を並べる', () => {
    const headings = [...html.matchAll(/<h3 [^>]*>(.*?)<\/h3>/g)].map((match) =>
      match[1].replace(/<span aria-hidden="true">.*?<\/span>/g, ''),
    );
    expect(headings).toEqual(['学校', '本業', '副業']);

    const places = [...html.matchAll(/<li [^>]*><div [^>]*><span [^>]*>(.*?)<\/span>/g)].map(
      (match) => match[1],
    );
    expect(places).toEqual(careerEntries.map((entry) => entry.place));
  });

  it('期間を年月で書き、続いているものは NOW のラベルを添える', () => {
    expect(html).toContain('>2018.04 – 2020.03</span>');
    expect(html).toMatch(/>2026\.06 –<span [^>]*>NOW<\/span><\/span>/);
  });

  it('学校を研究者、本業と副業をエンジニアとして小計を出し、足して合計にする。読み上げでは日本語で読む', () => {
    const sums = [
      ...html.matchAll(/<p [^>]*><span [^>]*>([A-Z]+)<\/span>.*?>(\d+\.\d{2})<\/span>/g),
    ].map((match) => [match[1], match[2]]);
    expect(sums).toEqual([
      ['RESEARCHER', '2.00'],
      ['ENGINEER', '6.75'],
      ['TOTAL', '8.75'],
    ]);
    expect(html).toContain('<span class="sr-only">研究者として 2年</span>');
    expect(html).toContain('<span class="sr-only">エンジニア歴 6年9か月</span>');
    expect(html).toContain('<span class="sr-only">プログラミング歴の合計 8年9か月</span>');
  });
});
