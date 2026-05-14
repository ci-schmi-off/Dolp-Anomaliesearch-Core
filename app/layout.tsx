import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dolp Anomaliesearch Core© | DOLP Framework™",
  description: "Anomaliesuche in komplexen Systemen: Oberfläche, Resonanz, Druck, Anomalie und menschliche Konsequenz."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
