import type { Metadata } from "next";
import Link from "next/link";
import { Page, PageTitle, Photo, PlainTags, Section, SectionHead, Stats } from "@/components/page";
import { ProjectsByIndustry, ProjectStrip } from "@/components/projects-explorer";
import { Arrow, buttonClass } from "@/components/ui";

export const metadata: Metadata = {
  title: "Проекты",
  description:
    "Объекты для операторов нефтегазовой отрасли и национальных проектов Казахстана с 1998 года.",
};

const facts = [
  ["Заказчик", "ТОО «Тенгизшевройл»"],
  ["Сотрудничество", "с 1998 года"],
  ["Регион", "Тенгиз, Атырауская обл."],
  ["Направления", "5 инженерных систем"],
];

export default function ProjectsPage() {
  return (
    <Page active="Проекты">
      <Section className="pb-48 pt-116 lg:pb-72 lg:pt-164">
        <PageTitle
          crumbs={[["Проекты"]]}
          title="Проекты"
          text="Объекты для операторов нефтегазовой отрасли и национальных проектов Казахстана с 1998 года."
        />
        <div className="mt-32 lg:mt-64">
          <ProjectStrip />
        </div>
      </Section>

      <Section dark>
        <SectionHead
          dark
          titleClass="lg:w-1000"
          title="Тенгиз: 25+ лет на одном из крупнейших месторождений мира"
          text="Обслуживаем электрохозяйство и системы безопасности Тенгизшевройл с 1998 года — от подстанций до контроля доступа."
        />
        <Link
          href="/projects/tengizchevroil"
          className="group relative flex h-480 flex-col items-start justify-end gap-24 overflow-hidden p-24 r-28 sm:h-560 lg:h-800 lg:flex-row lg:items-end lg:justify-between lg:p-48 lg:r-36"
        >
          <Photo src="/img/prj-tengiz.webp" sizes="91vw" className="absolute! inset-0" />
          <span
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_bottom,#061a2d33,#061a2d00_45%,#061a2de6)]"
          />
          <span className="relative block">
            <span className="t-figure block">Тенгизшевройл</span>
            <span className="t-body mt-12 block lg:mt-24 lg:w-720">
              Техническое обслуживание электрооборудования, подстанций и систем безопасности на объектах
              ТШО.
            </span>
          </span>
          <span className={`${buttonClass("white")} relative`}>
            Смотреть кейс
            <Arrow className="transition-transform group-hover:translate-x-4" />
          </span>
        </Link>
        <dl className="mt-32 grid grid-cols-2 gap-x-16 gap-y-24 lg:mt-56 lg:grid-cols-4 lg:gap-24">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="t-small text-sky">{label}</dt>
              <dd className="t-h4 mt-8 lg:mt-14">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-32 flex flex-col gap-14 lg:mt-64 lg:flex-row lg:gap-40">
          <p className="t-small text-sky lg:w-260 lg:shrink-0">Работы на объекте</p>
          <PlainTags
            items={[
              "Техническое обслуживание электрооборудования",
              "Подстанции 110/10 кВ и 10/0,66 кВ",
              "Системы управления электроснабжением PMS",
              "Противопожарные системы",
              "IP-видеонаблюдение, связь и контроль доступа",
            ]}
          />
        </div>
      </Section>

      <ProjectsByIndustry />

      <Section className="py-48 lg:py-72">
        <SectionHead title="Объём, который говорит сам за себя" />
        <Stats
          items={[
            ["ТШО", "с 1998", "Заказчик с первого года работы компании"],
            ["КТК", "13", "Локальных проектов с 2010 года"],
            ["ЭКСПО-2017", "41 км", "Кабельных линий 3×630 мм² как генподрядчик"],
            ["Заказчики", "6", "Крупных операторов и национальных компаний"],
          ]}
        />
      </Section>
    </Page>
  );
}
