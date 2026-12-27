import Link from "next/link";
import { footerNav } from "@/lib/data";

export function Footer({ className = "" }: { className?: string }) {
  return (
    <footer className={`relative px-20 pb-28 pt-60 text-navy lg:px-92 lg:pb-36 ${className}`}>
      <div className="flex flex-col gap-32 lg:flex-row lg:items-center lg:justify-between">
        <nav
          aria-label="Навигация в подвале"
          className="t-h4 grid grid-cols-2 gap-x-20 gap-y-14 lg:flex lg:gap-40"
        >
          {footerNav.map((i) => (
            <Link key={i.href} href={i.href} className="hover:text-blue">
              {i.label}
            </Link>
          ))}
        </nav>
        {/* TODO: в макете нет адресов мессенджеров и соцсетей — подставить реальные ссылки */}
        <div className="t-h4 flex flex-wrap items-center gap-24 lg:gap-32">
          <span>Telegram</span>
          <span>WhatsApp</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/svg/socials.svg" alt="" className="h-48 w-164" />
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/svg/wordmark.svg" alt="DALARO" className="mt-40 h-auto w-full lg:mt-56" />
      <div className="t-small mt-28 flex flex-col gap-12 lg:mt-56 lg:flex-row lg:justify-between">
        <p>© 1998–2026 ТОО «Даларо / Оверсиз / Лимитед». Все права защищены.</p>
        <p className="flex flex-wrap gap-x-28 gap-y-8">
          <Link href="/privacy" className="hover:text-blue">
            Политика конфиденциальности
          </Link>
          <Link href="/cookies" className="hover:text-blue">
            Политика cookie
          </Link>
        </p>
      </div>
    </footer>
  );
}
