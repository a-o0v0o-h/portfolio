import { type Page, expect, test } from '@playwright/test';

import { profile } from '@/data/profile';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

const blobMoved = (page: Page) =>
  page
    .locator('[data-latte-blob]')
    .first()
    .evaluate((element: HTMLElement) => element.style.transform !== '');

// スマホでは指をすべらせ、PC ではマウスを動かして、背景をかき混ぜる
const stirBackground = async (page: Page, isMobile: boolean) => {
  if (!isMobile) {
    await page.mouse.move(60, 120);
    await page.mouse.move(260, 200, { steps: 8 });
    return;
  }
  await page.evaluate(() => {
    const points = [0, 1, 2, 3, 4, 5, 6, 7].map((step) => ({
      x: 60 + step * 25,
      y: 120 + step * 10,
    }));
    for (const { x, y } of points) {
      const touch = new Touch({ identifier: 1, target: document.body, clientX: x, clientY: y });
      window.dispatchEvent(new TouchEvent('touchmove', { touches: [touch] }));
    }
    window.dispatchEvent(new TouchEvent('touchend'));
  });
};

test('背景のラテをかき混ぜると泡が揺れて、しばらくすると止まる', async ({ page, isMobile }) => {
  await expect(async () => {
    await stirBackground(page, isMobile);
    expect(await blobMoved(page)).toBe(true);
  }).toPass();

  // 止まると元の場所に戻る
  await expect
    .poll(
      () =>
        page
          .locator('[data-latte-blob]')
          .first()
          .evaluate((element: HTMLElement) => {
            const matrix = new DOMMatrix(element.style.transform);
            return Math.hypot(matrix.m41, matrix.m42);
          }),
      { timeout: 10000 },
    )
    .toBeLessThan(1);
});

test('動きを減らす設定では、背景をかき混ぜても泡は動かない', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  await stirBackground(page, isMobile);
  expect(await blobMoved(page)).toBe(false);
});

test('好きなもののバッジを押すと、それぞれ動く', async ({ page }) => {
  const section = page.getByRole('region', { name: profile.name });

  for (const { label, motion } of profile.likes) {
    const badge = section.getByRole('button', { name: label, exact: true });
    await badge.scrollIntoViewIfNeeded();
    await expect(async () => {
      await badge.click();
      if (motion === 'heart') {
        await expect(badge.locator('[data-latte-heart]')).toBeVisible({ timeout: 500 });
      } else {
        const playing = await badge.evaluate(
          (element) =>
            element
              .getAnimations({ subtree: true })
              .filter((animation) => animation.playState === 'running').length,
        );
        expect(playing).toBeGreaterThan(0);
      }
    }).toPass();
  }
});
