import type { ServiceSlug } from "@/data/services";

/**
 * Портфолио выполненных работ — SSOT /raboty/ и блоков «примеры работ».
 *
 * ВАЖНО (SDD 4.3, T-09): обязательны реальные фото «до/после». Пока владелец
 * не передал фотографии, массив пуст — страница показывает честный блок
 * «портфолио пополняется», а не выдуманные объекты.
 *
 * Как опубликовать кейс:
 *   1. положить фото в public/images/works/ (webp/avif, до 300 КБ);
 *   2. добавить объект в WORKS по модели WorkItem (все поля обязательны);
 *   3. когда объектов ≥ 1 и владелец подтвердил фото, поставить
 *      PORTFOLIO_INDEXABLE = true.
 * После этого robots, sitemap.xml, меню и футер включаются автоматически:
 * флаг читают app/raboty/page.tsx, app/raboty/[slug]/page.tsx, data/routes.ts,
 * Header и Footer. Отдельных правок в этих файлах не нужно.
 *
 * Пока флаг false, страница и кейсы закрыты noindex и отсутствуют в sitemap:
 * пустое портфолио в выдаче только теряет доверие.
 */

export interface WorkPhoto {
  /** Путь от /public: images/works/borisov-elektrik-01.avif */
  src: string;
  /** Alt описывает, что на фото, а не «фото 1» */
  alt: string;
  /** Подпись под фото: «Щит до замены» */
  caption?: string;
}

export interface WorkItem {
  /** URL: /raboty/<slug>/ — латиница, дефисы, без гео в URL (SDD 2.4) */
  slug: string;
  /** H1 кейса: «Электрика в двухкомнатной квартире» */
  title: string;
  /** Title без бренда, до 45 символов: шаблон добавит «| krupki-master.by» */
  seoTitle: string;
  /** Description 150–160 символов */
  seoDescription: string;
  service: ServiceSlug;
  city: string;
  year: number;
  /** Дата публикации, YYYY-MM-DD — datePublished и lastmod в sitemap */
  publishedAt: string;
  /** 1–2 предложения для карточки и description в JSON-LD */
  summary: string;
  /** Что просил заказчик */
  task: string;
  /** Что сделали */
  solution: string;
  /** Итог: что получилось, сроки, на что обратить внимание */
  result: string;
  /** Состав работ, 3–7 пунктов */
  scope: string[];
  /** Материалы и бренды, если заказчик их выбирал */
  materials?: string[];
  area?: number;
  duration?: string;
  photosBefore: WorkPhoto[];
  photosAfter: WorkPhoto[];
}

/**
 * Единственный переключатель индексации портфолио.
 * true — только когда есть реальные кейсы с фото; иначе Google получит
 * пустую или недостоверную страницу.
 */
export const PORTFOLIO_INDEXABLE = false;

export const WORKS: WorkItem[] = [];

/** Портфолио можно показывать поисковикам: флаг включён и есть объекты */
export const WORKS_PUBLISHED = PORTFOLIO_INDEXABLE && WORKS.length > 0;

/** Фильтр портфолио по услуге (для страниц услуг и /raboty/) */
export function worksByService(service: ServiceSlug): WorkItem[] {
  return WORKS.filter((w) => w.service === service);
}

/** Канонический путь кейса — всегда со слэшем (SDD 2.4) */
export function workPath(slug: string): string {
  return `/raboty/${slug}/`;
}
