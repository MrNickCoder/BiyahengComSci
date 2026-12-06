import type { Metadata } from "next";
import { JeepneyFooter } from "@/components/journey/JeepneyFooter";
import { JeepneyProgressBar } from "@/components/journey/JeepneyProgressBar";
import { ParallaxEffect } from "@/components/journey/ParallaxEffect";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";
import "katex/dist/katex.min.css";

export const metadata: Metadata = {
  title: {
    default: "Biyaheng CS — My Computer Science Journey",
    template: "%s | Biyaheng CS",
  },
  description: "A student journal of learning, building, and finding the next stop in Computer Science.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="w-screen max-w-[100vw] min-h-screen overflow-x-hidden pb-12.75 antialiased selection:bg-journey-mist selection:text-slate-900 sm:pb-18.75">
        <Navbar />
        <ParallaxEffect />
        {children}
        <JeepneyFooter />
        <JeepneyProgressBar />
      </body>
    </html>
  );
}
