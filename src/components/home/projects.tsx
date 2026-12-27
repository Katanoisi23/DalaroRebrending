"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { featuredProject, projectCategories, projects } from "@/lib/data";
import { ButtonLink, Eyebrow, GlassTag, OutlineTag } from "../ui";

export function ProjectTile({ project, wide }: { project: (typeof projects)[number]; wide?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group block ${wide ? "lg:col-span-3" : "lg:col-span-2"}`}
    >
      <span className="relative block h-240 overflow-hidden r-28 lg:h-360">
        <Image
          src={project.image}
          alt=""
          fill
          sizes={wide ? "(min-width: 1024px) 45vw, 90vw" : "(min-width: 1024px) 30vw, 90vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-18 top-18">
          <GlassTag>{project.category}</GlassTag>
        </span>
      </span>
      <span className="mt-20 flex items-end justify-between gap-16 lg:mt-24">
        <span className="t-h3">{project.title}</span>
        <span className="t-nav shrink-0 pb-4 text-sky">{project.location}</span>
      </span>
      <span className="t-body mt-12 block text-sky">{project.text}</span>
    </Link>
  );
}

export function ProjectsShowcase() {
  const [category, setCategory] = useState<(typeof projectCategories)[number]>("Все");
  const all = category === "Все";
  const list = projects.filter((p) => all || p.category === category);
  const f = featuredProject;

  return (
    <section className="relative px-20 pb-80 pt-60 lg:px-92 lg:pb-150 lg:pt-120">
      <div className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>Опыт и портфолио</Eyebrow>
          <h2 className="t-h2 mt-20 lg:mt-28">Реализованные проекты</h2>
          <p className="t-lead mt-20 text-sky lg:mt-28 lg:w-660">
            Опыт работы с промышленными, энергетическими и инфраструктурными объектами Казахстана.
          </p>
        </div>
        <ButtonLink href="/projects" className="self-start lg:self-auto">
          Смотреть все проекты
        </ButtonLink>
      </div>

      <div className="no-scrollbar mt-32 overflow-x-auto max-lg:-mx-20 max-lg:px-20 lg:mt-56">
        <div role="group" aria-label="Фильтр по категориям" className="glass flex w-max gap-4 r-30 p-6">
          {projectCategories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={c === category}
              onClick={() => setCategory(c)}
              className={`t-button r-24 px-24 py-14 transition-colors ${
                c === category ? "bg-cloud text-navy" : "hover:bg-white/10"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {(all || category === f.category) && (
        <Link
          href={`/projects/${f.slug}`}
          className="group relative mt-32 block overflow-hidden r-28 lg:mt-56 lg:h-720 lg:r-36 lg:p-20"
        >
          <span className="relative block h-260 overflow-hidden lg:absolute lg:inset-0 lg:h-auto">
            <Image
              src={f.image}
              alt=""
              fill
              sizes="91vw"
              className="object-cover transition-transform duration-700 group-hover:scale-103"
            />
          </span>
          <span className="glass-panel relative flex flex-col justify-between gap-40 overflow-hidden p-24 max-lg:border-0 lg:ml-auto lg:h-full lg:w-640 lg:r-24 lg:p-36">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/svg/grid-feature.svg" alt="" className="absolute inset-0 h-full w-full" />
            <span className="relative block">
              <span className="flex flex-wrap gap-8">
                <OutlineTag>{f.category}</OutlineTag>
                <OutlineTag>{f.location}</OutlineTag>
              </span>
              <span className="t-h2 mt-16 block">{f.title}</span>
            </span>
            <span className="t-body relative block">
              {f.works.map((w) => (
                <span key={w} className="block border-t border-line-dark py-14 lg:py-16">
                  {w}
                </span>
              ))}
            </span>
          </span>
        </Link>
      )}

      <div className="mt-40 grid gap-x-25 gap-y-40 lg:mt-56 lg:grid-cols-6 lg:gap-y-72">
        {list.map((p, i) => (
          <ProjectTile key={p.slug} project={p} wide={!all || i < 2} />
        ))}
      </div>
    </section>
  );
}
