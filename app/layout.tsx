import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "./components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GFM - Certified Glass Filter Media & Water Treatment",
  description:
    "Leading provider of certified glass filter media and sustainable water treatment solutions. Trusted by thousands of clients worldwide for superior water quality and environmental sustainability.",
  keywords:
    "glass filter media, water treatment, sustainable solutions, eco-friendly, water filtration, certified glass media",
  authors: [{ name: "GFM" }],
  creator: "GFM",
  publisher: "GFM",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://gfm.com",
    title: "GFM - Certified Glass Filter Media & Water Treatment",
    description:
      "Leading provider of certified glass filter media and sustainable water treatment solutions worldwide.",
    siteName: "GFM",
  },
  twitter: {
    card: "summary_large_image",
    title: "GFM - Certified Glass Filter Media & Water Treatment",
    description:
      "Leading provider of certified glass filter media and sustainable water treatment solutions worldwide.",
    creator: "@gfm",
  },
  generator: "v0.dev",
  icons: {
    icon: [
      { url: '/images/favicon.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/favicon.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/images/favicon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/images/favicon.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/images/favicon.png" />
      </head>
      <body className={inter.className}>
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
