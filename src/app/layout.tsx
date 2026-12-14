import type { Metadata } from "next";
import "vazirmatn/Vazirmatn-Variable-font-face.css";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "ترب‌صنعت | جستجوی هوشمند کارگاه‌ها، ماشین‌آلات و مسیر ساخت",
  description:
    "موتور جستجوی قابلیت‌های ساخت صنعتی، مشاور هوشمند مسیر تولید و دایرکتوری منتورهای صنعتی ایران — ساخته‌شده با الهام از ترب.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
