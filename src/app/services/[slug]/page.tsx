import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, LinkGrid, Page, Photo, Section, SectionHead, Timeline } from "@/components/page";
import { Arrow, ButtonLink, DownloadButton } from "@/components/ui";
import { servicePages } from "@/content/services";
import { projects } from "@/lib/data";

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = servicePages.find((x) => x.slug === slug);
  return { title: s?.title, description: s?.lead };
}

// «Где мы это делали» в макете одинаков для всех направлений
const examples = ["ktk", "expo-2017", "worleyparsons"].map((s) => projects.find((p) => p.slug === s)!);

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const index = servicePages.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const s = servicePages[index];
  const total = servicePages.length;
  const near = (step: number) => servicePages[(index + step + total) % total];
  const two = (n: number) => String(n).padStart(2, "0");

  return (
    <Page tone="dark" active="Услуги">
      <section className="relative flex flex-col overflow-hidden bg-ink text-cloud lg:h-880 lg:justify-end">
        <div className="relative h-380 sm:h-520 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-920">
          <Image src={s.image} alt="" fill preload sizes="(min-width: 1024px) 69vw, 100vw" className="object-cover" />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_bottom,#0f1417d1,#0f14171a_28%,#0f141700_70%,#0f1417b3)] max-lg:bg-[linear-gradient(to_bottom,#0f1417d1,#0f141726_35%,#0f141700_60%,#101417)]"
          />
        </div>
        <div className="relative px-20 pb-32 lg:absolute lg:inset-x-0 lg:top-264 lg:px-92 lg:pb-0">
          <Breadcrumbs tone="dark" items={[["Услуги", "/services"], [s.crumb]]} />
          <h1 className="t-display mt-20 max-sm:fs-34 lg:mt-36 lg:w-850">
            {/* мягкий перенос: слово не помещается в узкий экран */}
            {s.title.replace("электрооборудование", "электро\u00adоборудование")}
          </h1>
          <p className="t-lead mt-20 text-sky lg:mt-36 lg:w-640">{s.lead}</p>
        </div>
        <nav
          aria-label="Соседние направления"
          className="t-small relative flex items-center gap-12 px-20 pb-40 lg:px-92 lg:pb-56"
        >
          <span>
            {two(index + 1)} / {two(total)}
          </span>
          {[-1, 1].map((step) => (
            <Link
              key={step}
              href={`/services/${near(step).slug}`}
              aria-label={`${step < 0 ? "Предыдущее" : "Следующее"} направление: ${near(step).title}`}
              className="glass flex size-56 items-center justify-center rounded-full hover:bg-white/10"
            >
              <Arrow className={step < 0 ? "rotate-180" : ""} />
            </Link>
          ))}
        </nav>
      </section>

      <Section>
        <div className="flex flex-col gap-24 lg:flex-row lg:justify-between">
          <h2 className="t-h2 lg:w-900">{s.promise}</h2>
          <div className="lg:w-646 lg:pt-12">
            <p className="t-body text-muted">{s.about}</p>
            <div className="mt-24 flex flex-wrap gap-12">
              <ButtonLink href="/contacts#form" tone="navy">
                Обсудить объект
              </ButtonLink>
              {/* TODO: файл презентации */}
              <DownloadButton tone="light">Скачать презентацию</DownloadButton>
            </div>
          </div>
        </div>
      </Section>

      <Section className="pb-72 pt-44 lg:pb-144 lg:pt-72">
        <SectionHead
          title="Объём работ"
          text={s.scopeNote ?? "Состав работ уточняем после обследования объекта и фиксируем в договоре."}
        />
        <ul className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          {s.scope.map(([title, text]) => (
            <li key={title} className="bg-soft p-24 r-28 lg:px-40 lg:pb-40 lg:pt-36 lg:r-36">
              <h3 className="t-h3">{title}</h3>
              <p className="t-body mt-12 text-muted lg:mt-20 lg:w-620">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section dark>
        <SectionHead
          dark
          title={s.stepsTitle ?? "Как мы работаем"}
          text="Работаем по согласованной программе, каждый этап закрываем протоколом."
        />
        <Timeline rows={s.steps.map(([title, text], i) => [two(i + 1), title, text])} />
      </Section>

      <Section>
        <SectionHead
          title="Где мы это делали"
          action={
            <ButtonLink href="/projects" tone="navy" className="self-start lg:self-auto">
              Все проекты
            </ButtonLink>
          }
        />
        <div className="grid gap-x-24 gap-y-40 lg:grid-cols-3">
          {examples.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group block">
              <Photo src={p.image} sizes="(min-width: 1024px) 30vw, 92vw" className="h-240 r-28 sm:h-360" />
              <span className="mt-20 flex items-end justify-between gap-16 lg:mt-24">
                <span className="t-h3">{p.title}</span>
                <span className="t-nav shrink-0 pb-6 text-muted">{p.location}</span>
              </span>
              <span className="t-body mt-12 block text-muted">{p.text}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="py-48 lg:py-72">
        <SectionHead title="Смежные направления" />
        <LinkGrid
          items={servicePages
            .filter((x) => x !== s)
            .map((x) => ({ href: `/services/${x.slug}`, title: x.title, text: x.short }))}
        />
      </Section>
    </Page>
  );
}
