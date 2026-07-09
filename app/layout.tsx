import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans, Libre_Baskerville } from "next/font/google";
import localFont from "next/font/local";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { site } from "@/lib/site";

const dmSans = DM_Sans({
  variable: "--font-headline",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  preload: false,
});

const bebasNeue = Bebas_Neue({
  variable: "--font-vintage-display",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  variable: "--font-vintage-body",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  preload: false,
});

const manicAlternates = localFont({
  src: "../public/fonts/MANIC-Alternates1.otf",
  variable: "--font-manic-alternates",
  display: "swap",
  preload: false,
  fallback: ["cursive"],
});

export const metadata: Metadata = {
  title: site.name,
  description: `${site.name} — surf lifestyle in ${site.location}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${bebasNeue.variable} ${libreBaskerville.variable} ${manicAlternates.variable} font-headline antialiased`}
      >
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
