import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { WeddingBuddy } from "@/components/ui/WeddingBuddy"; // 1. Import the Buddy

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ShaadiPassport | Authentic Indian Wedding Experiences",
  description: "The verified, safest way for foreigners to experience an authentic Indian wedding.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col antialiased bg-ivory text-indigo">
        
        <Navbar />
        
        <main className="flex-grow">
          {children}
        </main>
        
        {/* 2. Inject the Global Cultural Companion */}
        <WeddingBuddy />

      </body>
    </html>
  );
}