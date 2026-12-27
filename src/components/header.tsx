"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { mainNav, type NavItem } from "@/lib/data";
import { Arrow } from "./ui";

type Tone = "dark" | "light";

const currentClass = "underline decoration-1 underline-offset-4";

function Chevron({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden
      className={`block size-12 bg-current transition-transform ${open ? "rotate-180" : ""}`}
      style={{ mask: "url(/svg/chevron.svg) center / 100% 100% no-repeat" }}
    />
  );
}

function Dropdown({
  item,
  tone,
  current,
}: {
  item: Extract<NavItem, { items: unknown }>;
  tone: Tone;
  current: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-6"
      >
        <span className={current ? currentClass : ""}>{item.label}</span>
        <Chevron open={open} />
      </button>
      {open && (
        <ul
          className={`absolute -left-18 top-40 z-10 flex w-260 flex-col gap-2 r-24 p-10 ${
            tone === "dark"
              ? "border border-line-dark bg-[#0b1420f2] text-cloud"
              : "border border-line-light bg-white text-navy shadow-xl"
          }`}
        >
          {item.items.map((i) => (
            <li key={i.href}>
              <Link
                href={i.href}
                onClick={() => setOpen(false)}
                className={`block r-16 px-16 py-12 ${tone === "dark" ? "hover:bg-white/8" : "hover:bg-[#e4eef8]"}`}
              >
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Bar({
  tone,
  active,
  compact = false,
  onMenu,
}: {
  tone: Tone;
  active?: string;
  compact?: boolean;
  onMenu: () => void;
}) {
  return (
    <>
      <Link href="/" aria-label="Dalaro — на главную" className="shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/svg/logo.svg"
          alt="Dalaro"
          className={compact ? "h-46 w-75" : "h-50 w-81 lg:h-56 lg:w-91"}
        />
      </Link>
      <nav aria-label="Основная навигация" className="t-button hidden gap-44 lg:flex">
        {mainNav.map((item) =>
          "items" in item ? (
            <Dropdown key={item.label} item={item} tone={tone} current={item.label === active} />
          ) : (
            <Link key={item.href} href={item.href} className={`transition-opacity hover:opacity-70 ${item.label === active ? currentClass : ""}`}>
              {item.label}
            </Link>
          ),
        )}
      </nav>
      <Link
        href="/contacts"
        className="group t-button hidden items-center gap-10 border-b-2 border-green py-8 lg:flex"
      >
        Связаться
        <Arrow className="transition-transform group-hover:translate-x-4" />
      </Link>
      <button
        type="button"
        aria-label="Открыть меню"
        onClick={onMenu}
        className="flex size-44 flex-col items-end justify-center gap-7 lg:hidden"
      >
        <span className="h-2 w-26 bg-current" />
        <span className="h-2 w-18 bg-current" />
      </button>
    </>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label="Меню"
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ink px-20 pb-40 pt-20 text-cloud"
    >
      <div className="flex items-center justify-between">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/svg/logo.svg" alt="Dalaro" className="h-50 w-81" />
        <button type="button" onClick={onClose} aria-label="Закрыть меню" className="relative size-44">
          <span className="absolute left-9 top-21 h-2 w-26 rotate-45 bg-current" />
          <span className="absolute left-9 top-21 h-2 w-26 -rotate-45 bg-current" />
        </button>
      </div>
      <nav aria-label="Мобильная навигация" className="mt-32">
        {mainNav.map((item) =>
          "items" in item ? (
            <details key={item.label} className="group border-t border-line-dark">
              <summary className="t-h3 flex list-none items-center justify-between py-18">
                {item.label}
                <span className="group-open:rotate-180">
                  <Chevron open={false} />
                </span>
              </summary>
              <ul className="pb-14">
                {item.items.map((i) => (
                  <li key={i.href}>
                    <Link href={i.href} onClick={onClose} className="t-lead block py-10 text-sky">
                      {i.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ) : (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="t-h3 block border-t border-line-dark py-18"
            >
              {item.label}
            </Link>
          ),
        )}
      </nav>
    </dialog>
  );
}

/** active — подпись раздела из mainNav, который нужно подчеркнуть. */
export function Header({
  tone = "dark",
  active,
  className = "",
}: {
  tone?: Tone;
  active?: string;
  className?: string;
}) {
  const [menu, setMenu] = useState(false);
  const [pinned, setPinned] = useState(false);

  // Стеклянная шапка появляется при прокрутке вверх, чтобы не закрывать стопку услуг.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setPinned(y < last && y > window.innerHeight * 0.6);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`absolute inset-x-20 z-30 flex h-72 items-center justify-between lg:inset-x-92 ${
          tone === "dark" ? "text-cloud" : "text-navy"
        } ${className}`}
      >
        <Bar tone={tone} active={active} onMenu={() => setMenu(true)} />
      </header>
      <div
        inert={!pinned}
        className={`glass bg-[#02050acc]! fixed inset-x-12 top-12 z-40 flex h-68 items-center justify-between r-24 px-18 text-cloud transition-transform duration-300 lg:inset-x-92 lg:top-16 lg:h-72 lg:px-28 ${
          pinned ? "" : "-translate-y-[150%]"
        }`}
      >
        <Bar tone="dark" active={active} compact onMenu={() => setMenu(true)} />
      </div>
      {menu && <MobileMenu onClose={() => setMenu(false)} />}
    </>
  );
}
