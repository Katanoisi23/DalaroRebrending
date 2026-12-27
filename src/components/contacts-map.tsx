"use client";

import { useState } from "react";

type City = "tengiz" | "atyrau";
const cities: Record<City, { name: string; on: [number, number]; off: [number, number]; glow: [number, number] }> = {
  tengiz: { name: "Тенгиз", on: [269, 178], off: [173, 548], glow: [-67, 404] },
  atyrau: { name: "Атырау", on: [236, 206], off: [170, 398], glow: [-97, 367] },
};
const at = ([x, y]: [number, number]) => ({ left: `calc(var(--m) * ${x})`, top: `calc(var(--m) * ${y})` });
const layer =
  "pointer-events-none absolute left-0 top-0 h-[calc(var(--m)*900)] w-[calc(var(--m)*1920)] max-w-none";

/** Та же карта, что в «Географии работ» на главной, но с двумя офисами. */
export function ContactsMap({ className }: { className: string }) {
  const [active, setActive] = useState<City>("tengiz");
  const keys = Object.keys(cities) as City[];

  return (
    <div className={className}>
      <div
        aria-hidden
        className="absolute rounded-[50%] bg-green opacity-20 blur-[calc(var(--m)*65)] transition-[left,top] duration-700"
        style={{ ...at(cities[active].glow), width: "calc(var(--m) * 760)", height: "calc(var(--m) * 300)" }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/svg/map/relief.svg" alt="" className={layer} />
      {keys.flatMap((c) =>
        ["off", "on"].map((s) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={c + s}
            src={`/svg/map/${c}-${s}.svg`}
            alt=""
            className={`${layer} transition-opacity duration-500 ${(s === "on") === (c === active) ? "" : "opacity-0"}`}
          />
        )),
      )}
      {keys.map((c) => (
        <button
          key={c}
          type="button"
          aria-pressed={c === active}
          aria-label={`Показать на карте: ${cities[c].name}`}
          onClick={() => setActive(c)}
          className={`t-button absolute whitespace-nowrap r-22 px-12 py-6 transition-[left,top] duration-500 lg:px-18 lg:py-10 ${
            c === active ? "bg-cloud text-navy" : "glass"
          }`}
          style={at(c === active ? cities[c].on : cities[c].off)}
        >
          {cities[c].name}
        </button>
      ))}
    </div>
  );
}
