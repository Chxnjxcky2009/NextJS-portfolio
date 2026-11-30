import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Otto Hooghe - Portfolio",
  description: "Portfolio van Otto Hooghe",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="min-h-screen text-slate-300">
        <Navbar />
        <main className="max-w-6xl mx-auto px-5 py-10">{children}</main>
        <footer className="border-t border-white/10 py-6 text-center text-sm text-slate-500">
          Otto Hooghe - 2026
        </footer>
      </body>
    </html>
  );
}
