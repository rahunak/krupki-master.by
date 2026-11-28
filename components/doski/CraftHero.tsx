"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Phone } from "lucide-react";
import Breadcrumbs, { type BreadcrumbItem } from "@/components/boards/Breadcrumbs";
import { PHONE_NUMBER } from "@/data/contacts";

/**
 * Hero раздела «Изделия из дерева» (craft-поверхность).
 *
 * Одна orchestrated motion-точка на страницу: фото изделия медленно уезжает
 * при скролле (parallax). Правила:
 * - двигаем только transform (никаких width/height) — нет layout thrash;
 * - при `prefers-reduced-motion: reduce` движение отключается, кадр статичен;
 * - H1, подзаголовок и CTA — обычный SSR-текст, читаются без JS;
 * - фото в рамке с фиксированным aspect-ratio — нет CLS.
 */
export default function CraftHero({ breadcrumbs }: { breadcrumbs: BreadcrumbItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Медленный сдвиг фото вниз, пока hero уходит вверх: ~10% высоты кадра.
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const frameY = useTransform(scrollYProgress, [0, 1], ["0%", "-4%"]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="doski-hero-heading"
      className="theme-craft relative isolate overflow-hidden bg-craft-bg pt-16"
    >
      {/* Тёплое свечение за фото — глубина без «градиентных блобов» */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(201,151,74,0.14),transparent_65%)]"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <Breadcrumbs items={breadcrumbs} />

          <p className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-craft-accent">
            <span aria-hidden="true" className="block h-px w-8 bg-craft-accent/60" />
            Мастерская · Крупки
          </p>

          <h1
            id="doski-hero-heading"
            className="text-[2.65rem] leading-[1.02] text-craft-text md:text-6xl lg:text-[3.5rem]"
          >
            Изделия из дерева
            <span className="mt-2 block italic text-craft-accent">
              ручной работы
              <br />
              под заказ
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-craft-muted">
            Мастерская в Крупках делает разделочные доски и менажницы из массива
            дуба. Каждое изделие вытачивается вручную, отделывается маслом и
            воском — и отправляется почтой по всей Беларуси, оплата при получении.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-craft-accent px-7 py-4 text-base font-semibold text-craft-bg transition-colors duration-200 hover:bg-craft-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-craft-accent"
            >
              <Phone size={17} aria-hidden="true" />
              +375 (25) 781-09-98
            </a>
            <Link
              href="#order"
              className="group inline-flex items-center justify-center gap-2 rounded-[2px] border border-craft-border px-7 py-4 text-base font-medium text-craft-text transition-colors duration-200 hover:border-craft-accent/60 hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-craft-accent"
            >
              Заказать изделие
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <dl className="mt-11 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 border-t border-craft-border pt-7 sm:grid-cols-4">
            {[
              { t: "Массив", d: "дуба" },
              { t: "3–7 дней", d: "изготовление" },
              { t: "Почта", d: "вся Беларусь" },
              { t: "Оплата", d: "при получении" },
            ].map(({ t, d }) => (
              <div key={t}>
                <dt className="text-sm font-semibold text-craft-text">{t}</dt>
                <dd className="mt-0.5 text-xs text-craft-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Фото в «панно»: светлый кадр держится рамкой, а не заливкой на весь экран */}
        <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
          <motion.div
            aria-hidden="true"
            style={reduceMotion ? undefined : { y: frameY }}
            className="pointer-events-none absolute -inset-3 border border-craft-accent/30"
          />
          <div className="relative aspect-[4/5] overflow-hidden bg-craft-surface">
            <motion.div
              style={reduceMotion ? undefined : { y: imageY }}
              className="absolute inset-0"
            >
              <Image
                src="/images/menazhnitsa_with_sousce.avif"
                alt="Менажница из массива дуба с соусниками ручной работы"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 42vw"
                className="scale-110 object-cover"
              />
            </motion.div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-craft-bg/55 via-transparent to-transparent"
            />
          </div>
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <p className="text-xs uppercase tracking-[0.16em] text-craft-muted">
              Дуб · масло и воск · ручная шлифовка
            </p>
            <p className="font-display text-sm text-craft-accent">ручная работа</p>
          </div>
        </div>
      </div>
    </section>
  );
}
