import type { Metadata } from "next";
import { JeepneyFooter } from "@/components/journey/JeepneyFooter";
import { JeepneyProgressBar } from "@/components/journey/JeepneyProgressBar";
import { ParallaxClouds } from "@/components/journey/ParallaxClouds";
import { Navbar } from "@/components/layout/Navbar";
// @ts-expect-error Next.js processes global CSS imports; TypeScript may not have a CSS module declaration.
import "./globals.css";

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
      <body className="w-screen max-w-[100vw] min-h-screen overflow-x-hidden pb-[3.1875rem] antialiased selection:bg-journey-mist selection:text-slate-900 sm:pb-[4.6875rem]">
        <Navbar />
        <ParallaxClouds />
        {children}
        <JeepneyFooter />
        <JeepneyProgressBar />
      </body>
    </html>
  );
}
