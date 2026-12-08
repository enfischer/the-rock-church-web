import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MobileBottomNav from '@/components/MobileBottomNav';

export const viewport: Viewport = {
  themeColor: '#3E3228',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'The Rock Lutheran Church | Built on the Unshakable | Eau Claire, WI (WELS)',
  description: 'Welcome to The Rock, a new WELS mission church in Eau Claire, WI meeting at Cornerstone Lutheran High School. Discover Jesus Christ as your unshakable foundation.',
  manifest: '/manifest.json',
  icons: {
    icon: '/branding/the_rock_logo_192.png',
    apple: '/branding/the_rock_logo.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'The Rock Church',
  },
  keywords: ['The Rock Lutheran Church', 'The Rock Eau Claire', 'WELS Eau Claire', 'Church in Eau Claire WI', 'Cornerstone Lutheran High School', 'Lutheran Mission Church'],
  openGraph: {
    title: 'The Rock Lutheran Church | Built on the Unshakable',
    description: 'A welcoming WELS mission church in Eau Claire, WI centered on the grace and solid foundation of Jesus Christ.',
    url: 'https://therockchurch.org',
    siteName: 'The Rock Lutheran Church',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-[#fbf8f2] text-slate-900 antialiased selection:bg-compass-teal selection:text-white pb-20 md:pb-0">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <MobileBottomNav />
      </body>
    </html>
  );
}
