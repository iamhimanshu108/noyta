import type { Metadata, Viewport } from "next";
import { Amiri, Baloo_2, Great_Vibes, Noto_Sans_Devanagari, Playfair_Display, Poppins, Tiro_Devanagari_Hindi, Yatra_One } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/components/LangProvider";
import TopBar from "@/components/TopBar";

const script = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-script", display: "swap" });
const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const yatra = Yatra_One({ weight: "400", subsets: ["devanagari", "latin"], variable: "--font-yatra", display: "swap" });
const tiro = Tiro_Devanagari_Hindi({ weight: "400", subsets: ["devanagari", "latin"], variable: "--font-tiro", display: "swap" });
const body = Poppins({ weight: ["400", "600", "700"], subsets: ["latin"], variable: "--font-body", display: "swap" });
const devaBody = Noto_Sans_Devanagari({ weight: ["400", "600", "700"], subsets: ["devanagari"], variable: "--font-deva-body", display: "swap" });
const arabic = Amiri({ weight: "400", subsets: ["arabic"], variable: "--font-arabic", display: "swap" });
const fun = Baloo_2({ weight: ["500", "700"], subsets: ["devanagari", "latin"], variable: "--font-fun", display: "swap" });

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Nyota | न्योता - Invite your beloved ones",
  description: "Make beautiful Indian invitation cards for weddings, receptions, birthdays and shraddhanjali in English and Hindi. Free, no login. Share by link or download image and PDF.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: { siteName: "Nyota" },
};

export const viewport: Viewport = { themeColor: "#7A1631", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const vars = [script, serif, yatra, tiro, body, devaBody, arabic, fun].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={vars}>
      <body>
        <LangProvider>
          <TopBar />
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
