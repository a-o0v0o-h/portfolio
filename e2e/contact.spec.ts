import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/contact');
});

test('お問い合わせに、見出しと名前・内容の欄が出て、横にはみ出さない', async ({ page }) => {
  await expect(page).toHaveTitle('お問い合わせ｜はらちゃん');
  await expect(page.getByRole('heading', { level: 1, name: 'お問い合わせ' })).toBeVisible();
  await expect(page.getByLabel('名前')).toBeVisible();
  await expect(page.getByLabel('内容')).toBeVisible();
  const button = page.getByRole('button', { name: '送信' });
  expect((await button.boundingBox())?.height).toBeGreaterThanOrEqual(48);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

test('返事がほしいにチェックすると、メールアドレスの欄が出る', async ({ page }) => {
  const checkbox = page.getByLabel('お返事が必要な場合はチェックしてください');
  expect((await checkbox.locator('..').boundingBox())?.height).toBeGreaterThanOrEqual(48);
  await checkbox.check();
  await expect(page.getByLabel('メールアドレス')).toBeVisible();
});

test('返事がほしいのにメールアドレスがないと、欄の下にエラーが出る', async ({ page }) => {
  await page.getByLabel('内容').fill('相談です');
  await page.getByLabel('お返事が必要な場合はチェックしてください').check();
  await page.getByRole('button', { name: '送信' }).click();

  await expect(page.getByLabel('メールアドレス')).toHaveAccessibleDescription(
    'メールアドレスを入れてください。',
  );
});

test('内容がなくメールアドレスの形がちがうと、欄の下にエラーが出て、入れたものは残る', async ({
  page,
}) => {
  await page.getByLabel('名前').fill('はら');
  await page.getByLabel('お返事が必要な場合はチェックしてください').check();
  await page.getByLabel('メールアドレス').fill('hara@example');
  await page.getByRole('button', { name: '送信' }).click();

  await expect(page.getByLabel('メールアドレス')).toHaveAccessibleDescription(
    'メールアドレスの形をたしかめてください。',
  );
  await expect(page.getByLabel('内容')).toHaveAccessibleDescription('内容を入れてください。');
  await expect(page.getByLabel('内容')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByLabel('名前')).toHaveValue('はら');
  await expect(page.getByLabel('メールアドレス')).toHaveValue('hara@example');
});

test('トップへ戻るリンクで、トップが開く', async ({ page }) => {
  await page.getByRole('link', { name: 'トップへ戻る' }).click();
  await expect(page).toHaveURL('/');
});
