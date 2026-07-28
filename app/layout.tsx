import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://domdrag123.github.io/master-floors-renovations-concept/"),
  title: "Flooring Installation & Interior Renovations Calgary | Master Floors",
  description: "Master Floors & Renovations provides flooring installation, interior painting, carpet installation, and cabinet refinishing across Calgary and surrounding communities.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Master Floors & Renovations | Calgary",
    description: "Better floors, beautiful finishes, and experienced local craftsmanship.",
    type: "website",
    locale: "en_CA",
    images: [{ url: "https://domdrag123.github.io/master-floors-renovations-concept/og.png", width: 1536, height: 1024, alt: "Master Floors & Renovations website concept" }],
  },
  twitter: { card: "summary_large_image", title: "Master Floors & Renovations | Calgary", description: "Better floors. Beautiful finishes. A home you love.", images: ["https://domdrag123.github.io/master-floors-renovations-concept/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
