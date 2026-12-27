import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs, Cta, Page, PlainTags, Section, SectionHead, Stats } from "@/components/page";
import { VacanciesList } from "@/components/vacancies-list";
import { vacancyPages } from "@/content/vacancies";

export const metadata: Metadata = {
  title: "Вакансии",
  description: "Инженеры, электромонтажники и наладчики для объектов Атырауской области и Тенгиза.",
};

const benefits = [
  ["Стабильность", "Компания работает с 1998 года, заказчики — с нами десятилетиями. Официальное оформление и прозрачные условия."],
  ["Обучение и допуски", "Помогаем получить допуски и квалификацию для работы на объектах ТШО, оплачиваем аттестации."],
  ["Безопасность", "Каждый может остановить работу, если видит угрозу. Ноль травм как цель, СИЗ выдаём сами."],
  ["Рост внутри", "Наладчики становятся ведущими инженерами, а инженеры — руководителями проектов."],
];

export default function VacanciesPage() {
  return (
    <Page active="Вакансии">
      <Section className="pt-116 lg:pt-156">
        <div className="flex flex-col gap-32 lg:flex-row lg:justify-between">
          <div className="lg:pt-24">
            <Breadcrumbs items={[["Вакансии"]]} />
            <h1 className="t-h1 mt-20 lg:mt-32">Вакансии</h1>
            <p className="t-lead mt-20 text-muted lg:mt-32 lg:w-620">
              Инженеры, электромонтажники и наладчики для объектов Атырауской области и Тенгиза.
            </p>
          </div>
          <div className="relative flex h-340 items-end overflow-hidden p-12 r-28 sm:h-460 lg:h-600 lg:w-940 lg:p-24 lg:r-36">
            <Image
              src="/img/svc-pnr.webp"
              alt="Инженер Dalaro за настройкой щита"
              fill
              preload
              sizes="(min-width: 1024px) 49vw, 92vw"
              className="object-cover"
            />
            <p className="relative flex items-center gap-20 bg-white px-20 py-16 r-20 lg:gap-28 lg:py-24 lg:pl-32 lg:pr-36 lg:r-24">
              <span className="t-figure-m text-blue">{vacancyPages.length}</span>
              <span className="t-body w-220 lg:w-260">
                открытые вакансии: Атырау, Тенгиз и вахта по Казахстану
              </span>
            </p>
          </div>
        </div>
      </Section>

      <VacanciesList />

      <Section dark>
        <SectionHead
          dark
          title="Работа на объектах, которыми гордятся"
          text="Команда больше 900 человек и проекты для крупнейших операторов отрасли с 1998 года."
        />
        <div className="flex flex-col gap-16 lg:flex-row lg:gap-24">
          <div className="relative flex h-420 items-end overflow-hidden p-24 r-28 sm:h-560 lg:h-auto lg:w-680 lg:shrink-0 lg:p-32 lg:r-36">
            <Image src="/img/hse.webp" alt="" fill sizes="(min-width: 1024px) 80vw, 170vw" className="object-cover" />
            <span
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_bottom,#061a2d00_50%,#061a2de6)]"
            />
            <p className="relative lg:w-420">
              <span className="t-h2 block">900+</span>
              <span className="t-body mt-10 block">
                сотрудников на объектах в Атырауской области, Тенгизе и Астане
              </span>
            </p>
          </div>
          <div className="bg-[#1a1f24] px-24 py-8 r-28 lg:flex-1 lg:px-48 lg:py-16 lg:r-36">
            {benefits.map(([title, text], i) => (
              <div key={title} className={`py-24 lg:py-36 ${i ? "border-t border-line-dark" : ""}`}>
                <h3 className="t-h3">{title}</h3>
                <p className="t-body mt-10 text-sky lg:mt-12 lg:w-640">{text}</p>
              </div>
            ))}
            <div className="border-t border-line-dark py-24 lg:pb-32 lg:pt-36">
              <p className="t-small mb-14 text-sky lg:mb-18">Что входит в условия</p>
              <PlainTags
                items={[
                  "Официальное оформление",
                  "Вахта с проживанием",
                  "Спецодежда и СИЗ",
                  "Медосмотр за счёт компании",
                  "Оплачиваемое обучение",
                ]}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead title="Четыре шага до первой смены" />
        <Stats
          small
          items={[
            ["Шаг 1", "Отклик", "Кнопка «Откликнуться» на странице вакансии или резюме на почту"],
            ["Шаг 2", "Звонок HR", "Свяжемся в течение 3 рабочих дней, уточним опыт и допуски"],
            ["Шаг 3", "Собеседование", "Встреча с руководителем направления"],
            ["Шаг 4", "Оформление", "Медосмотр, инструктаж по ТБ и выход на объект"],
          ]}
        />
      </Section>
      <Cta
        title="Не нашли подходящую вакансию?"
        text="Пришлите резюме, и мы свяжемся, когда появится место по вашему профилю."
        href="/contacts#form"
        button="Отправить резюме"
      />
    </Page>
  );
}
