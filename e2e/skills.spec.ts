import { expect, type Page, test } from '@playwright/test';

import { skillGroups } from '@/data/skills';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('スキルのセクションに、グループの見出しと技術がデータの順で並び、年数が出る', async ({
  page,
}) => {
  const section = page.getByRole('region', { name: 'スキル' });
  await expect(section.getByRole('heading', { level: 2, name: 'スキル' })).toBeVisible();
  await expect(section.getByRole('heading', { level: 3 })).toHaveText(
    skillGroups.map((group) => group.name),
  );

  const items = section.getByRole('listitem');
  await expect(items).toHaveCount(skillGroups.flatMap((group) => group.skills).length);
  for (const item of await items.all()) {
    await expect(item).toHaveText(/\d+(年|か月)$/);
  }
});

const groupBoxes = async (page: Page) => {
  const headings = page.getByRole('region', { name: 'スキル' }).getByRole('heading', { level: 3 });
  const boxes = [];
  for (const heading of await headings.all()) {
    const box = await heading.boundingBox();
    expect(box).not.toBeNull();
    if (box) boxes.push(box);
  }
  return boxes;
};

test('PC ではグループが 2 列に並ぶ', async ({ page, isMobile }) => {
  test.skip(isMobile, 'PC だけ');
  const [first, second, third] = await groupBoxes(page);
  expect(second.x).toBeGreaterThan(first.x + first.width);
  expect(Math.abs(second.y - first.y)).toBeLessThan(first.height);
  expect(Math.abs(third.x - first.x)).toBeLessThan(1);
});

test('スマホではグループが 1 列に並び、技術の名前・豆・年数がカードからはみ出さない', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'スマホだけ');
  const boxes = await groupBoxes(page);
  for (let index = 1; index < boxes.length; index++) {
    expect(Math.abs(boxes[index].x - boxes[0].x)).toBeLessThan(1);
    expect(boxes[index].y).toBeGreaterThan(boxes[index - 1].y);
  }

  const section = page.getByRole('region', { name: 'スキル' });
  const sectionBox = await section.boundingBox();
  expect(sectionBox).not.toBeNull();
  if (!sectionBox) return;
  for (const item of await section.getByRole('listitem').all()) {
    const box = await item.boundingBox();
    expect(box).not.toBeNull();
    if (!box) return;
    expect(box.x).toBeGreaterThanOrEqual(sectionBox.x);
    expect(box.x + box.width).toBeLessThanOrEqual(sectionBox.x + sectionBox.width);
  }

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});
