import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

// JPEG の中の、縦横の大きさを書いた区切り（SOF0〜SOF2）を探して読む
const readJpegSize = (file: string) => {
  const data = readFileSync(join(import.meta.dirname, '..', 'public/images/og', file));
  let offset = 2;
  while (offset < data.length) {
    const marker = data[offset + 1];
    if (marker >= 0xc0 && marker <= 0xc2) {
      return { width: data.readUInt16BE(offset + 7), height: data.readUInt16BE(offset + 5) };
    }
    offset += 2 + data.readUInt16BE(offset + 2);
  }
  throw new Error(`${file} の大きさが読めない`);
};

// SNS 用の画像（app/opengraph-image.tsx）で、キャプチャを入れる枠の大きさ
const frames = [
  { file: 'pcTop.jpg', width: 1000, height: 625 },
  { file: 'spWorks.jpg', width: 260, height: 577 },
];

describe('SNS 用の画像に入れるキャプチャ', () => {
  it.each(frames)('$file は枠と同じ縦横の比で、枠より小さくない', ({ file, width, height }) => {
    const size = readJpegSize(file);
    expect(size.width / size.height).toBeCloseTo(width / height, 2);
    expect(size.width).toBeGreaterThanOrEqual(width);
  });
});
