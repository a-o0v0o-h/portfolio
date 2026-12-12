import { expect, type Locator, type Page, test } from '@playwright/test';

import { sectionLinks } from '@/data/sections';

// ヘッダーは見ている人が自分で操作したスクロールでだけしまうので、操作が届いてからスクロールさせる。
// スマホの画面ではホイールでスクロールできないため、pc と sp で同じやり方にそろえる
const userScrollTo = (page: Page, y: number) =>
  page.evaluate((top) => {
    window.dispatchEvent(new WheelEvent('wheel'));
    window.scrollTo(0, top);
  }, y);

// ページの読み込みが終わっても、ヘッダーが操作を受け取れるようになるまでは少しかかるので、しまうまで頭からやりなおす
const scrollDownUntilHidden = (page: Page, nav: Locator) =>
  expect(async () => {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await userScrollTo(page, 1500);
    await expect(nav).not.toBeInViewport({ timeout: 2000 });
  }).toPass();

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('ヘッダーは上に固定され、各セクションへのリンクが 1 行に並ぶ', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'ページ内のセクション' });
  const links = nav.getByRole('link');
  await expect(links).toHaveCount(sectionLinks.length);

  const tops = new Set<number>();
  for (const link of await links.all()) {
    const box = await link.boundingBox();
    expect(box?.height).toBeLessThanOrEqual(40);
    tops.add(Math.round(box?.y ?? -1));
  }
  expect(tops.size).toBe(1);

  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width).toBeLessThanOrEqual(page.viewportSize()?.width ?? 0);
});

test('下へ読み進めるとヘッダーをしまい、上へ戻すと出す', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'ページ内のセクション' });
  await expect(nav).toBeInViewport();

  await scrollDownUntilHidden(page, nav);

  await userScrollTo(page, 1300);
  await expect(nav).toBeInViewport();
});

test('しまったヘッダーも、キーボードでリンクに移ると出てくる', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'ページ内のセクション' });
  await scrollDownUntilHidden(page, nav);

  await nav.getByRole('link').first().focus();
  await expect(nav).toBeInViewport();
});

// 波のある層は、波の帯をヘッダーの裏に隠すため、scroll-margin-top のぶん頭より下で止まる
test('ヘッダーのリンクを押すと、そのセクションの止まる位置までスクロールする', async ({ page }) => {
  for (const { id, label } of [...sectionLinks].reverse()) {
    await page
      .getByRole('navigation', { name: 'ページ内のセクション' })
      .getByRole('link', { name: label })
      .click();
    await expect
      .poll(() =>
        page.evaluate((target) => {
          const layer = document.getElementById(target);
          if (!layer) return null;
          return (
            layer.getBoundingClientRect().top - parseFloat(getComputedStyle(layer).scrollMarginTop)
          );
        }, id),
      )
      .toBeCloseTo(0, 0);
    // リンクで下へ飛んでも、ヘッダーはしまわない
    await expect(page.getByRole('navigation', { name: 'ページ内のセクション' })).toBeInViewport();
  }
});

test('セクションの印が付いた URL を開いても、ヘッダーはしまわない', async ({ page }) => {
  await page.goto('/#career');
  const nav = page.getByRole('navigation', { name: 'ページ内のセクション' });
  await expect
    .poll(() => page.evaluate(() => document.getElementById('career')?.getBoundingClientRect().top))
    .toBeLessThan(200);
  await expect(nav).toBeInViewport();
});

test('各セクションの層は、画面の高さ以上ある', async ({ page }) => {
  const height = page.viewportSize()?.height ?? 0;
  for (const { id } of sectionLinks) {
    const box = await page.locator(`#${id}`).boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(height);
  }
});
