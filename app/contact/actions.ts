'use server';

import { type ContactState, sendContact } from '@/lib/contact';
import { notionPageCreator } from '@/lib/contactNotion';
import { turnstileVerifier } from '@/lib/turnstile';

const contactDataSourceId = '4488b8b5-16ff-81ea-a933-000b0c02a8a8';

export const sendContactForm = async (
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> => {
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY ?? '';
  const notionToken = process.env.NOTION_CONTACT_TOKEN ?? '';
  return sendContact(formData, {
    verifyToken: async (token) => {
      if (!turnstileSecret) throw new Error('TURNSTILE_SECRET_KEY がありません');
      return turnstileVerifier(turnstileSecret)(token);
    },
    createPage: async (page) => {
      if (!notionToken) throw new Error('NOTION_CONTACT_TOKEN がありません');
      await notionPageCreator(notionToken, contactDataSourceId)(page);
    },
    now: () => new Date(),
  });
};
