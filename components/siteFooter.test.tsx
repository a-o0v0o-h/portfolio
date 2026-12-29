import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { SiteFooter } from '@/components/siteFooter';

describe('SiteFooter', () => {
  it('コピーライトを出す', () => {
    const html = renderToStaticMarkup(<SiteFooter />);
    expect(html).toMatch(/^<footer /);
    expect(html).toContain('© 2026 hara-chan');
  });

  it('プライバシーポリシーへのリンクを出す', () => {
    const html = renderToStaticMarkup(<SiteFooter />);
    expect(html).toMatch(/<a [^>]*href="\/privacy"[^>]*>プライバシーポリシー<\/a>/);
  });
});
