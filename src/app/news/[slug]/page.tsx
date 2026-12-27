import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsCard } from "@/components/cards";
import { Breadcrumbs, Page, Photo, Section, SectionHead } from "@/components/page";
import { Share } from "@/components/share";
import { ButtonLink } from "@/components/ui";
import { longDate, news, shortDate, type NewsBlock } from "@/content/news";

export function generateStaticParams() {
  return news.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const n = news.find((x) => x.slug === slug);
  return { title: n?.title, description: n?.text };
}

function Block({ block: b }: { block: NewsBlock }) {
  switch (b.type) {
    case "lead":
      return <p className="t-lead">{b.text}</p>;
    case "text":
      return <p className="t-text text-muted">{b.text}</p>;
    case "heading":
      return <h2 className="t-h3">{b.text}</h2>;
    case "list":
      return (
        <ul className="flex flex-col gap-12 lg:gap-14">
          {b.items.map((i) => (
            <li key={i} className="t-text flex gap-14 lg:gap-16">
              <span aria-hidden className="mt-[0.45em] size-8 shrink-0 rounded-full bg-green" />
              {i}
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="border-l-2 border-green py-8 pl-20 lg:pl-36">
          <p className="t-h3 lg:w-900">{b.text}</p>
          <footer className="t-small mt-14 text-muted lg:mt-20">{b.author}</footer>
        </blockquote>
      );
    case "gallery":
      return (
        <div className="grid grid-cols-2 gap-12 lg:gap-16">
          {b.images.map((i) => (
            <Photo key={i.src} {...i} sizes="(min-width: 1024px) 28vw, 46vw" className="h-140 r-20 sm:h-260 lg:h-340 lg:r-28" />
          ))}
        </div>
      );
  }
}

// Подборка из макета; если открыта одна из этих новостей, берём следующую по списку
const suggested = ["predprinimatel-goda-2019", "ceh-kompleksnyj", "kontrakt-abb"];

export default async function ArticlePage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const n = news.find((x) => x.slug === slug);
  if (!n) notFound();

  const body: NewsBlock[] = n.body ?? [{ type: "lead", text: n.text }];
  const facts: [string, string][] = [["Дата", longDate(n.date)], ["Рубрика", n.category], ...(n.facts ?? [])];
  const more = [...suggested.map((s) => news.find((x) => x.slug === s)!), ...news]
    .filter((x, i, all) => x !== n && all.indexOf(x) === i)
    .slice(0, 3);

  return (
    <Page active="О компании">
      <Section className="pb-32 pt-116 lg:pb-40 lg:pt-172">
        <Breadcrumbs items={[["Новости", "/news"], [n.category]]} />
        <h1 className="t-display mt-20 lg:mt-36 lg:w-1280">{n.title}</h1>
        <p className="t-small mt-20 flex flex-wrap gap-x-10 text-muted lg:mt-36 lg:gap-x-20">
          <time dateTime={n.date}>{shortDate(n.date)}</time>
          <span aria-hidden>·</span>
          <span>{n.category}</span>
          {n.readTime && (
            <>
              <span aria-hidden>·</span>
              <span>{n.readTime}</span>
            </>
          )}
        </p>
      </Section>
      <Section className="pb-48 pt-20 lg:pb-72 lg:pt-104">
        <figure>
          <Photo src={n.image} sizes="92vw" className="h-240 r-28 sm:h-460 lg:h-820 lg:r-36" preload />
          {n.caption && <figcaption className="t-small mt-12 text-muted lg:mt-16">{n.caption}</figcaption>}
        </figure>
        <div className="mt-32 flex flex-col gap-40 lg:mt-56 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-24 lg:w-1000 lg:gap-32">
            {body.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </div>
          <aside className="flex flex-col gap-24 bg-soft p-24 r-28 lg:w-460 lg:gap-40 lg:p-36 lg:r-36">
            <dl className="grid grid-cols-2 gap-x-16 gap-y-20 lg:grid-cols-1 lg:gap-y-40">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="t-small text-muted">{label}</dt>
                  <dd className="t-h4 mt-6 max-sm:fs-15 lg:mt-8">{value}</dd>
                </div>
              ))}
            </dl>
            <div>
              <p className="t-small mb-14 text-muted">Поделиться</p>
              <Share title={n.title} />
            </div>
            <ButtonLink href="/news" tone="navy" className="self-start">
              Все новости
            </ButtonLink>
          </aside>
        </div>
      </Section>
      <Section className="py-48 lg:py-72">
        <SectionHead
          title="Другие новости"
          action={
            <ButtonLink href="/news" tone="light" className="self-start lg:self-auto">
              Все новости
            </ButtonLink>
          }
        />
        <div className="grid gap-x-24 gap-y-40 lg:grid-cols-3">
          {more.map((x) => (
            <NewsCard key={x.slug} item={x} />
          ))}
        </div>
      </Section>
    </Page>
  );
}
