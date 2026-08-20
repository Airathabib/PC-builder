import type { Metadata } from 'next';
import { Geist, Geist_Mono, Roboto } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/sonner';
import { Header } from '@/components/header';

const roboto = Roboto({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'PC assembler',
  description: 'assemble your  dream PC for!',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='ru'
      className={cn(
        'h-full',
        'antialiased',
        'dark',
        geistSans.variable,
        geistMono.variable,
        'font-sans',
        roboto.variable,
      )}
    >
      <body className='min-h-full flex flex-col'>
				<Header/>
        {children}
        <Toaster position='top-center' richColors />
      </body>
    </html>
  );
}
