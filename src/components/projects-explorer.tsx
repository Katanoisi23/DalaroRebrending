"use client";

import Link from "next/link";
import { useState } from "react";
import { projectPages } from "@/content/projects";
import { projectCategories } from "@/lib/data";
import { ProjectCard } from "./cards";
import { FilterTabs } from "./filter-tabs";
import { Photo, Section } from "./page";
import { ButtonLink } from "./ui";

const strip = ["schlumberger", "ktk", "expo-2017", "worleyparsons", "agip-kco"].map(
  (s) => projectPages.find((p) => p.slug === s)!,
);

/** Лента проектов: на десктопе раскрывается карточка под курсором, на мобильном листается. */
export function ProjectStrip() {
  const [active, setActive] = useState(0);
  return (
    <div className="no-scrollbar flex snap-x gap-12 overflow-x-auto max-lg:-mx-20 max-lg:scroll-px-20 max-lg:px-20">
      {strip.map((p, i) => (
        <Link
          key={p.slug}
          href={`/projects/${p.slug}`}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          className={`group relative h-360 w-270 shrink-0 snap-start overflow-hidden text-cloud r-28 transition-[width] duration-500 sm:h-460 sm:w-420 lg:h-540 ${
            i === active ? "lg:w-792" : "lg:w-224"
          }`}
        >
          <Photo src={p.image} sizes="(min-width: 1024px) 42vw, 80vw" className="absolute! inset-0" preload={i === 0} />
          <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,#08121f00_45%,#08121fe6)]" />
          <span className="absolute bottom-24 left-24 right-16 lg:bottom-28 lg:left-28">
            <span className="t-small block">{p.category}</span>
            <span className={`mt-6 block lg:mt-8 lg:whitespace-nowrap ${i === active ? "t-h3 lg:fs-64 lg:leading-[1.08] lg:tracking-[-0.03em]" : "t-h3 lg:t-h4"}`}>
              {i === active ? p.title : (p.shortTitle ?? p.title)}
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}

export function ProjectsByIndustry() {
  const [category, setCategory] = useState<string>("Все");
  const all = category === "Все";
  // «Тенгизшевройл» показан выше отдельным блоком, поэтому в общей сетке его нет
  const list = projectPages.filter((p) => (all ? p.slug !== "tengizchevroil" : p.category === category));

  return (
    <Section>
      <div className="mb-32 flex flex-col gap-24 lg:mb-56 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="t-h2">Объекты по отраслям</h2>
        <FilterTabs
          label="Отрасль"
          items={projectCategories.map((c) => ({
            value: c as string,
            label: c === "Все" ? `Все · ${projectPages.length}` : c,
          }))}
          value={category}
          onChange={setCategory}
        />
      </div>
      <div className="grid gap-x-24 gap-y-40 lg:grid-cols-3 lg:gap-y-56">
        {list.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
        <div className="flex min-h-360 flex-col items-start justify-between gap-32 bg-navy p-28 text-cloud r-28 lg:h-483 lg:p-48 lg:r-36">
          <div>
            <p className="t-small text-sky">Ваш объект</p>
            <h3 className="t-h3l mt-14 lg:mt-20">Есть похожая задача?</h3>
            <p className="t-body mt-14 text-sky lg:mt-20 lg:w-420">
              Расскажите об объекте — подготовим решение и оценку сроков. Работаем по всему Казахстану.
            </p>
          </div>
          <ButtonLink href="/contacts#form">Обсудить проект</ButtonLink>
        </div>
      </div>
    </Section>
  );
}
