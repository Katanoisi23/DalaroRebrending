import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, Page, Section } from "@/components/page";
import { DownloadButton } from "@/components/ui";
import { policies } from "@/content/policies";

export function generateStaticParams() {
  return policies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/principles/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = policies.find((x) => x.slug === slug);
  return { title: p?.title, description: p?.text };
}

export default async function PolicyPage({ params }: PageProps<"/principles/[slug]">) {
  const { slug } = await params;
  const p = policies.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <Page active="О компании">
      <Section className="pt-116 lg:pt-172">
        <Breadcrumbs items={[["Принципы", "/principles"], [p.title]]} />
        <div className="mt-20 flex flex-col items-start gap-24 lg:mt-32 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="t-display lg:w-1100">{p.title}</h1>
          <DownloadButton file={p.file}>Скачать PDF</DownloadButton>
        </div>
      </Section>
      <Section className="flex flex-col gap-56 pb-48 pt-56 lg:flex-row lg:items-start lg:justify-between lg:pb-72 lg:pt-144">
        <nav aria-label="Все политики" className="max-lg:order-last lg:sticky lg:top-120 lg:w-420">
          <ul>
            {policies.map((x) => (
              <li key={x.slug} className="border-t border-line-light">
                <Link
                  href={`/principles/${x.slug}`}
                  aria-current={x === p ? "page" : undefined}
                  className={`t-body block py-14 lg:py-18 ${x === p ? "underline decoration-1 underline-offset-4" : "text-muted hover:text-navy"}`}
                >
                  {x.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:w-1080">
          <p className="t-h3 lg:w-960">{p.text}</p>
          <h2 className="t-small mt-40 text-muted lg:mt-64">На практике</h2>
          <ul className="mt-16 lg:mt-24">
            {p.rules.map((r) => (
              <li key={r} className="t-lead border-t border-line-light py-16 lg:py-22">
                {r}
              </li>
            ))}
          </ul>
          <div className="mt-32 grid gap-12 lg:mt-64 lg:grid-cols-2 lg:gap-24">
            <div className="bg-soft p-24 r-28 lg:p-32">
              <h2 className="t-h4">Для кого</h2>
              <p className="t-body mt-10 text-muted lg:mt-14">
                Все сотрудники Dalaro и субподрядчики на объектах компании
              </p>
            </div>
            <div className="bg-soft p-24 r-28 lg:p-32">
              <h2 className="t-h4">Сообщить о нарушении</h2>
              <p className="t-body mt-10 text-muted lg:mt-14">
                Напишите на{" "}
                <a href="mailto:info@dalaro.kz" className="hover:text-blue">
                  info@dalaro.kz
                </a>{" "}
                или позвоните{" "}
                <a href="tel:+77122309431" className="whitespace-nowrap hover:text-blue">
                  +7 (7122) 30-94-31
                </a>
              </p>
            </div>
          </div>
        </div>
      </Section>
    </Page>
  );
}
