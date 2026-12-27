"use client";

import Link from "next/link";
import { useState } from "react";
import { news, newsRubrics, shortDate } from "@/content/news";
import { NewsCard } from "./cards";
import { FilterTabs } from "./filter-tabs";
import { Breadcrumbs, Photo, Section } from "./page";
import { Arrow, buttonClass } from "./ui";

const ALL = "Все";
const PER_PAGE = 9;
const years = [...new Set(news.map((n) => n.date.slice(0, 4)))].sort().reverse();
const [main, ...side] = news.slice(0, 3);

export function NewsExplorer() {
  const [rubric, setRubric] = useState(ALL);
  const [year, setYear] = useState("");
  const [page, setPage] = useState(1);

  const filtered = rubric !== ALL || year !== "";
  const list = filtered
    ? news.filter((n) => (rubric === ALL || n.category === rubric) && n.date.startsWith(year))
    : news.slice(3);
  const pages = Math.ceil(list.length / PER_PAGE);
  const visible = list.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const yearTabs = (
    <div role="group" aria-label="Год" className="t-nav flex flex-wrap gap-x-20 lg:shrink-0">
      {years.map((y) => (
        <button
          key={y}
          type="button"
          aria-pressed={y === year}
          onClick={() => {
            setYear(y === year ? "" : y);
            setPage(1);
          }}
          className={`py-8 hover:text-blue ${y === year ? "underline decoration-1 underline-offset-4" : ""}`}
        >
          {y}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <Section className="pb-24 pt-116 lg:pt-172">
        <div className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Breadcrumbs items={[["Новости"]]} />
            <h1 className="t-h1 mt-20 lg:mt-28">Новости</h1>
          </div>
          <div className="lg:w-620">
            <p className="t-lead text-muted">Объекты, награды и жизнь команды. Архив с 2015 года.</p>
            <form
              action="/search"
              role="search"
              className="mt-20 flex h-64 items-center bg-white p-6 pl-22 r-36 lg:mt-24 lg:h-72 lg:p-10 lg:pl-28"
            >
              <input
                type="search"
                name="q"
                required
                aria-label="Поиск по новостям"
                placeholder="Поиск по новостям"
                className="t-body min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted"
              />
              <button
                type="submit"
                aria-label="Найти"
                className="flex size-52 items-center justify-center rounded-full bg-navy text-cloud transition-colors hover:bg-blue"
              >
                <Arrow className="size-24" />
              </button>
            </form>
          </div>
        </div>
        <div className="mt-32 border-t border-line-light pt-20 lg:mt-72 lg:pt-28">
          <FilterTabs
            small
            label="Рубрика"
            items={[ALL, ...newsRubrics].map((r) => ({ value: r, label: r }))}
            value={rubric}
            onChange={(r) => {
              setRubric(r);
              setPage(1);
            }}
          />
        </div>
      </Section>

      {!filtered && (
        <Section className="pb-48 pt-48 lg:pb-72 lg:pt-120">
          <div className="mb-32 flex flex-col gap-16 lg:mb-56 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="t-h2">Что нового</h2>
            {yearTabs}
          </div>
          <div className="flex flex-col gap-40 lg:flex-row lg:gap-24">
            <Link href={`/news/${main.slug}`} className="group block lg:w-1150 lg:shrink-0">
              <Photo
                src={main.image}
                sizes="(min-width: 1024px) 60vw, 92vw"
                className="h-240 r-28 sm:h-420 lg:h-620 lg:r-36"
                preload
              />
              <span className="t-small mt-20 flex gap-16 text-muted lg:mt-28">
                <time dateTime={main.date}>{shortDate(main.date)}</time>
                <span>{main.category}</span>
              </span>
              <span className="t-h3l mt-14 block lg:mt-28">{main.title}</span>
              <span className="t-body mt-12 block text-muted lg:mt-28 lg:w-700">{main.text}</span>
            </Link>
            <div className="flex flex-col gap-40 lg:w-562 lg:gap-56">
              {side.map((n) => (
                <NewsCard key={n.slug} item={n} />
              ))}
            </div>
          </div>
        </Section>
      )}

      <Section className="py-48 lg:py-72">
        <div className="mb-32 flex flex-col gap-16 lg:mb-56 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="t-h2">
            {filtered ? [rubric === ALL ? "Новости" : rubric, year].filter(Boolean).join(", ") : "Все новости"}
          </h2>
          {filtered && yearTabs}
        </div>
        {visible.length ? (
          <div className="grid gap-x-24 gap-y-40 lg:grid-cols-3 lg:gap-y-72">
            {visible.map((n) => (
              <NewsCard key={n.slug} item={n} />
            ))}
          </div>
        ) : (
          <p className="t-lead text-muted">В этой рубрике за выбранный год новостей нет.</p>
        )}
        {pages > 1 && (
          <nav aria-label="Страницы новостей" className="mt-40 flex flex-wrap items-center gap-10 lg:mt-56">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                aria-current={n === page ? "page" : undefined}
                aria-label={`Страница ${n}`}
                onClick={() => setPage(n)}
                className={`t-button size-52 rounded-full ${n === page ? "bg-navy text-cloud" : "border border-line-light hover:bg-soft"}`}
              >
                {n}
              </button>
            ))}
            {page < pages && (
              <button type="button" onClick={() => setPage(page + 1)} className={buttonClass("light")}>
                Следующая страница
                <Arrow />
              </button>
            )}
          </nav>
        )}
      </Section>
    </>
  );
}
