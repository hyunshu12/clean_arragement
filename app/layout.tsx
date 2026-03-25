import type { Metadata, Viewport } from 'next';

import { APP_NAME } from '@/constants/app';
import { getSiteUrl } from '@/lib/site/get-site-url';
import { AppStoreProvider } from '@/store/app-store';

import './globals.css';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: APP_NAME,
  title: {
    default: APP_NAME,
    template: `%s | ${APP_NAME}`,
  },
  description: '학생과 청소 역할을 랜덤 배정하고 수동으로 조정할 수 있는 Next.js 웹앱',
  manifest: '/manifest.webmanifest',
  referrer: 'strict-origin-when-cross-origin',
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: siteUrl,
    title: APP_NAME,
    description: '학생과 청소 역할을 랜덤 배정하고 수동으로 조정할 수 있는 local-first Next.js 웹앱',
    siteName: APP_NAME,
  },
  twitter: {
    card: 'summary',
    title: APP_NAME,
    description: '학생과 청소 역할을 랜덤 배정하고 수동으로 조정할 수 있는 local-first Next.js 웹앱',
  },
  category: 'education',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f8f9fa',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <AppStoreProvider>{children}</AppStoreProvider>
      </body>
    </html>
  );
}
