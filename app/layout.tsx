import './global.css';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { Geist, JetBrains_Mono } from 'next/font/google';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { source } from '@/lib/source';
import { baseOptions } from '@/lib/layout.shared';
import { baseUrl, createMetadata } from '@/lib/metadata';

// The same fonts as fumadocs.dev, used as Tailwind's default text and code fonts in global.css
const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = createMetadata({
    title: {
        template: '%s | XPipe Docs',
        default: 'XPipe Docs',
    },
    description: 'Your entire server infrastructure at your fingertips',
    metadataBase: baseUrl,
});

export const viewport: Viewport = {
    width: "device-width",
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "white" },
        { media: "(prefers-color-scheme: dark)", color: "black" },
    ],
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider>
          <DocsLayout tree={source.getPageTree()} {...baseOptions()}>
            {children}
          </DocsLayout>
        </RootProvider>
        <Analytics />
      </body>
    </html>
  );
}
