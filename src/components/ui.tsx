import Link from "next/link";
import type { ReactNode } from "react";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`block size-20 shrink-0 bg-current ${className}`}
      style={{ mask: "url(/svg/arrow.svg) center / 100% 100% no-repeat" }}
    />
  );
}

const tones = {
  white: "bg-cloud text-navy hover:bg-white",
  navy: "bg-navy text-cloud hover:bg-blue",
  soft: "bg-slate/30 text-navy hover:bg-slate/50",
  light: "bg-soft text-navy hover:bg-doc",
  glass: "glass text-cloud hover:bg-white/10",
};
type ButtonTone = keyof typeof tones;

export const buttonClass = (tone: ButtonTone) =>
  `group t-button inline-flex h-52 shrink-0 items-center gap-12 whitespace-nowrap r-28 px-24 transition-colors ${tones[tone]}`;

export function ButtonLink({
  href,
  tone = "white",
  children,
  className = "",
}: {
  href: string;
  tone?: ButtonTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${buttonClass(tone)} ${className}`}
    >
      {children}
      <Arrow className="transition-transform group-hover:translate-x-4" />
    </Link>
  );
}

/** Кнопка скачивания. Пока файла нет, она неактивна, чтобы не вести на битую ссылку. */
export function DownloadButton({
  file,
  tone = "navy",
  children,
  className = "",
}: {
  file?: string;
  tone?: ButtonTone;
  children: ReactNode;
  className?: string;
}) {
  if (!file)
    return (
      <button
        type="button"
        disabled
        title="Файл скоро появится"
        className={`${buttonClass(tone)} cursor-not-allowed! opacity-50 ${className}`}
      >
        {children}
        <Arrow />
      </button>
    );
  return (
    <a href={file} download className={`${buttonClass(tone)} ${className}`}>
      {children}
      <Arrow className="transition-transform group-hover:translate-x-4" />
    </a>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="t-nav flex items-center gap-10">
      <span aria-hidden className="size-8 rounded-full bg-green" />
      {children}
    </p>
  );
}

export function GlassTag({ children }: { children: ReactNode }) {
  return (
    <span className="glass t-nav inline-block whitespace-nowrap r-20 px-16 py-9 text-cloud">
      {children}
    </span>
  );
}

export function OutlineTag({ children }: { children: ReactNode }) {
  return (
    <span className="t-nav inline-block whitespace-nowrap r-20 border border-line-dark px-16 py-8">
      {children}
    </span>
  );
}

/** Карта звёзд одна на всю страницу; top — сдвиг секции относительно неё. */
export function Stars({ top }: { top: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/svg/stars-page.svg"
        alt=""
        loading="lazy"
        className="absolute left-0 h-12284 w-1920 max-w-none"
        style={{ top: `calc(var(--spacing) * ${top})` }}
      />
    </div>
  );
}

export function Haze({ className }: { className: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute bg-cover bg-center mix-blend-screen ${className}`}
      style={{ backgroundImage: "url(/img/haze.webp)" }}
    />
  );
}

export function Glow({ className }: { className: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute rounded-[50%] bg-cloud ${className}`}
    />
  );
}

export function Plane({
  className,
  path: [x0, y0, x1, y1],
}: {
  className: string;
  path: [number, number, number, number];
}) {
  return (
    <div
      aria-hidden
      className={`plane pointer-events-none absolute bg-cover bg-center ${className}`}
      style={
        {
          "--x0": x0,
          "--y0": y0,
          "--x1": x1,
          "--y1": y1,
          backgroundImage:
            "linear-gradient(to right, #000 2%, transparent 50%), url(/img/plane.webp)",
        } as React.CSSProperties
      }
    />
  );
}
