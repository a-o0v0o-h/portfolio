import { expect, test } from '@playwright/test';

import { works } from '@/data/works';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

const cardName = (name: string) => `${name}をくわしく見る`;

test('作ったもののセクションに、カードがデータの順で並び、写真が読み込まれる', async ({ page }) => {
  const section = page.getByRole('region', { name: '個人開発' });
  await expect(section.getByRole('heading', { level: 2, name: '個人開発' })).toBeVisible();
  await expect(section.getByText('HOMEMADE', { exact: true })).toBeVisible();

  const cards = section.getByRole('button', { name: /をくわしく見る$/ });
  await expect(cards).toHaveCount(works.length);
  for (const [index, work] of works.entries()) {
    const card = cards.nth(index);
    await expect(card).toHaveAccessibleName(cardName(work.name));
    await card.scrollIntoViewIfNeeded();
    await expect
      .poll(() => card.locator('img').evaluate((image: HTMLImageElement) => image.naturalWidth))
      .toBeGreaterThan(0);
  }
});

test('PC では 3 枚ずつ横に並び、3 枚に満たない段はまんなかに寄せる', async ({ page, isMobile }) => {
  test.skip(isMobile, 'PC だけ');
  const section = page.getByRole('region', { name: '個人開発' });
  const list = await section.getByRole('list').boundingBox();
  expect(list).not.toBeNull();
  if (!list) return;

  const items = section.getByRole('listitem');
  await expect(items).toHaveCount(works.length + 1);
  const boxes = [];
  for (const item of await items.all()) {
    const box = await item.boundingBox();
    expect(box).not.toBeNull();
    if (!box) return;
    boxes.push(box);
  }
  const rows = [boxes.slice(0, 3), boxes.slice(3)];
  for (const row of rows) {
    for (let index = 1; index < row.length; index++) {
      expect(row[index].x).toBeGreaterThan(row[index - 1].x + row[index - 1].width - 20);
      expect(Math.abs(row[index].y - row[0].y)).toBeLessThan(row[0].height / 2);
    }
  }
  expect(rows[1][0].y).toBeGreaterThan(rows[0][0].y + rows[0][0].height / 2);

  const last = rows[1];
  const left = last[0].x - list.x;
  const right = list.x + list.width - (last.at(-1)?.x ?? 0) - (last.at(-1)?.width ?? 0);
  expect(Math.abs(left - right)).toBeLessThan(20);
});

test('スマホでは縦に 1 枚ずつ並び、画面の横にはみ出さない', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'スマホだけ');
  const section = page.getByRole('region', { name: '個人開発' });
  const viewport = page.viewportSize();
  expect(viewport).not.toBeNull();
  if (!viewport) return;

  const boxes = [];
  for (const work of works) {
    const box = await section.getByRole('button', { name: cardName(work.name) }).boundingBox();
    expect(box).not.toBeNull();
    if (!box) return;
    boxes.push(box);
  }
  for (let index = 1; index < boxes.length; index++) {
    expect(boxes[index].y).toBeGreaterThan(boxes[index - 1].y + boxes[index - 1].height - 20);
  }
  for (const box of boxes) {
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(viewport.width);
  }

  const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(pageWidth).toBeLessThanOrEqual(viewport.width);
});

test('カードを押すと詳細が開き、✕・Esc・（PC は）まわりを押すと閉じる', async ({
  page,
}, testInfo) => {
  const work = works[0];
  const card = page.getByRole('button', { name: cardName(work.name) });
  const dialog = page.getByRole('dialog', { name: work.name });

  const closers = [
    () => dialog.getByRole('button', { name: '閉じる' }).click(),
    () => page.keyboard.press('Escape'),
  ];
  // スマホは全画面で、まわりがないため
  if (testInfo.project.name === 'pc') closers.push(() => page.mouse.click(4, 4));
  for (const close of closers) {
    await card.click();
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('heading', { level: 3, name: work.name })).toBeVisible();
    await expect(dialog.getByText(work.description)).toBeVisible();
    await expect(dialog.getByText(work.period)).toBeVisible();
    await expect(dialog.getByRole('list', { name: '使った技術' }).getByRole('listitem')).toHaveText(
      work.tech,
    );
    await expect(dialog.getByRole('img', { name: work.image.alt })).toBeVisible();
    await close();
    await expect(dialog).toBeHidden();
  }
});

test('詳細を閉じて別の作品を開いても、前の作品の画像を使い回さない', async ({ page }) => {
  const [first, second] = works;
  const dialog = page.getByRole('dialog');

  await page.getByRole('button', { name: cardName(first.name) }).click();
  const before = await dialog.getByRole('img', { name: first.image.alt }).elementHandle();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();

  await page.getByRole('button', { name: cardName(second.name) }).click();
  await expect(dialog).toHaveAccessibleName(second.name);
  expect(await before?.evaluate((image) => image.isConnected)).toBe(false);
  await expect(dialog.getByRole('img', { name: second.image.alt })).toBeVisible();
});

