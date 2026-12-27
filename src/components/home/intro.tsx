import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/data";
import { Header } from "../header";
import { StatusBar } from "../status-bar";
import { Arrow, ButtonLink, Eyebrow, Glow, Haze, Plane } from "../ui";

export function Hero() {
  return (
    <section className="relative text-cloud lg:h-1139">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/svg/stars-hero.svg"
        alt=""
        className="pointer-events-none absolute left-0 top-0 h-820 w-1920 max-w-none"
      />
      <Plane
        className="left-140 top-640 h-119 w-223 lg:left-599 lg:top-836"
        path={[-240, 126, 130, -68]}
      />
      <StatusBar />
      <Header className="top-46 lg:top-52" />
      <div className="relative px-20 pb-90 pt-130 lg:absolute lg:inset-x-0 lg:top-235 lg:p-0 lg:px-92">
        <h1 aria-label="Dalaro Overseas">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/svg/hero-dalaro.svg" alt="" className="h-auto w-[76.3%] lg:h-164 lg:w-898" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/svg/hero-overseas.svg"
            alt=""
            className="mt-12 h-auto w-full lg:ml-auto lg:mt-33 lg:h-164 lg:w-1178"
          />
        </h1>
        <p className="mt-48 fs-16 leading-[1.4] lg:mt-80 lg:h-144 lg:w-590 lg:fs-20 lg:leading-[1.2]">
          ТОО «Даларо /Оверсиз/ Лимитед» с 1998 года выполняет электромонтажные, пусконаладочные,
          строительные и сервисные работы, а также внедряет системы безопасности, видеонаблюдения,
          СКУД, пожарной и газовой сигнализации.
        </p>
        <div className="mt-28 flex flex-wrap gap-12 lg:mt-0">
          <ButtonLink href="#contacts">Связаться с нами</ButtonLink>
          <ButtonLink href="#company" tone="glass">
            Узнать о нас больше
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function Company() {
  return (
    <section id="company" className="relative px-20 pb-80 pt-100 lg:h-537 lg:px-92 lg:pb-0 lg:pt-130">
      <div className="flex flex-col gap-28 lg:flex-row lg:items-end lg:justify-between">
        <div className="lg:w-860">
          <Eyebrow>Кто мы такие</Eyebrow>
          <h2 className="t-h2 mt-24 lg:mt-32">
            Инженерная компания полного цикла для промышленных объектов
          </h2>
        </div>
        <div className="lg:w-646">
          <p className="t-lead text-muted">
            Мы выполняем работы от проектирования и поставки оборудования до монтажа, пусконаладки,
            обслуживания и модернизации инженерных систем. Работаем с объектами, где критичны
            надёжность, безопасность, соблюдение сроков и технических требований.
          </p>
          <div className="mt-28 flex flex-wrap gap-12 lg:mt-36">
            <ButtonLink href="/about" tone="navy">
              Узнать о нас больше
            </ButtonLink>
            <ButtonLink href="/contacts" tone="soft">
              Связаться с нами
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Sky() {
  return (
    <div className="relative overflow-x-clip">
      {/* Градиент заходит на 64px под следующую секцию, чтобы не было шва */}
      <div aria-hidden className="sky-to-light absolute inset-x-0 -bottom-64 top-0 overflow-hidden [--b:54%] lg:[--b:100%]">
      <Glow className="-left-740 bottom-0 h-300 w-3400 opacity-40 blur-[calc(var(--spacing)*85)] lg:bottom-auto lg:top-1200 lg:h-1000" />
      <Haze className="inset-x-0 top-329 h-1081 opacity-20" />
      </div>
      <Hero />
      <Company />
    </div>
  );
}

export function Services() {
  return (
    <section className="relative z-10 px-20 pb-80 pt-60 lg:px-92 lg:pb-120 lg:pt-110">
      <div className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>Направления работ</Eyebrow>
          <h2 className="t-h2 mt-20 lg:mt-28">Что мы делаем</h2>
        </div>
        <div className="flex flex-wrap gap-12">
          <ButtonLink href="/services" tone="soft">
            Изучить все возможности
          </ButtonLink>
          <ButtonLink href="/contacts" tone="navy">
            Запросить услугу
          </ButtonLink>
        </div>
      </div>
      {/* Карточки складываются стопкой: каждая липнет на 76px ниже предыдущей */}
      <ul className="mt-40 flex flex-col gap-28 lg:mt-56 lg:gap-10">
        {services.map((s, i) => (
          <li
            key={s.slug}
            className="border-t border-line-light bg-cloud lg:sticky lg:h-456 lg:top-[calc(var(--spacing)*var(--top))]"
            style={{ "--top": 40 + i * 76 } as React.CSSProperties}
          >
            <Link
              href={`/services/${s.slug}`}
              className="group relative flex flex-col gap-20 pt-20 lg:grid lg:h-full lg:grid-cols-[calc(var(--spacing)*552)_calc(var(--spacing)*552)_1fr] lg:gap-40 lg:pt-26"
            >
              <span className="relative block h-220 overflow-hidden r-20 lg:h-400">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 29vw, 90vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <h3 className="t-h3l pr-50 lg:pr-12">{s.title}</h3>
              <span className="block lg:pt-5">
                <span className="t-small hidden text-muted lg:block">Возможности</span>
                <span className="flex flex-col gap-10 lg:mt-17 lg:gap-12">
                  {s.points.map((p) => (
                    <span key={p} className="t-h4 flex items-center gap-12">
                      <span aria-hidden className="size-9 shrink-0 rounded-full bg-blue" />
                      {p}
                    </span>
                  ))}
                </span>
              </span>
              <span className="absolute right-0 top-260 flex size-40 items-center justify-center rounded-full bg-blue text-cloud transition-colors group-hover:bg-navy lg:top-26">
                <Arrow />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
