import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { AISleepCoach } from "@/components/ai-sleep-coach";

export const metadata: Metadata = {
  title: "Sleeping Daily | Digital Sleep Wellness SaaS",
  description: "Personalized AI sleep coaching, guided meditations, and science-backed routines for better rest.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased font-sans bg-[#0a0f1c] text-white">
        <Header />
        <main className="pt-[120px]">{children}</main>
        <Footer />
        <AISleepCoach />
      </body>
    </html>
  );
}
