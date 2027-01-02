import { expect, test } from '@playwright/test';

test('プライバシーポリシーに、広告と Cookie と無効にする方法が出て、横にはみ出さない', async ({
  page,
}) => {
  const response = await page.goto('/privacy');

  expect(response?.ok()).toBe(true);
  await expect(page).toHaveTitle('プライバシーポリシー｜はらちゃん');
  await expect(page.getByRole('heading', { level: 2, name: '広告について' })).toBeVisible();
  await expect(page.getByRole('main')).toContainText('第三者配信事業者');
  await expect(page.getByRole('main')).toContainText('Cookie');
  await expect(page.getByRole('link', { name: 'Google の広告設定' })).toHaveAttribute(
    'href',
    'https://adssettings.google.com/',
  );
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

test('プライバシーポリシーに、お問い合わせで受け取るものが出る', async ({ page }) => {
  await page.goto('/privacy');

  const section = page.getByRole('region', { name: 'お問い合わせについて' });
  await expect(section).toContainText('メールアドレス');
});

test('トップへ戻るリンクで、トップが開く', async ({ page }) => {
  await page.goto('/privacy');
  await page.getByRole('link', { name: 'トップへ戻る' }).click();
  await expect(page).toHaveURL('/');
});

test('ads.txt に AdSense の行が出る', async ({ request }) => {
  const response = await request.get('/ads.txt');

  expect(response.ok()).toBe(true);
  expect(await response.text()).toBe(
    'google.com, pub-2808424981638988, DIRECT, f08c47fec0942fa0\n',
  );
});
