import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Royal Ambulance | Star Ambulance & Minute Ambulance",
  description: "Transport sanitaire ambulance et VSL. Star Ambulance et Minute Ambulance, filiales de Royal Ambulance. Disponibles lundi au samedi de 7h a 19h.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}