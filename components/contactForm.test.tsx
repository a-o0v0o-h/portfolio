import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { ContactForm } from '@/components/contactForm';

describe('ContactForm', () => {
  it('名前・メールアドレス・内容の欄と、送るボタンを出す', () => {
    const html = renderToStaticMarkup(<ContactForm />);
    expect(html).toMatch(/<label for="contact-name"[^>]*>名前<span[^>]*>任意<\/span><\/label>/);
    expect(html).toMatch(
      /<label for="contact-email"[^>]*>メールアドレス<span[^>]*>任意・返事がほしいときだけ<\/span><\/label>/,
    );
    expect(html).toMatch(/<label for="contact-body"[^>]*>内容<span[^>]*>必須<\/span><\/label>/);
    expect(html).toMatch(/<input [^>]*type="email"[^>]*>/);
    expect(html).toMatch(/<textarea [^>]*name="body"/);
    expect(html).toMatch(/<button type="submit"[^>]*>送る<\/button>/);
  });
});
