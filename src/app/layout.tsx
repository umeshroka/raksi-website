import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif, Space_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-archivo",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RAKSI — Himalayan Spirit",
  description:
    "Wild-fermented kodo millet spirit, distilled in copper over wood fire. Small batches from Myagdi, Nepal, at 2,600 metres.",
  openGraph: {
    title: "RAKSI — Himalayan Spirit",
    description:
      "Wild-fermented kodo millet spirit, distilled in copper over wood fire. Small batches from Myagdi, Nepal.",
    type: "website",
    locale: "en",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#100e0b" },
    { media: "(prefers-color-scheme: light)", color: "#f6f2e9" },
  ],
};

// Runs before first paint so the stored theme is applied with no flash.
// Kept as a string literal: it must be inline and synchronous.
const THEME_BOOTSTRAP = `(function(){try{var t=localStorage.getItem("rx_theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";}document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${archivo.variable} ${instrumentSerif.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
