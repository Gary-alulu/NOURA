import type { Metadata } from "next";
import { Lustria, Roboto } from 'next/font/google';
import "./globals.css";
import Providers from './providers';

const roboto = Roboto({
  weight: ['100', '300', '400', '500', '700', '900'],
  subsets: ['latin'],
  variable: '--font-roboto',
});

const lustria = Lustria({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-lustria',
});

export const metadata: Metadata = {
  title: "Noura Aesthetic Studio - Wellness & Beauty Treatments",
    description: "Experience transformative wellness therapies at Noura Aesthetic Studio. IV treatments, fat freezing, and holistic care tailored to your needs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} ${lustria.variable} font-sans antialiased`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
