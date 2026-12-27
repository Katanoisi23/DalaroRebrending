"use client";

import { useEffect, useState } from "react";

/** Содержание страницы: подсвечивает раздел, который сейчас на экране. */
export function SideNav({
  items,
  label,
  large = false,
}: {
  items: { id: string; title: string }[];
  label: string;
  large?: boolean;
}) {
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const seen = entries.find((e) => e.isIntersecting);
        if (seen) setActive(seen.target.id);
      },
      { rootMargin: "-20% 0px -65%" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="lg:sticky lg:top-120 lg:w-420 lg:shrink-0">
      <ul>
        {items.map((i) => (
          <li key={i.id} className="border-t border-line-light">
            <a
              href={`#${i.id}`}
              aria-current={i.id === active ? "true" : undefined}
              className={`block transition-colors hover:text-navy ${large ? "t-h4 py-16 lg:py-20" : "t-body py-14 lg:py-16"} ${
                i.id === active ? "text-navy" : "text-muted"
              }`}
            >
              {i.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
