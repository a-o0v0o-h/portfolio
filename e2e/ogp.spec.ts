import { expect, test } from '@playwright/test';

test('SNS に貼ったときのタイトル・説明・画像が出る', async ({ page, request }) => {
  await page.goto('/');

  const content = (property: string) =>
    page.locator(`meta[property="${property}"]`).getAttribute('content');

  expect(await content('og:title')).toBe('はらちゃん｜ポートフォリオ');
  expect(await content('og:description')).toBe('はらちゃんの自己紹介と、これまでに作ったもの。');
  expect(await content('og:image:alt')).toBe('はらちゃんのポートフォリオ');
  expect(await page.locator('meta[name="twitter:card"]').getAttribute('content')).toBe(
    'summary_large_image',
  );

  const image = await content('og:image');
  expect(image).not.toBeNull();
  // 本番のビルドでは本番の URL が入るので、いま開いているサーバーから取る
  const { pathname, search } = new URL(image ?? '');
  const response = await request.get(`${pathname}${search}`);
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toBe('image/jpeg');
});
