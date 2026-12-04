import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Inter is downloaded once at build time and self-hosted in the output.
// The built site makes no external requests.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "VentureScope — Discover Companies, Funding Rounds & Investors (Demo)",
  description:
    "VentureScope is a demo company directory: search fictional sample companies, browse funding rounds and meet sample investors. All data on this site is fictional sample data.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "VentureScope — Discover Companies, Funding Rounds & Investors (Demo)",
    description:
      "A demo company directory with fictional sample companies, funding rounds and investors.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
