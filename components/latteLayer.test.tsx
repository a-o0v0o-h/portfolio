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
    expect(html).toMatch(/^<div id="works" class="[^"]*\bmin-h-svh\b/);
    expect(html).toMatch(/^<div id="works" class="[^"]*\bsnap-start\b/);
    expect(html).toMatch(/\bbg-layer-espresso\b/);
    expect(html).toContain('<p>中身</p>');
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

  it('ミルクの深い層は、ミルクから濃いめのミルクへだんだん濃くする', () => {
    const html = renderToStaticMarkup(
      <LatteLayer id="career" layer="milkDeep">
        <p>中身</p>
      </LatteLayer>,
    );
    expect(html).toMatch(/\bbg-layer-milk-to-deep\b/);
  });
});
