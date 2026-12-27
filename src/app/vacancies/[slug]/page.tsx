import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VacancyCard } from "@/components/cards";
import { FileField, Input, RequestForm, Select, Submit, Textarea } from "@/components/form";
import { Breadcrumbs, Page, PlainTags, Section, SectionHead } from "@/components/page";
import { Arrow, ButtonLink } from "@/components/ui";
import { vacancyPages } from "@/content/vacancies";

export function generateStaticParams() {
  return vacancyPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/vacancies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const v = vacancyPages.find((x) => x.slug === slug);
  return { title: v?.title, description: v?.lead };
}

// TODO: в макете список городов не раскрыт — уточнить
const cities = ["Атырау", "Кульсары", "Астана", "Другой город"];

export default async function VacancyPage({ params }: PageProps<"/vacancies/[slug]">) {
  const { slug } = await params;
  const v = vacancyPages.find((x) => x.slug === slug);
  if (!v) notFound();

  const lists: [string, string[]][] = [
    ["Обязанности", v.duties],
    ["Требования", v.requirements],
    ["Мы предлагаем", v.offer],
  ];
  const facts = [
    ["Город", v.place],
    ["Занятость", v.type],
    ["Опыт", v.experience],
    ["Допуск", v.permit],
    ["Доход", "По итогам собеседования"],
  ];

  return (
    <Page active="Вакансии">
      <Section className="pt-108 lg:pt-136">
        <Breadcrumbs items={[["Вакансии", "/vacancies"], [v.title]]} />
        <div className="relative mt-24 flex min-h-520 flex-col items-start justify-end gap-28 overflow-hidden bg-[#06121f] p-24 text-cloud r-28 lg:mt-36 lg:h-620 lg:min-h-0 lg:flex-row lg:items-end lg:justify-between lg:p-48 lg:r-36">
          <div className="absolute inset-x-0 top-0 h-300 lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-930">
            <Image src={v.image} alt="" fill preload sizes="(min-width: 1024px) 49vw, 122vw" className="object-cover" />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_top,#06121f,#06121f33_60%,#06121f1a)] lg:bg-[linear-gradient(to_right,#06121f,#06121f33_45%,#06121f1a)]"
            />
          </div>
          <div className="relative">
            <PlainTags items={[v.place, v.type, `Опыт ${v.experience}`]} />
            <h1 className="t-figure mt-16 lg:mt-28 lg:w-900">{v.title}</h1>
            <p className="t-lead mt-16 lg:mt-28 lg:w-640">{v.lead}</p>
          </div>
          <ButtonLink href="#apply" className="relative">
            Откликнуться
          </ButtonLink>
        </div>
      </Section>

      <Section className="flex flex-col gap-40 pb-48 pt-56 lg:flex-row lg:items-start lg:gap-64 lg:pb-72 lg:pt-144">
        <div className="flex flex-col gap-32 lg:w-1048 lg:gap-64">
          <p className="t-text">{v.about}</p>
          {lists.map(([title, items]) => (
            <div
              key={title}
              className="flex flex-col gap-12 border-t border-line-light pt-28 lg:flex-row lg:gap-40 lg:pt-48"
            >
              <h2 className="t-h3 lg:w-300 lg:shrink-0">{title}</h2>
              <ul className="lg:w-640">
                {items.map((i) => (
                  <li key={i} className="t-body py-8 lg:py-14">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="lg:sticky lg:top-120 lg:w-624">
          <div className="bg-soft p-24 r-28 lg:p-40 lg:r-36">
            <h2 className="t-h3">{v.title}</h2>
            <dl className="mt-20 lg:mt-28">
              {facts.map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-16 border-t border-line-light py-14 lg:py-16">
                  <dt className="t-small text-muted">{label}</dt>
                  <dd className="t-body text-right">{value}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href="#apply" tone="navy" className="mt-14 w-full justify-between lg:mt-28">
              Откликнуться
            </ButtonLink>
            <p className="t-small mt-24 text-muted lg:mt-32">Отдел кадров</p>
            <p className="t-body mt-6 flex flex-wrap gap-x-10">
              <a href="tel:+77122309431" className="hover:text-blue">
                +7 (7122) 30-94-31
              </a>
              <span aria-hidden>·</span>
              <a href="mailto:hr@dalaro.kz" className="hover:text-blue">
                hr@dalaro.kz
              </a>
            </p>
          </div>
          <Link href="/vacancies" className="group t-button mt-24 inline-flex items-center gap-10 px-8">
            <Arrow className="rotate-180 transition-transform group-hover:-translate-x-4" />
            Все вакансии
          </Link>
        </div>
      </Section>

      <Section id="apply" className="scroll-mt-20 py-48 lg:py-72">
        <RequestForm
          kind="vacancy"
          success={{
            title: "Отклик отправлен",
            text: "Спасибо! HR изучит резюме и свяжется с вами в течение 3 рабочих дней.",
          }}
          className="flex flex-col gap-28 bg-soft px-20 py-32 r-28 lg:flex-row lg:justify-between lg:p-72 lg:r-36"
        >
          <input type="hidden" name="vacancy" value={v.title} />
          <div className="lg:w-520">
            <h2 className="t-h2">Откликнуться на вакансию</h2>
            <p className="t-body mt-16 text-muted lg:mt-28">
              Заполните форму и прикрепите резюме. HR свяжется с вами в течение 3 рабочих дней.
            </p>
          </div>
          <div className="flex flex-col gap-20 lg:w-976 lg:gap-24">
            <div className="grid gap-20 lg:grid-cols-2 lg:gap-24">
              <Input name="name" label="Имя и фамилия" required error="Укажите имя и фамилию" placeholder="Как к вам обращаться" autoComplete="name" />
              <Input name="phone" type="tel" label="Телефон" required error="Укажите телефон, чтобы мы могли перезвонить" placeholder="+7 (___) ___-__-__" autoComplete="tel" />
              <Input name="email" type="email" label="Email" placeholder="name@mail.kz" autoComplete="email" />
              <Select name="city" label="Город проживания" placeholder="Выберите город" options={cities} />
            </div>
            <FileField
              name="resume"
              title="Прикрепите резюме"
              note="PDF, DOC или DOCX до 10 МБ. Можно добавить копии удостоверений и допусков."
              accept=".pdf,.doc,.docx"
              maxMb={10}
              className="items-center gap-16 p-18 r-20 lg:gap-20 lg:px-32 lg:py-26"
              titleClass="t-h4"
              icon={
                <span aria-hidden className="flex size-52 shrink-0 items-center justify-center rounded-full bg-navy">
                  <svg viewBox="0 0 18 18" stroke="#f8fafc" strokeWidth="1.8" className="size-18">
                    <path d="M9 2v14M2 9h14" />
                  </svg>
                </span>
              }
            />
            <Textarea name="message" label="Сопроводительное письмо" placeholder="Коротко о вашем опыте на промышленных объектах" />
            <div className="flex flex-col items-start gap-20 lg:flex-row lg:items-center lg:justify-between lg:gap-32">
              <p className="t-small text-muted lg:w-560">
                Нажимая «Отправить отклик», вы соглашаетесь с{" "}
                <a href="/privacy" target="_blank" className="hover:text-blue">
                  политикой конфиденциальности
                </a>{" "}
                и обработкой персональных данных.
              </p>
              <Submit>Отправить отклик</Submit>
            </div>
          </div>
        </RequestForm>
      </Section>

      <Section className="py-48 lg:py-72">
        <SectionHead
          title="Другие вакансии"
          action={
            <ButtonLink href="/vacancies" tone="light" className="self-start lg:self-auto">
              Все вакансии
            </ButtonLink>
          }
        />
        <div className="grid gap-16 lg:grid-cols-3 lg:gap-24">
          {vacancyPages
            .filter((x) => x !== v)
            .map((x) => (
              <VacancyCard key={x.slug} vacancy={x} short />
            ))}
        </div>
      </Section>
    </Page>
  );
}
