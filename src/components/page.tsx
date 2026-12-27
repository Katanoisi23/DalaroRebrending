import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Header } from "./header";
import { Arrow, ButtonLink } from "./ui";

type Tone = "light" | "dark";

/** Каркас внутренней страницы. tone — цвет шапки поверх первого экрана. */
export function Page({
  tone = "light",
  active,
  children,
}: {
  tone?: Tone;
  active?: string;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <Header tone={tone} active={active} className="top-16 lg:top-28" />
      <main>{children}</main>
      <Footer className="lg:pt-120!" />
    </div>
  );
}

export type Crumb = [label: string, href?: string];

export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: Tone }) {
  const rest = tone === "dark" ? "text-sky" : "text-muted";
  const current = tone === "dark" ? "text-cloud" : "text-navy";
  const all: Crumb[] = [["Главная", "/"], ...items];
  return (
    <nav aria-label="Хлебные крошки">
      <ol className={`t-nav flex flex-wrap gap-x-10 gap-y-6 lg:gap-x-14 ${rest}`}>
        {all.map(([label, href], i) => (
          <li key={label} className="flex gap-10 lg:gap-14">
            {i > 0 && <span aria-hidden>/</span>}
            {href ? (
              <Link href={href} className="hover:underline">
                {label}
              </Link>
            ) : (
              <span aria-current="page" className={current}>
                {label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Первый экран «крошки, заголовок слева, описание справа внизу». */
export function PageTitle({
  crumbs,
  title,
  text,
  tone = "light",
}: {
  crumbs: Crumb[];
  title: string;
  text?: ReactNode;
  tone?: Tone;
}) {
  return (
    <div className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <Breadcrumbs items={crumbs} tone={tone} />
        <h1 className="t-h1 mt-20 lg:mt-28">{title}</h1>
      </div>
      {text && (
        <p className={`t-lead lg:w-620 ${tone === "dark" ? "text-cloud" : "text-muted"}`}>{text}</p>
      )}
    </div>
  );
}

export function Section({
  dark = false,
  id,
  className = "pb-48 pt-72 lg:pb-72 lg:pt-144",
  children,
}: {
  dark?: boolean;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`px-20 lg:px-92 ${dark ? "bg-ink py-72 text-cloud lg:py-144" : className}`}
    >
      {children}
    </section>
  );
}

export function SectionHead({
  title,
  text,
  action,
  dark = false,
  titleClass = "lg:w-900",
  textClass = "lg:w-520",
}: {
  title: ReactNode;
  text?: string;
  action?: ReactNode;
  dark?: boolean;
  titleClass?: string;
  textClass?: string;
}) {
  return (
    <div className="mb-32 flex flex-col gap-20 lg:mb-56 lg:flex-row lg:items-end lg:justify-between">
      <h2 className={`t-h2 ${titleClass}`}>{title}</h2>
      {text && <p className={`t-body ${dark ? "text-sky" : "text-muted"} ${textClass}`}>{text}</p>}
      {action}
    </div>
  );
}

export function LinkRow({ href, title, text }: { href: string; title: string; text: string }) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-20 border-t border-line-light py-22 lg:gap-40 lg:py-32"
    >
      <span className="min-w-0 flex-1">
        <span className="t-h3 block transition-colors group-hover:text-blue">{title}</span>
        <span className="t-small mt-8 block text-muted lg:mt-10">{text}</span>
      </span>
      <Arrow className="m-4 transition-transform group-hover:translate-x-4" />
    </Link>
  );
}

export function LinkGrid({ items }: { items: { href: string; title: string; text: string }[] }) {
  return (
    <div className="grid lg:grid-cols-2 lg:gap-x-56">
      {items.map((i) => (
        <LinkRow key={i.title} {...i} />
      ))}
    </div>
  );
}

export function Timeline({ rows }: { rows: [mark: string, title: string, text: string][] }) {
  return (
    <ol>
      {rows.map(([mark, title, text]) => (
        <li
          key={mark + title}
          className="flex flex-col gap-10 border-t border-line-dark py-24 lg:flex-row lg:gap-64 lg:py-36"
        >
          <span className="t-h3l text-sky lg:w-300 lg:shrink-0">{mark}</span>
          <h3 className="t-h3 lg:w-560 lg:shrink-0">{title}</h3>
          <p className="t-body text-sky">{text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Stats({
  items,
  small = false,
}: {
  items: [label: string, value: string, text: string][];
  small?: boolean;
}) {
  return (
    <dl className="grid grid-cols-2 gap-x-16 gap-y-32 lg:grid-cols-4 lg:gap-0">
      {items.map(([label, value, text]) => (
        <div key={label} className="flex flex-col gap-8 lg:gap-12 lg:pr-32">
          <dt className="t-small text-muted">{label}</dt>
          <dd className={small ? "t-h3l max-sm:fs-20" : "t-figure"}>{value}</dd>
          <dd className="t-small text-muted">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Cta({
  title,
  text,
  href,
  button,
}: {
  title: string;
  text: string;
  href: string;
  button: string;
}) {
  return (
    <Section className="py-48 lg:py-72">
      <div className="flex flex-col items-start gap-24 bg-soft p-24 r-28 lg:flex-row lg:items-center lg:justify-between lg:p-56 lg:r-36">
        <div>
          <h2 className="t-h3">{title}</h2>
          <p className="t-body mt-10 text-muted lg:mt-14 lg:w-760">{text}</p>
        </div>
        <ButtonLink href={href} tone="navy">
          {button}
        </ButtonLink>
      </div>
    </Section>
  );
}

/** Фото, которое слегка приближается при наведении на карточку-ссылку (group). */
export function Photo({
  src,
  alt = "",
  sizes,
  className = "",
  position,
  preload,
}: {
  src: string;
  alt?: string;
  sizes: string;
  className?: string;
  position?: string;
  preload?: boolean;
}) {
  return (
    <span className={`relative block overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        style={position ? { objectPosition: position } : undefined}
        className="object-cover transition-transform duration-500 group-hover:scale-103"
      />
    </span>
  );
}


export function PlainTags({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`t-nav flex flex-wrap gap-x-20 gap-y-8 lg:gap-x-28 ${className}`}>
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}
