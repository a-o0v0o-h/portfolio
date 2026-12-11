import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

// public/ の SVG はサイトからそのまま配られ、URL を直に開くとサイトのページとして動く。
// 中に動くものや外への読み込みが紛れ込んでいないかを、置くたびに確かめる
const publicDirectory = join(import.meta.dirname, '..', 'public');
const svgFiles = readdirSync(publicDirectory, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.svg'))
  .map((file) => ({ file, content: readFileSync(join(publicDirectory, file), 'utf8') }));

describe('public/ の SVG', () => {
  it('調べる SVG がある', () => {
    expect(svgFiles.length).toBeGreaterThan(0);
  });

  it.each(svgFiles)('$file にスクリプトや HTML を埋め込む要素がない', ({ content }) => {
    expect(content).not.toMatch(/<script/i);
    expect(content).not.toMatch(/<foreignObject/i);
    expect(content).not.toMatch(/javascript:/i);
  });

  it.each(svgFiles)('$file に、何かが起きたときに動く属性（on〜）がない', ({ content }) => {
    expect(content).not.toMatch(/\son[a-z]+\s*=/i);
  });

  it.each(svgFiles)('$file はファイルの中だけを参照し、外のものを読み込まない', ({ content }) => {
    expect(content).not.toMatch(/<!(DOCTYPE|ENTITY)/i);
    expect(content).not.toMatch(/@import/i);
    for (const [, target] of content.matchAll(/\s(?:xlink:)?href\s*=\s*["']([^"']*)["']/gi)) {
      expect(target).toMatch(/^#/);
    }
    for (const [, target] of content.matchAll(/url\(\s*["']?([^"')]*)/gi)) {
      expect(target).toMatch(/^#/);
    }
  });
});
