export type ContactPage = {
  name: string;
  email: string;
  body: string;
  receivedAt: string;
};

const notionTextLimit = 1000;
const titleLimit = 50;

const splitText = (text: string) => {
  const chars = Array.from(text);
  const parts: string[] = [];
  for (let i = 0; i < chars.length; i += notionTextLimit) {
    parts.push(chars.slice(i, i + notionTextLimit).join(''));
  }
  return parts;
};

const titleFor = (body: string) => {
  const firstLine = Array.from(body.split('\n')[0].trim());
  const title = firstLine.slice(0, titleLimit).join('');
  return title.length < body.trim().length ? `${title}…` : title;
};

const richText = (text: string) => splitText(text).map((content) => ({ text: { content } }));

const heading = (text: string) => ({ heading_2: { rich_text: richText(text) } });

const paragraph = (text: string) => ({ paragraph: { rich_text: richText(text) } });

export const notionPageFor = (page: ContactPage) => {
  return {
    properties: {
      内容: { title: richText(titleFor(page.body)) },
      名前: { rich_text: richText(page.name) },
      メールアドレス: { email: page.email || null },
      届いた日時: { date: { start: page.receivedAt } },
    },
    children: [heading('問い合わせ内容'), paragraph(page.body), heading('対応')],
  };
};

export const notionPageCreator = (
  token: string,
  dataSourceId: string,
  fetchImpl: typeof fetch = fetch,
) => {
  return async (page: ContactPage) => {
    const response = await fetchImpl('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Notion-Version': '2026-12-01',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        parent: { type: 'data_source_id', data_source_id: dataSourceId },
        ...notionPageFor(page),
      }),
    });
    if (!response.ok) {
      throw new Error(`Notion にページを作れませんでした: ${response.status}`);
    }
  };
};
