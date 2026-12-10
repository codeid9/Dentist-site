import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
  display: "swap"
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
  display: "swap"
});

export const metadata = {
  metadataBase: new URL("https://www.luminadental.studio"),
  title: {
    default: "Lumina Dental Studio | Thoughtful, Boutique Dentistry",
    template: "%s | Lumina Dental Studio"
  },
  description:
    "Exceptional dentistry, thoughtfully delivered. Discover a calm, personal approach to lifelong oral health and confident smiles at Lumina Dental Studio.",
  openGraph: {
    title: "Lumina Dental Studio | Thoughtful, Boutique Dentistry",
    description: "A more considered approach to dentistry.",
    url: "https://www.luminadental.studio",
    siteName: "Lumina Dental Studio",
    images: [
      {
        url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
        width: 1200,
        height: 630,
        alt: "Lumina Dental Studio"
      }
    ],
    locale: "en_GB",
    type: "website"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${jost.variable}`}>
        {children}
      </body>
    </html>
  );
}
