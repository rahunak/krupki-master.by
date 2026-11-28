import type { Metadata } from "next";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import MobileCTA from "@/components/sections/MobileCTA";
import Breadcrumbs, { type BreadcrumbItem } from "@/components/boards/Breadcrumbs";
import WorkGallery from "@/components/services/WorkGallery";
import ServiceZone from "@/components/services/ServiceZone";
import ServiceForm from "@/components/services/ServiceForm";
import CTA from "@/components/services/CTA";
import { SERVICE_CITIES, SERVICE_LIST } from "@/data/services";
import { WORKS, WORKS_PUBLISHED, workPath } from "@/data/works";
import { SITE_URL } from "@/data/contacts";
import { pageAlternates } from "@/lib/seo";

/**
 * Портфолио (SDD 4.1, T-22).
 *
 * Структура страницы: первый экран → цифры → кейсы → «что внутри кейса» →
 * зона выезда → форма. Кейсы открываются на /raboty/<slug>/ с разметкой
 * CreativeWork (см. app/raboty/[slug]/page.tsx).
 *
 * Индексация управляется одним флагом PORTFOLIO_INDEXABLE (data/works.ts):
 * пока реальных фото нет, страница закрыта noindex и отсутствует в sitemap.
 * Снять noindex = поставить флаг true, отдельных правок здесь не нужно.
 */
const PATH = "/raboty/";
const H1 = "Наши работы — объекты в Крупках и районе";
const DESCRIPTION =
  "Реальные объекты мастера в Крупках и районе: электрика, декоративная штукатурка, отделка. Фото до и после, состав работ, сроки, материалы и стоимость.";

