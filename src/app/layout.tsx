import type { Metadata } from 'next';
import { Figtree, Inter, IBM_Plex_Mono } from 'next/font/google';
import { Providers } from '@/components/providers';
import { Sidebar } from '@/components/layout/sidebar';
import './globals.css';

const figtree = Figtree({
  variable: '--font-figtree',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-ibm-plex-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'CRM Dashboard',
  description: 'CRM Dashboard - Pipeline health and sales activity',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${inter.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#F9FAFB]">
        <Providers>
          <div className="flex min-h-screen my-2">
            <Sidebar />
            <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden p-2 lg:ml-[224px] lg:p-0.5 lg:pl-[2px]">
              <div className="min-h-0 flex-1 overflow-y-auto rounded-[12px] border border-[#E9E9E9] bg-[#FFFFFF]">
                {children}
              </div>
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
