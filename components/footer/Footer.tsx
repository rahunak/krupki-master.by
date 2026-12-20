import Link from "next/link";
import { MapPin, Clock, Phone } from "lucide-react";
import Logo from "../header/Logo";
import { PHONE_NUMBER } from "@/data/contacts";
import { WORKS_PUBLISHED } from "@/data/works";

/**
 * Футер (SDD 5): основное направление — бытовые услуги, мастерская
 * (заточка, дерево) и блог — отдельными группами ссылок.
 *
 * variant="craft" — тёплая поверхность раздела «Изделия из дерева»:
 * та же структура и ссылки, меняется только палитра (правило «оболочка =
 * константа, поверхность = переменная»).
 */
const SERVICES_LINKS = [
  { href: "/uslugi/", label: "Все услуги" },
  { href: "/uslugi/elektrik/", label: "Электрика" },
  { href: "/uslugi/santehnik/", label: "Сантехника" },
  { href: "/uslugi/shtukaturka/", label: "Декоративная штукатурка" },
  { href: "/uslugi/remont/", label: "Отделочные работы" },
  { href: "/uslugi/kuhni/", label: "Кухни на заказ" },
  { href: "/uslugi/mebel/", label: "Мебель на заказ" },
  { href: "/ceny/", label: "Цены" },
];

const WORKSHOP_LINKS = [
  { href: "/zatochka/", label: "Заточка" },
  { href: "/zatochka/nozhi/", label: "Ножи" },
  { href: "/zatochka/cepi-benzopil/", label: "Цепи бензопил" },
  { href: "/zatochka/instrument/", label: "Инструмент" },
  { href: "/doski/", label: "Изделия из дерева" },
  { href: "/blog/", label: "Блог" },
];

const THEMES = {
  default: {
    root: "border-white/[0.06] bg-[#090909]",
    text: "text-[#3D3D42]",
    heading: "text-[#2A2A2E]",
    link: "text-[#555560] hover:text-[#EDE8E0]",
    meta: "text-[#6E7886]",
    metaHover: "hover:text-[#D97706]",
    accentLink: "text-[#D97706] hover:text-[#F59E0B]",
    icon: "text-[#D97706]",
    divider: "border-white/[0.04]",
    copyright: "text-[#2A2A2E]",
  },
  craft: {
    root: "border-craft-border bg-[#0F0D0B]",
    text: "text-craft-muted",
    heading: "text-craft-accent",
    link: "text-craft-muted hover:text-craft-text",
    meta: "text-craft-muted",
    metaHover: "hover:text-craft-accent",
    accentLink: "text-craft-accent hover:text-craft-accent-strong",
    icon: "text-craft-accent",
    divider: "border-craft-border",
    copyright: "text-craft-muted/70",
  },
} as const;

export default function Footer({ variant = "default" }: { variant?: "default" | "craft" }) {
  const t = THEMES[variant];

  return (
    <footer
      id="contacts"
      aria-label="Контакты и информация о мастерской"
      className={`border-t py-16 ${t.root}`}
    >
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid gap-12 md:gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className={`text-sm leading-relaxed mt-5 mb-7 max-w-sm ${t.text}`}>
              Крупки Мастер: бытовые услуги с выездом на объект и мастерская —
              заточка инструмента, изделия из дуба. Крупки, Борисов, Толочин,
              Новолукомль и 50 км.
            </p>

            <address className="not-italic space-y-3">
              <p className={`flex items-center gap-2.5 text-[13px] ${t.meta}`}>
                <MapPin size={13} className={`${t.icon} shrink-0`} aria-hidden="true" />
                Крупский р-н, д. Прошика, ул. Молодёжная, 1
              </p>
              <p className={`flex items-center gap-2.5 text-[13px] ${t.meta}`}>
                <Clock size={13} className={`${t.icon} shrink-0`} aria-hidden="true" />
                Пн–Пт 09:00–18:00 · Сб 10:00–15:00
              </p>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className={`flex items-center gap-2.5 text-[13px] transition-colors duration-200 ${t.meta} ${t.metaHover}`}
              >
                <Phone size={13} className={`${t.icon} shrink-0`} aria-hidden="true" />
                +375 (25) 781-09-98
              </a>
            </address>
          </div>

          <nav aria-label="Услуги" className="flex flex-col gap-3">
            <p className={`text-[10px] font-bold tracking-[0.2em] uppercase mb-1 select-none ${t.heading}`}>
              Услуги
            </p>
            {SERVICES_LINKS.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`text-sm transition-colors duration-200 ${t.link}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <nav aria-label="Заточка" className="flex flex-col gap-3">
            <p className={`text-[10px] font-bold tracking-[0.2em] uppercase mb-1 select-none ${t.heading}`}>
              Заточка
            </p>
            {WORKSHOP_LINKS.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`text-sm transition-colors duration-200 ${t.link}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <p className={`text-[10px] font-bold tracking-[0.2em] uppercase mb-1 select-none ${t.heading}`}>
              О мастерской
            </p>
            <Link
              href="/o-mastere/"
              className={`text-sm transition-colors duration-200 ${t.link}`}
            >
              О мастере
            </Link>
            {/* Ссылка появляется вместе с индексацией портфолио:
                один флаг PORTFOLIO_INDEXABLE в data/works.ts */}
            {WORKS_PUBLISHED && (
              <Link
                href="/raboty/"
                className={`text-sm transition-colors duration-200 ${t.link}`}
              >
                Наши работы
              </Link>
            )}
            <Link
              href="/kontakty/"
              className={`text-sm transition-colors duration-200 ${t.link}`}
            >
              Контакты и зона выезда
            </Link>
            <Link
              href="/#order"
              className={`text-sm font-semibold transition-colors duration-200 mt-1 ${t.accentLink}`}
            >
              Оставить заявку →
            </Link>
          </div>
        </div>

        <div className={`border-t mt-14 pt-7 flex flex-col md:flex-row justify-between gap-3 ${t.divider}`}>
          <p className={`text-xs ${t.copyright}`}>
            © 2026 Krupki Master · Бытовые услуги и мастерская · Крупки + 50 км
          </p>
          <p className={`text-xs ${t.copyright}`}>
            Сделано на{" "}
            <a
              href="https://evgeny-zaiko.by/?utm_source=krupki-master.by"
              target="_blank"
              rel="noopener noreferrer"
              className={`whitespace-nowrap underline underline-offset-2 transition-colors ${t.link}`}
            >
              evgeny-zaiko.by
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
