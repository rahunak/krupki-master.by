import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import MobileCTA from "@/components/sections/MobileCTA";
import Breadcrumbs, { type BreadcrumbItem } from "@/components/boards/Breadcrumbs";
import CTA from "@/components/services/CTA";
import { SERVICES } from "@/data/services";
import { WORKS, WORKS_PUBLISHED, workPath, type WorkPhoto } from "@/data/works";
import { SITE_URL } from "@/data/contacts";
import { pageAlternates } from "@/lib/seo";

/**
 * Страница кейса /raboty/<slug>/ (SDD 4.1, 4.3).
 *
 * Один объект = один URL: фото «до/после», задача, состав работ, факты, итог.
 * Разметка — CreativeWork (у schema.org нет типа «портфолио-кейс»; CreativeWork
 * с locationCreated + about Service — самый близкий корректный вариант,
 * rich results Google для него не обещает, но сущность и связи читаются).
 *
 * Индексация — тем же флагом, что и /raboty/: PORTFOLIO_INDEXABLE.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return WORKS.map((w) => ({ slug: w.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = WORKS.find((w) => w.slug === slug);
  if (!work) {
    return { title: "Кейс не найден | krupki-master.by", robots: { index: false, follow: true } };
  }

  const path = workPath(work.slug);
  return {
    title: `${work.seoTitle} | krupki-master.by`,
    description: work.seoDescription,
    robots: { index: WORKS_PUBLISHED, follow: true },
    alternates: pageAlternates(path),
    openGraph: {
      title: work.seoTitle,
      description: work.seoDescription,
      url: `${SITE_URL}${path}`,
      siteName: "Krupki Master",
      locale: "ru_BY",
      type: "article",
      images: work.photosAfter[0]
        ? [{ url: `${SITE_URL}/${work.photosAfter[0].src}`, alt: work.photosAfter[0].alt }]
        : [{ url: `${SITE_URL}/og_image.png`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: work.seoTitle,
      description: work.seoDescription,
      images: work.photosAfter[0]
        ? [`${SITE_URL}/${work.photosAfter[0].src}`]
        : [`${SITE_URL}/og_image.png`],
    },
  };
}

function PhotoSet({ label, photos }: { label: string; photos: WorkPhoto[] }) {
  if (photos.length === 0) return null;
  return (
    <div>
      <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-[#D97706] mb-3">
        {label}
      </p>
      <div className="space-y-4">
        {photos.map((photo) => (
          <figure key={photo.src}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] border border-white/[0.07]">
              <Image
                src={`/${photo.src}`}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {photo.caption && (
              <figcaption className="text-[#555560] text-xs mt-2">{photo.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
}

export default async function WorkCasePage({ params }: PageProps) {
  const { slug } = await params;
  const work = WORKS.find((w) => w.slug === slug);
  if (!work) notFound();

  const service =
    work.service in SERVICES ? SERVICES[work.service as keyof typeof SERVICES] : null;
  const path = workPath(work.slug);
  const url = `${SITE_URL}${path}`;

  const breadcrumbs: BreadcrumbItem[] = [
    { name: "Главная", href: "/" },
    { name: "Работы", href: "/raboty/" },
    { name: work.title },
  ];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      ...(c.href ? { item: `${SITE_URL}${c.href}` } : {}),
    })),
  };

  const photos = [...work.photosBefore, ...work.photosAfter];

  const workJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    url,
    name: work.title,
    headline: work.title,
    description: work.summary,
    datePublished: work.publishedAt,
    inLanguage: "ru-BY",
    isPartOf: { "@type": "CollectionPage", "@id": `${SITE_URL}/raboty/#collection` },
    creator: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: "Крупки Мастер",
      url: SITE_URL,
    },
    locationCreated: {
      "@type": "Place",
      name: work.city,
      address: {
        "@type": "PostalAddress",
        addressLocality: work.city,
        addressCountry: "BY",
      },
    },
    ...(service
      ? {
          about: {
            "@type": "Service",
            name: service.serviceName,
            url: `${SITE_URL}${service.path}`,
          },
        }
      : {}),
    ...(photos.length > 0
      ? {
          image: photos.map((p) => ({
            "@type": "ImageObject",
            contentUrl: `${SITE_URL}/${p.src}`,
            caption: p.caption ?? p.alt,
          })),
        }
      : {}),
    keywords: [service?.serviceName, work.city, ...work.scope].filter(Boolean).join(", "),
  };

  const facts: { label: string; value: string }[] = [
    { label: "Город", value: work.city },
    { label: "Год", value: String(work.year) },
    ...(service ? [{ label: "Услуга", value: service.serviceName }] : []),
    ...(work.area ? [{ label: "Площадь", value: `${work.area} м²` }] : []),
    ...(work.duration ? [{ label: "Срок", value: work.duration }] : []),
  ];

  return (
    <div className="min-h-screen bg-[#0C0C0E] text-[#EDE8E0] antialiased overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(workJsonLd) }}
      />
      <Header />

      <main className="pt-24 md:pt-28 pb-16">
        <div className="max-w-6xl mx-auto px-5">
          <Breadcrumbs items={breadcrumbs} />

          <section className="mb-10">
            <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-[#D97706] mb-4">
              Кейс · {work.city}, {work.year}
            </p>
            <h1 className="text-[2rem] md:text-4xl lg:text-[2.6rem] font-extrabold leading-[1.12] tracking-[-0.02em] mb-5 max-w-3xl">
              {work.title}
            </h1>
            <p className="text-[#6E7886] text-base md:text-lg leading-relaxed max-w-2xl">
              {work.summary}
            </p>
          </section>

          {(work.photosBefore.length > 0 || work.photosAfter.length > 0) && (
            <section aria-labelledby="photos-heading" className="py-6">
              <h2
                id="photos-heading"
                className="text-2xl md:text-3xl font-bold tracking-tight mb-6"
              >
                До и после
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <PhotoSet label="До" photos={work.photosBefore} />
                <PhotoSet label="После" photos={work.photosAfter} />
              </div>
            </section>
          )}

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-white/[0.07] py-5 my-8">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[#555560] text-xs mb-1">{f.label}</dt>
                <dd className="text-[#EDE8E0] text-sm font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-14">
            <div>
              {[
                { id: "task", title: "Задача", text: work.task },
                { id: "solution", title: "Что сделали", text: work.solution },
                { id: "result", title: "Результат", text: work.result },
              ].map((block) => (
                <section key={block.id} aria-labelledby={`${block.id}-heading`} className="pb-8">
                  <h2
                    id={`${block.id}-heading`}
                    className="text-xl md:text-2xl font-bold tracking-tight mb-3"
                  >
                    {block.title}
                  </h2>
                  <p className="text-[#8B94A3] text-sm md:text-base leading-relaxed">
                    {block.text}
                  </p>
                </section>
              ))}
            </div>

            <aside aria-labelledby="scope-heading" className="lg:pt-1">
              <h2 id="scope-heading" className="text-xl md:text-2xl font-bold tracking-tight mb-4">
                Состав работ
              </h2>
              <ul className="space-y-2.5">
                {work.scope.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[#8B94A3] text-sm leading-relaxed"
                  >
                    <span
                      className="mt-[7px] w-1 h-1 rounded-full bg-[#D97706] shrink-0"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              {work.materials && work.materials.length > 0 && (
                <div className="mt-7">
                  <h3 className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-[#D97706] mb-3">
                    Материалы
                  </h3>
                  <p className="text-[#7A8494] text-sm leading-relaxed">
                    {work.materials.join(" · ")}
                  </p>
                </div>
              )}

              {service && (
                <Link
                  href={service.path}
                  className="inline-flex items-center gap-1 text-[#D97706] text-sm font-semibold hover:text-[#F59E0B] transition-colors mt-7"
                >
                  Услуга: {service.serviceName} →
                </Link>
              )}
            </aside>
          </div>

          <CTA
            heading="Похожая задача?"
            text="Опишите объект и объём — мастер скажет, что можно сделать, и назовёт сроки после осмотра."
          />

          <div className="pt-4">
            <Link
              href="/raboty/"
              className="text-[#8B94A3] text-sm hover:text-[#D97706] transition-colors"
            >
              ← Все работы
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <MobileCTA />
    </div>
  );
}
