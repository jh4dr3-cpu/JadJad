import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { siteName, tagline } from "@/lib/site";
import "./globals.css";

// [AO-CHANGE] 2025-06-07 - Layout global con Header, Footer y metadata SEO

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: siteName,
    template: `${siteName} | %s`,
  },
  description: tagline,
  metadataBase: new URL("https://rakenne.com.ar"),
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName,
    title: siteName,
    description: tagline,
    images: [
      { url: "/images/hero/hero-casa2-edited.jpg", width: 1600, height: 901, alt: siteName },
    ],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-stone-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
