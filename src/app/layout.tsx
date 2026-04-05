import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Archivo } from "next/font/google";



export const metadata: Metadata = {
  title: 'La Table d’Yvonne | Restaurant traditionnel à Saint-Carreuc',
  description: 'Restaurant convivial à Saint-Carreuc, Bretagne. Cuisine généreuse, faite maison, pizzas et plats traditionnels. Réservez votre table au 02 96 68 33 82.',
  openGraph: {
    "title": "La Table d’Yvonne",
    "description": "Cuisine généreuse et accueil chaleureux.",
    "siteName": "La Table d’Yvonne",
    "type": "website"
  },
};

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${archivo.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
