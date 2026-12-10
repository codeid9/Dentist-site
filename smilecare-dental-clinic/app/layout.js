import "./globals.css";

export const metadata = {
  title: "SmileCare Dental Clinic | Healthy Smiles for Everyone",
  description: "Friendly, trusted family dental care. Book your appointment at SmileCare Dental Clinic today.",
  openGraph: {
    title: "SmileCare Dental Clinic",
    description: "Creating healthy, confident smiles for the whole family.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
