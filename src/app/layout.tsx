import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { profiel } from "@/data/profiel";

export const metadata: Metadata = {
  title: `${profiel.naam} | Portfolio`,
  description: `Portfolio van ${profiel.naam}: ${profiel.tagline}`,
};

// De layout staat rond elke pagina: navbar bovenaan, footer onderaan, de pagina zelf in <main>.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="min-h-screen flex flex-col font-sans text-slate-200 antialiased">
        <Navbar />
        <main className="flex-1 w-full max-w-6xl mx-auto px-5 py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
