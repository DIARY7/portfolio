import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Orbitron } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const orbitron = Orbitron({ variable: "--font-orbitron", subsets: ["latin"], weight: ["500", "700", "900"] });

export const metadata: Metadata = {
  title: "Diary — Développeur Full-Stack",
  description:
    "Portfolio de Diary (RAJOSOA Tsiory Diary Luc), développeur full-stack et IA basé à Toamasina, Madagascar.",
};

export const viewport: Viewport = {
  themeColor: "#03060d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} ${orbitron.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
