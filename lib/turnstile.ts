export const turnstileVerifier = (secret: string, fetchImpl: typeof fetch = fetch) => {
  return async (token: string) => {
    if (!token) return false;
    const response = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, response: token }),
    });
    if (!response.ok) {
      throw new Error(`Turnstile で確かめられませんでした: ${response.status}`);
    }
    const result = (await response.json()) as { success?: unknown };
    return result.success === true;
  };
};
