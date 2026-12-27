import type { Metadata } from "next";
import { Breadcrumbs, Page, Photo, Section, SectionHead } from "@/components/page";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Партнёры",
  description:
    "ABB, Eaton, Phoenix Contact, AXIS, ESMI, CAME, Армо-Системы и Тинко. Работаем с оборудованием мировых производителей и отвечаем за него перед заказчиком.",
};

const facts = [
  ["8", "производителей оборудования в постоянной работе"],
  ["6", "крупных заказчиков за время работы компании"],
  ["1998", "первый контракт с «Тенгизшевройл»"],
];

const vendors: { name: string; logo: string; text: string; note?: string }[] = [
  { name: "ABB", logo: "abb", text: "Электро\u00adоборудование и автоматизация", note: "Контракт с 2015" },
  { name: "Eaton", logo: "eaton", text: "Электро\u00adоборудование и ИБП" },
  { name: "Phoenix Contact", logo: "phoenix", text: "Промышленная автоматика и клеммы" },
  { name: "AXIS Communications", logo: "axis", text: "IP-видеонаблюдение" },
  { name: "ESMI", logo: "esmi", text: "Пожарная сигнализация" },
  { name: "CAME", logo: "came", text: "Контроль доступа и автоматика" },
  { name: "Армо-Системы", logo: "armo", text: "Системы безопасности" },
  { name: "Тинко", logo: "tinko", text: "Системы безопасности" },
];

const customers = [
  ["ТОО «Тенгизшевройл»", "1998 — сейчас", "Электромонтажные, пусконаладочные и сервисные работы на месторождении Тенгиз"],
  ["Каспийский трубопроводный консорциум", "2010 — сейчас", "Около 13 локальных проектов"],
  ["WorleyParsons Kazakhstan", "2008 — 2013", "Инженерные и монтажные работы"],
  ["Schlumberger", "2008 — 2012", "Работы на морских платформах"],
  ["Agip KCO", "2010 — 2012", "Проекты на объектах Северо-Каспийского проекта"],
  ["АО «НК «ЭКСПО-2017»", "2014", "Генподряд: более 41 км кабельных линий 3×630 мм²"],
];

export default function PartnersPage() {
  return (
    <Page active="О компании">
      <Section className="pb-20 pt-108 lg:pt-136">
        <Breadcrumbs items={[["Партнёры"]]} />
        <div className="mt-24 flex flex-col justify-between gap-56 bg-blue p-24 text-cloud r-28 lg:mt-36 lg:h-600 lg:px-56 lg:pb-48 lg:pt-56 lg:r-36">
          <div className="flex flex-col gap-20 lg:flex-row lg:justify-between">
            <h1 className="t-h1">Партнёры</h1>
            <p className="t-lead lg:w-620 lg:pt-16">
              Работаем с оборудованием мировых производителей и отвечаем за него перед заказчиком на всём
              сроке службы.
            </p>
          </div>
          <dl className="grid gap-20 lg:grid-cols-3 lg:gap-24">
            {facts.map(([value, label]) => (
              <div key={label} className="flex flex-col gap-6 border-t border-cloud pt-16 lg:gap-12 lg:pt-28">
                <dt className="t-body order-last">{label}</dt>
                <dd className="t-figure-m">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section className="py-72 lg:pb-144 lg:pt-124">
        <SectionHead
          title="Производители, которым мы доверяем"
          text="Подбираем оборудование под требования объекта и стандарты заказчика."
        />
        <ul className="grid grid-cols-2 gap-12 lg:grid-cols-4 lg:gap-24">
          {vendors.map((v) => (
            <li
              key={v.name}
              className="flex h-200 flex-col justify-between bg-soft p-18 r-24 sm:h-260 lg:h-320 lg:p-36 lg:r-36"
            >
              <span className="flex items-start justify-between gap-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/svg/partners/${v.logo}.svg`}
                  alt=""
                  className={`w-auto max-w-full ${v.logo === "armo" ? "h-18 lg:h-30" : "h-32 lg:h-52"}`}
                />
                {v.note && <span className="t-nav hidden shrink-0 lg:block">{v.note}</span>}
              </span>
              <span>
                <span className="t-h4 block max-sm:fs-16">{v.name}</span>
                <span className="t-small mt-6 block text-muted lg:mt-8">{v.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section dark>
        <SectionHead
          dark
          title="С кем мы работаем"
          text="Крупнейшие операторы нефтегазовой отрасли Казахстана и национальные проекты."
        />
        <ul>
          {customers.map(([name, years, text]) => (
            <li
              key={name}
              className="flex flex-col gap-8 border-t border-line-dark py-24 lg:flex-row lg:items-center lg:gap-48 lg:py-40"
            >
              <h3 className="t-h3l lg:w-760 lg:shrink-0">{name}</h3>
              <p className="t-small text-sky lg:w-220 lg:shrink-0">{years}</p>
              <p className="t-body text-sky">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="flex flex-col gap-28 lg:flex-row lg:items-center lg:gap-80">
          <Photo
            src="/img/partnership.webp"
            sizes="(min-width: 1024px) 74vw, 92vw"
            className="h-260 r-28 sm:h-420 lg:h-620 lg:w-860 lg:shrink-0 lg:r-36"
          />
          <div>
            <h2 className="t-h2 lg:w-780">Станьте поставщиком или субподрядчиком</h2>
            <p className="t-body mt-20 text-muted lg:mt-32 lg:w-640">
              Ищем производителей оборудования и субподрядные организации с опытом работы на объектах
              нефтегазового сектора. Расскажите о компании, мы ответим в течение пяти рабочих дней.
            </p>
            <div className="mt-28 flex flex-wrap gap-12 lg:mt-40">
              <ButtonLink href="/contacts#form" tone="navy">
                Отправить предложение
              </ButtonLink>
              <ButtonLink href="/suppliers" tone="light">
                Требования к поставщикам
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </Page>
  );
}
