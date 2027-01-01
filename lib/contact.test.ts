import { describe, expect, it, vi } from 'vitest';

import {
  bodyLimit,
  contactErrorsOf,
  contactValuesOf,
  type ContactDeps,
  emailLimit,
  nameLimit,
  sendContact,
} from '@/lib/contact';

const formDataOf = (entries: Record<string, string>) => {
  const formData = new FormData();
  for (const [key, value] of Object.entries(entries)) formData.set(key, value);
  return formData;
};

const valid = { name: '', email: '', body: 'お仕事のご相談です' };

describe('contactValuesOf', () => {
  it('前後の空白を落として、ないものは空にする', () => {
    expect(contactValuesOf(formDataOf({ name: ' はら ', body: '\n相談です\n' }))).toEqual({
      name: 'はら',
      email: '',
      body: '相談です',
    });
  });
});

describe('contactErrorsOf', () => {
  it('内容だけあれば、エラーはない', () => {
    expect(contactErrorsOf(valid)).toEqual({});
  });

  it('内容がないと、内容のエラーを出す', () => {
    expect(contactErrorsOf({ ...valid, body: '' })).toEqual({ body: '内容を入れてください。' });
  });

  it('内容は上限の文字数までよく、こえるとエラーを出す', () => {
    expect(contactErrorsOf({ ...valid, body: 'あ'.repeat(bodyLimit) })).toEqual({});
    expect(contactErrorsOf({ ...valid, body: 'あ'.repeat(bodyLimit + 1) })).toEqual({
      body: '内容は 2000 文字までにしてください。',
    });
  });

  it('名前は上限の文字数までよく、こえるとエラーを出す', () => {
    expect(contactErrorsOf({ ...valid, name: 'あ'.repeat(nameLimit) })).toEqual({});
    expect(contactErrorsOf({ ...valid, name: 'あ'.repeat(nameLimit + 1) })).toEqual({
      name: '名前は 50 文字までにしてください。',
    });
  });

  it('メールアドレスの形がちがうと、エラーを出す', () => {
    expect(contactErrorsOf({ ...valid, email: 'hara@example.com' })).toEqual({});
    expect(contactErrorsOf({ ...valid, email: 'hara@example' })).toEqual({
      email: 'メールアドレスの形をたしかめてください。',
    });
  });

  it('メールアドレスが長すぎると、エラーを出す', () => {
    const email = `${'a'.repeat(emailLimit - '@example.com'.length + 1)}@example.com`;
    expect(contactErrorsOf({ ...valid, email })).toEqual({
      email: 'メールアドレスの形をたしかめてください。',
    });
  });
});

describe('sendContact', () => {
  const depsOf = (overrides: Partial<ContactDeps> = {}): ContactDeps => ({
    verifyToken: vi.fn(() => Promise.resolve(true)),
    createPage: vi.fn(() => Promise.resolve()),
    now: () => new Date('2027-01-01T03:04:05.000Z'),
    ...overrides,
  });

  it('確かめが通ると、Notion にページを作って送れたことを返す', async () => {
    const deps = depsOf();
    const formData = formDataOf({
      name: 'はら',
      email: 'hara@example.com',
      body: '相談です',
      'cf-turnstile-response': 'token',
    });

    await expect(sendContact(formData, deps)).resolves.toEqual({ status: 'sent' });
    expect(deps.verifyToken).toHaveBeenCalledWith('token');
    expect(deps.createPage).toHaveBeenCalledWith({
      name: 'はら',
      email: 'hara@example.com',
      body: '相談です',
      receivedAt: '2027-01-01T03:04:05.000Z',
    });
  });

  it('入力にエラーがあると、確かめも送りもせず、入れたものとエラーを返す', async () => {
    const deps = depsOf();
    const formData = formDataOf({ name: 'はら', email: 'hara', body: '' });

    await expect(sendContact(formData, deps)).resolves.toEqual({
      status: 'invalid',
      values: { name: 'はら', email: 'hara', body: '' },
      errors: {
        email: 'メールアドレスの形をたしかめてください。',
        body: '内容を入れてください。',
      },
    });
    expect(deps.verifyToken).not.toHaveBeenCalled();
    expect(deps.createPage).not.toHaveBeenCalled();
  });

  it('Turnstile で確かめられないと、送らずに送れなかったことを返す', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const deps = depsOf({ verifyToken: vi.fn(() => Promise.resolve(false)) });

    await expect(sendContact(formDataOf(valid), deps)).resolves.toEqual({
      status: 'failed',
      values: valid,
    });
    expect(deps.createPage).not.toHaveBeenCalled();
  });

  it('Notion に作れないと、送れなかったことを返して、わけをログに出す', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const error = new Error('Notion にページを作れませんでした: 500');
    const deps = depsOf({ createPage: vi.fn(() => Promise.reject(error)) });

    await expect(sendContact(formDataOf(valid), deps)).resolves.toEqual({
      status: 'failed',
      values: valid,
    });
    expect(log).toHaveBeenCalledWith(error);
  });
});
