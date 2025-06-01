import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ['normal', 'italic'],
  weight: ['400', '700']
});

export const metadata: Metadata = {
  title: "The Three Graces | Interactive 3D Experience",
  description: "An interactive 3D experience featuring Antonio Canova's classical sculpture of the Three Graces. Explore the mythological Charites - Aglaea, Thalia, and Euphrosyne - in an immersive web experience.",
  keywords: "three graces, antonio canova, 3d art, interactive sculpture, three.js, webgl, classical art",
  authors: [{ name: "Anderson Mancini" }],
  openGraph: {
    title: "The Three Graces | Interactive 3D Experience",
    description: "An interactive 3D experience featuring Antonio Canova's classical sculpture of the Three Graces.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfairDisplay.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
