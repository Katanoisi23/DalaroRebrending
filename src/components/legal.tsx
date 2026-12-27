import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs, Page, Section } from "./page";
import { SideNav } from "./side-nav";

export type LegalSection = { id: string; title: string; content: ReactNode };

export function LegalPage({
  title,
  text,
  current,
  sections,
  actions,
}: {
  title: string;
  text: string;
  current: "/privacy" | "/cookies";
  sections: LegalSection[];
  actions?: ReactNode;
}) {
  const tabs = [
    ["/privacy", "Конфиденциальность"],
    ["/cookies", "Cookie"],
  ];
  return (
    <Page>
      <Section className="pb-24 pt-116 lg:pb-64 lg:pt-172">
        <Breadcrumbs items={[[title]]} />
        <div className="mt-20 flex flex-col gap-20 lg:mt-32 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="t-display hyphens-manual max-sm:fs-32 lg:w-900">{title}</h1>
          <p className="t-body text-muted lg:w-520">{text}</p>
        </div>
        <div className="mt-32 flex flex-wrap items-center justify-between gap-12 border-t border-line-light pt-20 lg:mt-72 lg:pt-24">
          <nav aria-label="Документы" className="t-body flex gap-24 lg:gap-32">
            {tabs.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                aria-current={href === current ? "page" : undefined}
                className={href === current ? "underline decoration-1 underline-offset-4" : "text-muted hover:text-navy"}
              >
                {label}
              </Link>
            ))}
          </nav>
          <p className="t-small text-muted">Редакция от 19.12.2026</p>
        </div>
      </Section>
      <Section className="flex flex-col gap-40 pb-48 pt-24 lg:flex-row lg:items-start lg:justify-between lg:pb-72 lg:pt-80">
        <div className="lg:sticky lg:top-120 lg:w-420 lg:shrink-0">
          <p className="t-small mb-12 text-muted lg:mb-8">Содержание</p>
          <SideNav label="Содержание" items={sections.map(({ id, title }) => ({ id, title }))} />
        </div>
        <div className="flex flex-col gap-40 lg:w-1080 lg:gap-64">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-100">
              <h2 className="t-h3">{s.title}</h2>
              <div className="t-text mt-14 flex flex-col gap-14 text-muted lg:mt-20 lg:gap-20">{s.content}</div>
            </section>
          ))}
          {actions}
        </div>
      </Section>
    </Page>
  );
}
