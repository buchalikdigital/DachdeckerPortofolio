import type { Metadata } from "next";
import { Inter, Playfair_Display, Bebas_Neue } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KRONENDACH GmbH – Ihr Dachdeckermeister in Frankfurt",
  description:
    "Seit 1987 steht KRONENDACH für höchste Qualität im Dachdeckerhandwerk. Flachdach, Steildach, Kupfereindeckung und Dachbegrünung in Frankfurt und Umgebung.",
  keywords: "Dachdecker Frankfurt, Dachdeckermeister, Flachdach, Steildach, Kupferdach, Dachbegrünung, KRONENDACH",
  // Fiktives Demo-Projekt — bewusst von der Indexierung ausgeschlossen.
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={`${inter.variable} ${playfair.variable} ${bebas.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
