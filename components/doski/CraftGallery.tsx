import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/**
 * Мозаика реальных фото изделий. Тёмная full-bleed полоса — вторая (и последняя)
 * «тёмная» зона страницы после hero; остальной контент читается на светлом.
 *
 * Фото грузятся лениво: это не LCP-кандидат, hero уже отдал priority.
 */
const PHOTOS = [
  {
    src: "/images/big_board_1.avif",
    alt: "Разделочная доска из массива дуба с ручкой",
    className: "col-span-2 row-span-2",
  },
  {
    src: "/images/menazhnitsa_with_sousce_3.avif",
    alt: "Менажница из дуба с двумя соусниками",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/serv_board_2.avif",
    alt: "Сервировочная доска-слайс из дуба",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/small_board_3.avif",
    alt: "Малая разделочная доска из дуба со скруглёнными углами",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/menazhnitsa_circle.avif",
    alt: "Круглая менажница из массива дуба",
    className: "col-span-1 row-span-1",
  },
] as const;

export default function CraftGallery() {
  return (
    <section
      aria-labelledby="doski-gallery"
      className="theme-craft bg-craft-surface py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 id="doski-gallery" className="text-3xl text-craft-text md:text-4xl">
            Как выглядит дуб в руках
          </h2>
          <Link
            href="/raboty/"
            className="group inline-flex items-center gap-1.5 text-sm text-craft-muted transition-colors hover:text-craft-accent"
          >
            Все работы
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-4">
          {PHOTOS.map((photo) => (
            <figure
              key={photo.src}
              className={`relative overflow-hidden bg-craft-raised ${photo.className}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-craft-border"
              />
            </figure>
          ))}
        </div>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-craft-muted">
          Каждое изделие — один кусок массива: рисунок волокон не повторяется,
          поэтому оттенок и текстура конкретной доски могут отличаться от фото.
        </p>
      </div>
    </section>
  );
}
