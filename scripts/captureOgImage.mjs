// SNS 用の画像（app/opengraph-image.tsx）に入れる画面のキャプチャを撮る。
// サイトの見た目が変わったら、開発サーバーを立ち上げてから npm run og:capture で撮り直す
import { chromium } from '@playwright/test';

const baseUrl = process.env.BASE_URL ?? 'http://localhost:3000';
const outDir = 'public/images/og';

const open = async (page) => {
  await page.goto(baseUrl);
  await page.waitForLoadState('networkidle');
  // 開発サーバーのときだけ出る Next.js の印を消す
  await page.addStyleTag({ content: 'nextjs-portal{display:none!important}' });
  // フォントと画像が出そろうのを待つ
  await page.waitForTimeout(2000);
};

const browser = await chromium.launch();

const pc = await browser.newPage({
  viewport: { width: 1280, height: 800 },
  reducedMotion: 'reduce',
});
await open(pc);
await pc.screenshot({ path: `${outDir}/pcTop.jpg`, type: 'jpeg', quality: 85 });

const sp = await browser.newPage({
  viewport: { width: 412, height: 915 },
  isMobile: true,
  hasTouch: true,
  reducedMotion: 'reduce',
});
await open(sp);
await sp.evaluate(() => document.getElementById('works')?.scrollIntoView({ block: 'start' }));
await sp.waitForTimeout(1000);
await sp.screenshot({ path: `${outDir}/spWorks.jpg`, type: 'jpeg', quality: 85 });

await browser.close();
