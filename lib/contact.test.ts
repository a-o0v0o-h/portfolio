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

const valid = { name: '', body: 'お仕事のご相談です', wantsReply: false, email: '' };
const replyWanted = { ...valid, wantsReply: true, email: 'hara@example.com' };

describe('contactValuesOf', () => {
  it('前後の空白を落として、ないものは空にする', () => {
    expect(contactValuesOf(formDataOf({ name: ' はら ', body: '\n相談です\n' }))).toEqual({
      name: 'はら',
      body: '相談です',
      wantsReply: false,
      email: '',
    });
  });

  it('返事がほしいにチェックがあるときだけ、メールアドレスを受け取る', () => {
    const entries = { body: '相談です', email: ' hara@example.com ' };
    expect(contactValuesOf(formDataOf({ ...entries, wantsReply: 'on' }))).toMatchObject({
      wantsReply: true,
      email: 'hara@example.com',
    });
    expect(contactValuesOf(formDataOf(entries))).toMatchObject({ wantsReply: false, email: '' });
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

  it('返事がほしいのにメールアドレスがないと、エラーを出す', () => {
    expect(contactErrorsOf({ ...replyWanted, email: '' })).toEqual({
      email: 'メールアドレスを入れてください。',
    });
  });

  it('メールアドレスの形がちがうと、エラーを出す', () => {
    expect(contactErrorsOf(replyWanted)).toEqual({});
    expect(contactErrorsOf({ ...replyWanted, email: 'hara@example' })).toEqual({
      email: 'メールアドレスの形をたしかめてください。',
    });
  });

  it('メールアドレスが長すぎると、エラーを出す', () => {
    const email = `${'a'.repeat(emailLimit - '@example.com'.length + 1)}@example.com`;
    expect(contactErrorsOf({ ...replyWanted, email })).toEqual({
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
      body: '相談です',
      wantsReply: 'on',
      email: 'hara@example.com',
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
    const formData = formDataOf({ name: 'はら', body: '', wantsReply: 'on', email: 'hara' });

    await expect(sendContact(formData, deps)).resolves.toEqual({
      status: 'invalid',
      values: { name: 'はら', body: '', wantsReply: true, email: 'hara' },
      errors: {
        body: '内容を入れてください。',
        email: 'メールアドレスの形をたしかめてください。',
      },
    });
    expect(deps.verifyToken).not.toHaveBeenCalled();
    expect(deps.createPage).not.toHaveBeenCalled();
  });

  it('Turnstile で確かめられないと、送らずに送れなかったことを返す', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const deps = depsOf({ verifyToken: vi.fn(() => Promise.resolve(false)) });

    await expect(sendContact(formDataOf({ body: valid.body }), deps)).resolves.toEqual({
      status: 'failed',
      values: valid,
    });
    expect(deps.createPage).not.toHaveBeenCalled();
  });

  it('Notion に作れないと、送れなかったことを返して、わけをログに出す', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const error = new Error('Notion にページを作れませんでした: 500');
    const deps = depsOf({ createPage: vi.fn(() => Promise.reject(error)) });

    await expect(sendContact(formDataOf({ body: valid.body }), deps)).resolves.toEqual({
      status: 'failed',
      values: valid,
    });
    expect(log).toHaveBeenCalledWith(error);
  });
});
