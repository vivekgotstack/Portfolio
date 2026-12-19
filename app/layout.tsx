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
  title: "Vivek Nigam | Full Stack Developer",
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
  applicationName: "Vivek Nigam Portfolio",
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
      <body>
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
