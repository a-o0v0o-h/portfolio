import { expect, test } from '@playwright/test';

test('トップページが開き、タイトルが出る', async ({ page }) => {
  const response = await page.goto('/');

  expect(response?.ok()).toBe(true);
  await expect(page).toHaveTitle('はらちゃん｜ポートフォリオ');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('横にはみ出さない', async ({ page }) => {
  await page.goto('/');

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

test('端でさらにスクロールしても、ページが伸びて下地のすき間が見えない', async ({ page }) => {
  await page.goto('/');

  const overscroll = await page.evaluate(
    () => getComputedStyle(document.documentElement).overscrollBehaviorY,
  );
  expect(overscroll).toBe('none');
});

test('ないページは 404 を返す', async ({ page }) => {
  const response = await page.goto('/not-found-page');

  expect(response?.status()).toBe(404);
});

test('iPhone の Safari のバーに塗られる body の色が、画面の上に見えている層の色に変わる', async ({
  page,
}) => {
  await page.goto('/');
  const body = page.locator('body');
  await expect(body).toHaveCSS('background-color', 'rgb(238, 222, 203)');

  await page.locator('#works').evaluate((element) => element.scrollIntoView());
  await expect(body).toHaveAttribute('data-bar', 'espresso');
  await expect(body).toHaveCSS('background-color', 'rgb(109, 80, 58)');

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(body).toHaveAttribute('data-bar', 'foam');
});
