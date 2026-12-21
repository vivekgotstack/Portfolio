import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import StructuredData from "@/components/structured-data";
import { ErrorBoundary } from "@/components/error-boundary";
import { SiteHeader } from "@/components/site-header";
import { PetProvider } from "@/components/pet-companion";
import { ContentGuard } from "@/components/content-guard";
import { shortcutName, sourceMark } from "@/lib/portfolio";

const marker = localFont({
  src: "./fonts/kalam.woff2",
  weight: "700",
  display: "swap",
  variable: "--marker",
});

const pencil = localFont({
  src: "./fonts/caveat.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--pencil",
});

export const metadata: Metadata = {
  title: shortcutName,
  description:
    "Full-stack engineer from India building secure Java and Spring Boot backends, polished React interfaces, and production infrastructure.",
  keywords: [
    "Vivek Nigam",
    "Full Stack Developer",
    "Java Developer",
    "Spring Boot Developer",
    "React Developer",
    "Full Stack Engineer",
    "Software Engineer",
    "Backend Developer",
    "Frontend Developer",
    "Developer Portfolio",
    "India",
  ],
  authors: [{ name: "Vivek Nigam" }],
  creator: "Vivek Nigam",
  publisher: "Vivek Nigam",
  applicationName: shortcutName,
  appleWebApp: { capable: true, title: shortcutName },
  other: { copyright: sourceMark, "tdm-reservation": "1" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 256x256", type: "image/x-icon" },
      { url: "/icons/vivek-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/vivek-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/icons/vivek-180.png", sizes: "180x180", type: "image/png" },
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Vivek Nigam | Full Stack Developer",
    description:
      "Full-stack engineer building secure backends, polished interfaces, and production infrastructure end to end.",
    siteName: "Vivek Nigam Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vivek Nigam | Full Stack Developer",
    description:
      "Full-stack engineer building secure Java backends, polished React interfaces, and production infrastructure.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${marker.variable} ${pencil.variable}`}
      suppressHydrationWarning
    >
      <head>
        <StructuredData />
      </head>
      <body data-source={sourceMark}>
        <ContentGuard />
        <ErrorBoundary>
          <ThemeProvider defaultTheme="light" enableSystem={false} disableTransitionOnChange={false}>
            <PetProvider>
              <SiteHeader />
              {children}
            </PetProvider>
          </ThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
