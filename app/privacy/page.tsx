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
              このサイトでは、Google などの第三者配信事業者が、Cookie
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
          <section aria-labelledby="contact" className="flex flex-col gap-3">
            <h2 id="contact" className="text-large">
              お問い合わせについて
            </h2>
            <p>
              <Link href="/contact" className={linkClassName}>
                お問い合わせ
              </Link>
              では、名前と内容、お返事が必要な場合はメールアドレスを受け取ります。受け取ったものはお返事のためだけに使い、法令にもとづく場合をのぞいて、ほかの人に渡しません。
            </p>
          </section>
          <p className="text-small text-text-sub">
            2026 年 12 月 29 日 制定・2027 年 1 月 2 日 改定
          </p>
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
