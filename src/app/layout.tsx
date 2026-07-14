import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  weight: ["500", "800"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PRMPT — Archive Collection",
  description: "PRMPT archive collection. Scroll-driven fashion catalog.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${interTight.variable} h-full antialiased`}>
      <body className="min-h-full bg-white font-[family-name:var(--font-inter-tight)] font-medium tracking-[-0.02em] text-black">
        {children}
      </body>
    </html>
  );
}
