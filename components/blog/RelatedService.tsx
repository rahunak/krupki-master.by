import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Мостик «статья → услуга».
 *
 * Зачем: за 90 дней (GSC 28.08–25.11.2026) блог дал 1264 показа и 24 клика,
 * а коммерческие страницы /zatochka/* и /uslugi/* — по одному показу. Статьи
 * собирали трафик, но не передавали ни ссылочный вес, ни пользователя на
 * страницы, которые приносят заказы. Блок ставит ровно одну коммерческую
 * ссылку в конце статьи — после того как читатель получил ответ.
 *
 * Анкоры намеренно коммерческие («заточка ножей», «заточка цепей бензопил»),
 * а не «подробнее»: поисковику нужен текст ссылки, описывающий целевую страницу.
 */

interface RelatedServiceProps {
  /** Заголовок блока, например «Где точат ножи» */
  title: string;
  /** 1–2 предложения: что именно делает мастерская по теме статьи */
  text: string;
  /** Канонический путь со слэшем на конце */
  href: string;
  /** Текст ссылки — коммерческий анкор */
  linkLabel: string;
}

export default function RelatedService({ title, text, href, linkLabel }: RelatedServiceProps) {
  return (
    <aside className="mt-12 border-l-2 border-[#D97706]/60 pl-5">
      <p className="text-[#EDE8E0] font-semibold mb-2">{title}</p>
      <p className="text-[#8B94A3] text-sm leading-relaxed mb-3">{text}</p>
      <Link
        href={href}
        className="inline-flex items-center gap-2 text-[#D97706] text-sm font-medium hover:text-[#F59E0B] transition-colors"
      >
        {linkLabel}
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </aside>
  );
}
