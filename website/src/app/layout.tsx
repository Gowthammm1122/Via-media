import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const suisseIntl = localFont({
  src: "../fonts/SuisseIntl-Book.otf",
  variable: "--font-suisse",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VIAMEDIA",
  description: "Viamedia — Digital Studio & Creative Agency",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${suisseIntl.variable} h-full antialiased`}>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white"
      >
        <Navbar />
        <main className="flex-1 w-full max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-[100px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
