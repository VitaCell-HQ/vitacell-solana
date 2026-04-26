import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

// Heavy display font for the brutal headlines + nav.
const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display",
  display: "swap",
});

// Clean body text.
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VitaCell — Keep your battery alive longer",
  description:
    "Smart daily habits and alerts that protect your phone, laptop, and EV battery — without draining your battery.",
  keywords: [
    "battery health",
    "battery app",
    "phone battery",
    "laptop battery",
    "EV battery",
    "VitaCell",
  ],
  openGraph: {
    title: "VitaCell — Keep your battery alive longer",
    description:
      "Smart daily habits and alerts that protect your phone, laptop, and EV battery.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F8F4E9",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
