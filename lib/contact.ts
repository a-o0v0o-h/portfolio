import type { ContactPage } from '@/lib/contactNotion';

export const nameLimit = 50;
export const emailLimit = 254;
export const bodyLimit = 2000;

export type ContactValues = {
  name: string;
  email: string;
  body: string;
};

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export type ContactState =
  | { status: 'idle' }
  | { status: 'invalid'; values: ContactValues; errors: ContactErrors }
  | { status: 'failed'; values: ContactValues }
  | { status: 'sent' };

export type ContactDeps = {
  verifyToken: (token: string) => Promise<boolean>;
  createPage: (page: ContactPage) => Promise<void>;
  now: () => Date;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const length = (text: string) => Array.from(text).length;

const textOf = (formData: FormData, key: string) => {
  const value = formData.get(key);
  return typeof value === 'string' ? value : '';
};

export const contactValuesOf = (formData: FormData): ContactValues => ({
  name: textOf(formData, 'name').trim(),
  email: textOf(formData, 'email').trim(),
  body: textOf(formData, 'body').trim(),
});

export const contactErrorsOf = (values: ContactValues): ContactErrors => {
  const errors: ContactErrors = {};
  if (length(values.name) > nameLimit) {
    errors.name = `名前は ${nameLimit} 文字までにしてください。`;
  }
  if (length(values.email) > emailLimit || (values.email && !emailPattern.test(values.email))) {
    errors.email = 'メールアドレスの形をたしかめてください。';
  }
  if (!values.body) {
    errors.body = '内容を入れてください。';
  } else if (length(values.body) > bodyLimit) {
    errors.body = `内容は ${bodyLimit} 文字までにしてください。`;
  }
  return errors;
};

export const sendContact = async (formData: FormData, deps: ContactDeps): Promise<ContactState> => {
  const values = contactValuesOf(formData);
  const errors = contactErrorsOf(values);
  if (Object.keys(errors).length > 0) {
    return { status: 'invalid', values, errors };
  }
  try {
    const verified = await deps.verifyToken(textOf(formData, 'cf-turnstile-response'));
    if (!verified) {
      console.error('Turnstile で確かめられませんでした');
      return { status: 'failed', values };
    }
    await deps.createPage({ ...values, receivedAt: deps.now().toISOString() });
    return { status: 'sent' };
  } catch (error) {
    console.error(error);
    return { status: 'failed', values };
  }
};
