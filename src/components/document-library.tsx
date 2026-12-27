"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import type { Doc } from "@/content/documents";
import { DocumentSheet } from "./document-sheet";
import { Arrow, buttonClass, DownloadButton } from "./ui";

const PAGE = 8;

export function DocumentLibrary({ docs, kind }: { docs: Doc[]; kind: string }) {
  const [count, setCount] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);
  const rest = docs.length - count;

  return (
    <>
      <ul className="grid grid-cols-2 gap-x-12 gap-y-32 sm:gap-x-20 lg:grid-cols-4 lg:gap-x-24 lg:gap-y-56">
        {docs.slice(0, count).map((d, i) => (
          <li key={d.title}>
            <button type="button" onClick={() => setOpen(i)} className="group block w-full text-left">
              <span className="flex aspect-[416/420] items-center justify-center bg-[#e3edfa] r-20">
                <DocumentSheet
                  title={d.sheet}
                  name={d.sheetName}
                  source={d.source}
                  className="w-[63.5%] transition-transform duration-300 group-hover:-translate-y-6"
                />
              </span>
              <span className="t-h4 mt-14 block max-sm:fs-16 lg:mt-20">{d.title}</span>
              <span className="t-small mt-6 block text-muted">{d.source}</span>
            </button>
          </li>
        ))}
      </ul>
      {rest > 0 && (
        <div className="mt-40 flex justify-center lg:mt-56">
          <button type="button" onClick={() => setCount(count + PAGE)} className={buttonClass("light")}>
            Показать ещё {Math.min(rest, PAGE)}
            <Arrow />
          </button>
        </div>
      )}
      {open !== null && (
        <Viewer docs={docs} kind={kind} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
      )}
    </>
  );
}

const MAX_ZOOM = 4;
const start = { zoom: 1, x: 0, y: 0 };

function Viewer({
  docs,
  kind,
  index,
  onIndex,
  onClose,
}: {
  docs: Doc[];
  kind: string;
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ startX: 0, startY: 0, pinched: false });
  const [view, setView] = useState(start);
  const doc = docs[index];

  const go = useCallback(
    (step: number) => {
      setView(start);
      onIndex((index + step + docs.length) % docs.length);
    },
    [index, docs.length, onIndex],
  );

  const zoomBy = (k: number) =>
    setView((v) => {
      const zoom = Math.min(MAX_ZOOM, Math.max(1, v.zoom * k));
      return zoom === 1 ? start : { zoom, x: (v.x * zoom) / v.zoom, y: (v.y * zoom) / v.zoom };
    });

  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      el?.close();
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [go]);

  // React вешает wheel пассивно, а нам нужно запретить прокрутку.
  useEffect(() => {
    const el = stage.current;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      zoomBy(Math.exp(-e.deltaY * 0.0015));
    };
    el?.addEventListener("wheel", wheel, { passive: false });
    return () => el?.removeEventListener("wheel", wheel);
  }, []);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    if (pointers.current.size === 0)
      gesture.current = { startX: e.clientX, startY: e.clientY, pinched: false };
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
  };
  const move = (e: PointerEvent) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    const other = [...pointers.current].find(([id]) => id !== e.pointerId)?.[1];
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (other) {
      gesture.current.pinched = true;
      const before = Math.hypot(prev.x - other.x, prev.y - other.y);
      zoomBy(Math.hypot(e.clientX - other.x, e.clientY - other.y) / Math.max(before, 1));
    } else if (view.zoom > 1) {
      setView((v) => ({ ...v, x: v.x + e.clientX - prev.x, y: v.y + e.clientY - prev.y }));
    }
  };
  const up = (e: PointerEvent) => {
    if (!pointers.current.delete(e.pointerId) || pointers.current.size) return;
    const { startX, startY, pinched } = gesture.current;
    const dx = e.clientX - startX;
    if (e.type === "pointerup" && !pinched && view.zoom === 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - startY))
      go(dx < 0 ? 1 : -1);
  };

  const round =
    "flex items-center justify-center rounded-full border border-line-dark transition-colors hover:bg-white/10";
  // Увеличенный лист заходит под подписи, поэтому на это время их прячем
  const caption = `transition-opacity ${view.zoom > 1 ? "opacity-0" : ""}`;
  const two = (n: number) => String(n).padStart(2, "0");

  return (
    <dialog
      ref={dialog}
      aria-label={`${kind}: ${doc.title}`}
      onClose={onClose}
      className="h-dvh max-h-none w-full max-w-none overflow-hidden bg-[#03060de6] text-cloud backdrop:backdrop-blur-lg"
    >
      <div className="flex h-full flex-col px-20 py-16 lg:px-92 lg:py-32">
        <div className="relative z-10 flex items-center justify-between">
          <p aria-live="polite" className="t-small text-sky">
            {kind} · {two(index + 1)} / {two(docs.length)}
          </p>
          <button type="button" aria-label="Закрыть" onClick={onClose} className={`${round} size-48 lg:size-56`}>
            <svg viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="size-20">
              <path d="m4 4 12 12M16 4 4 16" />
            </svg>
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center py-16 lg:py-10">
          <div
            ref={stage}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            onDoubleClick={() => (view.zoom > 1 ? setView(start) : zoomBy(2))}
            className={`flex h-full w-full touch-none select-none items-center justify-center ${view.zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"}`}
          >
            <span
              className="block aspect-[440/622] h-full max-h-[calc(80vw*622/440)]"
              style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})` }}
            >
              <DocumentSheet title={doc.sheet} name={doc.sheetName} source={doc.source} className="w-full" />
            </span>
          </div>
          {docs.length > 1 &&
            [-1, 1].map((step) => (
              <button
                key={step}
                type="button"
                aria-label={step < 0 ? "Предыдущий документ" : "Следующий документ"}
                onClick={() => go(step)}
                className={`${round} absolute top-1/2 hidden size-73 -translate-y-1/2 lg:flex ${step < 0 ? "left-0" : "right-0"}`}
              >
                <Arrow className={`size-24 ${step < 0 ? "rotate-180" : ""}`} />
              </button>
            ))}
        </div>

        <div className="relative z-10 flex flex-col items-center gap-16 lg:min-h-69 lg:flex-row lg:justify-between">
          <p className={`t-small hidden text-sky lg:block lg:w-450 ${caption}`}>
            Колесо — масштаб&ensp;·&ensp;← → — листать&ensp;·&ensp;Esc — закрыть
          </p>
          <div className={`text-center ${caption}`}>
            <p className="t-h3">{doc.title}</p>
            <p className="t-small mt-8 text-sky">{doc.source}</p>
          </div>
          <div className="flex w-full items-center justify-between lg:w-450 lg:justify-end">
            {[-1, 1].map((step) => (
              <button
                key={step}
                type="button"
                aria-label={step < 0 ? "Предыдущий документ" : "Следующий документ"}
                onClick={() => go(step)}
                className={`${round} size-52 lg:hidden ${step > 0 ? "order-last" : ""} ${docs.length > 1 ? "" : "invisible"}`}
              >
                <Arrow className={step < 0 ? "rotate-180" : ""} />
              </button>
            ))}
            <DownloadButton file={doc.file} tone="white">
              Скачать PDF
            </DownloadButton>
          </div>
        </div>
      </div>
    </dialog>
  );
}
