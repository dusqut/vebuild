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
  title: "VeBuild | Premium Web Development Solutions",
  description: "Transform your digital presence with VeBuild's cutting-edge web development services. We specialize in innovative design, robust development, and breakthrough solutions that set your business apart.",
  keywords: "web development, web design, innovation, responsive design, three.js, webgl, interactive websites, modern web solutions",
  authors: [{ name: "VeBuild Team" }],
  openGraph: {
    title: "VeBuild | Premium Web Development Solutions",
    description: "Transform your digital presence with cutting-edge web development, stunning design, and innovative solutions.",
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