test('公開している作品は、詳細のリンクから新しいタブで開ける', async ({ page, context }) => {
  // 外のサイトには実際につながず、開いたタブの行き先だけを確かめる
  await context.route(/^https:\/\/stellar-diary-neon\.vercel\.app\//, (route) =>
    route.fulfill({ body: 'ok' }),
  );
  for (const work of works) {
    await page.getByRole('button', { name: cardName(work.name) }).click();
    const dialog = page.getByRole('dialog', { name: work.name });
    const link = dialog.getByRole('link', { name: 'アプリを開く（新しいタブで開く）' });

    if (!('url' in work)) {
      await expect(link).toHaveCount(0);
    } else {
      const box = await link.boundingBox();
      expect(box).not.toBeNull();
      if (!box) return;
      expect(box.height).toBeGreaterThanOrEqual(48);
      const [popup] = await Promise.all([page.waitForEvent('popup'), link.click()]);
      await expect(popup).toHaveURL(new RegExp(`^${work.url}`));
      await popup.close();
    }
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  }
});

test('詳細の中で、ボタンと ← → キーで前後の作品に移れ、最後の次は最初に戻る', async ({ page }) => {
  const last = works.length - 1;
  await page.getByRole('button', { name: cardName(works[0].name) }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toHaveAccessibleName(works[0].name);

  for (const [index, work] of works.entries()) {
    await expect(dialog).toHaveAccessibleName(work.name);
    await expect(dialog.getByRole('img', { name: work.image.alt })).toBeVisible();
    const next = works[index === last ? 0 : index + 1];
    await dialog.getByRole('button', { name: `次の作品（${next.name}）` }).click();
  }
  await expect(dialog).toHaveAccessibleName(works[0].name);

  await dialog.getByRole('button', { name: `前の作品（${works[last].name}）` }).click();
  await expect(dialog).toHaveAccessibleName(works[last].name);

  await page.keyboard.press('ArrowRight');
  await expect(dialog).toHaveAccessibleName(works[0].name);
  await page.keyboard.press('ArrowLeft');
  await expect(dialog).toHaveAccessibleName(works[last].name);
});

test('スマホでは詳細を左右にスワイプして前後の作品に移れ、いちばん上で下にスワイプすると閉じる', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'スマホだけ');
  // 詳細の中をスクロールできるよう、画面を低くする
  await page.setViewportSize({ width: 375, height: 560 });
  await page.getByRole('button', { name: cardName(works[0].name) }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toHaveAccessibleName(works[0].name);

  const swipe = (from: { x: number; y: number }, to: { x: number; y: number }) =>
    dialog.evaluate(
      (element, { from, to }) => {
        const touch = (point: { x: number; y: number }) =>
          new Touch({ identifier: 1, target: element, clientX: point.x, clientY: point.y });
        element.dispatchEvent(
          new TouchEvent('touchstart', { bubbles: true, touches: [touch(from)] }),
        );
        element.dispatchEvent(
          new TouchEvent('touchend', { bubbles: true, changedTouches: [touch(to)] }),
        );
      },
      { from, to },
    );

  await swipe({ x: 300, y: 300 }, { x: 100, y: 310 });
  await expect(dialog).toHaveAccessibleName(works[1].name);
  await swipe({ x: 100, y: 300 }, { x: 300, y: 290 });
  await expect(dialog).toHaveAccessibleName(works[0].name);

  // 縦に大きく動かしたときは、スクロールとみなして移らない
  await swipe({ x: 300, y: 500 }, { x: 220, y: 100 });
  await expect(dialog).toHaveAccessibleName(works[0].name);

  // 読んでいる途中で下ろしたときは、上へのスクロールとみなして閉じない
  await dialog.evaluate((element) => element.scrollTo({ top: 100 }));
  await swipe({ x: 200, y: 100 }, { x: 210, y: 400 });
  await expect(dialog).toBeVisible();

  await dialog.evaluate((element) => element.scrollTo({ top: 0 }));
  await swipe({ x: 200, y: 100 }, { x: 210, y: 400 });
  await expect(dialog).toBeHidden();
});

test('前後に移っても、詳細の上の端と前後のボタンの位置は変わらない', async ({ page }) => {
  await page.getByRole('button', { name: cardName(works[0].name) }).click();
  const dialog = page.getByRole('dialog');
  const positions = [];
  for (const work of works) {
    await expect(dialog).toHaveAccessibleName(work.name);
    const next = dialog.getByRole('button', { name: /^次の作品/ });
    const [panel, button] = await Promise.all([
      dialog.locator('> div').boundingBox(),
      next.boundingBox(),
    ]);
    expect(panel).not.toBeNull();
    expect(button).not.toBeNull();
    if (!panel || !button) return;
    positions.push({ top: Math.round(panel.y), button: Math.round(button.y) });
    await next.click();
  }
  for (const position of positions) expect(position).toEqual(positions[0]);
});

test('画面が低くても、スクロールせずに閉じるボタンと前後のボタンを押せる', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 560 });
  await page.getByRole('button', { name: cardName(works[0].name) }).click();
  const dialog = page.getByRole('dialog');
  for (const work of works) {
    await expect(dialog).toHaveAccessibleName(work.name);
    const next = dialog.getByRole('button', { name: /^次の作品/ });
    await expect(next).toBeInViewport({ ratio: 1 });
    await dialog.evaluate((element) => element.scrollTo({ top: element.scrollHeight }));
    await expect(dialog.getByRole('button', { name: '閉じる' })).toBeInViewport({ ratio: 1 });
    await next.click();
  }
});
