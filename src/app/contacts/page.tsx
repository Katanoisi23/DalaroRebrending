import type { Metadata } from "next";
import { ContactsMap } from "@/components/contacts-map";
import { Consent, FileField, Input, RequestForm, Select, Submit, Textarea } from "@/components/form";
import { Breadcrumbs, Page, Section } from "@/components/page";
import { servicePages } from "@/content/services";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Главный офис в Атырау, производственная площадка на Тенгизе. Телефон +7 (7122) 30-94-31, почта info@dalaro.kz.",
};

const offices = [
  ["47.12°N · 51.88°E", "Атырау · главный офис", "Северная промзона, 37"],
  ["46.15°N · 53.38°E", "Тенгиз · производство", "Месторождение Тенгиз, Атырауская область"],
];

const pill = "t-nav rounded-full border border-line-light px-14 py-8";

export default function ContactsPage() {
  return (
    <Page tone="dark" active="Контакты">
      <section className="relative overflow-hidden bg-ink px-20 pb-24 pt-116 text-cloud [--m:calc(100vw/1300)] lg:h-1080 lg:p-0 lg:[--m:var(--spacing)]">
        <ContactsMap className="absolute! inset-0 top-210 hidden lg:block" />
        <div className="relative lg:pointer-events-none lg:absolute lg:left-92 lg:top-172 lg:[&_a]:pointer-events-auto">
          <Breadcrumbs tone="dark" items={[["Контакты"]]} />
          <h1 className="t-h1 mt-20 lg:mt-28">Контакты</h1>
        </div>
        <p className="t-lead relative mt-20 text-sky lg:absolute lg:left-1208 lg:top-222 lg:mt-0 lg:w-620">
          Расскажите о задаче и объекте. Инженер свяжется с вами в течение рабочего дня.
        </p>
        <ContactsMap className="relative -mx-20 h-[calc(var(--m)*900)] lg:hidden" />
        <div className="relative grid gap-12 sm:grid-cols-2 lg:absolute lg:left-1004 lg:top-838 lg:w-824 lg:gap-24">
          {offices.map(([coords, title, address]) => (
            <div key={title} className="bg-[#080b0ee0] p-24 r-24 max-lg:border max-lg:border-line-dark lg:h-189 lg:p-28">
              <p className="t-small text-sky">{coords}</p>
              <p className="t-h4 mt-10 lg:mt-14">{title}</p>
              <p className="t-body mt-10 text-sky lg:mt-14">{address}</p>
            </div>
          ))}
        </div>
      </section>

      <Section className="flex flex-col gap-48 pb-48 pt-72 lg:flex-row lg:items-start lg:justify-between lg:pb-72 lg:pt-144">
        <div className="flex flex-col gap-32 lg:w-720 lg:gap-48">
          <h2 className="t-h2">Мы на связи</h2>
          <div className="border-t border-line-light pt-24 lg:pt-32">
            <p className="t-small text-muted">Атырау · главный офис</p>
            <a href="tel:+77122309431" className="t-h3l mt-10 inline-block hover:text-blue lg:mt-14">
              +7 (7122) 30-94-31
            </a>
            <p className="t-body mt-10 flex flex-wrap gap-x-24 text-muted lg:mt-14">
              <span>г. Атырау, Северная промзона, 37</span>
              <span>Пн–Пт, 09:00–18:00</span>
            </p>
          </div>
          <div className="border-t border-line-light pt-24 lg:pt-32">
            <p className="t-small text-muted">Тенгиз · производственная площадка</p>
            <a href="tel:+77123023571" className="t-h3l mt-10 inline-block hover:text-blue lg:mt-14">
              +7 (712) 302-35-71
            </a>
            <p className="t-body mt-10 flex flex-wrap gap-x-24 text-muted lg:mt-14">
              <span>Месторождение Тенгиз</span>
              <span>Смены круглосуточно</span>
            </p>
          </div>
          <div className="border-t border-line-light pt-24 lg:pt-32">
            <p className="t-small text-muted">Почта и мессенджеры</p>
            <a href="mailto:info@dalaro.kz" className="t-h3l mt-10 inline-block hover:text-blue lg:mt-14">
              info@dalaro.kz
            </a>
            <p className="mt-16 flex flex-wrap gap-10 lg:mt-22">
              <a href="https://wa.me/79658769898" className={`${pill} hover:border-navy`}>
                WhatsApp&ensp;+7 (965) 876 98 98
              </a>
              {/* TODO: в макете нет адреса Telegram */}
              <span className={pill}>Telegram</span>
            </p>
          </div>
        </div>

        <RequestForm
          id="form"
          kind="request"
          success={{
            title: "Заявка отправлена",
            text: "Спасибо! Инженер свяжется с вами в течение рабочего дня. Номер заявки придёт на почту.",
          }}
          className="flex scroll-mt-20 flex-col gap-20 bg-soft px-20 py-32 r-28 lg:w-920 lg:gap-28 lg:p-48 lg:r-36"
        >
          <div>
            <h2 className="t-h3">Оставить заявку</h2>
            <p className="t-small mt-12 text-muted">
              Поля со звёздочкой обязательны. Ответим в течение рабочего дня.
            </p>
          </div>
          <div className="grid gap-20 sm:grid-cols-2 lg:gap-24">
            <Input name="name" label="Имя" required error="Укажите имя" placeholder="Как к вам обращаться" autoComplete="name" />
            <Input name="company" label="Компания" placeholder="Название организации" autoComplete="organization" />
            <Input name="phone" type="tel" label="Телефон" required error="Укажите телефон, чтобы мы могли перезвонить" placeholder="+7 (___) ___-__-__" autoComplete="tel" />
            <Input name="email" type="email" label="Email" placeholder="name@company.kz" autoComplete="email" />
          </div>
          <Select name="service" label="Направление работ" placeholder="Выберите направление" options={servicePages.map((s) => s.title)} />
          <Textarea name="message" label="Задача" placeholder="Опишите объект, объём работ и сроки" />
          <FileField
            name="file"
            title="Прикрепить ТЗ, чертежи или спецификацию"
            note="PDF, DWG, XLSX до 20 МБ"
            accept=".pdf,.dwg,.xls,.xlsx,.doc,.docx"
            maxMb={20}
            className="gap-14 px-20 py-16 r-24 lg:gap-16"
            titleClass="t-body"
            // eslint-disable-next-line @next/next/no-img-element
            icon={<img src="/svg/clip.svg" alt="" className="size-22 shrink-0" />}
          />
          <Consent>
            Соглашаюсь на обработку персональных данных по{" "}
            <a href="/privacy" target="_blank" className="hover:text-blue">
              Политике конфиденциальности
            </a>
          </Consent>
          <div className="flex flex-col items-start gap-16 sm:flex-row sm:items-center sm:justify-between">
            <Submit>Отправить заявку</Submit>
            <p className="t-small text-muted">
              Или позвоните&ensp;
              <a href="tel:+77122309431" className="whitespace-nowrap hover:text-blue">
                +7 (7122) 30-94-31
              </a>
            </p>
          </div>
        </RequestForm>
      </Section>
    </Page>
  );
}
