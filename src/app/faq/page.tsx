import type { Metadata } from "next";
import { Input, RequestForm, Select, Submit, Textarea } from "@/components/form";
import { Breadcrumbs, Page, Section } from "@/components/page";
import { SideNav } from "@/components/side-nav";
import { faq } from "@/content/faq";

export const metadata: Metadata = {
  title: "Вопросы и ответы",
  description: "Коротко о том, что чаще всего спрашивают заказчики, поставщики и соискатели.",
};

const topics = faq.map(({ id, title }) => ({ id, title }));

export default function FaqPage() {
  return (
    <Page active="О компании">
      <Section className="pt-120 lg:pt-180">
        <Breadcrumbs items={[["О компании", "/about"], ["Вопросы и ответы"]]} />
        <h1 className="t-h1 mt-20 lg:mt-32">Вопросы и ответы</h1>
        <p className="t-lead mt-20 text-muted lg:mt-32 lg:w-720">
          Коротко о том, что чаще всего спрашивают заказчики, поставщики и соискатели.
        </p>
      </Section>

      <Section className="flex flex-col gap-40 pb-48 pt-48 lg:flex-row lg:items-start lg:justify-between lg:pb-72 lg:pt-144">
        <SideNav items={topics} label="Темы вопросов" large />
        <div className="flex flex-col gap-40 lg:w-1080 lg:gap-64">
          {faq.map((group, g) => (
            <section key={group.id} id={group.id} className="scroll-mt-100">
              <h2 className="t-small mb-16 text-muted lg:mb-24">{group.title}</h2>
              {group.items.map((item, i) => (
                <details
                  key={item.q}
                  open={g === 0 && i === 0}
                  className="group border-t border-line-light"
                >
                  <summary className="flex list-none items-center justify-between gap-20 py-20 lg:gap-40 lg:py-28 [&::-webkit-details-marker]:hidden">
                    <span className="t-h3 lg:w-940">{item.q}</span>
                    <span aria-hidden className="relative size-24 shrink-0 lg:size-40">
                      <span className="absolute left-1/2 top-1/2 h-2 w-20 -translate-1/2 bg-navy" />
                      <span className="absolute left-1/2 top-1/2 h-20 w-2 -translate-1/2 bg-navy transition-transform group-open:scale-y-0" />
                    </span>
                  </summary>
                  <p className="t-body -mt-6 pb-24 text-muted lg:-mt-8 lg:w-820 lg:pb-28">{item.a}</p>
                </details>
              ))}
            </section>
          ))}
        </div>
      </Section>

      <Section className="py-48 lg:py-72">
        <RequestForm
          kind="question"
          success={{ title: "Вопрос отправлен", text: "Спасибо! Ответим на почту в течение рабочего дня." }}
          className="flex flex-col gap-28 bg-soft px-20 py-32 r-28 lg:flex-row lg:justify-between lg:p-72 lg:r-36"
        >
          <div className="lg:w-520">
            <h2 className="t-h2">Не нашли ответ?</h2>
            <p className="t-body mt-16 text-muted lg:mt-28 lg:w-480">
              Напишите нам. Ответим на почту в течение рабочего дня.
            </p>
          </div>
          <div className="flex flex-col gap-20 lg:w-976 lg:gap-24">
            <div className="grid gap-20 lg:grid-cols-2 lg:gap-24">
              <Input name="name" label="Имя" required error="Укажите имя" placeholder="Как к вам обращаться" autoComplete="name" />
              <Input name="email" type="email" label="Email" required error="Укажите почту, чтобы мы могли ответить" placeholder="name@company.kz" autoComplete="email" />
            </div>
            <Select name="topic" label="Тема" placeholder="Выберите тему" options={topics.map((t) => t.title)} />
            <Textarea name="message" label="Вопрос" required error="Напишите вопрос" placeholder="Напишите ваш вопрос" />
            <div className="flex flex-col items-start gap-20 lg:flex-row lg:items-center lg:justify-between">
              <p className="t-body text-muted lg:w-480">
                Нажимая кнопку, вы соглашаетесь с{" "}
                <a href="/privacy" target="_blank" className="hover:text-blue">
                  политикой конфиденциальности
                </a>
                .
              </p>
              <Submit>Отправить вопрос</Submit>
            </div>
          </div>
        </RequestForm>
      </Section>
    </Page>
  );
}
