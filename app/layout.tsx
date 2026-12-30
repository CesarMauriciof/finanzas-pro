import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";

export const metadata: Metadata = {
  title: "FinanzasPro",
  description: "Control financiero rápido y avanzado",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <meta name="theme-color" content="#0f172a" />
      </head>
      <body className="antialiased bg-slate-950 text-slate-100">
        <Navigation />
        <main className="pb-20 md:pb-0">{children}</main>
      </body>
    </html>
  );
}
