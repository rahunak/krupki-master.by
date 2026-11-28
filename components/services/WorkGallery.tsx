import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { workPath, type WorkItem } from "@/data/works";
import { SERVICES } from "@/data/services";

/**
 * WorkGallery — галерея «до/после» (SDD 5, 4.3).
 *
 * Карточка ведёт на страницу кейса /raboty/<slug>/, где собраны фото,
 * задача, состав работ и итог. Пустое состояние осознанное: пока владелец
 * не передал фотографии (T-09), никаких стоковых «примеров работ» — иначе
 * это обман клиента и риск для E-E-A-T.
 */
const SERVICE_LABELS: Record<string, string> = {
  elektrik: "Электрика",
  santehnik: "Сантехника",
  shtukaturka: "Декоративная штукатурка",
  remont: "Отделочные работы",
  demontazh: "Демонтаж",
};

function serviceLink(service: string): string | null {
  if (service in SERVICES) {
    return SERVICES[service as keyof typeof SERVICES].path;
  }
  return null;
}

export default function WorkGallery({
  works,
  title = "Примеры работ",
  emptyText = "Фотографии объектов добавляем по мере съёмки: показывать чужие или стоковые работы считаем неправильным. Примеры по вашей задаче расскажем по телефону.",
}: {
  works: WorkItem[];
  title?: string;
  emptyText?: string;
}) {
  if (works.length === 0) {
    return (
      <section aria-labelledby="works-heading" className="py-12">
        <h2 id="works-heading" className="text-2xl md:text-3xl font-bold tracking-tight mb-5">
          {title}
        </h2>
        <div className="border border-dashed border-white/[0.12] bg-white/[0.015] rounded-[3px] p-7">
          <p className="text-[#7A8494] text-sm leading-relaxed max-w-2xl">{emptyText}</p>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="works-heading" className="py-12">
      <h2 id="works-heading" className="text-2xl md:text-3xl font-bold tracking-tight mb-6">
        {title}
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {works.map((w) => {
          const cover = w.photosAfter[0] ?? w.photosBefore[0];
          const servicePath = serviceLink(w.service);
          return (
            <article
              key={w.slug}
              className="group border border-white/[0.07] bg-white/[0.02] rounded-[3px] overflow-hidden flex flex-col"
            >
              <Link
                href={workPath(w.slug)}
                className="flex flex-col h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
              >
                {cover && (
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={`/${cover.src}`}
                      alt={cover.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-5 flex flex-col flex-1">
                  <p className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[#D97706] mb-2">
                    {SERVICE_LABELS[w.service] ?? w.service} · {w.city}
                  </p>
                  <h3 className="text-[#EDE8E0] font-semibold text-base leading-snug mb-2">
                    {w.title}
                  </h3>
                  <p className="text-[#7A8494] text-sm leading-relaxed mb-4">{w.summary}</p>
                  <p className="text-[#555560] text-xs mt-auto">
                    {w.year}
                    {w.area ? ` · ${w.area} м²` : ""}
                    {w.duration ? ` · ${w.duration}` : ""}
                  </p>
                </div>
              </Link>
              <div className="px-5 pb-5 flex items-center justify-between gap-3">
                {servicePath ? (
                  <Link
                    href={servicePath}
                    className="text-[#8B94A3] text-xs hover:text-[#D97706] transition-colors"
                  >
                    Услуга: {SERVICE_LABELS[w.service] ?? w.service} →
                  </Link>
                ) : (
                  <span className="text-[#555560] text-xs">
                    {SERVICE_LABELS[w.service] ?? w.service}
                  </span>
                )}
                <Link
                  href={workPath(w.slug)}
                  className="inline-flex items-center gap-1 text-[#D97706] text-xs font-semibold hover:text-[#F59E0B] transition-colors"
                  aria-label={`Смотреть кейс: ${w.title}`}
                >
                  Кейс
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
