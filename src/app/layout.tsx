import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Outfit, Inter, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ardygo — AI Accountability Companion",
    template: "%s | Ardygo",
  },
  description:
    "Meet Ardy, an AI accountability companion that remembers your commitments and helps you follow through.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${inter.variable} ${plusJakartaSans.variable} ${caveat.variable} font-sans antialiased text-[#111111] bg-white`}>
        {children}
      </body>
    </html>
  );
}
