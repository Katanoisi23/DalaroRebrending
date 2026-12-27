import Image from "next/image";
import Link from "next/link";
import { vacancies } from "@/lib/data";
import { Footer } from "../footer";
import { Arrow, ButtonLink, Eyebrow, Glow, Haze, Plane, Stars } from "../ui";

export function Career() {
  return (
    <section className="relative px-20 pb-80 pt-60 text-cloud lg:h-1140 lg:px-92 lg:pb-0 lg:pt-120">
      <div className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>Работа в компании</Eyebrow>
          <h2 className="t-h2 mt-20 lg:mt-28">Карьера в Dalaro</h2>
          <p className="t-lead mt-20 text-sky lg:mt-28 lg:w-660">
            Мы привлекаем инженеров, технических специалистов и сотрудников для работы на
            промышленных объектах Казахстана.
          </p>
        </div>
        <ButtonLink href="/vacancies" className="self-start lg:self-auto">
          Смотреть вакансии
        </ButtonLink>
      </div>
      <div className="mt-32 flex flex-col gap-24 lg:mt-64 lg:flex-row lg:gap-25">
        <div className="relative h-260 shrink-0 overflow-hidden r-28 lg:h-560 lg:w-660 lg:r-36">
          <Image
            src="/img/career.webp"
            alt="Инженер Dalaro за работой"
            fill
            sizes="(min-width: 1024px) 35vw, 90vw"
            className="object-cover"
          />
        </div>
        <ul className="flex flex-1 flex-col lg:gap-16">
          {vacancies.map((v) => (
            <li key={v.slug}>
              <Link
                href={`/vacancies/${v.slug}`}
                className="group relative grid gap-x-16 gap-y-8 border-t border-line-dark py-22 transition-colors hover:bg-white/5 lg:flex lg:h-128 lg:items-center lg:gap-24 lg:py-0 lg:pl-36 lg:pr-32"
              >
                <span className="t-h3 pr-40 lg:flex-1 lg:pr-0">{v.title}</span>
                <span className="t-body text-sky lg:w-170">{v.place}</span>
                <span className="t-body text-sky lg:w-120">{v.type}</span>
                <Arrow className="absolute right-0 top-26 transition-transform group-hover:translate-x-4 lg:static" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ContactsAndFooter() {
  return (
    <div className="sky-to-light relative overflow-hidden [--a:-3.8%] [--b:75%] lg:[--b:97.7%]">
      <Stars top={-11676} />
      <Haze className="inset-x-0 top-212 h-1080 opacity-20" />
      <Glow className="-left-740 bottom-0 h-200 w-3400 opacity-40 blur-[calc(var(--spacing)*85)] lg:bottom-auto lg:top-854 lg:h-1000" />
      <Plane
        className="right-0 top-10 h-146 w-260 lg:left-1330 lg:right-auto lg:top-401 lg:h-293 lg:w-520"
        path={[-140, 74, 70, -37]}
      />
      <section
        id="contacts"
        className="relative flex flex-col items-center px-20 py-120 text-center text-cloud lg:h-936 lg:px-92 lg:pb-0 lg:pt-230"
      >
        <Eyebrow>Контакты</Eyebrow>
        <h2 className="t-display mt-20 lg:mt-28 lg:w-1240">
          Нужен подрядчик для инженерных, монтажных или пусконаладочных работ?
        </h2>
        <p className="t-lead mt-20 text-sky lg:mt-28 lg:w-620">
          Свяжитесь с нами, чтобы обсудить задачу, объект, сроки и технические требования.
        </p>
        <div className="mt-32 flex flex-wrap justify-center gap-12 lg:mt-40">
          <ButtonLink href="/contacts">Связаться с нами</ButtonLink>
          <ButtonLink href="/contacts" tone="glass">
            Перейти в контакты
          </ButtonLink>
        </div>
      </section>
      <Footer />
    </div>
  );
}
