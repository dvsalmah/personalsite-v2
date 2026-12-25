import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { IntroLoader } from "@/components/layout/intro-loader";
import { CustomCursor } from "@/components/ui/cursor";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
});


export const metadata: Metadata = {
  title: "Dealova Nabila Salmah | Software Engineer",
  description:
    "Portfolio of Dealova Nabila Salmah, a software developer and Computer Science student at Brawijaya University. Exploring web development, thoughtful interfaces, and building useful digital experiences.",
  keywords: [
    "Software Engineer", "Frontend Developer", "Web Developer", "Portfolio", "Dealova Nabila Salmah", "Brawijaya University",
  ],
  openGraph: {
    title: "Dealova Nabila Salmah | Software Engineer",
    description:
      "Building web experiences, crafting thoughtful interfaces, and turning ideas into functional digital products.",
    type: "website",
    siteName: "Dealova Nabila",
  },
};


export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`min-h-screen bg-background text-text antialiased ${geist.className}`}
      >
        <IntroLoader />
        <CustomCursor />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
