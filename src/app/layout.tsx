import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "KMS 기반 지갑 관리 — Beatoz Custody | 서명 위임 아키텍처 & 블록체인 기초",
  description:
    "서명 위임 아키텍처 & 블록체인 기초 · Internal | 서명 위임 아키텍처 & 블록체인 기초",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#030712]`}
      >
        {children}
      </body>
    </html>
  );
}