export const metadata: Metadata = {
  title: `${H1} | krupki-master.by`,
  description: DESCRIPTION,
  robots: { index: WORKS_PUBLISHED, follow: true },
  alternates: pageAlternates(PATH),
  openGraph: {
    title: H1,
    description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    siteName: "Krupki Master",
    locale: "ru_BY",
    type: "website",
    images: [{ url: `${SITE_URL}/og_image.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: H1,
    description: DESCRIPTION,
    images: [`${SITE_URL}/og_image.png`],
  },
};

/** Что владелец должен приложить к каждому объекту — каркас будущего кейса */
const CASE_PARTS = [
  {
    title: "Фото «до» и «после»",
    text: "Сняты на объекте, в одинаковом ракурсе. Без стоков, рендеров и чужих работ.",
  },
  {
    title: "Задача заказчика",
    text: "Что нужно было сделать, с какими ограничениями и что нельзя было трогать.",
  },
  {
    title: "Состав работ",
    text: "Этапы от демонтажа до финиша: что делал мастер, что — подрядчик.",
  },
  {
    title: "Факты объекта",
    text: "Город, площадь, срок, материалы. Без выдуманных цифр и «средних по рынку».",
  },
  {
    title: "Итог",
    text: "Что получилось, сколько заняло и что учесть, если задача похожая.",
  },
];

export default function RabotyPage() {
  const breadcrumbs: BreadcrumbItem[] = [{ name: "Главная", href: "/" }, { name: "Работы" }];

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

  // CollectionPage + ItemList: поисковик видит, что это подборка объектов,
  // и получает ссылки на кейсы. Пустой ItemList не выводим — незачем.
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}${PATH}#collection`,
    url: `${SITE_URL}${PATH}`,
    name: H1,
    description: DESCRIPTION,
    inLanguage: "ru-BY",
    isPartOf: { "@type": "WebSite", name: "Крупки Мастер", url: `${SITE_URL}/` },
    ...(WORKS.length > 0
      ? {
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: WORKS.length,
            itemListElement: WORKS.map((w, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: w.title,
              url: `${SITE_URL}${workPath(w.slug)}`,
            })),
          },
        }
      : {}),
  };

  const cities = new Set(WORKS.map((w) => w.city));
  const services = new Set(WORKS.map((w) => w.service));

  return (
    <div className="min-h-screen bg-[#0C0C0E] text-[#EDE8E0] antialiased overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <Header />

      <main className="pt-24 md:pt-28 pb-16">
        <div className="max-w-6xl mx-auto px-5">
          <Breadcrumbs items={breadcrumbs} />

          <section className="mb-10">
            <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-[#D97706] mb-4">
              Портфолио
            </p>
            <h1 className="text-[2rem] md:text-4xl lg:text-[2.6rem] font-extrabold leading-[1.12] tracking-[-0.02em] mb-5 max-w-3xl">
              {H1}
            </h1>
            <p className="text-[#6E7886] text-base md:text-lg leading-relaxed max-w-2xl mb-8">
              {WORKS.length > 0
                ? "Реальные объекты: что было до, что сделали и сколько заняло. Города — из зоны выезда."
                : "Портфолио пополняется: фотографируем каждый объект, но показываем только свои работы. Чужие проекты и стоковые фото здесь не появятся."}
            </p>
            <CTA variant="hero" orderLabel="Обсудить свою задачу" />
          </section>

          {/* Цифры — только когда есть что считать */}
          {WORKS.length > 0 && (
            <section aria-label="Портфолио в цифрах" className="mb-4">
              <dl className="grid grid-cols-3 gap-3 border-y border-white/[0.07] py-5">
                {[
                  { value: WORKS.length, label: "объектов" },
                  { value: cities.size, label: "городов" },
                  { value: services.size, label: "видов работ" },
                ].map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <span className="block text-2xl md:text-3xl font-extrabold text-[#EDE8E0]">
                        {s.value}
                      </span>
                      <span className="block text-[#555560] text-xs mt-1">{s.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <WorkGallery
            works={WORKS}
            title={WORKS.length > 0 ? "Объекты" : "Фотографии объектов"}
            emptyText="Пока здесь нет фотографий: владелец собирает снимки «до/после» по объектам. Как только они появятся — добавим их с городом, объёмом и сроком. Если нужен пример по конкретной задаче (например, штукатурка в комнате), расскажем о похожих случаях по телефону."
          />

          {/* Каркас кейса: и инструкция владельцу, и объяснение клиенту,
              что он увидит на странице объекта. */}
          <section aria-labelledby="case-parts-heading" className="py-10">
            <h2
              id="case-parts-heading"
              className="text-2xl md:text-3xl font-bold tracking-tight mb-3"
            >
              Что в каждом кейсе
            </h2>
            <p className="text-[#6E7886] text-sm leading-relaxed max-w-2xl mb-7">
              Одинаковый набор фактов по каждому объекту — чтобы можно было сравнить
              и понять, подходит ли ваш случай.
            </p>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CASE_PARTS.map((part, i) => (
                <li
                  key={part.title}
                  className="border border-white/[0.07] bg-white/[0.02] rounded-[3px] p-5"
                >
                  <span className="font-mono text-[#D97706] text-xs font-bold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[#EDE8E0] font-semibold text-sm mt-2 mb-2">{part.title}</h3>
                  <p className="text-[#7A8494] text-sm leading-relaxed">{part.text}</p>
                </li>
              ))}
            </ol>
            <p className="text-[#555560] text-xs leading-relaxed mt-5 max-w-3xl">
              Объекты публикуем только с согласия заказчика и без адресов. Если фото
              по вашей задаче ещё нет, примеры и сроки назовём по телефону.
            </p>
          </section>

          <ServiceZone />

          <ServiceForm
            serviceOptions={[...SERVICE_LIST.map((s) => s.serviceName), "Другое"]}
            cities={SERVICE_CITIES}
            heading="Обсудить объект"
            note="Оставьте телефон — мастер свяжется, уточнит задачу и скажет, нужен ли выезд."
            formId="raboty"
          />
        </div>
      </main>

      <Footer />
      <MobileCTA />
    </div>
  );
}
