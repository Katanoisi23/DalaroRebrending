"use client";

import { useState } from "react";
import { ButtonLink } from "../ui";

const documents = [
  { title: "Лицензия", name: "Лицензия на выполнение проектных работ", source: "Министерство энергетики РК", href: "/licenses" },
  { title: "ISO 14001", name: "Система экологического менеджмента", source: "ISO 14001:2015", href: "/certificates" },
  { title: "ISO 9001", name: "Система менеджмента качества", source: "ISO 9001:2015", href: "/certificates" },
  { title: "Сертификат", name: "Промышленные и отраслевые сертификаты", source: "Профильные ведомства РК", href: "/certificates" },
];

// Позиции листов из Figma: x, y, угол
const slots = [
  [0, 16, -3],
  [188, 1, 4],
  [371, 0, 11],
  [549, 15, 18],
];

export function DocumentStack() {
  const [active, setActive] = useState(0);

  return (
    <div className="relative mt-40 lg:mt-56 lg:h-760">
      <div className="relative lg:absolute lg:left-0 lg:top-56 lg:w-700">
        <div
          aria-hidden
          className="absolute left-0 -top-1 z-10 hidden h-4 w-full r-2 bg-green transition-transform duration-500 lg:block"
          style={{ transform: `translateY(calc(var(--spacing) * ${active * 144}))` }}
        />
        {documents.map((d, i) => (
          <button
            key={d.title}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`flex w-full flex-col gap-8 border-t py-20 text-left transition-colors lg:h-144 lg:flex-row lg:items-center lg:gap-24 lg:border-line-dark lg:py-0 ${
              i === active
                ? "border-green text-cloud"
                : "border-line-dark text-slate hover:text-cloud"
            }`}
          >
            <span className="t-h3l lg:w-250">{d.title}</span>
            <span className="lg:w-426">
              <span className="t-body block">{d.name}</span>
              <span className="t-small mt-4 block text-slate lg:mt-6">{d.source}</span>
            </span>
          </button>
        ))}
      </div>

      {/* На мобильном стопка — тот же макет в масштабе 0.36 */}
      <div className="relative mt-32 h-320 [--m:calc(var(--spacing)*0.36)] sm:h-620 sm:[--m:calc(var(--spacing)*0.8)] lg:absolute lg:left-779 lg:top-57 lg:mt-0 lg:h-auto lg:[--m:var(--spacing)]">
        {documents.map((d, i) => {
          const slot = (i - active + documents.length) % documents.length;
          const [x, y, angle] = slots[slot];
          return (
            <div
              key={d.title}
              aria-hidden={slot !== 0}
              className="absolute left-0 top-0 origin-top-left text-navy transition-transform duration-700 ease-out"
              style={{
                width: "calc(var(--m) * 440)",
                height: "calc(var(--m) * 622)",
                borderRadius: "calc(var(--m) * 18)",
                padding: "calc(var(--m) * 38) calc(var(--m) * 36)",
                background: "linear-gradient(to bottom, #fff, #d1e5fa)",
                boxShadow: "0 calc(var(--m) * 20) calc(var(--m) * 60) #00000040",
                zIndex: 4 - slot,
                transform: `translate(calc(var(--m) * ${x}), calc(var(--m) * ${y})) rotate(${angle}deg)`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/svg/guilloche.svg" alt="" className="absolute inset-0 h-full w-full" />
              <p
                className="relative font-medium leading-[1.08] tracking-[-0.03em]"
                style={{ fontSize: "calc(var(--m) * 64)" }}
              >
                {d.title}
              </p>
              <p
                className="relative font-medium leading-[1.24]"
                style={{ fontSize: "calc(var(--m) * 24)", marginTop: "calc(var(--m) * 11)", width: "calc(var(--m) * 330)" }}
              >
                {d.name}
              </p>
              <p
                className="absolute text-muted"
                style={{ fontSize: "calc(var(--m) * 16)", bottom: "calc(var(--m) * 36)" }}
              >
                {d.source}
              </p>
            </div>
          );
        })}
        <ButtonLink
          href={documents[active].href}
          tone="navy"
          className="absolute bottom-0 left-0 z-10 lg:bottom-auto lg:left-67 lg:top-471"
        >
          Открыть документ
        </ButtonLink>
      </div>
    </div>
  );
}
