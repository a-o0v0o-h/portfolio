import type { Metadata } from 'next';
import Link from 'next/link';

import { ContactForm } from '@/components/contactForm';
import { GlassCard } from '@/components/glassCard';
import { SiteFooter } from '@/components/siteFooter';

export const metadata: Metadata = {
  title: 'お問い合わせ｜はらちゃん',
  alternates: { canonical: '/contact' },
};

const Contact = () => {
  return (
    <>
      <main className="flex flex-1 flex-col gap-6 bg-layer-foam px-6 pt-16 pb-16">
        <GlassCard className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6 sm:p-8">
          <h1 className="text-heading">お問い合わせ</h1>
          <p>お仕事のご相談や、サイトへのご意見はこちらから。</p>
          <ContactForm siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} />
        </GlassCard>
        <Link
          href="/"
          className="mx-auto inline-flex min-h-11 w-full max-w-3xl items-center text-primary-text underline underline-offset-4"
        >
          トップへ戻る
        </Link>
      </main>
      <SiteFooter />
    </>
  );
};

export default Contact;
