import { expect, test } from '@playwright/test';

import { careerEntries } from '@/data/career';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('経歴のセクションに、学校・本業・副業の見出しと経歴が並び、小計と合計の年数が出る', async ({
  page,
}) => {
  const section = page.getByRole('region', { name: '経歴' });
  await expect(section.getByRole('heading', { level: 2, name: '経歴' })).toBeVisible();
  const groups = section.getByRole('heading', { level: 3 });
  await expect(groups).toHaveCount(3);
  for (const [index, name] of ['学校', '本業', '副業'].entries()) {
    await expect(groups.nth(index)).toHaveAccessibleName(name);
  }
  await expect(section.getByRole('listitem')).toHaveCount(careerEntries.length);
  await expect(section.getByText(/^\d+\.\d{2}$/)).toHaveCount(3);
});

test('PC では場所と期間が 1 行に並ぶ', async ({ page, isMobile }) => {
  test.skip(isMobile, 'PC だけ');
  const item = page.getByRole('region', { name: '経歴' }).getByRole('listitem').first();
  const place = await item.getByText(careerEntries[0].place, { exact: true }).boundingBox();
  const period = await item.getByText(/^\d{4}\.\d{2} –/).boundingBox();
  expect(place).not.toBeNull();
  expect(period).not.toBeNull();
  if (!place || !period) return;
  expect(period.x).toBeGreaterThan(place.x + place.width);
  expect(Math.abs(period.y + period.height - (place.y + place.height))).toBeLessThan(4);
});

test('スマホでは期間が場所の上に出て、経歴がレシートからはみ出さない', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'スマホだけ');
  const section = page.getByRole('region', { name: '経歴' });
  const sectionBox = await section.boundingBox();
  expect(sectionBox).not.toBeNull();
  if (!sectionBox) return;

  for (const [index, item] of (await section.getByRole('listitem').all()).entries()) {
    const place = await item.getByText(careerEntries[index].place, { exact: true }).boundingBox();
    const period = await item.getByText(/^\d{4}\.\d{2} –/).boundingBox();
    const box = await item.boundingBox();
    expect(place).not.toBeNull();
    expect(period).not.toBeNull();
    expect(box).not.toBeNull();
    if (!place || !period || !box) return;
    expect(period.y + period.height).toBeLessThanOrEqual(place.y + 1);
    expect(box.x).toBeGreaterThanOrEqual(sectionBox.x);
    expect(box.x + box.width).toBeLessThanOrEqual(sectionBox.x + sectionBox.width);
  }

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});
