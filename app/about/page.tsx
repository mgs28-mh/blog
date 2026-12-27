import { Metadata } from "next";
import { buttonClasses } from "@/components/ui/button";
import PageHeader from "@/components/ui/page-header";
import { PORTFOLIO_URL, SOCIAL_LINKS } from "@/lib/social";
import { generateBreadcrumbSchema, generateJsonLd, generateOrganizationSchema, generatePersonSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Profil Galang Saputra - Kata Komunika",
  description:
    "Kenali Galang Saputra, penulis dan pengembang di balik Kata Komunika yang berbagi wawasan seputar komunikasi dan teknologi.",
  keywords: [
    "komunikasi digital",
    "komunikasi klasik",
    "teknologi komunikasi",
    "media digital",
    "strategi komunikasi",
    "artikel komunikasi",
  ],
  alternates: {
    canonical: "https://katakomunika.web.id/about",
  },
  openGraph: {
    title: "Profil Galang Saputra - Kata Komunika",
    description:
      "Dapatkan artikel, wawasan, dan tips seputar komunikasi digital maupun klasik di Kata Komunika, sumber informasi relevan untuk mendukung perkembangan komunikasi di era modern.",
    url: "https://katakomunika.web.id/about",
    siteName: "Kata Komunika",
    images: [
      {
        url: "https://katakomunika.web.id/logo.webp",
        width: 3300,
        height: 3300,
        alt: "Kata Komunika - Komunikasi dan Teknologi",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "https://katakomunika.web.id/about",
    title: "Profil Galang Saputra - Kata Komunika",
    description:
      "Dapatkan artikel dan wawasan seputar komunikasi digital maupun klasik untuk mendukung perkembangan di era modern.",
    images: ["https://katakomunika.web.id/logo.webp"],
  },
};

export default function About() {
    const personSchema = generatePersonSchema();
    const organizationSchema = generateOrganizationSchema();
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: "Beranda", url: "/" },
        { name: "Profil", url: "/about" },
    ]);

    return (
        <>
            <PageHeader
                title={
                    <>
                        Halo, saya{" "}
                        <span className="text-accent">Galang Saputra.</span>
                    </>
                }
            />
            <div className="max-w-6xl mx-auto px-6 pb-16 md:pb-24">
                <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink">
                    <p>
                        Saya penulis dan pengembang. Latar belakang saya Ilmu
                        Komunikasi, dan dari sana saya belajar bagaimana pesan
                        membentuk cara orang melihat dunia. Ketertarikan itu
                        kemudian membawa saya ke pengembangan produk digital.
                    </p>
                    <p>
                        Kata Komunika adalah tempat saya menulis tentang
                        komunikasi, teknologi, AI, dan game.
                    </p>
                </div>
                <a
                    href={PORTFOLIO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonClasses()} mt-8`}
                >
                    Lihat portofolio
                </a>
                <h2 className="mt-12 text-xl font-bold text-ink">
                    Temukan saya di
                </h2>
                <ul className="mt-2 flex flex-wrap gap-x-6">
                    {SOCIAL_LINKS.map(({ href, label }) => (
                        <li key={href}>
                            <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-11 items-center text-accent underline underline-offset-4 hover:text-accent-hover"
                            >
                                {label === "X" ? "X (Twitter)" : label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={generateJsonLd(personSchema)}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={generateJsonLd(organizationSchema)}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={generateJsonLd(breadcrumbSchema)}
            />
        </>
    );
}