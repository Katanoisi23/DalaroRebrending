import type { Metadata } from "next";
import { Header } from "@/components/header";
import { ButtonLink, Haze } from "@/components/ui";

export const metadata: Metadata = { title: "Страница не найдена" };

/* eslint-disable @next/next/no-img-element */
export default function NotFound() {
  return (
    // --m: единица рисунка. На мобильном он мельче, чем остальной макет.
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-[linear-gradient(to_bottom,#101417,#09141f_12%,#041e38_35%,#0b3159_65%,#2a5f9f)] text-cloud [--m:calc(100vw/1760)] lg:min-h-1080 lg:[--m:var(--spacing)]">
      <Header tone="dark" className="top-16 lg:top-28" />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img src="/svg/stars-404.svg" alt="" className="absolute left-0 top-0 h-820 w-1920 max-w-none" />
        <Haze className="inset-x-0 top-60 h-1081 opacity-32" />
      </div>
      <main className="relative flex flex-1 flex-col justify-end px-20 pb-40 pt-420 sm:pt-560 lg:px-92 lg:pb-56 lg:pt-820">
        <div
          aria-hidden
          className="absolute left-[calc(50%-var(--m)*960)] top-120 h-[calc(var(--m)*800)] w-[calc(var(--m)*1920)] lg:left-0 lg:top-0"
        >
          <img
            src="/svg/trail-start.svg"
            alt=""
            className="absolute left-[calc(var(--m)*-65)] top-[calc(var(--m)*548)] w-[calc(var(--m)*793.4)] max-w-none"
          />
          <img
            src="/svg/trail-end.svg"
            alt=""
            className="absolute left-[calc(var(--m)*940)] top-[calc(var(--m)*100)] w-[calc(var(--m)*580)] max-w-none"
          />
          <div
            className="absolute left-[calc(var(--m)*1547)] top-[calc(var(--m)*65)] h-[calc(var(--m)*210)] w-[calc(var(--m)*264)] bg-size-[416.67%_294.12%] bg-position-[86.84%_4.55%] mix-blend-screen"
            style={{ backgroundImage: "url(/img/plane.webp)" }}
          />
          <p
            className="absolute left-[calc(var(--m)*248)] top-[calc(var(--m)*134)] bg-[linear-gradient(to_bottom,#f8fafc_5%,#9dbce0_50%,#2f69ad_95%)] bg-clip-text font-medium leading-[0.8] tracking-[-0.05em] text-transparent"
            style={{ fontSize: "calc(var(--m) * 760)" }}
          >
            40<span className="-ml-[0.022em]">4</span>
          </p>
          <img
            src="/svg/trail-front.svg"
            alt=""
            className="absolute left-[calc(var(--m)*699)] top-[calc(var(--m)*421)] w-[calc(var(--m)*285.3)] max-w-none"
          />
        </div>
        <div className="relative flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="t-h2">
            Страница ушла
            <br />с маршрута
          </h1>
          <div className="lg:w-562">
            <p className="t-lead text-sky">
              Возможно, её перенесли или в адресе опечатка. Вернитесь на главную или воспользуйтесь
              поиском.
            </p>
            <div className="mt-24 flex flex-wrap gap-12 lg:mt-28">
              <ButtonLink href="/">На главную</ButtonLink>
              <ButtonLink href="/search" tone="glass">
                Поиск по сайту
              </ButtonLink>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
