import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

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
    default: "Webino — Digital Design Agency",
    template: "%s | Webino",
  },
  description:
    "We craft pixel-perfect digital experiences. Premium UI/UX design, web development, branding, and digital marketing for forward-thinking brands.",
  keywords: [
    "design agency",
    "web development",
    "UI UX design",
    "branding",
    "digital marketing",
    "Next.js",
    "framer motion",
  ],
  authors: [{ name: "Webino Agency" }],
  openGraph: {
    title: "Webino — Digital Design Agency",
    description: "Premium digital experiences for forward-thinking brands.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
