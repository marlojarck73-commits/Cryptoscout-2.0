import type { Metadata, Viewport } from "next";
import { Orbitron, Rajdhani, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Starfield from "@/components/Starfield";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { SessionProvider } from "@/components/SessionProvider";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800", "900"],
  variable: "--font-orbitron",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono-code",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ascendancy.network"),
  title: {
    default: "ASCENDANCY — Das Kommandonetz der Stellaris-Community",
    template: "%s — ASCENDANCY",
  },
  description:
    "Empire Forge, Meta-Codex, Live-Flottendaten und Holo-Net: die freemium Community-Plattform für Stellaris-Strateg:innen. Kostenlos starten, tiefer aufsteigen.",
  keywords: [
    "Stellaris",
    "Grand Strategy",
    "Empire Build",
    "Meta",
    "Community",
    "Paradox",
    "4X",
  ],
  openGraph: {
    type: "website",
    locale: "de_DE",
    title: "ASCENDANCY — Das Kommandonetz der Stellaris-Community",
    description:
      "Baue Imperien, teile Metas, lies Live-Daten aus der Galaxie. Freemium Community-Hub für Stellaris.",
    siteName: "ASCENDANCY",
  },
  twitter: {
    card: "summary_large_image",
    title: "ASCENDANCY — Stellaris Community Network",
    description:
      "Empire Forge, Meta-Codex, Live-Daten und Holo-Net für die Stellaris-Community.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#03050c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${orbitron.variable} ${rajdhani.variable} ${mono.variable}`}>
      <body className="relative min-h-screen antialiased">
        <Starfield />
        <div className="pointer-events-none fixed inset-0 z-0 grid-floor opacity-40" aria-hidden />
        <SessionProvider>
          <SiteNav />
          <main className="relative z-10">{children}</main>
          <SiteFooter />
        </SessionProvider>
      </body>
    </html>
  );
}
