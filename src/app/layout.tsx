import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: {
    default: 'Frisbee Golf in Dubai | Dubai City Frisbee Golf Club',
    template: '%s | Dubai City Frisbee Golf Club',
  },
  description: 'The official website of the Dubai City Frisbee Golf Club (DCFGC). Find upcoming games, RSVP fast, and join a welcoming community of frisbee golf enthusiasts in Dubai.',
  openGraph: {
    title: 'Frisbee Golf in Dubai | Dubai City Frisbee Golf Club',
    description: 'Join the Dubai City Frisbee Golf Club for upcoming events, community fun, and more.',
    url: 'https://dubai-disc-golf.com', // Replace with actual URL
    siteName: 'Dubai City Frisbee Golf Club',
    images: [
      {
        url: 'https://picsum.photos/seed/dubaidiscgolfog/1200/630', // Replace with actual OG image
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Frisbee Golf in Dubai | Dubai City Frisbee Golf Club',
    description: 'The official website of the Dubai City Frisbee Golf Club. Find upcoming games, RSVP fast, and join the community.',
    // creator: '@dubaidiscgolf', // Replace with actual Twitter handle
    images: ['https://picsum.photos/seed/dubaidiscgolfog/1200/630'], // Replace with actual OG image
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <div className="relative flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
