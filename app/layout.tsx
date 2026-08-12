import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yashi-travels.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Yashi Travels | Domestic & International Travel Agency',
  description: 'Passport Making, Visa Assistance, Flight Bookings, Custom Travel Packages, Insurance, and Hotel Bookings by Ekta Mehta at Yashi Travels.',
  keywords: ['Yashi Travels', 'Ekta Mehta', 'Travel Agency', 'Visa Assistance', 'Flight Booking', 'Holiday Packages', 'Passport Assistance', 'Travel Insurance'],
  
  // 1. BROWSER TAB FAVICON LOGO
  icons: {
    icon: [
      { url: '/logo.jpg', type: 'image/jpeg' },
      { url: '/favicon.ico' },
    ],
    shortcut: '/logo.jpg',
    apple: '/logo.jpg',
  },

  // 2. SOCIAL LINK PREVIEW IMAGE (WhatsApp, iMessage, Facebook, Twitter, LinkedIn)
  openGraph: {
    title: 'Yashi Travels | Your Trusted Travel Partner',
    description: 'Explore the world hassle-free. Custom travel packages, visas, flight bookings, and hotel reservations by Ekta Mehta.',
    url: siteUrl,
    siteName: 'Yashi Travels',
    images: [
      {
        url: '/logo.jpg',
        width: 1200,
        height: 630,
        alt: 'Yashi Travels Official Logo',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yashi Travels | Your Trusted Travel Partner',
    description: 'Explore the world hassle-free. Custom travel packages, visas, flight bookings, and hotel reservations by Ekta Mehta.',
    images: ['/logo.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.jpg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/logo.jpg" />
      </head>
      <body className="antialiased text-brand-dark bg-brand-sand min-h-screen flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}