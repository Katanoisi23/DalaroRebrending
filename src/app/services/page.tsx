import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, Page, Photo, Section, SectionHead } from "@/components/page";
import { Arrow } from "@/components/ui";
import { servicePages } from "@/content/services";

export const metadata: Metadata = {
  title: "Услуги",
  description:
    "Семь направлений одной командой: электроснабжение, пусконаладка, строительно-монтажные работы, СКУД, видеонаблюдение, пожарная безопасность и проектирование.",
};

const stages = [
  ["Изыскания", "Обследуем объект и собираем исходные данные"],
  ["Проект", "Готовим рабочую и техническую документацию"],
  ["Поставка", "Подбираем оборудование у ABB, Eaton, Phoenix Contact"],
  ["Монтаж", "Строительно-монтажные работы на действующих объектах"],
  ["Пусконаладка", "Испытания, настройка и ввод в эксплуатацию"],
  ["Сервис", "Обслуживание и модернизация систем"],
];

export default function ServicesPage() {
  return (
    <Page active="Услуги">
      <Section className="pb-40 pt-120 lg:pt-180">
        <div className="flex flex-col gap-32 lg:flex-row lg:justify-between">
          <div>
            <Breadcrumbs items={[["Услуги"]]} />
            <h1 className="t-h1 mt-20 lg:mt-32">Услуги</h1>
            <p className="t-lead mt-20 text-muted lg:mt-32 lg:w-600">
              Семь направлений одной командой: от изысканий и проекта до монтажа, пусконаладки и сервиса
              на действующих объектах.
            </p>
          </div>
          <ul className="lg:w-856">
            {servicePages.map((s) => (
              <li key={s.slug} className="border-t border-line-light">
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex items-center justify-between gap-20 py-16 lg:py-20"
                >
                  <span className="t-h4 transition-colors group-hover:text-blue">{s.title}</span>
                  <Arrow className="size-24 transition-transform group-hover:translate-x-4 lg:size-32" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="pb-72 pt-56 lg:pb-144 lg:pt-104">
        <SectionHead
          title="Полный цикл инженерных работ"
          text="Каждое направление ведёт отдельная команда с допусками и опытом работы на объектах ТШО, КТК и Agip KCO."
        />
        <div className="grid gap-x-24 gap-y-40 lg:grid-cols-6 lg:gap-y-88">
          {servicePages.map((s, i) => {
            const wide = i < 2 || i > 4;
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className={`group block ${wide ? "lg:col-span-3" : "lg:col-span-2"}`}
              >
                <Photo
                  src={s.image}
                  sizes={wide ? "(min-width: 1024px) 45vw, 92vw" : "(min-width: 1024px) 34vw, 92vw"}
                  className="h-240 r-28 sm:h-360 lg:h-440 lg:r-36"
                />
                <span className="mt-20 flex items-start justify-between gap-20 lg:mt-28 lg:gap-32">
                  <span>
                    <span className="t-h3 block">{s.cardTitle}</span>
                    <span className="t-small mt-10 block text-muted lg:mt-14">{s.summary}</span>
                  </span>
                  <Arrow className="m-4 transition-transform group-hover:translate-x-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section dark>
        <SectionHead
          dark
          title="Один подрядчик на весь цикл"
          text="Заказчик получает одну зону ответственности и один график, без стыков между подрядчиками."
        />
        <ol className="grid grid-cols-2 gap-y-28 lg:grid-cols-6">
          {stages.map(([title, text]) => (
            <li key={title} className="border-t border-line-dark pr-16 pt-20 lg:pr-20 lg:pt-28">
              <h3 className="t-h4">{title}</h3>
              <p className="t-small mt-10 text-sky lg:mt-20">{text}</p>
            </li>
          ))}
        </ol>
      </Section>
    </Page>
  );
}
