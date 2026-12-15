import type { Metadata } from 'next';
import { Kosugi_Maru } from 'next/font/google';
import localFont from 'next/font/local';

import { BrowserBarColor } from '@/components/browserBarColor';
import { LatteBackground } from '@/components/latteBackground';

import './globals.css';

// next/font/google だと日本語の字も入り、日本語まで Zen Kaku Gothic New になるため、英字の分のファイルだけを置いて読む
const zenKakuGothicNew = localFont({
  variable: '--font-zen-kaku-gothic-new',
  src: [
    { path: '../fonts/zenKakuGothicNewLatin400.woff2', weight: '400' },
    { path: '../fonts/zenKakuGothicNewLatin500.woff2', weight: '500' },
    { path: '../fonts/zenKakuGothicNewLatin700.woff2', weight: '700' },
  ],
});

const kosugiMaru = Kosugi_Maru({
  variable: '--font-kosugi-maru',
  weight: '400',
  subsets: ['latin'],
});

const title = 'はらちゃん｜ポートフォリオ';
const description = 'はらちゃんの自己紹介と、これまでに作ったもの。';

export const metadata: Metadata = {
  metadataBase: new URL('https://hara--0x0.vercel.app'),
  title,
  description,
  openGraph: {
    url: '/',
    title,
    description,
    siteName: 'ポートフォリオ',
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

const RootLayout = ({ children }: LayoutProps<'/'>) => {
  return (
    <html
      lang="ja"
      className={`${zenKakuGothicNew.variable} ${kosugiMaru.variable} h-full snap-y snap-proximity scroll-smooth overscroll-y-none antialiased motion-reduce:scroll-auto`}
    >
      <body className="flex min-h-full flex-col bg-bar-foam font-sans text-body tracking-base text-text data-[bar=espresso]:bg-bar-espresso data-[bar=milk]:bg-bar-milk data-[bar=swirl]:bg-bar-swirl">
        <BrowserBarColor />
        <LatteBackground />
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
