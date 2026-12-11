import { expect, test } from '@playwright/test';

import { profile } from '@/data/profile';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('名前を見出しにした自己紹介のセクションが出る', async ({ page }) => {
  const section = page.getByRole('region', { name: profile.name });

  await expect(section).toBeVisible();
  await expect(section.getByRole('heading', { level: 1, name: profile.name })).toBeVisible();
  await expect(section.getByText(profile.title, { exact: true })).toBeVisible();
});

test('表の項目がすべて、ラベルと値で同じ行に並ぶ', async ({ page }) => {
  const section = page.getByRole('region', { name: profile.name });

  for (const { label, value } of profile.facts) {
    const term = section.getByRole('term').filter({ hasText: label });
    const definition = section.getByRole('definition').filter({ hasText: value });
    await expect(term).toBeVisible();
    await expect(definition).toBeVisible();

    const termBox = await term.boundingBox();
    const definitionBox = await definition.boundingBox();
    expect(termBox).not.toBeNull();
    expect(definitionBox).not.toBeNull();
    if (!termBox || !definitionBox) return;
    expect(definitionBox.x).toBeGreaterThan(termBox.x + termBox.width);
    expect(Math.abs(definitionBox.y - termBox.y)).toBeLessThan(termBox.height);
  }
});

test('好きなものがすべてバッジで出て、カードからはみ出さない', async ({ page }) => {
  const section = page.getByRole('region', { name: profile.name });
  const items = section.getByRole('definition').last().getByRole('listitem');

  await expect(section.getByRole('term').last()).toHaveText('好きなもの');
  await expect(items).toHaveText(profile.likes);

  const sectionBox = await section.boundingBox();
  expect(sectionBox).not.toBeNull();
  if (!sectionBox) return;
  for (const item of await items.all()) {
    const box = await item.boundingBox();
    expect(box).not.toBeNull();
    if (!box) return;
    expect(box.x).toBeGreaterThanOrEqual(sectionBox.x);
    expect(box.x + box.width).toBeLessThanOrEqual(sectionBox.x + sectionBox.width);
  }
});
