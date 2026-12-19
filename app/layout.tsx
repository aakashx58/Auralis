import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Auralis — Understand where you are',
  description:
    'Auralis is an AI copilot that transforms complex data into clear, actionable insights for modern teams.',
  openGraph: {
    title: 'Auralis — Understand where you are',
    description:
      'Auralis is an AI copilot that transforms complex data into clear, actionable insights for modern teams.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Auralis — Understand where you are',
    description:
      'Auralis is an AI copilot that transforms complex data into clear, actionable insights for modern teams.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans bg-white text-[#141614] antialiased selection:bg-[#d8eb68]/40 selection:text-[#141614]"
      >
        {children}
      </body>
    </html>
  );
}
