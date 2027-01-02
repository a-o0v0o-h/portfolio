import { describe, expect, it, vi } from 'vitest';

import { turnstileVerifier } from '@/lib/turnstile';

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status });

describe('turnstileVerifier', () => {
  it('シークレットとトークンを siteverify に送り、通れば true を返す', async () => {
    const fetchImpl = vi.fn(() => Promise.resolve(jsonResponse({ success: true })));

    await expect(turnstileVerifier('secret', fetchImpl)('token')).resolves.toBe(true);
    expect(fetchImpl).toHaveBeenCalledWith(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret: 'secret', response: 'token' }),
      },
    );
  });

  it('通らなければ false を返す', async () => {
    const fetchImpl = vi.fn(() =>
      Promise.resolve(jsonResponse({ success: false, 'error-codes': ['invalid-input-response'] })),
    );

    await expect(turnstileVerifier('secret', fetchImpl)('token')).resolves.toBe(false);
  });

  it('トークンがなければ、送らずに false を返す', async () => {
    const fetchImpl = vi.fn(() => Promise.resolve(jsonResponse({ success: true })));

    await expect(turnstileVerifier('secret', fetchImpl)('')).resolves.toBe(false);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('siteverify がエラーを返すと、ステータスつきで失敗する', async () => {
    const fetchImpl = vi.fn(() => Promise.resolve(jsonResponse({}, 500)));

    await expect(turnstileVerifier('secret', fetchImpl)('token')).rejects.toThrow(
      'Turnstile で確かめられませんでした: 500',
    );
  });
});
