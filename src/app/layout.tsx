import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { UnaBotFloatingCopilot } from "@/components/ai/UnaBotFloatingCopilot";
import { PwaRegistrar } from "@/components/ui/PwaRegistrar";
import { RouteProgressBar } from "@/components/ui/RouteProgressBar";
import { AppShell } from "@/components/nav/AppShell";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "UnaCPNS — Platform Belajar & Tryout CAT CPNS Berbasis AI",
  description:
    "Simulasi CAT SKD CPNS 110 soal akurat sesuai KepmenPAN-RB 321/2024, AI Tutor UnaBot, dan materi belajar komprehensif.",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-ink font-body antialiased selection:bg-una-orange-soft selection:text-una-orange">
        <RouteProgressBar />
        <AppShell>{children}</AppShell>
        <UnaBotFloatingCopilot />
        <PwaRegistrar />
      </body>
    </html>
  );
}

