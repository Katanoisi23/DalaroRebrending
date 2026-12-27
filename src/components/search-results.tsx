"use client";

import Form from "next/form";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { highlight, search, searchTypes, stems, type SearchType } from "@/lib/search";
import { FilterTabs } from "./filter-tabs";
import { Breadcrumbs, Section } from "./page";
import { Arrow, buttonClass } from "./ui";

export function SearchScreen() {
  const query = useSearchParams().get("q") ?? "";
  return <SearchView key={query} query={query} />;
}

export function SearchView({ query }: { query: string }) {
  const [tab, setTab] = useState<SearchType | "all">("all");
  const hits = search(query);
  const words = stems(query);
  const count = (t: SearchType) => hits.filter((h) => h.type === t).length;
  const types = (Object.keys(searchTypes) as SearchType[]).filter(count);
  const visible = tab === "all" ? hits : hits.filter((h) => h.type === tab);

  return (
    <>
      <Section className="pt-116 lg:pt-164">
        <Breadcrumbs items={[["Поиск"]]} />
        <h1 className="sr-only">Поиск по сайту</h1>
        <Form
          action="/search"
          role="search"
          className="mt-24 flex items-center justify-between gap-16 border-b-2 border-navy pb-16 lg:mt-40 lg:gap-24 lg:pb-28"
        >
          <input
            type="search"
            name="q"
            defaultValue={query}
            autoFocus={!query}
            required
            aria-label="Что найти"
            placeholder="Что найти?"
            className="t-h1 min-w-0 flex-1 bg-transparent outline-none placeholder:text-slate max-sm:fs-32 max-sm:leading-[1.2] lg:h-110 [&::-webkit-search-cancel-button]:hidden"
          />
          <button type="submit" className={buttonClass("navy")}>
            Найти
            <Arrow className="transition-transform group-hover:translate-x-4" />
          </button>
        </Form>
        {hits.length > 0 && (
          <div className="mt-24 lg:mt-40">
            <FilterTabs
              label="Раздел"
              items={[
                { value: "all" as const, label: `Все · ${hits.length}` },
                ...types.map((t) => ({ value: t, label: `${searchTypes[t].many} · ${count(t)}` })),
              ]}
              value={tab}
              onChange={setTab}
            />
          </div>
        )}
      </Section>
      <Section className="min-h-300 pb-48 pt-40 lg:pb-72 lg:pt-144">
        {visible.map((h) => (
          <Link
            key={h.href}
            href={h.href}
            className="group flex items-center gap-20 border-t border-line-light py-22 lg:gap-40 lg:py-32"
          >
            <span className="flex min-w-0 flex-1 flex-col gap-8 lg:flex-row lg:items-center lg:gap-40">
              <span className="t-small text-muted lg:w-200 lg:shrink-0">{searchTypes[h.type].one}</span>
              <span>
                <span className="t-h3 block transition-colors group-hover:text-blue">{h.title}</span>
                <span className="t-body mt-8 block text-muted lg:mt-12">
                  {highlight(h.text, words).map((p, i) =>
                    p.hit ? (
                      <mark key={i} className="bg-transparent font-medium text-navy">
                        {p.text}
                      </mark>
                    ) : (
                      p.text
                    ),
                  )}
                </span>
              </span>
            </span>
            <Arrow className="m-4 transition-transform group-hover:translate-x-4" />
          </Link>
        ))}
        {!hits.length && (
          <p className="t-lead text-muted lg:w-900">
            {query
              ? "Ничего не нашлось. Проверьте, нет ли опечатки, или попробуйте другое слово."
              : "Ищем по услугам, проектам, вакансиям и новостям."}
          </p>
        )}
      </Section>
    </>
  );
}
