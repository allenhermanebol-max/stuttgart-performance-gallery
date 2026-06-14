import type { Metadata } from "next";
import "./globals.css";

const title = "Porsche Concept Experience | Luxury Performance Showcase";
const description =
  "A cinematic, Porsche-inspired luxury automotive concept website with premium animations, model showcases and curated buying links.";
const siteOrigin = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "https://stuttgart-performance.example";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const publicUrl = `${siteOrigin.replace(/\/$/, "")}${basePath}`;
const previewImage = `${publicUrl}/media/hero-road.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title,
  description,
  keywords: [
    "Porsche concept",
    "luxury automotive showcase",
    "performance cars",
    "premium website concept",
    "Stuttgart Performance Gallery"
  ],
  openGraph: {
    title,
    description,
    type: "website",
    url: publicUrl,
    images: [
      {
        url: previewImage,
        width: 1792,
        height: 1024,
        alt: "Generic luxury sports coupe on an alpine road"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [previewImage]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
