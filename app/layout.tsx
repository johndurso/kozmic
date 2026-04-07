import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Kozmic Music | Kameron Sheffield",
  description:
    "Kozmic Music is the artistic home of Kameron Sheffield — saxophonist, composer, and collaborative artist based in Detroit, USA.",
  openGraph: {
    title: "Kozmic Music | Kameron Sheffield",
    description:
      "Multi-instrumentalist, composer, and collaborative artist creating works with emphasis on affect and atmosphere.",
    url: "https://www.kozmicmusic.com",
    siteName: "Kozmic Music",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}