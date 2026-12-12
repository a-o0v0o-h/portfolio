import { expect, test } from '@playwright/test';

import { sectionLinks } from '@/data/sections';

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

  await page.mouse.wheel(0, 1500);
  await expect(page.getByRole('banner')).toBeInViewport();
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
  }
});

test('各セクションの層は、画面の高さ以上ある', async ({ page }) => {
  const height = page.viewportSize()?.height ?? 0;
  for (const { id } of sectionLinks) {
    const box = await page.locator(`#${id}`).boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(height);
  }
});
