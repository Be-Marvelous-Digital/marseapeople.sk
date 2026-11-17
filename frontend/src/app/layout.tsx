import type { Metadata, Viewport } from 'next';
import { Archivo, JetBrains_Mono, Newsreader } from 'next/font/google';
import type { ReactNode } from 'react';
import { FinalCta } from '@/components/layout/final-cta/final-cta';
import { SiteFooter } from '@/components/layout/site-footer/site-footer';
import { SiteShell } from '@/components/layout/site-shell/site-shell';
import { CookieBar } from '@/components/consent/cookie-bar/cookie-bar';
import { SITE_NAME, SITE_URL } from '@/config/seo';
import { StoreProvider } from '@/store/store-provider';
import { OrganizationJsonLd } from './organization-json-ld';
import '../global.less';
import '../styles/base.less';

const archivo = Archivo({
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin', 'latin-ext'],
  style: 'italic',
  axes: ['opsz'],
  variable: '--font-newsreader',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  applicationName: SITE_NAME,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#0a2238',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="sk" className={`${archivo.variable} ${newsreader.variable} ${mono.variable}`}>
      <body>
        <StoreProvider>
          <SiteShell
            footer={
              <>
                <FinalCta />
                <SiteFooter />
              </>
            }
          >
            {children}
          </SiteShell>
          <CookieBar />
        </StoreProvider>
        <OrganizationJsonLd />
      </body>
    </html>
  );
}
