import "./globals.css";
import type { Metadata, Viewport } from "next";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import { bricolage, jakarta } from "@/lib/fonts";
import { generateWebsiteSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Kata Komunika - Komunikasi dan Teknologi",
  description:
    "Dapatkan artikel, wawasan, dan tips komunikasi dan informasi teknologi.",
  keywords: [
    "komunikasi digital",
    "komunikasi klasik",
    "teknologi komunikasi",
    "media digital",
    "strategi komunikasi",
    "artikel komunikasi",
  ],
  openGraph: {
    siteName: "Kata Komunika",
    locale: "id_ID",
    type: "website",
    url: "https://katakomunika.web.id",
    title: "Kata Komunika - Komunikasi dan Teknologi",
    description:
      "Dapatkan artikel, wawasan, dan tips komunikasi dan informasi teknologi.",
    images: [
      {
        url: "https://katakomunika.web.id/logo.webp",
        width: 3300,
        height: 3300,
        alt: "Kata Komunika",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@katakomunika",
    title: "Kata Komunika - Komunikasi dan Teknologi",
    description:
      "Dapatkan artikel, wawasan, dan tips komunikasi digital maupun klasik.",
    images: ["https://katakomunika.web.id/logo.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#11161d",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = generateWebsiteSchema();

  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${bricolage.variable} ${jakarta.variable}`}
    >
      <head>
        <link
          rel="preconnect"
          href="https://images.ctfassets.net"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans antialiased">
        {/* Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Skip link — memungkinkan pengguna keyboard melompati navbar
            langsung ke konten utama, tanpa perlu tab satu-satu. */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-canvas"
        >
          Lewati ke konten utama
        </a>

        {/* Layout */}
        <Navbar />
        <main id="main-content" className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}