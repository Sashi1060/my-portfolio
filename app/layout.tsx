import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./realm.css";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import AssistantWidget from "@/components/assistant/AssistantWidget";
import { ASSISTANT_VISIBLE } from "@/lib/assistant/visibility";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sashank Yeturi",
  other: {
    "google-adsense-account": "ca-pub-1728719034144960",
  },
  description:
    "Assistant Professor of CSE and full-stack developer based in Rajasthan, India - building CausalBlogs and Orion, and researching AI/ML security, Digital Character AI, and Linguistic Stenography.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen text-[var(--ink)]`}
      >
        <Navbar />
        <main className="flex-grow pt-14">{children}</main>
        <Footer />
        {ASSISTANT_VISIBLE && <AssistantWidget />}
      </body>
    </html>
  );
}
