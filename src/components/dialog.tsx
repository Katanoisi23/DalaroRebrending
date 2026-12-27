"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Модальное окно на <dialog>: фокус, Esc и клик по фону — из коробки. */
export function Dialog({
  label,
  onClose,
  className = "",
  children,
}: {
  label: string;
  onClose: () => void;
  className?: string;
  children: ReactNode;
}) {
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
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`m-auto bg-cloud text-navy r-28 backdrop:bg-[#03060db3] backdrop:backdrop-blur-sm lg:r-40 ${className}`}
    >
      {children}
    </dialog>
  );
}
