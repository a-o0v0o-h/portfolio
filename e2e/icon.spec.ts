import { expect, test } from '@playwright/test';

test('タブのアイコンとホーム画面のアイコンが読み込まれる', async ({ page, request }) => {
  await page.goto('/');

  const hrefs = await Promise.all(
    [
      'link[rel="icon"][href^="/favicon.ico"]',
      'link[rel="icon"][type="image/svg+xml"]',
      'link[rel="apple-touch-icon"]',
    ].map((selector) => page.locator(selector).getAttribute('href')),
  );

  for (const href of hrefs) {
    expect(href).not.toBeNull();
    const response = await request.get(href ?? '');
    expect(response.ok()).toBe(true);
  }
});
