import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "Adam King | Portfolio",
  description: "Adam King's personal website — resume, work experience, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 text-gray-900">
        <Navbar />
        <main>{children}</main>
        <footer className="mt-16 py-8 text-center text-sm text-gray-400 border-t border-gray-200">
          © {new Date().getFullYear()} Adam King. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
