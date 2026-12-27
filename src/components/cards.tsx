import Link from "next/link";
import { shortDate, type NewsItem } from "@/content/news";
import type { ProjectPage } from "@/content/projects";
import type { VacancyPage } from "@/content/vacancies";
import { policyFiles } from "@/content/documents";
import { Photo, Section, SectionHead } from "./page";
import { Arrow, DownloadButton } from "./ui";

const third = "(min-width: 1024px) 30vw, 92vw";

export function ProjectCard({ project: p }: { project: ProjectPage }) {
  return (
    <Link href={`/projects/${p.slug}`} className="group block">
      <Photo src={p.image} sizes={third} className="h-220 r-20 sm:h-300 lg:h-340" />
      <span className="t-small mt-16 flex flex-wrap gap-x-16 text-muted lg:mt-20">
        <span>{p.category}</span>
        <span>{p.place}</span>
      </span>
      <span className="t-h3 mt-8 block">{p.title}</span>
      <span className="t-small mt-8 block text-muted">{p.card}</span>
    </Link>
  );
}

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <Link href={`/news/${item.slug}`} className="group block">
      <Photo src={item.image} sizes={third} className="h-220 r-28 sm:h-300 lg:h-360 lg:r-36" />
      <span className="t-small mt-16 flex gap-16 text-muted">
        <time dateTime={item.date}>{shortDate(item.date)}</time>
        <span>{item.category}</span>
      </span>
      <span className="t-h4 mt-12 block lg:mt-16">{item.title}</span>
      <span className="t-small mt-10 block text-muted lg:mt-16">{item.text}</span>
    </Link>
  );
}

export function VacancyCard({
  vacancy: v,
  short = false,
  className = "",
}: {
  vacancy: VacancyPage;
  short?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/vacancies/${v.slug}`}
      className={`group relative flex h-400 flex-col justify-between overflow-hidden p-24 text-cloud r-28 lg:p-36 lg:r-36 ${short ? "lg:h-480" : "lg:h-540"} ${className}`}
    >
      <Photo
        src={v.image}
        sizes={short ? third : "(min-width: 1024px) 54vw, 92vw"}
        className="absolute! inset-0"
      />
      <span
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_bottom,#061a2d1a,#061a2d00_38%,#061a2d73_62%,#061a2df0)]"
      />
      <Arrow className="relative m-4 self-end transition-transform group-hover:translate-x-4" />
      <span className="relative block">
        <span className="t-h3l block">{v.title}</span>
        <span className="t-body mt-12 block lg:mt-18 lg:max-w-600">{short ? v.short : v.card}</span>
        <span className="t-small mt-12 flex flex-wrap gap-x-20 gap-y-4 lg:mt-18 lg:gap-x-24">
          <span>{v.place}</span>
          <span>{v.type}</span>
          <span>Опыт {v.experience}</span>
        </span>
      </span>
    </Link>
  );
}

/** «Приказы и политики» — на страницах принципов и поставщиков. */
export function PolicyFiles() {
  return (
    <Section>
      <SectionHead
        title="Приказы и политики"
        text="Полные тексты в PDF. Для тендерной документации запросите заверенные копии."
      />
      <ul className="grid gap-16 lg:grid-cols-3 lg:gap-24">
        {policyFiles.map((f) => (
          <li
            key={f.title}
            className="flex min-h-220 flex-col bg-soft p-24 r-28 lg:h-300 lg:p-36 lg:r-36"
          >
            <span className="flex items-center justify-between">
              <span className="t-nav">PDF</span>
              <span className="t-small text-muted">RU · KZ</span>
            </span>
            <span className="t-h4 mt-10 mb-24 block">{f.title}</span>
            <DownloadButton file={f.file} className="mt-auto self-start">
              Скачать
            </DownloadButton>
          </li>
        ))}
      </ul>
    </Section>
  );
}
