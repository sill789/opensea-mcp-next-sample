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
  title: "เงินไว | สินเชื่อรายเดือน ใช้แค่บัตรประชาชน",
  description:
    "สมัครสินเชื่อรายเดือนออนไลน์ด้วยบัตรประชาชนใบเดียว รู้ผลไว เงินเข้าบัญชีไม่เกิน 30 นาทีหลังอนุมัติ ผ่อน 6–24 เดือน",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
