import type { Metadata } from 'next';
import { Inter, Merriweather } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import SmoothScroll from '@/components/SmoothScroll';
import Preloader from '@/components/Preloader';

const inter = Inter({ subsets: ['latin'], variable: '--font-body', weight: ['400', '500', '600'] });
const merriweather = Merriweather({ subsets: ['latin'], variable: '--font-heading', weight: ['400', '700', '900'] });

export const metadata: Metadata = {
  title: 'Sincap Dünyası | Uçan Sincapları Keşfedin',
  description: 'Uçan sincapların dünyasına sinematik bir eğitim yolculuğu.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${inter.variable} ${merriweather.variable} font-body antialiased selection:bg-bark selection:text-moonlight dark:selection:bg-moonlight dark:selection:text-forest-dark`}>
        <ThemeProvider>
          <Preloader />
          <SmoothScroll />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
