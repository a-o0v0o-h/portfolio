import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { LatteBackground } from '@/components/latteBackground';

const html = renderToStaticMarkup(<LatteBackground />);

describe('LatteBackground', () => {
  it('読み上げでは飛ばす飾りとして、画面の後ろに置く', () => {
    expect(html).toMatch(/^<div aria-hidden="true" class="[^"]*\bfixed\b[^"]* -z-10\b/);
  });

  it('かき混ぜて動かす外側の中に、ゆっくり漂う泡を入れる', () => {
    const outers = html.match(
      /<div data-latte-blob="true" class="[^"]*"><div class="[^"]*\banimate-drift-\d\b/g,
    );
    expect(outers).toHaveLength(5);
  });
});
