import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "LinguoVerse — Aprenda qualquer idioma",
  description:
    "Aprenda idiomas de graça, de forma divertida e eficaz. Lições gamificadas, XP, ofensivas e ranking mundial.",
};

export const viewport: Viewport = {
  themeColor: "#58cc02",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${nunito.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-eel">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
