import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans_JP } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "@/styles/globals.css";

// Fonts. Each `variable` becomes a CSS variable that src/styles/typography.css reads.
// Archivo is variable, so we ask for the width axis to get the expanded headline cut.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-plex-mono",
  display: "swap",
});

// Japanese glyphs are large, so don't preload; they load only when a page uses them.
const plexJp = IBM_Plex_Sans_JP({
  weight: ["400", "500", "600"],
  variable: "--font-plex-jp",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "JDM Shift",
    template: "%s · JDM Shift",
  },
  description:
    "Japanese-market cars from sellers in Japan, with an import verdict and cost estimate for your country.",
  icons: { icon: "/brand/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable} ${plexJp.variable}`}>
      <body className="min-h-screen bg-garage-black font-body text-headlight-white antialiased selection:bg-kei-plate-yellow selection:text-garage-black">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
