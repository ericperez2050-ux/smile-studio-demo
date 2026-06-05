import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Smile Studio Barcelona — Clínica Dental Premium",
  description:
    "Odontología premium en el corazón de Barcelona. Blanqueamiento LED, Invisalign, implantes dentales y carillas de porcelana. Primera visita gratuita.",
  keywords:
    "clínica dental Barcelona, dentista Barcelona, ortodoncia invisible Invisalign, implantes dentales, blanqueamiento dental, carillas porcelana",
  openGraph: {
    title: "Smile Studio Barcelona — Clínica Dental Premium",
    description:
      "Tu sonrisa, nuestra obsesión. Odontología premium en el corazón de Barcelona. Primera visita gratuita.",
    type: "website",
    locale: "es_ES",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#fafaf7" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
