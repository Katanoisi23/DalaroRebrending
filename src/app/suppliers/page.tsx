import type { Metadata } from "next";
import { PolicyFiles } from "@/components/cards";
import { Breadcrumbs, Page, Photo, Section, SectionHead, Timeline } from "@/components/page";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Поставщикам",
  description:
    "Условия для производителей оборудования и субподрядных организаций, которые хотят работать с Dalaro.",
};

const requirements = [
  ["Разрешительные документы", "Лицензии, допуски и сертификаты на заявленные виды работ или оборудование."],
  ["Опыт на похожих объектах", "Выполненные проекты в нефтегазовом или промышленном секторе и отзывы заказчиков."],
  ["Качество и входной контроль", "Паспорта, протоколы испытаний и готовность к проверке партии на складе."],
  ["Охрана труда и экология", "Соблюдение политик Dalaro и требований заказчика на площадке."],
  ["Деловая этика", "Отсутствие конфликта интересов и согласие с антикоррупционной политикой."],
  ["Сроки и гарантия", "Реалистичный график поставки и гарантийные обязательства производителя."],
];

export default function SuppliersPage() {
  return (
    <Page active="О компании">
      <Section className="pb-40 pt-108 lg:pt-156">
        <div className="flex flex-col gap-32 lg:flex-row lg:gap-72">
          <Photo
            src="/img/partnership.webp"
            sizes="(min-width: 1024px) 71vw, 92vw"
            className="h-260 r-28 max-lg:order-last sm:h-420 lg:h-600 lg:w-760 lg:shrink-0 lg:r-36"
            preload
          />
          <div className="flex flex-col items-start justify-between gap-28 lg:pt-24">
            <div>
              <Breadcrumbs items={[["Партнёры", "/partners"], ["Поставщикам"]]} />
              <h1 className="t-h1 mt-20 lg:mt-32">Поставщикам</h1>
              <p className="t-lead mt-20 text-muted lg:mt-32 lg:w-700">
                Условия для производителей оборудования и субподрядных организаций, которые хотят работать
                с Dalaro.
              </p>
            </div>
            <ButtonLink href="/contacts#form" tone="navy">
              Отправить предложение
            </ButtonLink>
          </div>
        </div>
      </Section>
      <Section className="pb-72 pt-40 lg:pb-144 lg:pt-104">
        <SectionHead
          title="Что мы проверяем до договора"
          titleClass="lg:w-980"
          text="Полный список требований в политике МТО и ПР."
          textClass="lg:w-480"
        />
        <ul className="grid lg:grid-cols-2 lg:gap-x-48">
          {requirements.map(([title, text]) => (
            <li key={title} className="border-t border-line-light py-22 lg:h-172 lg:py-32">
              <h3 className="t-h3">{title}</h3>
              <p className="t-body mt-8 text-muted lg:mt-12 lg:w-640">{text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section dark>
        <SectionHead dark title="Как стать поставщиком" />
        <Timeline
          rows={[
            ["01", "Предложение", "Отправьте каталог или профиль компании через форму."],
            ["02", "Проверка", "Отдел снабжения изучит документы и опыт. Ответим в течение пяти рабочих дней."],
            ["03", "Согласование", "Обсудим условия, сроки и требования конкретного объекта."],
            ["04", "Договор и первая поставка", "Подписываем договор, проводим входной контроль первой партии."],
          ]}
        />
      </Section>
      <PolicyFiles />
    </Page>
  );
}
