import { describe, expect, it, vi } from 'vitest';

import { notionPageCreator, notionPageFor } from '@/lib/contactNotion';

const page = {
  name: 'はら',
  email: 'hara@example.com',
  body: 'お仕事のご相談です\nくわしくは〜',
  receivedAt: '2027-01-01T03:04:05.000Z',
};

describe('notionPageFor', () => {
  it('内容の 1 行目を見出しにして、名前・メールアドレス・届いた日時と本文を入れる', () => {
    expect(notionPageFor(page)).toEqual({
      properties: {
        内容: { title: [{ text: { content: 'お仕事のご相談です…' } }] },
        名前: { rich_text: [{ text: { content: 'はら' } }] },
        メールアドレス: { email: 'hara@example.com' },
        届いた日時: { date: { start: '2027-01-01T03:04:05.000Z' } },
      },
      children: [
        { heading_2: { rich_text: [{ text: { content: '問い合わせ内容' } }] } },
        { paragraph: { rich_text: [{ text: { content: page.body } }] } },
        { heading_2: { rich_text: [{ text: { content: '対応' } }] } },
      ],
    });
  });

  it('名前とメールアドレスがないときは、空にする', () => {
    const { properties } = notionPageFor({ ...page, name: '', email: '' });
    expect(properties.名前).toEqual({ rich_text: [] });
    expect(properties.メールアドレス).toEqual({ email: null });
  });

  it('1 行だけの内容は、そのまま見出しにする', () => {
    const { properties } = notionPageFor({ ...page, body: '相談です' });
    expect(properties.内容).toEqual({ title: [{ text: { content: '相談です' } }] });
  });

  it('見出しは 50 文字で切り、本文は 1000 文字ずつに分ける', () => {
    const body = 'あ'.repeat(1001);
    const { properties, children } = notionPageFor({ ...page, body });
    expect(properties.内容).toEqual({ title: [{ text: { content: `${'あ'.repeat(50)}…` } }] });
    expect(children[1]).toEqual({
      paragraph: {
        rich_text: [{ text: { content: 'あ'.repeat(1000) } }, { text: { content: 'あ' } }],
      },
    });
  });
});

describe('notionPageCreator', () => {
  it('Notion のデータソースにページを作る', async () => {
    const fetchImpl = vi.fn(() => Promise.resolve(new Response('{}')));

    await notionPageCreator('secret', 'source-id', fetchImpl)(page);

    expect(fetchImpl).toHaveBeenCalledWith('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer secret',
        'Notion-Version': '2026-12-01',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        parent: { type: 'data_source_id', data_source_id: 'source-id' },
        ...notionPageFor(page),
      }),
    });
  });

  it('Notion がエラーを返すと、ステータスつきで失敗する', async () => {
    const fetchImpl = vi.fn(() => Promise.resolve(new Response('{}', { status: 401 })));

    await expect(notionPageCreator('secret', 'source-id', fetchImpl)(page)).rejects.toThrow(
      'Notion にページを作れませんでした: 401',
    );
  });
});
