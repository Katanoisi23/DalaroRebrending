import type { Metadata } from "next";
import { LinkGrid, Page, PageTitle, Photo, Section, SectionHead, Stats, Timeline } from "@/components/page";

export const metadata: Metadata = {
  title: "О компании",
  description:
    "ТОО «Даларо / Оверсиз / Лимитед» с 1998 года проектирует, строит и запускает инженерные системы для нефтегазовых и промышленных объектов Казахстана.",
};

export default function AboutPage() {
  return (
    <Page active="О компании">
      <Section className="pb-40 pt-120 lg:pt-180">
        <PageTitle
          crumbs={[["О компании"]]}
          title="О компании"
          text="ТОО «Даларо /Оверсиз/ Лимитед» с 1998 года проектирует, строит и запускает инженерные системы для нефтегазовых и промышленных объектов Казахстана."
        />
        <div className="mt-40 grid grid-cols-2 gap-12 lg:mt-80 lg:grid-cols-[420fr_848fr_420fr] lg:gap-24">
          <Photo
            src="/img/engineer.webp"
            alt="Инженер Dalaro у системы контроля доступа"
            sizes="(min-width: 1024px) 40vw, 46vw"
            className="h-220 r-28 sm:h-360 lg:h-520 lg:r-36"
            preload
          />
          <Photo
            src="/img/svc-construction.webp"
            alt="Монтажники на строительной площадке"
            sizes="(min-width: 1024px) 45vw, 92vw"
            className="h-240 r-28 max-lg:order-first max-lg:col-span-2 sm:h-420 lg:h-520 lg:r-36"
            preload
          />
          <Photo
            src="/img/installer.webp"
            alt="Монтаж камеры видеонаблюдения"
            sizes="(min-width: 1024px) 40vw, 46vw"
            className="h-220 r-28 sm:h-360 lg:h-520 lg:r-36"
            preload
          />
        </div>
      </Section>

      <Section className="pb-44 pt-56 lg:pb-72 lg:pt-104">
        <div className="flex flex-col gap-24 lg:flex-row lg:justify-between">
          <h2 className="t-h2 lg:w-900">Инженерные системы там, где ошибка недопустима</h2>
          <div className="t-body flex flex-col gap-16 text-muted lg:w-646 lg:gap-24 lg:pt-44">
            <p>
              Компания работает в электроснабжении, пожарной и газовой сигнализации, пожаротушении,
              видеонаблюдении и контроле доступа. Более 20 лет мы выполняем проекты высокой сложности
              для «Тенгизшевройл».
            </p>
            <p>
              Мы ведём объект от изысканий и проекта до поставки оборудования, монтажа, пусконаладки и
              сервиса. Заказчику не нужно собирать подрядчиков по частям.
            </p>
          </div>
        </div>
      </Section>

      <Section className="pb-72 pt-44 lg:pb-144 lg:pt-72">
        <Stats
          items={[
            ["Год основания", "1998", "Работаем на рынке Казахстана с 1998 года"],
            ["Команда", "900+", "Инженеров и технических специалистов в штате"],
            ["ЭКСПО-2017", "41 км", "Кабельных линий 3×630 мм² проложено как генподрядчик"],
            ["Направления", "7", "От проектирования до пусконаладки и сервиса"],
          ]}
        />
      </Section>

      <Section dark>
        <SectionHead
          dark
          title="Путь компании"
          text="Ключевые заказчики и проекты, на которых мы выросли в подрядчика полного цикла."
        />
        <Timeline
          rows={[
            ["1998", "Основание и первый контракт с ТШО", "«Тенгизшевройл» — наш заказчик с 1998 года и по сегодняшний день."],
            ["2008", "WorleyParsons Kazakhstan", "Инженерные и монтажные работы по проектам компании в 2008–2013 годах."],
            ["2008", "Морские платформы Schlumberger", "Работы на морских объектах в 2008–2012 годах."],
            ["2010", "Agip KCO и КТК", "Agip KCO в 2010–2012 годах. С 2010 года с Каспийским трубопроводным консорциумом — около 13 локальных проектов."],
            ["2014", "Генподряд ЭКСПО-2017", "Генеральный подрядчик национальной компании «ЭКСПО-2017»: более 41 км кабельных линий 3×630 мм²."],
            ["2023", "Столовая на участке №1, Тенгиз", "Ввод объекта в эксплуатацию на месторождении Тенгиз."],
          ]}
        />
      </Section>

      <Section>
        <SectionHead
          title="Документы и принципы"
          text="Всё, что заказчик проверяет перед тендером, собрано в одном месте."
        />
        <LinkGrid
          items={[
            { href: "/principles", title: "Принципы компании", text: "Этика, качество, экология, охрана труда и антикоррупция" },
            { href: "/licenses", title: "Лицензии", text: "Разрешения на проектные, строительные и монтажные работы" },
            { href: "/certificates", title: "Сертификаты", text: "ISO 9001, ISO 14001 и отраслевые сертификаты" },
            { href: "/awards", title: "Награды", text: "Благодарности заказчиков и отраслевые награды" },
            { href: "/partners", title: "Партнёры", text: "ABB, Eaton, Phoenix Contact, AXIS и другие поставщики" },
            { href: "/news", title: "Новости", text: "Жизнь компании, объекты и события" },
          ]}
        />
      </Section>
    </Page>
  );
}
