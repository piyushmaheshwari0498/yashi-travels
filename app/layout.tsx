import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Yashi Travels | Domestic & International Travel Agency',
  description: 'Passport Making, Visa Assistance, Flight Bookings, Custom Travel Packages, Insurance, and Hotel Bookings by Ekta Mehta at Yashi Travels.',
  keywords: ['Yashi Travels', 'Ekta Mehta', 'Travel Agency', 'Visa Assistance', 'Flight Booking', 'Holiday Packages', 'Passport Assistance', 'Travel Insurance'],
  openGraph: {
    title: 'Yashi Travels | Your Trusted Travel Partner',
    description: 'Explore the world hassle-free. Custom travel packages, visas, flights, and hotels.',
    url: 'https://yashi-travels.vercel.app',
    siteName: 'Yashi Travels',
    images: [
      {
        url: '/logo-preview.png',
        width: 1200,
        height: 630,
        alt: 'Yashi Travels Logo',
      },
    ],
    locale: 'en_IN',
    type: 'website',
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
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="antialiased text-brand-dark bg-brand-sand min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
