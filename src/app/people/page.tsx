import type { Metadata } from "next";
import { Breadcrumbs, Cta, LinkRow, Page, Photo, Section, SectionHead } from "@/components/page";

export const metadata: Metadata = {
  title: "Люди компании",
  description: "Больше 900 инженеров, монтажников и наладчиков. Здесь те, кого компания отметила за работу.",
};

/** Заглушка портрета из макета. TODO: заменить на фотографии сотрудников. */
function Portrait({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 560 520"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Фото появится позже"
      className={`block w-full bg-[linear-gradient(to_bottom,#dce9f5,#b6cfe7)] ${className}`}
      fill="#f8fafc"
    >
      <circle cx="280" cy="203" r="78" />
      <circle cx="280" cy="515" r="192.4" />
    </svg>
  );
}

export default function PeoplePage() {
  return (
    <Page active="О компании">
      <Section className="pt-116 lg:pt-172">
        <div className="flex flex-col lg:items-center lg:text-center">
          <Breadcrumbs items={[["О компании", "/about"], ["Люди"]]} />
          <h1 className="t-h1 mt-20 lg:mt-32">Люди компании</h1>
          <p className="t-lead mt-20 text-muted lg:mt-32 lg:w-720">
            Больше 900 инженеров, монтажников и наладчиков. Здесь те, кого компания отметила за работу.
          </p>
        </div>
        <div className="mt-40 grid grid-cols-2 items-end gap-12 lg:mt-72 lg:grid-cols-4 lg:gap-24">
          {["career", "electrician", "engineer-pnr", "installer"].map((src, i) => (
            <Photo
              key={src}
              src={`/img/${src}.webp`}
              sizes="(min-width: 1024px) 38vw, 60vw"
              className={`h-220 r-20 sm:h-360 lg:r-28 ${i === 1 || i === 2 ? "lg:h-480" : "lg:h-360"}`}
              preload
            />
          ))}
        </div>
      </Section>

      <Section className="py-72 lg:py-144">
        <SectionHead
          title="Главная награда внутри компании"
          titleClass="lg:w-980"
          text="Награду получает один сотрудник по итогам года."
          textClass="lg:w-480"
        />
        {/* TODO: имя, должность, фото и история лауреата */}
        <div className="flex flex-col gap-24 bg-soft p-16 r-28 lg:flex-row lg:items-center lg:gap-64 lg:p-40 lg:r-36">
          <Portrait className="h-300 shrink-0 r-20 lg:h-520 lg:w-560! lg:r-28" />
          <div className="p-8 lg:p-0">
            <p className="t-small text-muted">Человек года</p>
            <p className="t-h2 mt-12 lg:mt-28">Имя Фамилия</p>
            <p className="t-lead mt-12 text-muted lg:mt-28">Должность, участок</p>
            <p className="t-body mt-16 lg:mt-28 lg:w-720">
              Два-три предложения: на каком объекте работал человек, что сделал и почему выбрали именно
              его.
            </p>
          </div>
        </div>
      </Section>

      <Section dark>
        <SectionHead
          dark
          title="Заслуженный работник Даларо"
          titleClass="lg:w-980"
          text="Звание получают сотрудники, которые много лет работают на объектах компании."
          textClass="lg:w-480"
        />
        <ul className="grid grid-cols-2 gap-x-12 gap-y-28 lg:grid-cols-4 lg:gap-24">
          {[1, 2, 3, 4].map((n) => (
            <li key={n}>
              <Portrait className="h-180 r-20 sm:h-360 lg:h-440 lg:r-28" />
              <p className="t-h4 mt-14 lg:mt-20">Имя Фамилия</p>
              <p className="t-body mt-6 text-sky lg:mt-20">Должность · год награждения</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHead title="Награды по годам" />
        <LinkRow
          href="/news/luchshie-sotrudniki-2019"
          title="Лучшие сотрудники 2019 года"
          text="Инженеры и рабочие, которые отличились на объектах"
        />
        <LinkRow
          href="/news/predprinimatel-goda-2019"
          title="Предприниматель года"
          text="Отметка Палаты предпринимателей по итогам года"
        />
        <LinkRow
          href="/awards"
          title="Награда от ТОО «Тенгизшевройл»"
          text="Благодарность команде Dalaro за работу на Тенгизе"
        />
      </Section>
      <Cta
        title="Хотите работать с нами?"
        text="Сейчас открыты 4 вакансии в Атырау, на Тенгизе и вахтой по Казахстану."
        href="/vacancies"
        button="Смотреть вакансии"
      />
    </Page>
  );
}
