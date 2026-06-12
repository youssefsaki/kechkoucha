import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

// TODO: Replace with final Kechkoucha brand fonts
const dmSans = DM_Sans({
  variable: "--font-headline",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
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
      <body className={`${dmSans.variable} font-headline antialiased`}>
        {children}
      </body>
    </html>
  );
}
