'use client';

import { useEffect, useRef } from 'react';

type Turnstile = {
  render: (
    container: HTMLElement,
    options: { sitekey: string; appearance: 'interaction-only' },
  ) => string | null | undefined;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

type Props = {
  siteKey: string;
  resetSignal: unknown;
};

const scriptUrl = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let loading: Promise<Turnstile> | null = null;

const loadTurnstile = () => {
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = scriptUrl;
    script.async = true;
    script.onload = () => {
      if (window.turnstile) resolve(window.turnstile);
      else reject(new Error('Turnstile を読み込めませんでした'));
    };
    script.onerror = () => reject(new Error('Turnstile を読み込めませんでした'));
    document.head.append(script);
  }).catch((error: unknown) => {
    loading = null;
    throw error;
  });
  return loading;
};

export const TurnstileWidget = ({ siteKey, resetSignal }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<{ turnstile: Turnstile; id: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !containerRef.current) return;
        const id = turnstile.render(containerRef.current, {
          sitekey: siteKey,
          appearance: 'interaction-only',
        });
        if (id) widgetRef.current = { turnstile, id };
      })
      .catch((error: unknown) => {
        console.error(error);
      });
    return () => {
      cancelled = true;
      const widget = widgetRef.current;
      if (widget) widget.turnstile.remove(widget.id);
      widgetRef.current = null;
    };
  }, [siteKey]);

  useEffect(() => {
    const widget = widgetRef.current;
    if (widget) widget.turnstile.reset(widget.id);
  }, [resetSignal]);

  return <div ref={containerRef} />;
};
