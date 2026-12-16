import { PORTFOLIO_INDEXABLE, WORKS } from "@/data/works";

/**
 * Публичные URL сайта — единый источник для sitemap.xml, proxy (канонизация
 * слэшей) и IndexNow. Все пути — со завершающим слэшем (SDD 2.4, 3.4).
 *
 * lastmod — реальная дата изменения страницы, а не дата генерации sitemap
 * (SDD 3.4). При правке контента страницы дату нужно обновлять.
 */

export const BLOG_POSTS = [
  // Новое направление — услуги с выездом (позиционирование с 06.11.2026)
  "skolko-stoit-zamena-provodki",
  "chto-podarit-na-novyi-god",
  "uspet-zakazat-podarok-na-novyi-god",
  "doska-dlya-podachi",
  "kak-delayut-dosku-pod-zakaz",
  "kak-vybrat-razdelochnuyu-dosku",
  "menazhnitsa-podarok",
  "tortsevaya-razdelochnaya-doska",
  "uhod-za-doskoy-iz-duba",
  "chto-takoe-menazhnitsa",
  "zatochka-cepi-benzopily",
  "ugol-zatochki-nozha",
  "ruchnaya-ili-mashinnaya-zatochka",
  "kak-otpravit-instrument-belpochtoy",
  "skolko-stoit-zatochka",
  "zatochka-nozhej-myasorubki",
  "musat-ili-tochilka",
] as const;

export interface PublicRoute {
  path: string;
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  lastModified: string;
}

const NEW_PAGE_DATE = "2026-11-06";
/** Редизайн сайта (18.11.2026) — контент служебных страниц менялся. */
const REDESIGN_DATE = "2026-11-18";
/**
 * 28.11.2026: переписаны title/description и добавлена перелинковка.
 * Дата ставится только тем страницам, чьи метаданные действительно менялись
 * (см. SEO_REPORT_2026-11-28.md). Завышать lastmod нельзя: Google перестаёт
 * ему доверять и перестаёт переобходить сайт по sitemap.
 */
const SEO_DATE = "2026-11-28";
/** 16.12.2026: новые услуги — кухни и мебель на заказ. */
const NEW_SERVICE_DATE = "2026-12-16";

/** Даты новых статей для sitemap: остальные статьи остаются на OLD_PAGE_DATE */
const BLOG_POST_DATES: Record<string, string> = {
  "skolko-stoit-zamena-provodki": "2026-11-28",
  // 2026-11-28: переписаны title/description под запросы из GSC + добавлена
  // коммерческая перелинковка. Дата реально изменённого контента (SDD 3.4).
  "ugol-zatochki-nozha": "2026-11-28",
  "tortsevaya-razdelochnaya-doska": "2026-11-28",
  "uhod-za-doskoy-iz-duba": "2026-11-28",
  "kak-vybrat-razdelochnuyu-dosku": "2026-11-28",
  "skolko-stoit-zatochka": "2026-11-28",
  "zatochka-cepi-benzopily": "2026-11-28",
  // Новые статьи
  "zatochka-nozhej-myasorubki": "2026-11-28",
  "musat-ili-tochilka": "2026-11-28",
};

/**
 * Портфолио попадает в sitemap только когда владелец включил индексацию
 * (PORTFOLIO_INDEXABLE) и есть хотя бы один реальный кейс. Список кейсов —
 * data/works.ts, отдельно дублировать URL не нужно.
 */
const PORTFOLIO_ROUTES: PublicRoute[] =
  PORTFOLIO_INDEXABLE && WORKS.length > 0
    ? [
        {
          path: "/raboty/",
          priority: 0.7,
          changeFrequency: "monthly",
          lastModified: SEO_DATE,
        },
        ...WORKS.map<PublicRoute>((work) => ({
          path: `/raboty/${work.slug}/`,
          priority: 0.6,
          changeFrequency: "monthly",
          lastModified: work.publishedAt,
        })),
      ]
    : [];

