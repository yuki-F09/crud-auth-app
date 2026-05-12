import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from '@/components/Header';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "auth app",
  description: "練習用のauth app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
	    {/* 下記のように変更する */}
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-amber-300`}>
        <Header/>
        <main className="px-4 h-screen w-screen">{children}</main>
      </body>
    </html>
  );
}
