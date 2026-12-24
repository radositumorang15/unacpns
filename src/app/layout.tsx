import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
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
    "Simulasi latihan CAT SKD CPNS 2026 (tidak resmi) 110 soal mengacu KepmenPAN-RB 674/2026, AI Tutor UnaBot, dan materi belajar interaktif.",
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

