import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Chrissy's Elite Tax | Tax Preparation in Lancaster, TX",
  description:
    "Professional tax preparation for individuals, self-employed filers, and small businesses. 25+ years of experience. Virtual tax prep available in all 50 states.",
  keywords: [
    "tax preparation",
    "Lancaster TX",
    "business taxes",
    "self-employed taxes",
    "virtual tax prep",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
