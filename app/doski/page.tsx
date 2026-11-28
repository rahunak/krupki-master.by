import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import MobileCTA from "@/components/sections/MobileCTA";
import BoardOrderForm from "@/components/sections/BoardOrderForm";
import CraftHero from "@/components/doski/CraftHero";
import CraftGallery from "@/components/doski/CraftGallery";
import { BOARD_PAGES, PRODUCTS, GIFT_HIDDEN, HERO_PHOTOS } from "@/data/boards";
import type { BreadcrumbItem } from "@/components/boards/Breadcrumbs";
import { pageAlternates } from "@/lib/seo";

const SITE_URL = "https://krupki-master.by";

export const metadata: Metadata = {
  title: "Изделия из дерева на заказ | krupki-master.by",
  description:
    "Разделочные доски и менажницы из массива дуба ручной работы. Изготовление под заказ с доставкой по всей Беларуси. Цены от 35 р.",
  keywords: [
    "изделия из дерева на заказ Беларусь",
    "разделочная доска дуб купить Беларусь",
    "менажница деревянная купить",
    "деревянные изделия ручной работы Минск",
    "Крупки Мастер доски",
  ],
  alternates: pageAlternates("/doski/"),
  openGraph: {
    title: "Изделия из дерева на заказ | krupki-master.by",
    description:
      "Разделочные доски и менажницы из массива дуба ручной работы. Изготовление под заказ с доставкой по всей Беларуси. Цены от 35 р.",
    url: `${SITE_URL}/doski/`,
    siteName: "Krupki Master",
    locale: "ru_BY",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-doski.jpg`,
        width: 1200,
        height: 630,
        alt: "Разделочная доска и менажница из дуба ручной работы",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Изделия из дерева на заказ | krupki-master.by",
    description: "Доски и менажницы из дуба под заказ. Доставка по Беларуси.",
    images: [`${SITE_URL}/og-doski.jpg`],
  },
};

const ALL_PRODUCTS = [
  ...PRODUCTS.razdelochnye,
  ...PRODUCTS.menazhnitsy,
  // TEMP-GIFT: подарочные наборы временно скрыты (нет товара/фото) — GIFT_HIDDEN в data/boards.ts
  ...(GIFT_HIDDEN ? [] : PRODUCTS["podarochnye_nabory"]),
];

const CATEGORY_PHOTOS: Record<string, string> = {
  razdelochnye: `/${HERO_PHOTOS.razdelochnye}`,
  menazhnitsy: `/${HERO_PHOTOS.menazhnitsy}`,
};

export default function DoskiPage() {
  // Хлебные крошки: Главная / Изделия из дерева (текущая)
  const breadcrumbs: BreadcrumbItem[] = [
    { name: "Главная", href: "/" },
    { name: "Изделия из дерева" },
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Изготовление изделий из дерева под заказ",
    description:
      "Ручное изготовление разделочных досок и менажниц из массива дуба с доставкой по всей Беларуси",
    provider: {
      "@type": "LocalBusiness",
      name: "Крупки Мастер",
      url: SITE_URL,
      telephone: "+375257810998",
      address: {
        "@type": "PostalAddress",
        addressCountry: "BY",
        addressLocality: "Прошика, Крупский район",
      },
    },
    areaServed: { "@type": "Country", name: "Беларусь" },
  };

  // FAQ строго из текста этой страницы (hero, цены, гарантия) — без привнесённых фактов.
  const faq = [
    {
      q: "Что изготавливает мастерская Крупки Мастер?",
      a: "Разделочные доски и менажницы из массива дуба. Каждое изделие вытачивается вручную, отделывается маслом и воском и отправляется почтой по всей Беларуси.",
    },
    {
      q: "Сколько стоит разделочная доска или менажница?",
      a: "Цены — в таблице «Цены на изделия»: от 35 р. за разделочную доску и от 80 р. за менажницу. Точная цена зависит от размера и оттенка дерева, называем её после заявки, до изготовления — без сюрпризов.",
    },
    {
      q: "Сколько ждать изготовление под заказ?",
      a: "3–7 дней. Срок указан в характеристиках мастерской; точную дату называем после заявки, до изготовления.",
    },
    {
      q: "Как происходит доставка и оплата?",
      a: "Отправляем почтой по всей Беларуси, оплата при получении. Вы осматриваете изделие прямо в отделении почты перед оплатой.",
    },
    {
      q: "Из какого дерева делаются доски и менажницы?",
      a: "Из массива дуба. Каждое изделие вытачивается вручную и отделывается маслом и воском.",
    },
    {
      q: "Что с гарантией?",
      a: "Каждое изделие мастер проверяет лично перед отправкой. Если при получении обнаружится производственный дефект (трещина, недошлифовка, отслоение) — сделаем замену или переделку. Если посылка пришла повреждённой при доставке — свяжитесь с нами, разберёмся и решим это.",
    },
  ];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntityOfPage: `${SITE_URL}/doski/`,
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const categories = BOARD_PAGES.filter(
    (p) => p.slug && !(GIFT_HIDDEN && p.slug === "podarochnye_nabory"),
  );

  return (
    <div className="theme-craft min-h-screen overflow-x-hidden bg-craft-bg text-craft-text antialiased">
      <Header variant="craft" />

      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />

        <CraftHero breadcrumbs={breadcrumbs} />

        {/* Что делаем — категории с фото */}
        <section
          aria-labelledby="doski-pages"
          className="mx-auto max-w-6xl px-5 py-16 md:py-20"
        >
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <h2 id="doski-pages" className="text-3xl text-craft-text md:text-4xl">
              Что делаем
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-craft-muted">
              Две линейки из одного материала: доски для кухни и менажницы для
              подачи. Размер и форму можно обсудить с мастером.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {categories.map((c, i) => (
              <Link
                key={c.slug}
                href={`/doski/${c.slug}/`}
                className="group relative flex flex-col overflow-hidden border border-craft-border bg-craft-surface transition-colors duration-200 hover:border-craft-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-craft-accent"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={CATEGORY_PHOTOS[c.slug] ?? `/${HERO_PHOTOS.razdelochnye}`}
                    alt={c.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-craft-surface via-craft-surface/20 to-transparent"
                  />
                  <span className="absolute left-5 top-5 font-display text-sm text-craft-bg/80 mix-blend-difference">
                    0{i + 1}
                  </span>
                </div>
                <div className="flex flex-1 items-end justify-between gap-6 p-5 md:p-6">
                  <div>
                    <h3 className="text-2xl text-craft-text">{c.title}</h3>
                    <p className="mt-1.5 text-sm text-craft-muted">{c.desc}</p>
                  </div>
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-craft-accent transition-transform duration-200 group-hover:translate-x-1"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>

        <CraftGallery />

        {/* Цены */}
        <section
          aria-labelledby="doski-prices"
          className="mx-auto max-w-6xl px-5 py-16 md:py-20"
        >
          <h2 id="doski-prices" className="mb-9 text-3xl text-craft-text md:text-4xl">
            Цены на изделия
          </h2>

          <div className="overflow-x-auto border border-craft-border">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <caption className="sr-only">
                Цены на изделия из дуба: наименование, размер, стоимость
              </caption>
              <thead>
                <tr className="border-b border-craft-border bg-craft-surface text-left">
                  <th scope="col" className="px-5 py-4 font-medium text-craft-text">
                    Изделие
                  </th>
                  <th scope="col" className="px-5 py-4 font-medium text-craft-text">
                    Размер
                  </th>
                  <th scope="col" className="px-5 py-4 text-right font-medium text-craft-text">
                    Цена
                  </th>
                </tr>
              </thead>
              <tbody>
                {ALL_PRODUCTS.map((p) => (
                  <tr
                    key={p.slug}
                    className="border-b border-craft-border/60 last:border-0"
                  >
                    <th scope="row" className="px-5 py-4 text-left font-normal text-craft-text">
                      {p.name}
                      {p.includes && (
                        <span className="mt-1 block text-xs text-craft-muted">
                          {p.includes}
                        </span>
                      )}
                    </th>
                    <td className="px-5 py-4 text-craft-muted">{p.size}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-right font-display text-lg text-craft-accent">
                      {p.priceFrom}–{p.priceTo} р.
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-2xl text-xs leading-relaxed text-craft-muted">
            Цена зависит от размера и оттенка дерева. Называем точную цену после
            заявки, до изготовления — без сюрпризов.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#order"
              className="group inline-flex items-center justify-center gap-2 rounded-[2px] bg-craft-accent px-7 py-4 text-base font-semibold text-craft-bg transition-colors duration-200 hover:bg-craft-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-craft-accent"
            >
              Заказать изделие
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="#doski-faq"
              className="inline-flex items-center justify-center rounded-[2px] border border-craft-border px-7 py-4 text-base font-medium text-craft-text transition-colors duration-200 hover:border-craft-accent/60"
            >
              Частые вопросы
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section
          aria-labelledby="doski-faq"
          className="border-t border-craft-border bg-craft-surface"
        >
          <div className="mx-auto max-w-4xl px-5 py-16 md:py-20">
            <h2 id="doski-faq" className="mb-8 text-3xl text-craft-text md:text-4xl">
              Частые вопросы
            </h2>
            <div className="divide-y divide-craft-border border-y border-craft-border">
              {faq.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-base font-medium text-craft-text marker:content-none">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="mt-1 shrink-0 font-display text-xl leading-none text-craft-accent transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-craft-muted">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Гарантия */}
        <section
          aria-labelledby="doski-guarantee"
          className="mx-auto max-w-6xl px-5 py-16 md:py-20"
        >
          <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <h2 id="doski-guarantee" className="text-3xl text-craft-text md:text-4xl">
              Гарантия
            </h2>
            <div>
              <p className="text-[15px] leading-relaxed text-craft-muted">
                Каждое изделие мастер проверяет лично перед отправкой. Если при
                получении обнаружится производственный дефект (трещина,
                недошлифовка, отслоение) — сделаем замену или переделку. Если
                посылка пришла повреждённой при доставке — свяжитесь с нами,
                разберёмся и решим это.{" "}
                <strong className="font-semibold text-craft-text">
                  Оплата наложенным платежом
                </strong>{" "}
                — вы осматриваете изделие прямо в отделении почты перед оплатой.
              </p>
              <div className="craft-rule mt-8" aria-hidden="true" />
            </div>
          </div>
        </section>

        <BoardOrderForm variant="craft" />
      </main>

      <Footer variant="craft" />
      <MobileCTA />
    </div>
  );
}
