"use client";

import { useState } from "react";
import { Eyebrow } from "../ui";

type City = "tengiz" | "atyrau" | "kulsary" | "astana";
type Point = City | "all";

const names: Record<City, string> = {
  tengiz: "Тенгиз",
  atyrau: "Атырау",
  kulsary: "Кульсары",
  astana: "Астана",
};
const cities = Object.keys(names) as City[];

// Координаты меток: [неактивна, активна, «весь Казахстан»]
const labels: Record<City, [number, number][]> = {
  tengiz: [[173, 548], [269, 178], [269, 178]],
  atyrau: [[170, 398], [236, 206], [180, 223]],
  kulsary: [[386, 420], [311, 248], [378, 265]],
  astana: [[1087, 284], [1088, 117], [1088, 119]],
};

const points: Record<
  Point,
  { tab: string; coords: string; title: string; text: string; note: string; card: [number, number]; glow: [number, number] }
> = {
  tengiz: {
    tab: "Тенгиз",
    coords: "46.15°N · 53.38°E",
    title: "Тенгиз",
    text: "Тенгизский производственный комплекс, ключевые объекты ТШО",
    note: "Обслуживание электрооборудования, подстанции 110/10 кВ, системы PMS",
    card: [490, 500],
    glow: [-67, 404],
  },
  atyrau: {
    tab: "Атырау",
    coords: "47.11°N · 51.92°E",
    title: "Атырау",
    text: "Административный и производственный центр, офис компании",
    note: "Подстанция 110/35/10 кВ и воздушная линия 35 кВ для Аджип ККО",
    card: [480, 470],
    glow: [-97, 367],
  },
  kulsary: {
    tab: "Кульсары",
    coords: "46.96°N · 54.01°E",
    title: "Кульсары",
    text: "Промышленные и инфраструктурные объекты",
    note: "Атырауская область, рядом с Тенгизом",
    card: [540, 480],
    glow: [-12, 379],
  },
  astana: {
    tab: "Астана",
    coords: "51.17°N · 71.43°E",
    title: "Астана",
    text: "Вынос и прокладка кабельной линии для АО «НК ЭКСПО-2017»",
    note: "Более 41 км кабеля 3×630 мм²",
    card: [1270, 400],
    glow: [754, 278],
  },
  all: {
    tab: "Весь Казахстан",
    coords: "КАЗАХСТАН",
    title: "Весь Казахстан",
    text: "Проекты на объектах по всей стране",
    note: "Нефтегаз, энергетика, инфраструктура, безопасность",
    card: [740, 480],
    glow: [162, 378],
  },
};

const at = ([x, y]: [number, number]) => ({
  left: `calc(var(--m) * ${x})`,
  top: `calc(var(--m) * ${y})`,
});

export function Geography() {
  const [active, setActive] = useState<Point>("tengiz");
  const p = points[active];
  const isOn = (c: City) => active === "all" || active === c;

  const peaks = cities.flatMap((c) => {
    const on = c === "atyrau" || c === "kulsary" ? active === c : isOn(c);
    const list = [
      { src: `${c}-off`, show: !isOn(c) },
      { src: `${c}-on`, show: on },
    ];
    if (c === "atyrau" || c === "kulsary") list.push({ src: `${c}-all`, show: active === "all" });
    return list;
  });

  return (
    // --m: единица карты. На мобильном карта мельче, чем остальной макет.
    <section className="relative overflow-x-clip px-20 py-60 text-cloud [--m:calc(100vw/1300)] lg:h-1380 lg:px-92 lg:py-0 lg:pt-130 lg:[--m:var(--spacing)]">
      <div className="relative z-10 flex flex-col gap-20 lg:pointer-events-none lg:flex-row lg:items-end lg:justify-between">
        <div className="lg:w-860">
          <Eyebrow>География работ</Eyebrow>
          <h2 className="t-h2 mt-20 lg:mt-28">Работаем на промышленных объектах Казахстана</h2>
        </div>
        <p className="t-lead text-slate lg:w-562">
          Основной опыт компании связан с объектами Атырауской области, Тенгизским производственным
          комплексом, энергетической и нефтегазовой инфраструктурой.
        </p>
      </div>

      <div className="relative -mx-20 h-[calc(var(--m)*900)] lg:absolute lg:inset-x-0 lg:top-300 lg:mx-0 lg:h-980">
        <div
          aria-hidden
          className="absolute rounded-[50%] bg-green opacity-20 blur-[calc(var(--m)*65)] transition-[left,top] duration-700"
          style={{ ...at(p.glow), width: "calc(var(--m) * 760)", height: "calc(var(--m) * 300)" }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/svg/map/relief.svg"
          alt=""
          loading="lazy"
          className="absolute left-0 top-0 h-[calc(var(--m)*900)] w-[calc(var(--m)*1920)] max-w-none"
        />
        {peaks.map(({ src, show }) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={`/svg/map/${src}.svg`}
            alt=""
            loading="lazy"
            className={`pointer-events-none absolute left-0 top-0 h-[calc(var(--m)*900)] w-[calc(var(--m)*1920)] max-w-none transition-opacity duration-500 ${
              show ? "" : "opacity-0"
            }`}
          />
        ))}
        {cities.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            aria-label={`Показать на карте: ${names[c]}`}
            className={`t-button absolute whitespace-nowrap r-22 px-12 py-6 transition-[left,top] duration-500 lg:px-18 lg:py-10 ${
              isOn(c) ? "bg-cloud text-navy" : "glass max-lg:hidden"
            } ${active === "all" ? "max-lg:hidden" : ""}`}
            style={at(labels[c][active === "all" ? 2 : active === c ? 1 : 0])}
          >
            {names[c]}
          </button>
        ))}
      </div>

      <div
        aria-live="polite"
        className="glass-panel relative z-10 overflow-hidden r-24 p-24 lg:absolute lg:left-[calc(var(--m)*var(--cx))] lg:top-[calc(var(--m)*var(--cy))] lg:w-430 lg:r-32 lg:p-28"
        style={{ "--cx": p.card[0], "--cy": p.card[1] + 300 } as React.CSSProperties}
      >
        <p className="t-mono text-slate">{p.coords}</p>
        <p className="t-h3 mt-14">{p.title}</p>
        <p className="t-body mt-14 border-b border-line-dark pb-14">{p.text}</p>
        <p className="t-small mt-14 text-slate">{p.note}</p>
      </div>

      <div className="no-scrollbar relative z-10 mt-20 overflow-x-auto max-lg:-mx-20 max-lg:px-20 lg:absolute lg:left-92 lg:top-1186 lg:mt-0">
        <div role="group" aria-label="Точка на карте" className="glass flex w-max gap-4 r-32 p-6">
          {(Object.keys(points) as Point[]).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={k === active}
              onClick={() => setActive(k)}
              className={`t-button r-26 px-24 py-15 transition-colors ${
                k === active ? "bg-cloud text-navy" : "hover:bg-white/10"
              }`}
            >
              {points[k].tab}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-32 lg:absolute lg:right-92 lg:top-500 lg:mt-0 lg:text-right">
        <p className="t-figure-m">900+</p>
        <p className="t-body mt-4 text-slate">специалистов готовы к работе</p>
      </div>
    </section>
  );
}
