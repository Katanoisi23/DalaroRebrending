"use client";

import { useState } from "react";
import { Dialog } from "./dialog";
import { Arrow, buttonClass } from "./ui";

type Choice = { analytics: boolean; marketing: boolean };
const KEY = "dalaro-cookies";

/** Выбор хранится в localStorage; сервисы аналитики перед запуском должны читать этот ключ. */
function read(): Choice {
  try {
    return { analytics: true, marketing: false, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    return { analytics: true, marketing: false };
  }
}

function Toggle({
  title,
  text,
  checked,
  disabled,
  onChange,
}: {
  title: string;
  text: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <label
      className={`flex items-center justify-between gap-24 border-t border-line-light py-18 lg:py-24 ${disabled ? "" : "cursor-pointer"}`}
    >
      <span>
        <span className="t-h4 block">{title}</span>
        <span className="t-body mt-4 block text-muted lg:mt-6">{text}</span>
      </span>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className="relative h-32 w-56 shrink-0 rounded-full bg-doc-line transition-colors after:absolute after:left-4 after:top-4 after:size-24 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-blue peer-checked:after:translate-x-24 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-green"
      />
    </label>
  );
}

export function CookieSettings() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const save = (c: Choice) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(c));
    } catch {
      // приватный режим: выбор просто не запомнится
    }
    setChoice(null);
  };

  return (
    <>
      <button type="button" onClick={() => setChoice(read())} className={buttonClass("navy")}>
        Настроить cookie
        <Arrow className="transition-transform group-hover:translate-x-4" />
      </button>
      {choice && (
        <Dialog label="Настройки cookie" onClose={() => setChoice(null)} className="w-335 bg-white! sm:w-720 lg:r-36!">
          <div className="flex flex-col gap-24 p-24 lg:gap-32 lg:p-48">
            <div>
              <h2 className="t-h3">Настройки cookie</h2>
              <p className="t-body mt-12 text-muted lg:mt-14">
                Выберите, какие файлы cookie можно использовать. Обязательные нужны для работы сайта.
              </p>
            </div>
            <div>
              <Toggle title="Обязательные" text="Работа форм и меню. Отключить нельзя." checked disabled />
              <Toggle
                title="Аналитика"
                text="Помогают понять, какие страницы полезны."
                checked={choice.analytics}
                onChange={(analytics) => setChoice({ ...choice, analytics })}
              />
              <Toggle
                title="Маркетинг"
                text="Нужны для рекламных сервисов."
                checked={choice.marketing}
                onChange={(marketing) => setChoice({ ...choice, marketing })}
              />
            </div>
            <div className="flex flex-wrap gap-12">
              <button type="button" onClick={() => save(choice)} className={buttonClass("navy")}>
                Сохранить выбор
                <Arrow />
              </button>
              <button
                type="button"
                onClick={() => save({ analytics: true, marketing: true })}
                className={`${buttonClass("light")} border border-line-light bg-white!`}
              >
                Принять все
                <Arrow />
              </button>
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
}
