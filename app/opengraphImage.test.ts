import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

// JPEG の中の、縦横の大きさを書いた区切り（SOF0〜SOF2）を探して読む
const readJpegSize = (data: Buffer) => {
  let offset = 2;
  while (offset < data.length) {
    const marker = data[offset + 1];
    if (marker >= 0xc0 && marker <= 0xc2) {
      return { width: data.readUInt16BE(offset + 7), height: data.readUInt16BE(offset + 5) };
    }
    offset += 2 + data.readUInt16BE(offset + 2);
  }
  throw new Error('JPEG の大きさが読めない');
};

describe('SNS 用の画像（app/opengraph-image.jpg）', () => {
  const image = readFileSync(join(import.meta.dirname, 'opengraph-image.jpg'));

  it('SNS で大きく出る 1200×630 になっている', () => {
    expect(readJpegSize(image)).toEqual({ width: 1200, height: 630 });
  });

  it('SNS が受けつける大きさ（X は 5MB まで）より十分に小さい', () => {
    expect(image.length).toBeLessThan(1024 * 1024);
  });
});
