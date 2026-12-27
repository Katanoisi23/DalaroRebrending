import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/cards";
import { Cta, Page, PageTitle, Photo, Section, SectionHead } from "@/components/page";
import { Arrow, ButtonLink } from "@/components/ui";
import { otherProjects, projectPages } from "@/content/projects";
import { servicePages } from "@/content/services";

export function generateStaticParams() {
  return projectPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projectPages.find((x) => x.slug === slug);
  return { title: p?.title, description: p?.lead };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = projectPages.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <Page tone="dark" active="Проекты">
      <section className="relative flex flex-col justify-end text-cloud lg:h-1000">
        <div className="absolute inset-x-0 bottom-120 top-0 overflow-hidden bg-ink lg:bottom-auto lg:h-916">
          <Image src={p.image} alt="" fill preload sizes="100vw" className="object-cover" />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_bottom,#061221d1,#06122133_22%,#06122133_42%,#061221b3_66%,#061221eb_85%,#061221eb)]"
          />
        </div>
        <div className="relative px-20 pt-300 sm:pt-380 lg:px-92 lg:pt-0">
          <PageTitle tone="dark" crumbs={[["Проекты", "/projects"], [p.title]]} title={p.title} text={p.lead} />
          <dl className="mt-32 grid grid-cols-2 bg-white text-navy r-28 lg:mt-56 lg:grid-cols-4 lg:r-36">
            {p.facts.map(([label, value], i) => (
              <div
                key={label}
                className={`border-line-light p-16 lg:p-36 ${i % 2 ? "border-l" : ""} ${i > 1 ? "max-lg:border-t" : ""} ${i === 2 ? "lg:border-l" : ""}`}
              >
                <dt className="t-small text-muted">{label}</dt>
                <dd className="t-h4 mt-8 max-sm:fs-15 lg:mt-14">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Section className="py-72 lg:py-144">
        <SectionHead title={p.aboutTitle} titleClass="lg:w-1000" />
        <div className="grid gap-28 lg:grid-cols-3 lg:gap-48">
          {[
            ["Задача", p.task],
            ["Решение", p.solution],
            ["Результат", p.result],
          ].map(([title, text]) => (
            <div key={title} className="border-t border-line-light pt-20 lg:pt-32">
              <h3 className="t-small text-muted">{title}</h3>
              <p className="t-text mt-12 lg:mt-24">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section dark>
        <SectionHead
          dark
          title={p.worksTitle}
          text="Каждое направление — отдельная услуга Dalaro. Нажмите, чтобы узнать подробнее."
          textClass="lg:w-460"
        />
        <ul>
          {p.works.map((w) => (
            <li key={w.title} className="border-t border-line-dark">
              <Link
                href={`/services/${w.service}`}
                className="group flex flex-col gap-10 py-24 lg:flex-row lg:items-center lg:gap-48 lg:py-36"
              >
                <span className="t-h3 lg:w-640 lg:shrink-0">{w.title}</span>
                <span className="t-body text-sky lg:flex-1">{w.text}</span>
                <span className="t-small flex items-center gap-16 text-sky">
                  {servicePages.find((s) => s.slug === w.service)!.title}
                  <Arrow className="m-4 text-cloud transition-transform group-hover:translate-x-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {p.gallery && (
        <Section>
          <SectionHead title="Как это выглядит на месте" />
          <div className="grid gap-12 lg:grid-cols-[1032fr_680fr] lg:gap-24">
            {p.gallery.map((g) => (
              <Photo
                key={g.src}
                {...g}
                sizes="(min-width: 1024px) 74vw, 92vw"
                className="h-260 r-28 sm:h-420 lg:h-620 lg:r-36"
              />
            ))}
          </div>
        </Section>
      )}

      <Section className={p.gallery ? "py-48 lg:py-72" : undefined}>
        <SectionHead
          title="Другие проекты"
          action={
            <ButtonLink href="/projects" tone="light" className="self-start lg:self-auto">
              Все проекты
            </ButtonLink>
          }
        />
        <div className="grid gap-x-24 gap-y-40 lg:grid-cols-3">
          {otherProjects(p.slug).map((x) => (
            <ProjectCard key={x.slug} project={x} />
          ))}
        </div>
      </Section>
      <Cta
        title="Есть похожий объект?"
        text="Расскажите о задаче, и мы предложим решение с учётом опыта на похожих проектах."
        href="/contacts#form"
        button="Обсудить проект"
      />
    </Page>
  );
}
