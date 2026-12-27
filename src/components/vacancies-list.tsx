"use client";

import Link from "next/link";
import { useState } from "react";
import { vacancyPages } from "@/content/vacancies";
import { VacancyCard } from "./cards";
import { FilterTabs } from "./filter-tabs";
import { Section } from "./page";
import { Arrow } from "./ui";

const ALL = "Все";
const filters = [ALL, "Тенгиз", "Атырау", "Постоянная", "Вахта"];

export function VacanciesList() {
  const [filter, setFilter] = useState(ALL);
  const list = vacancyPages.filter((v) => filter === ALL || v.place.includes(filter) || v.type === filter);

  // Ряды 680 + 1032, затем 1032 + 680; одиночная карточка — на всю ширину
  const span = (i: number) =>
    i === list.length - 1 && i % 2 === 0 ? "lg:col-span-3" : i % 4 === 1 || i % 4 === 2 ? "lg:col-span-2" : "";

  return (
    <Section className="py-72 lg:py-144">
      <div className="mb-32 flex flex-col gap-24 lg:mb-56 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="t-h2">Сейчас ищем в команду</h2>
        <FilterTabs
          label="Город и график"
          items={filters.map((f) => ({ value: f, label: f === ALL ? `Все · ${vacancyPages.length}` : f }))}
          value={filter}
          onChange={setFilter}
        />
      </div>
      <div className="grid gap-16 lg:grid-cols-[680fr_328fr_680fr] lg:gap-24">
        {list.map((v, i) => (
          <VacancyCard key={v.slug} vacancy={v} className={span(i)} />
        ))}
      </div>
      <div className="mt-24 flex flex-col gap-16 bg-soft p-24 r-28 lg:mt-56 lg:flex-row lg:items-center lg:justify-between lg:px-36 lg:py-28">
        <p className="t-body text-muted">
          Вакансии обновляются по мере запуска новых объектов. Нет вашей специальности? Резюме можно
          отправить заранее.
        </p>
        <Link href="/contacts#form" className="group t-button flex shrink-0 items-center gap-10">
          Отправить резюме
          <Arrow className="transition-transform group-hover:translate-x-4" />
        </Link>
      </div>
    </Section>
  );
}
