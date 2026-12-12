import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { LatteLayer } from '@/components/latteLayer';

describe('LatteLayer', () => {
  it('ヘッダーから飛べる id と、層の色をつけて中身を包む', () => {
    const html = renderToStaticMarkup(
      <LatteLayer id="works" layer="espresso">
        <p>中身</p>
      </LatteLayer>,
    );
    expect(html).toMatch(/^<div id="works"[^>]* class="[^"]*\bmin-h-svh\b/);
    expect(html).toMatch(/^<div id="works"[^>]* class="[^"]*\bsnap-start\b/);
    expect(html).toMatch(/\bbg-layer-espresso\b/);
    expect(html).toContain('<p>中身</p>');
  });

  it('画面の上に見えている層を探せるよう、層の名前をつける', () => {
    const html = renderToStaticMarkup(
      <LatteLayer id="works" layer="espresso">
        <p>中身</p>
      </LatteLayer>,
    );
    expect(html).toMatch(/^<div id="works" data-latte-layer="espresso"/);
  });

  it('波の上には、上の層の色をのぞかせる', () => {
    const html = renderToStaticMarkup(
      <LatteLayer id="works" layer="espresso">
        <p>中身</p>
      </LatteLayer>,
    );
    expect(html).toMatch(/<div aria-hidden="true" class="[^"]*\bbg-layer-foam\b/);
    expect(html).toMatch(/\bmask-latte-edge\b/);
  });

  it('まざりかけの層は、エスプレッソの下に波で続く', () => {
    const html = renderToStaticMarkup(
      <LatteLayer id="skills" layer="swirl">
        <p>中身</p>
      </LatteLayer>,
    );
    expect(html).toMatch(/<div aria-hidden="true" class="[^"]*\bbg-layer-espresso\b/);
    expect(html).toMatch(/\bbg-layer-swirl\b/);
  });
});
