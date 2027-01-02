import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { ContactForm } from '@/components/contactForm';

describe('ContactForm', () => {
  it('名前と必須の内容の欄、返事がほしいときのチェック、送信ボタン、トップへ戻るリンクを出す', () => {
    const html = renderToStaticMarkup(<ContactForm />);
    expect(html).toMatch(/<label for="contact-name"[^>]*>名前<\/label>/);
    expect(html).toMatch(/<label for="contact-body"[^>]*>内容<span[^>]*>必須<\/span><\/label>/);
    expect(html).toMatch(/<textarea [^>]*name="body"/);
    expect(html).toMatch(
      /<label [^>]*><input type="checkbox"[^>]*name="wantsReply"[^>]*\/>お返事が必要な場合はチェックしてください<\/label>/,
    );
    expect(html).toMatch(/<button type="submit"[^>]*>送信<\/button>/);
    expect(html).toMatch(/<a [^>]*href="\/"[^>]*>トップへ戻る<\/a>/);
  });
});
