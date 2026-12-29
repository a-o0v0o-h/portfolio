import type { Metadata } from 'next';
import Link from 'next/link';

import { GlassCard } from '@/components/glassCard';
import { SiteFooter } from '@/components/siteFooter';

export const metadata: Metadata = {
  title: 'プライバシーポリシー｜はらちゃん',
  alternates: { canonical: '/privacy' },
};

const linkClassName = 'text-primary-text underline underline-offset-4';

const Privacy = () => {
  return (
    <>
      <main className="flex flex-1 flex-col bg-layer-foam px-6 pt-16 pb-16">
        <GlassCard className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6 sm:p-8">
          <h1 className="text-heading">プライバシーポリシー</h1>
          <p>このサイト（hara-0x0.dev とそのサブドメインのサイト）は、個人で運営しています。</p>
          <section aria-labelledby="ads" className="flex flex-col gap-3">
            <h2 id="ads" className="text-large">
              広告について
            </h2>
            <p>
              このサイトでは Google AdSense を利用しています。Google
              などの第三者配信事業者は、Cookie
              を使って、このサイトやほかのサイトへの過去のアクセスにもとづいた広告を表示します。
            </p>
            <p>
              パーソナライズ広告は、
              <a href="https://adssettings.google.com/" className={linkClassName}>
                Google の広告設定
              </a>
              で無効にできます。Google による広告でのデータの使い方は、
              <a href="https://policies.google.com/technologies/ads" className={linkClassName}>
                Google のポリシー
              </a>
              をごらんください。
            </p>
          </section>
          <p className="text-small text-text-sub">2026 年 12 月 29 日 制定</p>
          <Link
            href="/"
            className={`inline-flex min-h-11 items-center self-start ${linkClassName}`}
          >
            トップへ戻る
          </Link>
        </GlassCard>
      </main>
      <SiteFooter />
    </>
  );
};

export default Privacy;