export const PUBLIC_ROUTES: PublicRoute[] = [
  // Главная — заказ бытовых услуг
  { path: "/", priority: 1, changeFrequency: "weekly", lastModified: SEO_DATE },

  // Направление 1 — бытовые услуги (title/description в data/services.ts)
  { path: "/uslugi/", priority: 0.9, changeFrequency: "weekly", lastModified: NEW_SERVICE_DATE },
  { path: "/uslugi/elektrik/", priority: 0.8, changeFrequency: "weekly", lastModified: SEO_DATE },
  { path: "/uslugi/santehnik/", priority: 0.8, changeFrequency: "weekly", lastModified: SEO_DATE },
  { path: "/uslugi/shtukaturka/", priority: 0.8, changeFrequency: "weekly", lastModified: SEO_DATE },
  { path: "/uslugi/remont/", priority: 0.8, changeFrequency: "weekly", lastModified: SEO_DATE },
  { path: "/uslugi/kuhni/", priority: 0.8, changeFrequency: "weekly", lastModified: NEW_SERVICE_DATE },
  { path: "/uslugi/mebel/", priority: 0.8, changeFrequency: "weekly", lastModified: NEW_SERVICE_DATE },

  // Направление 2 — мастерская (заточка; title/description в data/zatochka.ts)
  { path: "/zatochka/", priority: 0.9, changeFrequency: "weekly", lastModified: SEO_DATE },
  { path: "/zatochka/nozhi/", priority: 0.8, changeFrequency: "weekly", lastModified: SEO_DATE },
  { path: "/zatochka/cepi-benzopil/", priority: 0.8, changeFrequency: "weekly", lastModified: SEO_DATE },
  { path: "/zatochka/instrument/", priority: 0.8, changeFrequency: "weekly", lastModified: SEO_DATE },

  // Служебные страницы
  { path: "/ceny/", priority: 0.7, changeFrequency: "weekly", lastModified: NEW_SERVICE_DATE },
  { path: "/o-mastere/", priority: 0.6, changeFrequency: "monthly", lastModified: NEW_PAGE_DATE },
  { path: "/kontakty/", priority: 0.6, changeFrequency: "monthly", lastModified: REDESIGN_DATE },

  // Изделия из дерева — title/description переписаны 28.11.2026
  { path: "/doski/", priority: 0.8, changeFrequency: "weekly", lastModified: SEO_DATE },
  { path: "/doski/razdelochnye/", priority: 0.7, changeFrequency: "weekly", lastModified: SEO_DATE },
  { path: "/doski/menazhnitsy/", priority: 0.7, changeFrequency: "weekly", lastModified: SEO_DATE },

  // Блог (обновлён под услуги 06.11.2026)
  { path: "/blog/", priority: 0.8, changeFrequency: "weekly", lastModified: SEO_DATE },
  ...BLOG_POSTS.map<PublicRoute>((slug) => ({
    path: `/blog/${slug}/`,
    priority: 0.6,
    changeFrequency: "monthly",
    // 28.11.2026 переписаны title/description всех 17 статей, поэтому дефолт —
    // SEO_DATE (раньше здесь стояло 04.11.2026, и Google не переобходил статьи).
    lastModified: BLOG_POST_DATES[slug] ?? SEO_DATE,
  })),

  // Портфолио — пусто, пока флаг выключен (см. PORTFOLIO_ROUTES выше)
  ...PORTFOLIO_ROUTES,
];

/** Все публичные пути как есть (со слэшем) — whitelist целей редиректа */
export const PUBLIC_PATHS: ReadonlySet<string> = new Set(PUBLIC_ROUTES.map((r) => r.path));

/** Пути без завершающего слэша — для канонизации в proxy */
export const ROUTES_WITHOUT_SLASH: ReadonlySet<string> = new Set(
  PUBLIC_ROUTES.map((r) => r.path).filter((p) => p !== "/").map((p) => p.replace(/\/$/, ""))
);
