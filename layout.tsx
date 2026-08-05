import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CookieConsent } from "@/components/cookie-consent";
import { FloatingChat } from "@/components/floating-chat";
import { BackToTopButton } from "@/components/back-to-top";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ErrorBoundary } from "@/components/error-boundary";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Premium Consultation & Services | Expert Business Solutions",
  description: "Transform your business with our premium consultation services. Expert advisors in business, IT, marketing, legal, financial, and startup consulting.",
  keywords: "consultation, business consulting, IT consulting, marketing strategy, financial planning, startup advisory",
  authors: [{ name: "Consultation & Services" }],
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://consultation.example.com",
    title: "Premium Consultation & Services | Expert Business Solutions",
    description: "Transform your business with our premium consultation services.",
    images: [
      {
        url: "https://consultation.example.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Consultation & Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium Consultation & Services",
    description: "Transform your business with our premium consultation services.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#2563EB" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-white dark:bg-secondary-950 text-secondary-950 dark:text-white transition-colors`}>
        <Providers>
          <ErrorBoundary>
            <Navbar />
            <Breadcrumbs />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
            <FloatingChat />
            <CookieConsent />
            <BackToTopButton />
          </ErrorBoundary>
        </Providers>
      </body>
    </html>
  );
}
