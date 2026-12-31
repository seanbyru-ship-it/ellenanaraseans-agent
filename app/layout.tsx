import type { Metadata, Viewport } from "next";
import { Baloo_2, Geist, Geist_Mono, Nunito } from "next/font/google";
import type { ReactNode } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import "./globals.css";

const sans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

const heading = Baloo_2({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Petualangan Hitung - Game Matematika Kelas 2 SD",
  description:
    "Game matematika interaktif untuk siswa kelas 2 SD: penjumlahan, pengurangan, perkalian, dan pembagian.",
};

export const viewport: Viewport = {
  themeColor: "#eaf3ff",
};

// The agent chat and Eve routes validate the generated app's Better Auth session.
export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html
      className={cn(sans.variable, mono.variable, baloo.variable, nunito.variable, "bg-background")}
      lang="id"
    >
      <body>
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
