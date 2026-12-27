"use client";

import { useEffect, useState } from "react";

const time = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "Asia/Atyrau",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});
const weekday = new Intl.DateTimeFormat("ru-RU", { timeZone: "Asia/Atyrau", weekday: "short" });
const date = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "Asia/Atyrau",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

export function StatusBar() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return (
    <div className="t-mono relative z-10 flex h-43 items-center justify-between px-20 text-sky lg:px-92">
      <p className="flex items-center gap-10 whitespace-pre">
        <span aria-hidden className="size-7 rounded-full bg-green" />
        {/* TODO: температура — статичное значение из макета, подключить погодный API */}
        {`АТЫРАУ  •  −2°C  •  ${now ? time.format(now) : "00:00:00"}  •  СМЕНА РАБОТАЕТ`}
      </p>
      <p className="hidden lg:block">47.1167°N · 51.8833°E</p>
      <p className="hidden lg:block">
        {now ? `${weekday.format(now)} · ${date.format(now)}` : ""}
      </p>
    </div>
  );
}
