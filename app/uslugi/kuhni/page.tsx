import type { Metadata } from "next";
import ServicePageLayout from "@/components/services/ServicePageLayout";
import { SERVICES } from "@/data/services";
import { SITE_URL } from "@/data/contacts";
import { pageAlternates } from "@/lib/seo";

const service = SERVICES.kuhni;

export const metadata: Metadata = {
  title: service.title,
  description: service.description,
  alternates: pageAlternates(service.path),
  openGraph: {
    title: service.title,
    description: service.description,
    url: `${SITE_URL}${service.path}`,
    siteName: "Krupki Master",
    locale: "ru_BY",
    type: "website",
    images: [{ url: `${SITE_URL}/og_image.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: service.title,
    description: service.description,
    images: [`${SITE_URL}/og_image.png`],
  },
};

export default function KuhniPage() {
  return <ServicePageLayout service={service} />;
}
