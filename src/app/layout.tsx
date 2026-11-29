import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { profiel } from "@/data/profiel";

export const metadata: Metadata = {
  title: `Portfolio | ${profiel.naam}`,
  description: `Portfolio van ${profiel.naam}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="min-h-screen bg-gray-100 text-gray-900">
        <Navbar />
        <main className="p-6 max-w-4xl mx-auto">{children}</main>
      </body>
    </html>
  );
}
